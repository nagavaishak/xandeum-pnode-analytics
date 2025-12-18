module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/app/api/prpc/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// WORKING PUBLIC ENDPOINT
const PRPC_ENDPOINT = 'http://192.190.136.28:6000/rpc';
// Cache with 30s TTL
const cache = new Map();
const CACHE_TTL = 30000;
async function callPrpc(method) {
    // Check cache
    const cached = cache.get(method);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        console.log(`[pRPC] Cache hit for ${method}`);
        return cached.data;
    }
    // Map method names
    const rpcMethod = method === 'getPeers' ? 'get-pods-with-stats' : method === 'getStats' ? 'get-stats' : method === 'getVersion' ? 'get-version' : method === 'getNetworkInfo' ? 'get-pods-with-stats' : method;
    console.log(`[pRPC] Calling ${rpcMethod} on ${PRPC_ENDPOINT}`);
    // Use node's built-in http module for more reliable HTTP requests
    const http = await __turbopack_context__.A("[externals]/http [external] (http, cjs, async loader)");
    return new Promise((resolve, reject)=>{
        const postData = JSON.stringify({
            jsonrpc: '2.0',
            method: rpcMethod,
            id: 1
        });
        const url = new URL(PRPC_ENDPOINT);
        const options = {
            hostname: url.hostname,
            port: url.port || 6000,
            path: url.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            },
            timeout: 15000
        };
        const req = http.request(options, (res)=>{
            let data = '';
            res.on('data', (chunk)=>{
                data += chunk;
            });
            res.on('end', ()=>{
                try {
                    const parsed = JSON.parse(data);
                    if (parsed.error) {
                        reject(new Error(`RPC Error: ${parsed.error.message}`));
                        return;
                    }
                    // Cache result
                    cache.set(method, {
                        data: parsed.result,
                        timestamp: Date.now()
                    });
                    console.log(`[pRPC] Success! Got data for ${method}`);
                    resolve(parsed.result);
                } catch (e) {
                    reject(new Error(`Parse error: ${data.substring(0, 100)}`));
                }
            });
        });
        req.on('error', (e)=>{
            console.error(`[pRPC] Request error:`, e.message);
            reject(e);
        });
        req.on('timeout', ()=>{
            req.destroy();
            reject(new Error('Request timeout'));
        });
        req.write(postData);
        req.end();
    });
}
async function GET(request) {
    const method = request.nextUrl.searchParams.get('method');
    if (!method) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'method parameter required'
        }, {
            status: 400
        });
    }
    try {
        const result = await callPrpc(method);
        // For getNetworkInfo, compute from pods data
        if (method === 'getNetworkInfo' && result && typeof result === 'object' && 'pods' in result) {
            const pods = result.pods || [];
            const now = Math.floor(Date.now() / 1000);
            const onlineThreshold = 300; // 5 minutes
            const onlinePods = pods.filter((p)=>now - p.last_seen_timestamp < onlineThreshold);
            const totalStorage = pods.reduce((sum, p)=>sum + (p.storage_committed || 0), 0);
            const totalUsed = pods.reduce((sum, p)=>sum + (p.storage_used || 0), 0);
            const avgUptime = pods.length > 0 ? pods.reduce((sum, p)=>sum + (p.uptime || 0), 0) / pods.length : 0;
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                result: {
                    totalNodes: pods.length,
                    onlineNodes: onlinePods.length,
                    averagePerformance: onlinePods.length / Math.max(pods.length, 1),
                    totalStorageBytes: totalStorage,
                    totalUsedBytes: totalUsed,
                    averageUptimeSeconds: avgUptime
                },
                timestamp: new Date().toISOString(),
                source: 'live'
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            result,
            timestamp: new Date().toISOString(),
            source: 'live'
        });
    } catch (error) {
        console.error('[pRPC] Error:', error.message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error.message,
            timestamp: new Date().toISOString()
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e8699cc9._.js.map