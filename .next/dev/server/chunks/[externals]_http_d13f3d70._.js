module.exports = [
"[externals]/http [external] (http, cjs, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/[externals]_http_c13a2a47._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[externals]/http [external] (http, cjs)");
    });
});
}),
];