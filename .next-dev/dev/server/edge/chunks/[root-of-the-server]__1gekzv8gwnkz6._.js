(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push(["chunks/[root-of-the-server]__1gekzv8gwnkz6._.js",
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[project]/src/lib/auth/session.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COOKIE_NAME",
    ()=>COOKIE_NAME,
    "clearSessionCookieOptions",
    ()=>clearSessionCookieOptions,
    "createSessionToken",
    ()=>createSessionToken,
    "getAdminCredentials",
    ()=>getAdminCredentials,
    "sessionCookieOptions",
    ()=>sessionCookieOptions,
    "validateCredentials",
    ()=>validateCredentials,
    "verifySessionToken",
    ()=>verifySessionToken
]);
const COOKIE_NAME = "wishscouts_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days
function getSecret() {
    return process.env.ADMIN_SESSION_SECRET || "wishscouts-dev-secret-change-me";
}
function getAdminCredentials() {
    return {
        username: process.env.ADMIN_USERNAME || "admin",
        password: process.env.ADMIN_PASSWORD || "admin"
    };
}
function toBase64Url(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let str = "";
    for (const b of arr)str += String.fromCharCode(b);
    return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromBase64Url(value) {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - padded.length % 4);
    const binary = atob(padded + pad);
    const out = new Uint8Array(binary.length);
    for(let i = 0; i < binary.length; i += 1)out[i] = binary.charCodeAt(i);
    return out;
}
async function sign(payload) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(getSecret()), {
        name: "HMAC",
        hash: "SHA-256"
    }, false, [
        "sign"
    ]);
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
    return toBase64Url(signature);
}
function safeEqual(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for(let i = 0; i < a.length; i += 1){
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}
async function createSessionToken(username) {
    const body = toBase64Url(new TextEncoder().encode(JSON.stringify({
        u: username,
        exp: Date.now() + MAX_AGE_SECONDS * 1000
    })));
    const signature = await sign(body);
    return `${body}.${signature}`;
}
async function verifySessionToken(token) {
    if (!token) return null;
    const [body, signature] = token.split(".");
    if (!body || !signature) return null;
    const expected = await sign(body);
    if (!safeEqual(signature, expected)) return null;
    try {
        const json = new TextDecoder().decode(fromBase64Url(body));
        const parsed = JSON.parse(json);
        if (!parsed.u || typeof parsed.exp !== "number" || parsed.exp < Date.now()) {
            return null;
        }
        return {
            username: parsed.u
        };
    } catch  {
        return null;
    }
}
function sessionCookieOptions(token) {
    return {
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: MAX_AGE_SECONDS,
        secure: ("TURBOPACK compile-time value", "development") === "production"
    };
}
function clearSessionCookieOptions() {
    return {
        name: COOKIE_NAME,
        value: "",
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 0
    };
}
;
function validateCredentials(username, password) {
    const expected = getAdminCredentials();
    return safeEqual(username, expected.username) && safeEqual(password, expected.password);
}
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/spec-extension/response.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [middleware-edge] (ecmascript)");
;
;
function normalizePathname(pathname) {
    if (pathname.length > 1 && pathname.endsWith("/")) {
        return pathname.slice(0, -1);
    }
    return pathname;
}
async function middleware(request) {
    const pathname = normalizePathname(request.nextUrl.pathname);
    const isAdminPage = pathname.startsWith("/admin");
    const isLogin = pathname === "/admin/login";
    const isApi = pathname.startsWith("/api/");
    const isAuthApi = pathname.startsWith("/api/auth/login") || pathname.startsWith("/api/auth/logout") || pathname.startsWith("/api/auth/me");
    const isPublicWishlistGet = (pathname === "/api/wishlist" || pathname === "/api/public/wishlist") && request.method === "GET";
    const isPublicReserveApi = pathname === "/api/public/reserve" && request.method === "POST";
    if (isPublicWishlistGet || isPublicReserveApi || isAuthApi || isLogin) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    if (!isAdminPage && !isApi) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const token = request.cookies.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["COOKIE_NAME"])?.value;
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["verifySessionToken"])(token);
    if (!session) {
        if (isApi) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Unauthorized"
            }, {
                status: 401
            });
        }
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        url.searchParams.set("next", pathname);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(url);
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        "/admin/:path*",
        "/api/:path*"
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__1gekzv8gwnkz6._.js.map