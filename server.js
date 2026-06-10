// @ts-nocheck
const MIME_TYPES = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".ts": "text/typescript",
    ".tsx": "text/typescript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".map": "application/json",
};
function getMimeType(path) {
    const ext = path.substring(path.lastIndexOf("."));
    return MIME_TYPES[ext] || "application/octet-stream";
}
const PUBLIC_DIR = import.meta.dir;
const server = Bun.serve({
    port: 3000,
    async fetch(req) {
        const url = new URL(req.url);
        let filePath = url.pathname === "/" ? "/index.html" : url.pathname;
        const file = Bun.file(PUBLIC_DIR + filePath);
        if (await file.exists()) {
            return new Response(file, {
                headers: { "Content-Type": getMimeType(filePath) },
            });
        }
        return new Response("404 Not Found", { status: 404 });
    },
});
console.log(`Server running at http://localhost:${server.port}`);
export {};
//# sourceMappingURL=server.js.map