#!/usr/bin/env node
/**
 * SELL360 Knowledge MCP Server
 *
 * Tools exposed:
 *  - get_index       → returns full file index
 *  - get_file        → returns content of a specific MD file
 *  - list_folder     → lists all files inside a specific folder
 *  - search_content  → fuzzy search across all file contents
 *
 * Transport modes (TRANSPORT env):
 *  - stdio (default)  → unset, or TRANSPORT=stdio — Claude Code, Cursor, Windsurf
 *  - http             → TRANSPORT=http — remote MCP over HTTPS (see HTTP endpoints below)
 *
 * HTTP endpoints (TRANSPORT=http):
 *  - /mcp       → Streamable HTTP (Claude Code: claude mcp add --transport http … url …/mcp)
 *  - /sse       → legacy SSE stream (older clients; pair with POST /messages)
 *  - /messages  → legacy SSE POST (query ?sessionId=… or header mcp-session-id)
 *
 * Usage:
 *  stdio:  node dist/index.js
 *          TRANSPORT=stdio node dist/index.js
 *  http:   TRANSPORT=http node dist/index.js
 *  port:   PORT=3000 TRANSPORT=http node dist/index.js
 */
import { randomUUID } from "node:crypto";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { CallToolRequestSchema, isInitializeRequest, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { InMemoryEventStore } from "./in-memory-event-store.js";
import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import Fuse from "fuse.js";
// ─── Paths ────────────────────────────────────────────────────────────────────
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KB_DIR = path.join(__dirname, "../knowledge-base");
const INDEX_PATH = path.join(__dirname, "../index.json");
// ─── Helpers ──────────────────────────────────────────────────────────────────
function loadIndex() {
    if (!fs.existsSync(INDEX_PATH)) {
        throw new Error("index.json not found. Run `npm run index` first to build the knowledge base index.");
    }
    return JSON.parse(fs.readFileSync(INDEX_PATH, "utf-8"));
}
function readFile(relativePath) {
    const fullPath = path.join(KB_DIR, relativePath);
    const resolved = path.resolve(fullPath);
    const kbResolved = path.resolve(KB_DIR);
    if (!resolved.startsWith(kbResolved)) {
        throw new Error("Access denied: path traversal attempt detected.");
    }
    if (!fs.existsSync(fullPath)) {
        throw new Error(`File not found: ${relativePath}`);
    }
    return fs.readFileSync(fullPath, "utf-8");
}
function searchContent(query, maxResults = 5) {
    const index = loadIndex();
    const corpus = index.files.map((entry) => {
        let content = "";
        try {
            content = readFile(entry.path);
        }
        catch {
            content = "";
        }
        return { path: entry.path, title: entry.title, folder: entry.folder, content };
    });
    const fuse = new Fuse(corpus, {
        keys: ["title", "content", "folder"],
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2,
    });
    const results = fuse.search(query, { limit: maxResults });
    return results.map((r) => {
        const content = r.item.content;
        const queryLower = query.toLowerCase();
        const idx = content.toLowerCase().indexOf(queryLower);
        let excerpt = "";
        if (idx !== -1) {
            const start = Math.max(0, idx - 100);
            const end = Math.min(content.length, idx + 200);
            excerpt = "..." + content.slice(start, end).replace(/\n+/g, " ") + "...";
        }
        else {
            excerpt = content.slice(0, 200).replace(/\n+/g, " ") + "...";
        }
        return {
            path: r.item.path,
            title: r.item.title,
            folder: r.item.folder,
            excerpt,
            score: Math.round((1 - (r.score ?? 0)) * 100),
        };
    });
}
// ─── MCP Server Factory ───────────────────────────────────────────────────────
// Creates a new Server instance per connection (required for SSE multi-session)
function createMCPServer() {
    const server = new Server({ name: "sell360-knowledge-mcp", version: "1.0.0" }, { capabilities: { tools: {} } });
    server.setRequestHandler(ListToolsRequestSchema, async () => ({
        tools: [
            {
                name: "get_index",
                description: "Returns the full knowledge base index. Use this FIRST to understand what files and folders are available. Returns folder list, file names, titles, and short descriptions.",
                inputSchema: {
                    type: "object",
                    properties: {
                        folder: {
                            type: "string",
                            description: "Optional: filter index to a specific folder only (e.g. 'distributor-apis')",
                        },
                    },
                    required: [],
                },
            },
            {
                name: "get_file",
                description: "Returns the full content of a specific markdown file from the knowledge base. Use the file path from get_index.",
                inputSchema: {
                    type: "object",
                    properties: {
                        path: {
                            type: "string",
                            description: "Relative path to the file. Example: 'distributor-apis/overview.md'",
                        },
                    },
                    required: ["path"],
                },
            },
            {
                name: "list_folder",
                description: "Lists all files inside a specific folder with their titles and descriptions.",
                inputSchema: {
                    type: "object",
                    properties: {
                        folder: {
                            type: "string",
                            description: "Folder name. Example: 'distributor-apis', 'posm-management'",
                        },
                    },
                    required: ["folder"],
                },
            },
            {
                name: "search_content",
                description: "Fuzzy search across all file contents. Use when you don't know which file has the answer. Returns matching files with excerpts and relevance scores.",
                inputSchema: {
                    type: "object",
                    properties: {
                        query: { type: "string", description: "Keyword, phrase, or topic to search." },
                        max_results: { type: "number", description: "Max results to return. Default: 5" },
                    },
                    required: ["query"],
                },
            },
        ],
    }));
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
        const { name, arguments: args } = request.params;
        try {
            if (name === "get_index") {
                const index = loadIndex();
                const folderFilter = args?.folder;
                const files = folderFilter
                    ? index.files.filter((f) => f.folder === folderFilter)
                    : index.files;
                return {
                    content: [{
                            type: "text",
                            text: JSON.stringify({
                                generated_at: index.generated_at,
                                total_files: index.total_files,
                                folders: index.folders,
                                showing: files.length,
                                files: files.map((f) => ({ path: f.path, folder: f.folder, title: f.title, description: f.description })),
                            }, null, 2),
                        }],
                };
            }
            if (name === "get_file") {
                const filePath = args?.path;
                if (!filePath)
                    throw new Error("'path' parameter is required.");
                return { content: [{ type: "text", text: `# File: ${filePath}\n\n${readFile(filePath)}` }] };
            }
            if (name === "list_folder") {
                const folder = args?.folder;
                if (!folder)
                    throw new Error("'folder' parameter is required.");
                const index = loadIndex();
                const files = index.files.filter((f) => f.folder === folder);
                if (files.length === 0) {
                    return {
                        content: [{
                                type: "text",
                                text: `No files found in folder: '${folder}'. Available folders: ${index.folders.join(", ")}`,
                            }],
                    };
                }
                return {
                    content: [{
                            type: "text",
                            text: JSON.stringify({
                                folder, total: files.length,
                                files: files.map((f) => ({ path: f.path, title: f.title, description: f.description, size_bytes: f.size })),
                            }, null, 2),
                        }],
                };
            }
            if (name === "search_content") {
                const query = args?.query;
                const maxResults = args?.max_results ?? 5;
                if (!query)
                    throw new Error("'query' parameter is required.");
                const results = searchContent(query, maxResults);
                if (results.length === 0) {
                    return {
                        content: [{
                                type: "text",
                                text: `No results found for: "${query}". Try different keywords or use get_index to browse.`,
                            }],
                    };
                }
                return {
                    content: [{
                            type: "text",
                            text: JSON.stringify({
                                query, total_results: results.length,
                                results: results.map((r) => ({ path: r.path, title: r.title, folder: r.folder, relevance: `${r.score}%`, excerpt: r.excerpt })),
                            }, null, 2),
                        }],
                };
            }
            throw new Error(`Unknown tool: ${name}`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return { content: [{ type: "text", text: `Error: ${message}` }], isError: true };
        }
    });
    return server;
}
// ─── CORS Helper ──────────────────────────────────────────────────────────────
function setCORSHeaders(res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, mcp-session-id, mcp-protocol-version, ngrok-skip-browser-warning");
    res.setHeader("Access-Control-Expose-Headers", "mcp-session-id");
}
function headerSessionId(req) {
    const v = req.headers["mcp-session-id"];
    if (Array.isArray(v))
        return v[0];
    return v;
}
function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        req.on("data", (c) => chunks.push(c));
        req.on("end", () => {
            const raw = Buffer.concat(chunks).toString("utf8");
            if (!raw.trim()) {
                resolve(undefined);
                return;
            }
            try {
                resolve(JSON.parse(raw));
            }
            catch {
                resolve(undefined);
            }
        });
        req.on("error", reject);
    });
}
// ─── HTTP/SSE Mode ────────────────────────────────────────────────────────────
async function startHTTP() {
    const PORT = parseInt(process.env.PORT ?? "3000", 10);
    const transports = {};
    async function handleStreamableMcp(req, res, parsedBody) {
        try {
            const sessionId = headerSessionId(req);
            let transport;
            if (sessionId && transports[sessionId]) {
                const existing = transports[sessionId];
                if (existing instanceof StreamableHTTPServerTransport) {
                    transport = existing;
                }
                else {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({
                        jsonrpc: "2.0",
                        error: {
                            code: -32000,
                            message: "This session uses legacy SSE. Use GET /sse and POST /messages instead.",
                        },
                        id: null,
                    }));
                    return;
                }
            }
            else if (!sessionId && req.method === "POST" && isInitializeRequest(parsedBody)) {
                const transportNew = new StreamableHTTPServerTransport({
                    sessionIdGenerator: () => randomUUID(),
                    eventStore: new InMemoryEventStore(),
                    onsessioninitialized: (sid) => {
                        transports[sid] = transportNew;
                    },
                });
                transportNew.onclose = () => {
                    const sid = transportNew.sessionId;
                    if (sid && transports[sid] === transportNew) {
                        delete transports[sid];
                    }
                };
                const server = createMCPServer();
                await server.connect(transportNew);
                transport = transportNew;
            }
            else {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    jsonrpc: "2.0",
                    error: {
                        code: -32000,
                        message: "Bad Request: send POST initialize first, then reuse mcp-session-id on later requests.",
                    },
                    id: null,
                }));
                return;
            }
            await transport.handleRequest(req, res, parsedBody);
        }
        catch (error) {
            console.error("[StreamableHTTP]", error);
            if (!res.headersSent) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    jsonrpc: "2.0",
                    error: { code: -32603, message: "Internal server error" },
                    id: null,
                }));
            }
        }
    }
    const httpServer = http.createServer(async (req, res) => {
        const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
        if (req.method === "OPTIONS") {
            setCORSHeaders(res);
            res.writeHead(204);
            res.end();
            return;
        }
        setCORSHeaders(res);
        if (url.pathname === "/" && req.method === "GET") {
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SELL360 Knowledge MCP</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 42rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.5;">
  <h1>SELL360 Knowledge MCP</h1>
  <p>Check <a href="/health"><code>/health</code></a> (JSON, finishes loading).</p>
  <h2>Claude Code (recommended)</h2>
  <p>Use <strong>Streamable HTTP</strong> at <code>/mcp</code>:</p>
  <pre style="background:#f4f4f5;padding:0.75rem;overflow:auto;">claude mcp add --transport http sell360-kb https://YOUR_HOST/mcp \\
  --header "ngrok-skip-browser-warning: 1"</pre>
  <p>Drop the header if you are not on ngrok free. The URL must include <code>/mcp</code> (not the site root).</p>
  <h2>ngrok free</h2>
  <p>Free tunnels show an interstitial unless the <strong>client</strong> sends header <code>ngrok-skip-browser-warning</code>. Claude Code can add it with <code>--header</code> as above.</p>
  <h2>Legacy SSE</h2>
  <p>Older connectors: GET <code>/sse</code> then POST to <code>/messages?sessionId=…</code>. Opening <code>/sse</code> in a browser tab loads forever (normal for SSE).</p>
</body>
</html>`);
            return;
        }
        if (url.pathname === "/health" && req.method === "GET") {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ status: "ok" }));
            return;
        }
        // Streamable HTTP — Claude Code: --transport http …/mcp
        if (url.pathname === "/mcp" &&
            (req.method === "GET" || req.method === "POST" || req.method === "DELETE")) {
            let parsedBody = undefined;
            if (req.method === "POST") {
                parsedBody = await readJsonBody(req);
            }
            await handleStreamableMcp(req, res, parsedBody);
            return;
        }
        // Legacy HTTP+SSE (deprecated transport; some older UIs)
        if (url.pathname === "/sse" && req.method === "GET") {
            const server = createMCPServer();
            const transport = new SSEServerTransport("/messages", res);
            const sid = transport.sessionId;
            transports[sid] = transport;
            res.on("close", () => {
                delete transports[sid];
                console.error(`[SSE] Session closed: ${sid}`);
            });
            await server.connect(transport);
            console.error(`[SSE] Session started: ${sid}`);
            return;
        }
        if (url.pathname === "/messages" && req.method === "POST") {
            const qSid = url.searchParams.get("sessionId");
            const sessionId = qSid ?? headerSessionId(req);
            const t = sessionId ? transports[sessionId] : undefined;
            if (!t || !(t instanceof SSEServerTransport)) {
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    error: "No legacy SSE session. Connect with GET /sse first (or use Streamable HTTP at /mcp).",
                }));
                return;
            }
            let body = "";
            req.on("data", (chunk) => {
                body += chunk;
            });
            req.on("end", async () => {
                try {
                    await t.handlePostMessage(req, res, JSON.parse(body || "{}"));
                }
                catch {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Failed to handle message" }));
                }
            });
            return;
        }
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            error: "Not found",
            available: ["/", "/health", "/mcp", "/sse", "/messages"],
        }));
    });
    httpServer.listen(PORT, () => {
        console.error(`\n✅ SELL360 Knowledge MCP Server (HTTP mode)`);
        console.error(`   Home / help       : http://localhost:${PORT}/`);
        console.error(`   Streamable HTTP   : http://localhost:${PORT}/mcp  (Claude Code: --transport http)`);
        console.error(`   Legacy SSE        : GET http://localhost:${PORT}/sse  → POST …/messages?sessionId=…`);
        console.error(`   Health            : http://localhost:${PORT}/health`);
        console.error(`   ─────────────────────────────────────────`);
        console.error(`   ngrok free: add header ngrok-skip-browser-warning (see Claude Code --header)`);
        console.error(`   ngrok cmd : ngrok http ${PORT}\n`);
    });
}
// ─── Stdio Mode ───────────────────────────────────────────────────────────────
async function startStdio() {
    const server = createMCPServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("✅ SELL360 Knowledge MCP Server running on stdio");
}
// ─── Entry Point ──────────────────────────────────────────────────────────────
async function main() {
    const mode = (process.env.TRANSPORT ?? "stdio").toLowerCase();
    if (mode === "http") {
        await startHTTP();
    }
    else {
        await startStdio();
    }
}
main().catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
});
