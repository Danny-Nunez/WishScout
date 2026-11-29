module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:fs/promises [external] (node:fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/app/icon.svg (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.218jmt0bc4r7e.svg" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/src/app/icon.svg.mjs { IMAGE => \"[project]/src/app/icon.svg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/icon.svg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 32,
    height: 32
};
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage,
    "dynamic",
    ()=>dynamic,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2f$WishlistPicker$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/public/WishlistPicker.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$public$2f$load$2d$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/public/load-wishlist.ts [app-rsc] (ecmascript)");
;
;
;
const dynamic = "force-dynamic";
const shareImage = {
    url: "/images/nice-list-share.webp",
    width: 700,
    height: 525,
    alt: "Santa’s Nice List — Adrien and Juliet"
};
const metadata = {
    title: "Santa’s Nice List | WishScouts",
    description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
    alternates: {
        canonical: "/"
    },
    openGraph: {
        type: "website",
        url: "/",
        siteName: "WishScouts",
        title: "Santa’s Nice List | WishScouts",
        description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
        images: [
            shareImage
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Santa’s Nice List | WishScouts",
        description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
        images: [
            shareImage.url
        ]
    }
};
async function HomePage() {
    const lists = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$public$2f$load$2d$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["loadWishlistIndex"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$public$2f$WishlistPicker$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistPicker"], {
        lists: lists
    }, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 37,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/public/WishlistPicker.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WishlistPicker",
    ()=>WishlistPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-rsc] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-rsc] (ecmascript)");
;
;
;
;
;
function progressFor(list) {
    const giftCount = list.giftCount ?? 0;
    const reservedCount = Math.min(list.reservedCount ?? 0, giftCount);
    const pct = giftCount === 0 ? 0 : Math.round(reservedCount / giftCount * 100);
    return {
        giftCount,
        reservedCount,
        pct
    };
}
function HollyAccent({ side }) {
    const flip = side === "right" ? "scale-x-[-1]" : "";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": true,
        viewBox: "0 0 40 36",
        className: `pointer-events-none absolute top-0.5 h-5 w-5 text-[#1f6f54] sm:top-1 sm:h-8 sm:w-8 ${side === "left" ? "left-0 sm:-left-1.5" : "right-0 sm:-right-1.5"} ${flip}`,
        fill: "currentColor",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 20c2-7 7-11 12-12-3 4-3 9-1 13-5 0-9 2-11 6 0-3 0-5 0-7z",
                opacity: "0.9"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M22 8c6 1 10 6 11 12-4-1-8 0-11 3 1-5 1-10 0-15z",
                opacity: "0.85"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "18",
                cy: "22",
                r: "2.4",
                fill: "#c62828"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "23",
                cy: "20",
                r: "2.1",
                fill: "#d32f2f"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "20",
                cy: "26",
                r: "2",
                fill: "#b71c1c"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public/WishlistPicker.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
function RibbonBow() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": true,
        viewBox: "0 0 120 70",
        className: "absolute -top-3 left-1/2 z-30 h-12 w-20 -translate-x-1/2 drop-shadow-md sm:-top-4 sm:h-14 sm:w-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                    id: "bow-red",
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "0%",
                            stopColor: "#e85a5a"
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "55%",
                            stopColor: "#c62828"
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "100%",
                            stopColor: "#8e1b1b"
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M60 28 C42 6 18 8 16 24 C14 40 40 42 60 34 C80 42 106 40 104 24 C102 8 78 6 60 28Z",
                fill: "url(#bow-red)"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "60",
                cy: "34",
                rx: "11",
                ry: "13",
                fill: "url(#bow-red)"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M52 42 L44 68 L60 52 L76 68 L68 42Z",
                fill: "url(#bow-red)",
                opacity: "0.95"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "60",
                cy: "34",
                rx: "5",
                ry: "6",
                fill: "#f3e7c0",
                opacity: "0.35"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public/WishlistPicker.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function BottomDecor() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-x-0 bottom-0 z-[5]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent_0%,rgba(248,250,252,0.55)_35%,rgba(255,255,255,0.96)_100%)] sm:h-36"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 left-0 right-0 h-16 rounded-t-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.85)_55%,transparent_78%)] sm:h-20"
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-6 left-3 hidden opacity-90 sm:bottom-8 sm:left-6 sm:block md:left-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-14 w-9 rounded-t-md border border-[#c9a227]/60 bg-gradient-to-b from-[#3a2a18] to-[#1a120c] shadow-[0_0_18px_rgba(255,200,80,0.45)]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "nice-list-glow mx-auto mt-2 h-6 w-4 rounded-full bg-[radial-gradient(circle,#ffe08a_0%,#f0a020_55%,transparent_80%)]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute -right-7 bottom-0 h-7 w-8 rotate-[-8deg] rounded-sm bg-gradient-to-br from-[#c62828] to-[#8e1b1b] shadow-md",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[#f3e7c0]/80"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#f3e7c0]/80"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute -left-5 bottom-0 h-5 w-6 rotate-[12deg] rounded-sm bg-gradient-to-br from-[#c9a227] to-[#8a6a12] shadow-md"
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-6 right-3 hidden opacity-90 sm:bottom-8 sm:right-6 sm:block md:right-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-8 w-10 rotate-[6deg] rounded-sm bg-gradient-to-br from-[#c62828] to-[#9b1c1c] shadow-md",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-[#f3e7c0]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[#f3e7c0]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute -left-8 bottom-0 h-6 w-7 -rotate-[10deg] rounded-sm bg-gradient-to-br from-[#2f5d50] to-[#1b3022] shadow-md",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[#c9a227]/90"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#c9a227]/90"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public/WishlistPicker.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
function NiceListPortrait({ list, index }) {
    const { giftCount, reservedCount, pct } = progressFor(list);
    const progressLabel = giftCount === 0 ? "No gifts yet" : reservedCount === giftCount ? "All gifts reserved" : `${reservedCount} of ${giftCount} reserved`;
    const href = `/w/${list.slug}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "nice-list-float group relative mx-auto flex w-full max-w-[10rem] flex-col items-center sm:max-w-[13.75rem]",
        style: {
            animationDelay: `${index * 0.35}s`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                href: href,
                className: "relative block w-full outline-none",
                "aria-label": `${list.name}'s wishlist`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "nice-list-frame relative aspect-[4/5] w-full rounded-[999px_999px_42%_42%] p-[4px] sm:p-[6px]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative h-full w-full overflow-hidden rounded-[999px_999px_40%_40%] bg-[#1a1420]",
                            children: [
                                list.profileImageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: list.profileImageUrl,
                                    alt: "",
                                    fill: true,
                                    className: "object-cover object-top transition duration-500 group-hover:scale-[1.04]",
                                    sizes: "(max-width: 640px) 42vw, 220px",
                                    priority: index < 2
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 113,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex h-full w-full items-center justify-center font-display text-4xl text-gold-soft sm:text-5xl",
                                    children: list.name.slice(0, 1).toUpperCase()
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 122,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-hidden": true,
                                    className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,220,120,0.22),transparent_48%)]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 126,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "absolute bottom-2 left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-ok shadow-md sm:bottom-3 sm:h-9 sm:w-9",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                className: "h-3.5 w-3.5 text-white sm:h-5 sm:w-5",
                                strokeWidth: 3,
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/WishlistPicker.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nice-list-plaque relative z-10 -mt-2 w-full rounded-xl px-2 pb-3 pt-3.5 text-center sm:w-[108%] sm:rounded-2xl sm:px-4 sm:pb-4 sm:pt-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
                        side: "left"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
                        side: "right"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-display text-lg leading-tight text-pine-deep sm:text-2xl",
                        children: list.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-[10px] font-semibold text-ink/75 sm:text-xs",
                        children: "On the Nice List"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 px-0.5 sm:mt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-2 overflow-hidden rounded-full bg-[#d9c9a4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)] sm:h-2.5",
                                role: "progressbar",
                                "aria-valuenow": pct,
                                "aria-valuemin": 0,
                                "aria-valuemax": 100,
                                "aria-label": `${list.name}: ${progressLabel}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full rounded-full bg-gradient-to-r from-[#2f5d50] to-[#1f6f54] transition-[width] duration-500",
                                    style: {
                                        width: `${pct}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-[10px] font-semibold leading-snug text-pine-deep/80 sm:mt-1.5 sm:text-xs",
                                children: progressLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: href,
                                className: "nice-list-cta mt-2 inline-flex w-full items-center justify-center rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide text-white sm:mt-3 sm:px-3 sm:py-2 sm:text-sm",
                                children: "View list"
                            }, void 0, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public/WishlistPicker.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
function WishlistPicker({ lists }) {
    const count = lists.length;
    const allNice = count === 0 ? "The Nice List is getting ready…" : count === 1 ? `${lists[0].name} is on the Nice List!` : count === 2 ? "Both Kids Are on the Nice List!" : `All ${count} Kids Are on the Nice List!`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative min-h-screen overflow-hidden text-snow",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: "/images/nice-list-village.webp",
                        alt: "",
                        fill: true,
                        priority: true,
                        className: "object-cover object-[center_35%] scale-105",
                        sizes: "100vw"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,28,0.5)_0%,rgba(12,22,36,0.28)_40%,rgba(10,18,28,0.55)_78%,rgba(14,22,32,0.75)_100%)]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "absolute inset-0 backdrop-blur-[2px] sm:backdrop-blur-[2.5px]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "snowfall",
                "aria-hidden": true,
                children: Array.from({
                    length: 18
                }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            left: `${i * 17 % 100}%`,
                            animationDuration: `${8 + i % 7}s`,
                            animationDelay: `${i % 5 * 0.7}s`,
                            width: `${4 + i % 3}px`,
                            height: `${4 + i % 3}px`,
                            opacity: 0.35 + i % 4 * 0.12
                        }
                    }, i, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 202,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BottomDecor, {}, void 0, false, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center px-4 pb-24 pt-0 sm:px-8 sm:pb-28",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full max-w-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": true,
                                className: "pointer-events-none absolute left-[18%] right-[18%] top-0 z-[1] h-[calc(100%-5rem)] sm:h-[calc(100%-6rem)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-y-0 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#f0d78c] via-[#d4b06a] to-[#8a6a12] shadow-[0_0_8px_rgba(212,176,106,0.35)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 225,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-y-0 right-0 w-[3px] rounded-full bg-gradient-to-b from-[#f0d78c] via-[#d4b06a] to-[#8a6a12] shadow-[0_0_8px_rgba(212,176,106,0.35)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 226,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "animate-fade-up relative z-10 flex items-center justify-center gap-2.5 pt-5 sm:gap-3 sm:pt-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: "/images/branding/wishscouts-mark.svg",
                                        alt: "",
                                        width: 40,
                                        height: 40,
                                        className: "h-9 w-9 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] sm:h-11 sm:w-11",
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 230,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display text-2xl font-semibold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-3xl",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BRAND"].name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 238,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "animate-fade-up relative z-10 mt-5 sm:mt-6",
                                style: {
                                    animationDelay: "80ms"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-hidden": true,
                                        className: "nice-list-snow-cap absolute -top-3 left-[7%] right-[7%] z-20 h-5 rounded-[50%] sm:-top-4 sm:h-7"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 247,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(RibbonBow, {}, void 0, false, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 251,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "nice-list-wood relative overflow-visible rounded-2xl px-5 pb-10 pt-8 text-center sm:rounded-3xl sm:px-10 sm:pb-11 sm:pt-11",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "aria-hidden": true,
                                                className: "pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-[0.28] sm:rounded-3xl",
                                                style: {
                                                    backgroundImage: "repeating-linear-gradient(90deg, transparent 0 11px, rgba(0,0,0,0.08) 11px 12px)"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                                lineNumber: 254,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "aria-hidden": true,
                                                className: "pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#f3e7c0]/25 sm:rounded-3xl"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                                lineNumber: 262,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "nice-list-script relative text-[2.85rem] leading-[1.05] text-[#f4d56a] drop-shadow-[0_2px_0_rgba(90,40,10,0.55),0_0_24px_rgba(244,213,106,0.35)] sm:text-6xl md:text-7xl",
                                                children: "Santa's Nice List"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                                lineNumber: 266,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "absolute bottom-0 left-1/2 z-20 inline-flex max-w-[min(100%,20rem)] -translate-x-1/2 translate-y-1/2 items-center gap-1.5 rounded-full border-2 border-[#d4b06a] bg-[#2f5d50] px-3 py-1.5 text-center text-[11px] font-semibold leading-snug text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-base",
                                                style: {
                                                    animationDelay: "140ms"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "h-4 w-4 shrink-0 text-[#b8f0d0]",
                                                        strokeWidth: 3,
                                                        "aria-hidden": true
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                                        lineNumber: 273,
                                                        columnNumber: 17
                                                    }, this),
                                                    allNice
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                                lineNumber: 269,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                        lineNumber: 253,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 219,
                        columnNumber: 9
                    }, this),
                    count === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "animate-fade-up mt-14 max-w-md rounded-2xl border border-white/20 bg-black/35 px-5 py-8 text-center text-white/85 backdrop-blur-sm",
                        children: "No public wishlists are ready yet. Check back soon."
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        id: "scouts",
                        className: "animate-fade-up mt-12 grid w-full list-none grid-cols-2 justify-items-center gap-x-3 gap-y-6 px-1 sm:mt-14 sm:gap-x-12 sm:gap-y-10 sm:px-0",
                        style: {
                            animationDelay: "200ms"
                        },
                        children: lists.map((list, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "w-full min-w-0 max-w-[13.75rem]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(NiceListPortrait, {
                                    list: list,
                                    index: index
                                }, void 0, false, {
                                    fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                    lineNumber: 292,
                                    columnNumber: 17
                                }, this)
                            }, list.slug, false, {
                                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                                lineNumber: 291,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/WishlistPicker.tsx",
                        lineNumber: 285,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public/WishlistPicker.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/public/WishlistPicker.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/auth/active-wishlist.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACTIVE_WISHLIST_COOKIE",
    ()=>ACTIVE_WISHLIST_COOKIE,
    "activeWishlistCookieOptions",
    ()=>activeWishlistCookieOptions,
    "getActiveWishlistIdFromCookie",
    ()=>getActiveWishlistIdFromCookie
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
;
const ACTIVE_WISHLIST_COOKIE = "ws_active_wishlist";
async function getActiveWishlistIdFromCookie() {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const value = jar.get(ACTIVE_WISHLIST_COOKIE)?.value?.trim();
    return value || null;
}
function activeWishlistCookieOptions(wishlistId) {
    return {
        name: ACTIVE_WISHLIST_COOKIE,
        value: wishlistId,
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        secure: ("TURBOPACK compile-time value", "development") === "production"
    };
}
}),
"[project]/src/lib/constants.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AI_LOADING_MESSAGES",
    ()=>AI_LOADING_MESSAGES,
    "BRAND",
    ()=>BRAND,
    "PRICE_FILTERS",
    ()=>PRICE_FILTERS
]);
const BRAND = {
    name: "WishScouts",
    company: "Agent Right Fit LLC",
    tagline: "AI-powered wishlist & price comparison"
};
const PRICE_FILTERS = [
    {
        id: "all",
        label: "All prices",
        min: null,
        max: null
    },
    {
        id: "under-25",
        label: "Under $25",
        min: null,
        max: 25
    },
    {
        id: "25-50",
        label: "$25 – $50",
        min: 25,
        max: 50
    },
    {
        id: "50-100",
        label: "$50 – $100",
        min: 50,
        max: 100
    },
    {
        id: "100-plus",
        label: "$100+",
        min: 100,
        max: null
    }
];
const AI_LOADING_MESSAGES = [
    "Reading product details…",
    "Checking reputable retailers…",
    "Matching brand, size, and color…",
    "Comparing advertised prices…",
    "Verifying offer links…",
    "Almost done — preparing your review…"
];
}),
"[project]/src/lib/public/load-wishlist.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "listPublishedWishlistSlugs",
    ()=>listPublishedWishlistSlugs,
    "loadWishlistBySlug",
    ()=>loadWishlistBySlug,
    "loadWishlistIndex",
    ()=>loadWishlistIndex
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/wishlist.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/publish.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/services/wishlist.ts [app-rsc] (ecmascript) <locals>");
;
;
;
;
;
const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const PUBLIC_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "data");
async function readJsonIfExists(filePath) {
    try {
        return JSON.parse(await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(filePath, "utf8"));
    } catch  {
        return null;
    }
}
async function loadWishlistBySlugFromFiles(slug) {
    const candidates = [
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "lists", `${slug}.json`),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "lists", `${slug}.json`),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "wishlists", `${slug}.json`),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "wishlists", `${slug}.json`)
    ];
    for (const filePath of candidates){
        const raw = await readJsonIfExists(filePath);
        if (!raw) continue;
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistDocumentSchema"].safeParse(raw);
        if (parsed.success) return parsed.data;
    }
    return null;
}
async function loadWishlistBySlug(slug) {
    try {
        const wishlist = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getWishlistBySlug"])(slug);
        if (wishlist?.isPublic) {
            return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildPublicWishlistDocument"])(wishlist.id);
        }
    } catch (error) {
        console.warn("[loadWishlistBySlug] live storage unavailable:", error);
    }
    return loadWishlistBySlugFromFiles(slug);
}
function reservedFromProducts(products) {
    if (!products?.length) return 0;
    return products.filter((p)=>Boolean(p.reservedByName)).length;
}
async function enrichIndexEntry(entry) {
    if (typeof entry.giftCount === "number" && typeof entry.reservedCount === "number") {
        return entry;
    }
    const full = await loadWishlistBySlugFromFiles(entry.slug);
    return {
        ...entry,
        giftCount: entry.giftCount ?? full?.products?.length ?? 0,
        reservedCount: entry.reservedCount ?? reservedFromProducts(full?.products)
    };
}
async function loadWishlistIndexFromFiles() {
    const candidates = [
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "lists", "index.json"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "lists", "index.json"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "wishlists", "index.json"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "wishlists", "index.json")
    ];
    for (const filePath of candidates){
        const raw = await readJsonIfExists(filePath);
        if (!raw || typeof raw !== "object") continue;
        const doc = raw;
        if (!Array.isArray(doc.lists)) continue;
        return Promise.all(doc.lists.map(enrichIndexEntry));
    }
    for (const dir of [
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "lists"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "lists"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "wishlists"),
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "wishlists")
    ]){
        try {
            const files = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readdir"])(dir);
            const lists = [];
            for (const file of files){
                if (!file.endsWith(".json") || file === "index.json") continue;
                const slug = file.replace(/\.json$/, "");
                const doc = await loadWishlistBySlugFromFiles(slug);
                if (!doc) continue;
                lists.push({
                    slug,
                    name: doc.profile.name,
                    title: doc.config.title,
                    profileImageUrl: doc.profile.profileImageUrl,
                    giftCount: doc.products?.length ?? 0,
                    reservedCount: reservedFromProducts(doc.products)
                });
            }
            if (lists.length > 0) {
                return lists.sort((a, b)=>a.name.localeCompare(b.name));
            }
        } catch  {
        // try next dir
        }
    }
    const legacy = await readJsonIfExists(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "wishlist.json")) ?? await readJsonIfExists(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DIR, "wishlist.json"));
    if (legacy) {
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistDocumentSchema"].safeParse(legacy);
        if (parsed.success) {
            return [
                {
                    slug: "juliet-christmas",
                    name: parsed.data.profile.name,
                    title: parsed.data.config.title,
                    profileImageUrl: parsed.data.profile.profileImageUrl,
                    giftCount: parsed.data.products?.length ?? 0,
                    reservedCount: reservedFromProducts(parsed.data.products)
                }
            ];
        }
    }
    return [];
}
async function loadWishlistIndex() {
    try {
        const entries = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listWishlistsWithProfiles"])();
        const { getRepositories } = await __turbopack_context__.A("[project]/src/lib/repositories/index.ts [app-rsc] (ecmascript, async loader)");
        const items = await getRepositories().wishlistItems.list();
        const countByWishlist = new Map();
        const reservedByWishlist = new Map();
        for (const item of items){
            countByWishlist.set(item.wishlistId, (countByWishlist.get(item.wishlistId) ?? 0) + 1);
            if (item.reservedByName) {
                reservedByWishlist.set(item.wishlistId, (reservedByWishlist.get(item.wishlistId) ?? 0) + 1);
            }
        }
        const lists = entries.filter((entry)=>entry.wishlist.isPublic).map((entry)=>({
                slug: entry.wishlist.slug,
                name: entry.profile?.displayName ?? entry.wishlist.title,
                title: entry.wishlist.title,
                profileImageUrl: entry.profile?.profileImageUrl ?? null,
                giftCount: countByWishlist.get(entry.wishlist.id) ?? 0,
                reservedCount: reservedByWishlist.get(entry.wishlist.id) ?? 0
            })).sort((a, b)=>a.name.localeCompare(b.name));
        if (lists.length > 0) return lists;
    } catch (error) {
        console.warn("[loadWishlistIndex] live storage unavailable:", error);
    }
    return loadWishlistIndexFromFiles();
}
async function listPublishedWishlistSlugs() {
    const index = await loadWishlistIndex();
    return index.map((entry)=>entry.slug);
}
}),
"[project]/src/lib/repositories/index.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getRepositories",
    ()=>getRepositories,
    "getStorageProvider",
    ()=>getStorageProvider,
    "resetRepositoriesForTests",
    ()=>resetRepositoriesForTests
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/json-repository.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/supabase/index.ts [app-rsc] (ecmascript)");
;
;
;
function getStorageProvider() {
    const raw = (process.env.STORAGE_PROVIDER ?? "json").trim().toLowerCase();
    return raw === "supabase" ? "supabase" : "json";
}
let singleton = null;
let singletonProvider = null;
function createJsonRepositories() {
    return {
        profiles: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "profiles",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProfilesCollectionSchema"]
        }),
        wishlists: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "wishlists",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistsCollectionSchema"]
        }),
        wishlistItems: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "wishlistItems",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistItemsCollectionSchema"]
        }),
        products: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "products",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductsCollectionSchema"]
        }),
        productOffers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "productOffers",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductOffersCollectionSchema"]
        }),
        priceHistory: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "priceHistory",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PriceHistoryCollectionSchema"]
        }),
        recommendations: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "recommendations",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RecommendationsCollectionSchema"]
        }),
        categories: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$json$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJsonRepository"])({
            name: "categories",
            schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoriesCollectionSchema"]
        })
    };
}
function getRepositories() {
    const provider = getStorageProvider();
    if (singleton && singletonProvider === provider) return singleton;
    singleton = provider === "supabase" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseRepositories"])() : createJsonRepositories();
    singletonProvider = provider;
    return singleton;
}
function resetRepositoriesForTests() {
    singleton = null;
    singletonProvider = null;
}
}),
"[project]/src/lib/repositories/json-repository.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createJsonRepository",
    ()=>createJsonRepository
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$collection$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage/json-fs/collection-store.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)");
;
;
function createJsonRepository(options) {
    const { name, schema } = options;
    return {
        async list () {
            const doc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$collection$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["readCollectionFile"])(name, schema, []);
            return doc.items;
        },
        async getById (id) {
            const items = await this.list();
            return items.find((item)=>item.id === id) ?? null;
        },
        async upsert (record) {
            const items = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$collection$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateCollectionItems"])(name, schema, (current)=>{
                const index = current.findIndex((item)=>item.id === record.id);
                if (index >= 0) {
                    const next = [
                        ...current
                    ];
                    next[index] = record;
                    return next;
                }
                return [
                    ...current,
                    record
                ];
            });
            const saved = items.find((item)=>item.id === record.id);
            return saved ?? record;
        },
        async delete (id) {
            let removed = false;
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$collection$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateCollectionItems"])(name, schema, (current)=>{
                const next = current.filter((item)=>{
                    if (item.id === id) {
                        removed = true;
                        return false;
                    }
                    return true;
                });
                return next;
            });
            return removed;
        },
        async replaceAll (records) {
            const doc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$collection$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["writeCollectionFile"])(name, schema, {
                schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COLLECTIONS_SCHEMA_VERSION"],
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])(),
                items: records
            });
            return doc.items;
        }
    };
}
}),
"[project]/src/lib/repositories/supabase/index.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSupabaseRepositories",
    ()=>createSupabaseRepositories
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/supabase/table-repository.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$recommendations$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/supabase/recommendations-repository.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/supabase/mappers.ts [app-rsc] (ecmascript)");
;
;
;
function createSupabaseRepositories() {
    return {
        profiles: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "profiles",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profileFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profileToDb"]
        }),
        wishlists: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "wishlists",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["wishlistFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["wishlistToDb"]
        }),
        wishlistItems: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "wishlist_items",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["wishlistItemFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["wishlistItemToDb"]
        }),
        products: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "products",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["productFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["productToDb"]
        }),
        productOffers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "product_offers",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["offerFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["offerToDb"]
        }),
        priceHistory: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "price_history",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["priceHistoryFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["priceHistoryToDb"]
        }),
        recommendations: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$recommendations$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseRecommendationsRepository"])(),
        categories: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$table$2d$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSupabaseTableRepository"])({
            table: "categories",
            fromDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categoryFromDb"],
            toDb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categoryToDb"]
        })
    };
}
}),
"[project]/src/lib/repositories/supabase/mappers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categoryFromDb",
    ()=>categoryFromDb,
    "categoryToDb",
    ()=>categoryToDb,
    "offerFromDb",
    ()=>offerFromDb,
    "offerToDb",
    ()=>offerToDb,
    "priceHistoryFromDb",
    ()=>priceHistoryFromDb,
    "priceHistoryToDb",
    ()=>priceHistoryToDb,
    "productFromDb",
    ()=>productFromDb,
    "productToDb",
    ()=>productToDb,
    "profileFromDb",
    ()=>profileFromDb,
    "profileToDb",
    ()=>profileToDb,
    "recommendationItemFromPayload",
    ()=>recommendationItemFromPayload,
    "recommendationItemToDb",
    ()=>recommendationItemToDb,
    "recommendationRunFromDb",
    ()=>recommendationRunFromDb,
    "recommendationRunToDb",
    ()=>recommendationRunToDb,
    "wishlistFromDb",
    ()=>wishlistFromDb,
    "wishlistItemFromDb",
    ()=>wishlistItemFromDb,
    "wishlistItemToDb",
    ()=>wishlistItemToDb,
    "wishlistToDb",
    ()=>wishlistToDb
]);
function asString(value, fallback = "") {
    return typeof value === "string" ? value : fallback;
}
function asStringOrNull(value) {
    return typeof value === "string" ? value : null;
}
function asNumberOrNull(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
        return Number(value);
    }
    return null;
}
function asBool(value, fallback = false) {
    return typeof value === "boolean" ? value : fallback;
}
function asStringArray(value) {
    return Array.isArray(value) ? value.map(String) : [];
}
/** Supabase returns +00:00 offsets; Zod datetime() requires Z. */ function asIso(value, fallback = new Date(0).toISOString()) {
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return value.toISOString();
    }
    if (typeof value !== "string" || !value.trim()) return fallback;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return fallback;
    return parsed.toISOString();
}
function asIsoOrNull(value) {
    if (value == null || value === "") return null;
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return value.toISOString();
    }
    if (typeof value !== "string") return null;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toISOString();
}
function profileFromDb(row) {
    return {
        id: asString(row.id),
        displayName: asString(row.display_name),
        welcomeMessage: asString(row.welcome_message),
        profileImageUrl: asStringOrNull(row.profile_image_url),
        ageNote: asStringOrNull(row.age_note) ?? undefined,
        ageYears: asNumberOrNull(row.age_years) ?? undefined,
        genderPreference: asString(row.gender_preference, "unspecified"),
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function profileToDb(record) {
    return {
        id: record.id,
        display_name: record.displayName,
        welcome_message: record.welcomeMessage,
        profile_image_url: record.profileImageUrl,
        age_note: record.ageNote ?? null,
        age_years: record.ageYears ?? null,
        gender_preference: record.genderPreference,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function wishlistFromDb(row) {
    return {
        id: asString(row.id),
        profileId: asString(row.profile_id),
        slug: asString(row.slug),
        title: asString(row.title),
        subtitle: asStringOrNull(row.subtitle) ?? undefined,
        shareTitle: asString(row.share_title),
        currency: "USD",
        locale: asString(row.locale, "en-US"),
        defaultSort: asString(row.default_sort, "displayOrder"),
        showDemoBadge: asBool(row.show_demo_badge, true),
        enablePublicAi: asBool(row.enable_public_ai, false),
        isPublic: asBool(row.is_public, true),
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function wishlistToDb(record) {
    return {
        id: record.id,
        profile_id: record.profileId,
        slug: record.slug,
        title: record.title,
        subtitle: record.subtitle ?? null,
        share_title: record.shareTitle,
        currency: record.currency,
        locale: record.locale,
        default_sort: record.defaultSort,
        show_demo_badge: record.showDemoBadge,
        enable_public_ai: record.enablePublicAi,
        is_public: record.isPublic,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function productFromDb(row) {
    return {
        id: asString(row.id),
        name: asString(row.name),
        description: asString(row.description),
        imageUrl: asStringOrNull(row.image_url),
        category: asString(row.category),
        brand: asStringOrNull(row.brand) ?? undefined,
        modelNumber: asStringOrNull(row.model_number) ?? undefined,
        upc: asStringOrNull(row.upc) ?? undefined,
        originalPrice: asNumberOrNull(row.original_price),
        sourceUrl: asStringOrNull(row.source_url) ?? undefined,
        recommendedAgeMin: asNumberOrNull(row.recommended_age_min) ?? undefined,
        recommendedAgeMax: asNumberOrNull(row.recommended_age_max) ?? undefined,
        interests: asStringArray(row.interests),
        isDemo: asBool(row.is_demo, false),
        approved: asBool(row.approved, true),
        lastCheckedAt: asIsoOrNull(row.last_checked_at),
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function productToDb(record) {
    return {
        id: record.id,
        name: record.name,
        description: record.description,
        image_url: record.imageUrl,
        category: record.category,
        brand: record.brand ?? null,
        model_number: record.modelNumber ?? null,
        upc: record.upc ?? null,
        original_price: record.originalPrice,
        source_url: record.sourceUrl ?? null,
        recommended_age_min: record.recommendedAgeMin ?? null,
        recommended_age_max: record.recommendedAgeMax ?? null,
        interests: record.interests,
        is_demo: record.isDemo,
        approved: record.approved,
        last_checked_at: record.lastCheckedAt,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function offerFromDb(row) {
    return {
        id: asString(row.id),
        productId: asString(row.product_id),
        retailer: asString(row.retailer),
        price: asNumberOrNull(row.price),
        shipping: asNumberOrNull(row.shipping),
        currency: "USD",
        url: asString(row.url),
        inStock: typeof row.in_stock === "boolean" ? row.in_stock : null,
        condition: asString(row.condition, "new"),
        matchConfidence: asString(row.match_confidence, "unverified"),
        notes: asStringOrNull(row.notes) ?? undefined,
        isPreferred: asBool(row.is_preferred, false),
        approved: asBool(row.approved, true),
        retrievedAt: asIso(row.retrieved_at),
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function offerToDb(record) {
    return {
        id: record.id,
        product_id: record.productId,
        retailer: record.retailer,
        price: record.price,
        shipping: record.shipping,
        currency: record.currency,
        url: record.url,
        in_stock: record.inStock,
        condition: record.condition,
        match_confidence: record.matchConfidence,
        notes: record.notes ?? null,
        is_preferred: record.isPreferred,
        approved: record.approved,
        retrieved_at: record.retrievedAt,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function wishlistItemFromDb(row) {
    return {
        id: asString(row.id),
        wishlistId: asString(row.wishlist_id),
        productId: asString(row.product_id),
        priority: asString(row.priority, "medium"),
        isTopWish: asBool(row.is_top_wish, false),
        preferredColor: asStringOrNull(row.preferred_color) ?? undefined,
        preferredSize: asStringOrNull(row.preferred_size) ?? undefined,
        preferredVariation: asStringOrNull(row.preferred_variation) ?? undefined,
        displayOrder: asNumberOrNull(row.display_order) ?? 0,
        notes: asStringOrNull(row.notes) ?? undefined,
        reservedByName: asStringOrNull(row.reserved_by_name),
        reservedAt: asIsoOrNull(row.reserved_at),
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function wishlistItemToDb(record) {
    return {
        id: record.id,
        wishlist_id: record.wishlistId,
        product_id: record.productId,
        priority: record.priority,
        is_top_wish: record.isTopWish,
        preferred_color: record.preferredColor ?? null,
        preferred_size: record.preferredSize ?? null,
        preferred_variation: record.preferredVariation ?? null,
        display_order: record.displayOrder,
        notes: record.notes ?? null,
        reserved_by_name: record.reservedByName ?? null,
        reserved_at: record.reservedAt ?? null,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function priceHistoryFromDb(row) {
    return {
        id: asString(row.id),
        productId: asString(row.product_id),
        offerId: asStringOrNull(row.offer_id) ?? undefined,
        retailer: asString(row.retailer),
        price: asNumberOrNull(row.price),
        shipping: asNumberOrNull(row.shipping),
        currency: "USD",
        url: asStringOrNull(row.url) ?? undefined,
        observedAt: asIso(row.observed_at),
        source: asString(row.source, "manual")
    };
}
function priceHistoryToDb(record) {
    return {
        id: record.id,
        product_id: record.productId,
        offer_id: record.offerId ?? null,
        retailer: record.retailer,
        price: record.price,
        shipping: record.shipping,
        currency: record.currency,
        url: record.url ?? null,
        observed_at: record.observedAt,
        source: record.source
    };
}
function categoryFromDb(row) {
    return {
        id: asString(row.id),
        name: asString(row.name),
        description: asStringOrNull(row.description) ?? undefined,
        createdAt: asIso(row.created_at),
        updatedAt: asIso(row.updated_at)
    };
}
function categoryToDb(record) {
    return {
        id: record.id,
        name: record.name,
        description: record.description ?? null,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function recommendationItemFromPayload(row) {
    const payload = row.payload && typeof row.payload === "object" ? row.payload : {};
    return {
        ...payload,
        id: asString(row.id, payload.id),
        status: asString(row.status, payload.status ?? "pending"),
        linkedProductId: asStringOrNull(row.linked_product_id) ?? payload.linkedProductId ?? null
    };
}
function recommendationRunFromDb(run, items) {
    return {
        id: asString(run.id),
        queryHash: asString(run.query_hash),
        query: run.query ?? {},
        items,
        cached: asBool(run.cached, false),
        createdAt: asIso(run.created_at),
        updatedAt: asIso(run.updated_at)
    };
}
function recommendationRunToDb(record) {
    return {
        id: record.id,
        query_hash: record.queryHash,
        query: record.query,
        cached: record.cached,
        created_at: record.createdAt,
        updated_at: record.updatedAt
    };
}
function recommendationItemToDb(runId, item, sortOrder) {
    return {
        id: item.id,
        run_id: runId,
        payload: item,
        status: item.status,
        linked_product_id: item.linkedProductId ?? null,
        sort_order: sortOrder,
        created_at: item.researchTimestamp,
        updated_at: item.researchTimestamp
    };
}
}),
"[project]/src/lib/repositories/supabase/recommendations-repository.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSupabaseRecommendationsRepository",
    ()=>createSupabaseRecommendationsRepository
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase/client.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/supabase/mappers.ts [app-rsc] (ecmascript)");
;
;
function createSupabaseRecommendationsRepository(client) {
    const db = ()=>client ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseAdmin"])();
    async function loadItemsForRuns(runIds) {
        if (runIds.length === 0) return new Map();
        const { data, error } = await db().from("recommendation_items").select("*").in("run_id", runIds).order("sort_order", {
            ascending: true
        });
        if (error) {
            throw new Error(`[supabase:recommendation_items.list] ${error.message}`);
        }
        const map = new Map();
        for (const row of data ?? []){
            const runId = String(row.run_id);
            const item = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recommendationItemFromPayload"])(row);
            const list = map.get(runId) ?? [];
            list.push(item);
            map.set(runId, list);
        }
        return map;
    }
    return {
        async list () {
            const { data, error } = await db().from("recommendation_runs").select("*").order("created_at", {
                ascending: false
            });
            if (error) throw new Error(`[supabase:recommendation_runs.list] ${error.message}`);
            const rows = data ?? [];
            const itemsByRun = await loadItemsForRuns(rows.map((row)=>String(row.id)));
            return rows.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recommendationRunFromDb"])(row, itemsByRun.get(String(row.id)) ?? []));
        },
        async getById (id) {
            const { data, error } = await db().from("recommendation_runs").select("*").eq("id", id).maybeSingle();
            if (error) throw new Error(`[supabase:recommendation_runs.getById] ${error.message}`);
            if (!data) return null;
            const itemsByRun = await loadItemsForRuns([
                id
            ]);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recommendationRunFromDb"])(data, itemsByRun.get(id) ?? []);
        },
        async upsert (record) {
            const { error: runError } = await db().from("recommendation_runs").upsert((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recommendationRunToDb"])(record), {
                onConflict: "id"
            });
            if (runError) {
                throw new Error(`[supabase:recommendation_runs.upsert] ${runError.message}`);
            }
            const uniqueItems = [];
            const seenIds = new Set();
            for (const item of record.items){
                if (seenIds.has(item.id)) continue;
                seenIds.add(item.id);
                uniqueItems.push(item);
            }
            if (uniqueItems.length > 0) {
                const rows = uniqueItems.map((item, index)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$supabase$2f$mappers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recommendationItemToDb"])(record.id, item, index));
                const { error: upsertError } = await db().from("recommendation_items").upsert(rows, {
                    onConflict: "id"
                });
                if (upsertError) {
                    throw new Error(`[supabase:recommendation_items.upsert] ${upsertError.message}`);
                }
            }
            let staleQuery = db().from("recommendation_items").delete().eq("run_id", record.id);
            if (uniqueItems.length > 0) {
                staleQuery = staleQuery.not("id", "in", `(${uniqueItems.map((item)=>item.id).join(",")})`);
            }
            const { error: wipeError } = await staleQuery;
            if (wipeError) {
                throw new Error(`[supabase:recommendation_items.wipe] ${wipeError.message}`);
            }
            return await this.getById(record.id) ?? record;
        },
        async delete (id) {
            const { data, error } = await db().from("recommendation_runs").delete().eq("id", id).select("id");
            if (error) throw new Error(`[supabase:recommendation_runs.delete] ${error.message}`);
            return (data?.length ?? 0) > 0;
        },
        async replaceAll (records) {
            const { error: wipeItems } = await db().from("recommendation_items").delete().neq("id", "00000000-0000-0000-0000-000000000000");
            if (wipeItems) {
                throw new Error(`[supabase:recommendation_items.replaceAll] ${wipeItems.message}`);
            }
            const { error: wipeRuns } = await db().from("recommendation_runs").delete().neq("id", "00000000-0000-0000-0000-000000000000");
            if (wipeRuns) {
                throw new Error(`[supabase:recommendation_runs.replaceAll] ${wipeRuns.message}`);
            }
            for (const record of records){
                await this.upsert(record);
            }
            return this.list();
        }
    };
}
}),
"[project]/src/lib/repositories/supabase/table-repository.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSupabaseTableRepository",
    ()=>createSupabaseTableRepository
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase/client.ts [app-rsc] (ecmascript)");
;
function createSupabaseTableRepository(options) {
    const client = ()=>options.client ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseAdmin"])();
    return {
        async list () {
            const { data, error } = await client().from(options.table).select("*");
            if (error) throw new Error(`[supabase:${options.table}.list] ${error.message}`);
            return (data ?? []).map((row)=>options.fromDb(row));
        },
        async getById (id) {
            const { data, error } = await client().from(options.table).select("*").eq("id", id).maybeSingle();
            if (error) throw new Error(`[supabase:${options.table}.getById] ${error.message}`);
            return data ? options.fromDb(data) : null;
        },
        async upsert (record) {
            const { data, error } = await client().from(options.table).upsert(options.toDb(record), {
                onConflict: "id"
            }).select("*").single();
            if (error) throw new Error(`[supabase:${options.table}.upsert] ${error.message}`);
            return options.fromDb(data);
        },
        async delete (id) {
            const { data, error } = await client().from(options.table).delete().eq("id", id).select("id");
            if (error) throw new Error(`[supabase:${options.table}.delete] ${error.message}`);
            return (data?.length ?? 0) > 0;
        },
        async replaceAll (records) {
            const { error: wipeError } = await client().from(options.table).delete().neq("id", "00000000-0000-0000-0000-000000000000");
            if (wipeError) {
                throw new Error(`[supabase:${options.table}.replaceAll.wipe] ${wipeError.message}`);
            }
            if (records.length === 0) return [];
            const { data, error } = await client().from(options.table).insert(records.map(options.toDb)).select("*");
            if (error) throw new Error(`[supabase:${options.table}.replaceAll.insert] ${error.message}`);
            return (data ?? []).map((row)=>options.fromDb(row));
        }
    };
}
}),
"[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLLECTIONS_SCHEMA_VERSION",
    ()=>COLLECTIONS_SCHEMA_VERSION,
    "CatalogProductSchema",
    ()=>CatalogProductSchema,
    "CategoriesCollectionSchema",
    ()=>CategoriesCollectionSchema,
    "CategoryRecordSchema",
    ()=>CategoryRecordSchema,
    "DISCOVERY_BATCH_SIZE",
    ()=>DISCOVERY_BATCH_SIZE,
    "DISCOVERY_INITIAL_SIZE",
    ()=>DISCOVERY_INITIAL_SIZE,
    "DISCOVERY_PAGE_SIZE",
    ()=>DISCOVERY_PAGE_SIZE,
    "DiscoveryQuerySchema",
    ()=>DiscoveryQuerySchema,
    "PopularityEvidenceSchema",
    ()=>PopularityEvidenceSchema,
    "PriceHistoryCollectionSchema",
    ()=>PriceHistoryCollectionSchema,
    "PriceHistoryRecordSchema",
    ()=>PriceHistoryRecordSchema,
    "ProductOfferRecordSchema",
    ()=>ProductOfferRecordSchema,
    "ProductOffersCollectionSchema",
    ()=>ProductOffersCollectionSchema,
    "ProductsCollectionSchema",
    ()=>ProductsCollectionSchema,
    "ProfileRecordSchema",
    ()=>ProfileRecordSchema,
    "ProfilesCollectionSchema",
    ()=>ProfilesCollectionSchema,
    "RecommendationItemSchema",
    ()=>RecommendationItemSchema,
    "RecommendationRunSchema",
    ()=>RecommendationRunSchema,
    "RecommendationsCollectionSchema",
    ()=>RecommendationsCollectionSchema,
    "UuidSchema",
    ()=>UuidSchema,
    "WishlistItemRecordSchema",
    ()=>WishlistItemRecordSchema,
    "WishlistItemsCollectionSchema",
    ()=>WishlistItemsCollectionSchema,
    "WishlistRecordSchema",
    ()=>WishlistRecordSchema,
    "WishlistsCollectionSchema",
    ()=>WishlistsCollectionSchema,
    "newId",
    ()=>newId,
    "nowIso",
    ()=>nowIso
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .literal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .array>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/wishlist.ts [app-rsc] (ecmascript)");
;
;
const COLLECTIONS_SCHEMA_VERSION = 1;
const UuidSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().uuid();
function newId() {
    return crypto.randomUUID();
}
function nowIso() {
    return new Date().toISOString();
}
const CollectionMeta = {
    schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(COLLECTIONS_SCHEMA_VERSION),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
};
const ProfileRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    displayName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(80),
    welcomeMessage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500).default(""),
    profileImageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().default(null),
    ageNote: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(80).nullable().optional(),
    ageYears: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    genderPreference: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "girl",
        "boy",
        "unisex",
        "unspecified"
    ]).default("unspecified"),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const WishlistRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    profileId: UuidSchema,
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(80),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    subtitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    shareTitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal("USD").default("USD"),
    locale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("en-US"),
    defaultSort: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "priority",
        "price-asc",
        "price-desc",
        "name",
        "displayOrder"
    ]).default("displayOrder"),
    showDemoBadge: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true),
    enablePublicAi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    isPublic: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const CatalogProductSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(200),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(2000).default(""),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().default(null),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategorySchema"],
    brand: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    modelNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    upc: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    originalPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().default(null),
    sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable().optional(),
    recommendedAgeMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().nullable().optional(),
    recommendedAgeMax: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().nullable().optional(),
    interests: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    isDemo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    approved: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true),
    lastCheckedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime().nullable().default(null),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const ProductOfferRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    productId: UuidSchema,
    retailer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    shipping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().default(null),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal("USD").default("USD"),
    url: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url(),
    inStock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().nullable().default(null),
    condition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "new",
        "used",
        "refurbished",
        "unknown"
    ]).default("new"),
    matchConfidence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "high",
        "medium",
        "low",
        "unverified"
    ]).default("unverified"),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    isPreferred: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    approved: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true),
    retrievedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const WishlistItemRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    wishlistId: UuidSchema,
    productId: UuidSchema,
    priority: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PrioritySchema"].default("medium"),
    isTopWish: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    preferredColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredVariation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    displayOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().default(0),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    reservedByName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(80).nullable().default(null),
    reservedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime().nullable().default(null),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const PriceHistoryRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    productId: UuidSchema,
    offerId: UuidSchema.nullable().optional(),
    retailer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    shipping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().default(null),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal("USD").default("USD"),
    url: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable().optional(),
    observedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    source: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "manual",
        "ai-refresh",
        "discovery",
        "import",
        "live-ping"
    ]).default("manual")
});
const PopularityEvidenceSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "bestseller",
        "gift_guide",
        "trending",
        "review_volume",
        "other"
    ]),
    summary: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
    sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable(),
    verified: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false)
});
const RecommendationItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    brand: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    model: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategorySchema"].nullable(),
    recommendedAgeMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().nullable(),
    recommendedAgeMax: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().nullable(),
    interests: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    advertisedPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    retailer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    productUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable(),
    sourceUrls: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url()).default([]),
    recommendationReason: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
    researchTimestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    popularityEvidence: PopularityEvidenceSchema.nullable(),
    suggestionKind: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "evidence_backed",
        "ai_suggestion"
    ]),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "pending",
        "approved",
        "rejected",
        "added"
    ]).default("pending"),
    linkedProductId: UuidSchema.nullable().optional()
});
const DiscoveryQuerySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ageMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative(),
    ageMax: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative(),
    genderPreference: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "girl",
        "boy",
        "unisex",
        "unspecified"
    ]).default("unspecified"),
    interests: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("US"),
    occasion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("Christmas"),
    minBudget: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().default(null),
    maxBudget: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().default(null),
    /** US kids shoe size, e.g. "1Y", "2", "13C" — used when searching shoes */ shoeSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(20).nullable().default(null),
    /** Clothing size, e.g. "7/8", "S", "M", "10" — used when searching clothes */ clothingSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(20).nullable().default(null),
    categories: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategorySchema"]).default([]),
    preferredRetailers: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    retailerCategoryUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable().default(null),
    /** Target page size for generate/load-more — feed itself has no hard cap */ count: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(1).max(40).default(20)
});
const DISCOVERY_INITIAL_SIZE = 20;
const DISCOVERY_PAGE_SIZE = 12;
const DISCOVERY_BATCH_SIZE = 6;
const RecommendationRunSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    queryHash: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    query: DiscoveryQuerySchema,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(RecommendationItemSchema).default([]),
    cached: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const CategoryRecordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: UuidSchema,
    name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategorySchema"],
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const ProfilesCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(ProfileRecordSchema)
});
const WishlistsCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(WishlistRecordSchema)
});
const WishlistItemsCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(WishlistItemRecordSchema)
});
const ProductsCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(CatalogProductSchema)
});
const ProductOffersCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(ProductOfferRecordSchema)
});
const PriceHistoryCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(PriceHistoryRecordSchema)
});
const RecommendationsCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(RecommendationRunSchema)
});
const CategoriesCollectionSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    ...CollectionMeta,
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(CategoryRecordSchema)
});
}),
"[project]/src/lib/schemas/wishlist.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AiProductDraftSchema",
    ()=>AiProductDraftSchema,
    "CategorySchema",
    ()=>CategorySchema,
    "DisplaySettingsSchema",
    ()=>DisplaySettingsSchema,
    "ManualProductInputSchema",
    ()=>ManualProductInputSchema,
    "PrioritySchema",
    ()=>PrioritySchema,
    "ProductSchema",
    ()=>ProductSchema,
    "ProfileSchema",
    ()=>ProfileSchema,
    "RetailerOfferSchema",
    ()=>RetailerOfferSchema,
    "SCHEMA_VERSION",
    ()=>SCHEMA_VERSION,
    "WishlistConfigSchema",
    ()=>WishlistConfigSchema,
    "WishlistDocumentSchema",
    ()=>WishlistDocumentSchema,
    "lowestOfferPrice",
    ()=>lowestOfferPrice,
    "potentialSavings",
    ()=>potentialSavings,
    "preferredOffer",
    ()=>preferredOffer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .literal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .array>");
;
const SCHEMA_VERSION = 1;
const PrioritySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
    "top",
    "high",
    "medium",
    "low"
]);
const CategorySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
    "Toys",
    "Games",
    "Books",
    "Arts & Crafts",
    "Electronics",
    "Clothing",
    "Shoes",
    "Sports & Outdoors",
    "Music",
    "Experiences",
    "Other"
]);
const RetailerOfferSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    retailer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    shipping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal("USD").default("USD"),
    url: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url(),
    inStock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().nullable(),
    condition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "new",
        "used",
        "refurbished",
        "unknown"
    ]).default("new"),
    matchConfidence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "high",
        "medium",
        "low",
        "unverified"
    ]).default("unverified"),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    retrievedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    isPreferred: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false)
});
const ProductSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(200),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(1000).default(""),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    category: CategorySchema,
    priority: PrioritySchema.default("medium"),
    isTopWish: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    preferredColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredVariation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    brand: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    modelNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    upc: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    originalPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    displayOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().default(0),
    sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable().optional(),
    offers: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(RetailerOfferSchema).default([]),
    lastCheckedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime().nullable(),
    isDemo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    /** Soft gift reservation — public visitors can claim with their name */ reservedByName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(80).nullable().default(null),
    reservedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime().nullable().default(null),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const ProfileSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(80),
    welcomeMessage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500),
    profileImageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    ageNote: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(80).nullable().optional()
});
const DisplaySettingsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    defaultSort: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "priority",
        "price-asc",
        "price-desc",
        "name",
        "displayOrder"
    ]).default("displayOrder"),
    showDemoBadge: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true),
    enablePublicAi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false)
});
const WishlistConfigSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    subtitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    shareTitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal("USD").default("USD"),
    locale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().default("en-US")
});
const WishlistDocumentSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(SCHEMA_VERSION),
    config: WishlistConfigSchema,
    profile: ProfileSchema,
    display: DisplaySettingsSchema,
    products: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(ProductSchema),
    lastUpdatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().datetime()
});
const AiProductDraftSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    brand: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    modelNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    upc: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    category: CategorySchema.nullable(),
    preferredColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    preferredSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    preferredVariation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    originalPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
    offers: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        retailer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
        shipping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable(),
        url: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable(),
        inStock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().nullable(),
        condition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
            "new",
            "used",
            "refurbished",
            "unknown"
        ]).default("new"),
        matchConfidence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
            "high",
            "medium",
            "low",
            "unverified"
        ]).default("unverified"),
        notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional()
    })).default([]),
    warnings: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    variantMismatchRisk: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false)
});
const ManualProductInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(200),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(1000).optional().default(""),
    imageUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    category: CategorySchema,
    priority: PrioritySchema.optional().default("medium"),
    isTopWish: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    preferredColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    preferredVariation: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    brand: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    modelNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    upc: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    originalPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative().nullable().optional(),
    sourceUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().url().nullable().optional(),
    displayOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nonnegative().optional()
});
function lowestOfferPrice(product) {
    const prices = product.offers.filter((o)=>o.price != null && o.condition === "new").map((o)=>(o.price ?? 0) + (o.shipping ?? 0));
    if (prices.length === 0) return null;
    return Math.min(...prices);
}
function potentialSavings(product) {
    const low = lowestOfferPrice(product);
    if (product.originalPrice == null || low == null) return null;
    const savings = product.originalPrice - low;
    return savings > 0 ? Math.round(savings * 100) / 100 : null;
}
function preferredOffer(product) {
    const preferred = product.offers.find((o)=>o.isPreferred);
    if (preferred) return preferred;
    const sorted = [
        ...product.offers
    ].filter((o)=>o.price != null).sort((a, b)=>(a.price ?? Infinity) - (b.price ?? Infinity));
    return sorted[0] ?? product.offers[0] ?? null;
}
}),
"[project]/src/lib/services/publish.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildPublicWishlistDocument",
    ()=>buildPublicWishlistDocument,
    "publishAllPublicWishlists",
    ()=>publishAllPublicWishlists,
    "publishPrimaryWishlist",
    ()=>publishPrimaryWishlist,
    "publishWishlistSnapshot",
    ()=>publishWishlistSnapshot
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/wishlist.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage/atomic-write.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
const PUBLIC_DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "data");
const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const PUBLIC_WISHLIST_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DATA_DIR, "wishlist.json");
const LEGACY_WISHLIST_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "wishlist.json");
// Use `lists/` (not `wishlists/`) so a root-owned leftover folder cannot block publishes.
const PUBLIC_WISHLISTS_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_DATA_DIR, "lists");
const DATA_WISHLISTS_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "lists");
const PUBLIC_INDEX_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_WISHLISTS_DIR, "index.json");
const DATA_INDEX_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_WISHLISTS_DIR, "index.json");
function slugPaths(slug) {
    return {
        publicPath: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(PUBLIC_WISHLISTS_DIR, `${slug}.json`),
        dataPath: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_WISHLISTS_DIR, `${slug}.json`)
    };
}
async function buildPublicWishlistDocument(wishlistId) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const wishlist = await repos.wishlists.getById(wishlistId);
    if (!wishlist) {
        throw new Error(`Wishlist not found: ${wishlistId}`);
    }
    if (!wishlist.isPublic) {
        throw new Error("Wishlist is not marked public");
    }
    const profile = await repos.profiles.getById(wishlist.profileId);
    if (!profile) {
        throw new Error(`Profile not found for wishlist ${wishlistId}`);
    }
    const items = (await repos.wishlistItems.list()).filter((item)=>item.wishlistId === wishlistId).sort((a, b)=>a.displayOrder - b.displayOrder);
    const products = await repos.products.list();
    const productMap = new Map(products.map((p)=>[
            p.id,
            p
        ]));
    const offers = await repos.productOffers.list();
    const publicProducts = [];
    for (const item of items){
        const product = productMap.get(item.productId);
        if (!product || !product.approved) continue;
        const productOffers = offers.filter((o)=>o.productId === product.id && o.approved).map((o)=>({
                id: o.id,
                retailer: o.retailer,
                price: o.price,
                shipping: o.shipping,
                currency: "USD",
                url: o.url,
                inStock: o.inStock,
                condition: o.condition,
                matchConfidence: o.matchConfidence,
                notes: o.notes ?? null,
                retrievedAt: o.retrievedAt,
                isPreferred: o.isPreferred
            }));
        publicProducts.push({
            id: product.id,
            name: product.name,
            description: product.description,
            imageUrl: product.imageUrl,
            category: product.category,
            priority: item.priority,
            isTopWish: item.isTopWish,
            preferredColor: item.preferredColor ?? null,
            preferredSize: item.preferredSize ?? null,
            preferredVariation: item.preferredVariation ?? null,
            brand: product.brand ?? null,
            modelNumber: product.modelNumber ?? null,
            upc: product.upc ?? null,
            originalPrice: product.originalPrice,
            displayOrder: item.displayOrder,
            sourceUrl: product.sourceUrl ?? null,
            offers: productOffers,
            lastCheckedAt: product.lastCheckedAt,
            isDemo: product.isDemo,
            reservedByName: item.reservedByName ?? null,
            reservedAt: item.reservedAt ?? null,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WishlistDocumentSchema"].parse({
        schemaVersion: 1,
        config: {
            title: wishlist.title,
            subtitle: wishlist.subtitle ?? null,
            shareTitle: wishlist.shareTitle,
            currency: "USD",
            locale: wishlist.locale
        },
        profile: {
            name: profile.displayName,
            welcomeMessage: profile.welcomeMessage,
            profileImageUrl: profile.profileImageUrl,
            ageNote: profile.ageNote ?? null
        },
        display: {
            defaultSort: wishlist.defaultSort,
            showDemoBadge: wishlist.showDemoBadge,
            enablePublicAi: false
        },
        products: publicProducts,
        lastUpdatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
    });
}
async function writeWishlistIndex() {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const wishlists = (await repos.wishlists.list()).filter((w)=>w.isPublic);
    const profiles = await repos.profiles.list();
    const profileMap = new Map(profiles.map((p)=>[
            p.id,
            p
        ]));
    const items = await repos.wishlistItems.list();
    const countByWishlist = new Map();
    const reservedByWishlist = new Map();
    for (const item of items){
        countByWishlist.set(item.wishlistId, (countByWishlist.get(item.wishlistId) ?? 0) + 1);
        if (item.reservedByName) {
            reservedByWishlist.set(item.wishlistId, (reservedByWishlist.get(item.wishlistId) ?? 0) + 1);
        }
    }
    const lists = wishlists.map((w)=>{
        const profile = profileMap.get(w.profileId);
        return {
            slug: w.slug,
            name: profile?.displayName ?? w.title,
            title: w.title,
            profileImageUrl: profile?.profileImageUrl ?? null,
            giftCount: countByWishlist.get(w.id) ?? 0,
            reservedCount: reservedByWishlist.get(w.id) ?? 0
        };
    }).sort((a, b)=>a.name.localeCompare(b.name));
    const doc = {
        lists,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
    };
    const payload = `${JSON.stringify(doc, null, 2)}\n`;
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(PUBLIC_WISHLISTS_DIR, {
        recursive: true
    });
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(DATA_WISHLISTS_DIR, {
        recursive: true
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(PUBLIC_INDEX_PATH, payload);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(DATA_INDEX_PATH, payload);
    return doc;
}
function isPrimarySlug(slug, allSlugs) {
    if (slug === "juliet-christmas") return true;
    return allSlugs[0] === slug && !allSlugs.includes("juliet-christmas");
}
async function writeSnapshotBestEffort(filePath, payload) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath), {
            recursive: true
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(filePath, payload);
    } catch (error) {
        // Vercel serverless filesystem is read-only outside /tmp — DB remains source of truth.
        console.warn(`[publish] skipped file write ${filePath}:`, error instanceof Error ? error.message : error);
    }
}
async function publishWishlistSnapshot(wishlistId) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const wishlist = await repos.wishlists.getById(wishlistId);
    if (!wishlist) throw new Error(`Wishlist not found: ${wishlistId}`);
    const doc = await buildPublicWishlistDocument(wishlistId);
    const payload = `${JSON.stringify(doc, null, 2)}\n`;
    const { publicPath, dataPath } = slugPaths(wishlist.slug);
    await writeSnapshotBestEffort(publicPath, payload);
    await writeSnapshotBestEffort(dataPath, payload);
    const allPublic = (await repos.wishlists.list()).filter((w)=>w.isPublic).map((w)=>w.slug);
    if (isPrimarySlug(wishlist.slug, allPublic)) {
        await writeSnapshotBestEffort(PUBLIC_WISHLIST_PATH, payload);
        await writeSnapshotBestEffort(LEGACY_WISHLIST_PATH, payload);
    }
    try {
        await writeWishlistIndex();
    } catch (error) {
        console.warn("[publish] skipped wishlist index write:", error instanceof Error ? error.message : error);
    }
    return doc;
}
async function publishAllPublicWishlists() {
    const wishlists = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])().wishlists.list()).filter((w)=>w.isPublic);
    const docs = [];
    for (const wishlist of wishlists){
        docs.push(await publishWishlistSnapshot(wishlist.id));
    }
    if (docs.length === 0) {
        await writeWishlistIndex();
    }
    return docs;
}
async function publishPrimaryWishlist() {
    const wishlists = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])().wishlists.list();
    const primary = wishlists.find((w)=>w.slug === "juliet-christmas") ?? wishlists[0] ?? null;
    if (!primary) return null;
    return publishWishlistSnapshot(primary.id);
}
}),
"[project]/src/lib/services/wishlist.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addProductToWishlist",
    ()=>addProductToWishlist,
    "createPersonWishlist",
    ()=>createPersonWishlist,
    "getPrimaryWishlist",
    ()=>getPrimaryWishlist,
    "getWishlistById",
    ()=>getWishlistById,
    "getWishlistBySlug",
    ()=>getWishlistBySlug,
    "listWishlistViews",
    ()=>listWishlistViews,
    "listWishlistsWithProfiles",
    ()=>listWishlistsWithProfiles,
    "releaseGift",
    ()=>releaseGift,
    "removeWishlistItem",
    ()=>removeWishlistItem,
    "reorderWishlistItems",
    ()=>reorderWishlistItems,
    "requireWishlist",
    ()=>requireWishlist,
    "reserveGift",
    ()=>reserveGift,
    "resolveActiveWishlist",
    ()=>resolveActiveWishlist,
    "updateWishlistItem",
    ()=>updateWishlistItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/repositories/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$active$2d$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/active-wishlist.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/publish.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$url$2f$slugify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/url/slugify.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
async function getPrimaryWishlist() {
    const wishlists = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])().wishlists.list();
    const primary = wishlists.find((w)=>w.slug === "juliet-christmas") ?? wishlists[0];
    if (!primary) {
        throw new Error("No wishlist found. Run migration first.");
    }
    return primary;
}
async function getWishlistById(wishlistId) {
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])().wishlists.getById(wishlistId) ?? null;
}
async function getWishlistBySlug(slug) {
    const wishlists = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])().wishlists.list();
    return wishlists.find((w)=>w.slug === slug) ?? null;
}
async function requireWishlist(wishlistId) {
    const wishlist = await getWishlistById(wishlistId);
    if (!wishlist) throw new Error("Wishlist not found");
    return wishlist;
}
async function listWishlistsWithProfiles() {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const wishlists = await repos.wishlists.list();
    const profiles = await repos.profiles.list();
    const profileMap = new Map(profiles.map((p)=>[
            p.id,
            p
        ]));
    return wishlists.map((wishlist)=>({
            wishlist,
            profile: profileMap.get(wishlist.profileId) ?? null
        })).sort((a, b)=>{
        const an = a.profile?.displayName ?? a.wishlist.title;
        const bn = b.profile?.displayName ?? b.wishlist.title;
        return an.localeCompare(bn);
    });
}
async function resolveActiveWishlist(wishlistId) {
    if (wishlistId) {
        const explicit = await getWishlistById(wishlistId);
        if (explicit) return explicit;
    }
    const fromCookie = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$active$2d$wishlist$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getActiveWishlistIdFromCookie"])();
    if (fromCookie) {
        const cookieList = await getWishlistById(fromCookie);
        if (cookieList) return cookieList;
    }
    return getPrimaryWishlist();
}
async function createPersonWishlist(params) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const stamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])();
    const displayName = params.displayName.trim();
    if (!displayName) throw new Error("Display name is required");
    const existing = await repos.wishlists.list();
    let slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$url$2f$slugify$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugifyPersonName"])(params.slug?.trim() || displayName);
    const used = new Set(existing.map((w)=>w.slug));
    if (used.has(slug)) {
        let i = 2;
        while(used.has(`${slug}-${i}`))i += 1;
        slug = `${slug}-${i}`;
    }
    const title = (params.title?.trim() || `${displayName}'s Wishlist`).slice(0, 120);
    const profile = {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        displayName,
        welcomeMessage: params.welcomeMessage?.trim() || `Welcome to ${displayName}'s wishlist! Pick a gift and reserve it so others know it's claimed.`,
        profileImageUrl: params.profileImageUrl ?? null,
        ageNote: params.ageNote ?? null,
        ageYears: params.ageYears ?? null,
        genderPreference: params.genderPreference ?? "unspecified",
        createdAt: stamp,
        updatedAt: stamp
    };
    const wishlist = {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        profileId: profile.id,
        slug,
        title,
        subtitle: params.subtitle ?? null,
        shareTitle: `${title} — WishScouts`,
        currency: "USD",
        locale: "en-US",
        defaultSort: "displayOrder",
        showDemoBadge: false,
        enablePublicAi: false,
        isPublic: true,
        createdAt: stamp,
        updatedAt: stamp
    };
    await repos.profiles.upsert(profile);
    await repos.wishlists.upsert(wishlist);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(wishlist.id);
    return {
        wishlist,
        profile
    };
}
async function listWishlistViews(wishlistId) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const items = (await repos.wishlistItems.list()).filter((i)=>i.wishlistId === wishlistId).sort((a, b)=>a.displayOrder - b.displayOrder);
    const products = await repos.products.list();
    const offers = await repos.productOffers.list();
    const productMap = new Map(products.map((p)=>[
            p.id,
            p
        ]));
    return items.map((item)=>{
        const product = productMap.get(item.productId);
        if (!product) return null;
        return {
            item,
            product,
            offers: offers.filter((o)=>o.productId === product.id)
        };
    }).filter(Boolean);
}
async function addProductToWishlist(params) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const stamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])();
    const product = {
        ...params.product,
        updatedAt: stamp
    };
    await repos.products.upsert(product);
    for (const offer of params.offers ?? []){
        await repos.productOffers.upsert({
            ...offer,
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            productId: product.id,
            createdAt: stamp,
            updatedAt: stamp
        });
    }
    const existing = (await repos.wishlistItems.list()).filter((i)=>i.wishlistId === params.wishlistId);
    const already = existing.find((i)=>i.productId === product.id);
    if (already) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(params.wishlistId);
        const offers = (await repos.productOffers.list()).filter((o)=>o.productId === product.id);
        return {
            item: already,
            product,
            offers
        };
    }
    const item = {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        wishlistId: params.wishlistId,
        productId: product.id,
        priority: params.priority ?? "medium",
        isTopWish: params.isTopWish ?? false,
        preferredColor: params.preferredColor ?? null,
        preferredSize: params.preferredSize ?? null,
        preferredVariation: params.preferredVariation ?? null,
        displayOrder: existing.length,
        notes: null,
        reservedByName: null,
        reservedAt: null,
        createdAt: stamp,
        updatedAt: stamp
    };
    await repos.wishlistItems.upsert(item);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(params.wishlistId);
    const offers = (await repos.productOffers.list()).filter((o)=>o.productId === product.id);
    return {
        item,
        product,
        offers
    };
}
async function updateWishlistItem(itemId, patch) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const current = await repos.wishlistItems.getById(itemId);
    if (!current) throw new Error("Wishlist item not found");
    const next = {
        ...current,
        ...patch,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
    };
    await repos.wishlistItems.upsert(next);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(current.wishlistId);
    return next;
}
async function removeWishlistItem(itemId) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const current = await repos.wishlistItems.getById(itemId);
    if (!current) return;
    await repos.wishlistItems.delete(itemId);
    const remaining = (await repos.wishlistItems.list()).filter((i)=>i.wishlistId === current.wishlistId).sort((a, b)=>a.displayOrder - b.displayOrder);
    for (const [index, item] of remaining.entries()){
        if (item.displayOrder !== index) {
            await repos.wishlistItems.upsert({
                ...item,
                displayOrder: index,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
            });
        }
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(current.wishlistId);
}
async function reorderWishlistItems(wishlistId, orderedItemIds) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const items = await repos.wishlistItems.list();
    const map = new Map(items.filter((i)=>i.wishlistId === wishlistId).map((i)=>[
            i.id,
            i
        ]));
    for (const [index, id] of orderedItemIds.entries()){
        const item = map.get(id);
        if (!item) continue;
        await repos.wishlistItems.upsert({
            ...item,
            displayOrder: index,
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
        });
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(wishlistId);
}
async function reserveGift(params) {
    const name = params.name.trim();
    if (name.length < 1 || name.length > 80) {
        throw new Error("Please enter a name (1–80 characters).");
    }
    let wishlist = null;
    if (params.wishlistId) {
        wishlist = await getWishlistById(params.wishlistId);
    } else if (params.slug) {
        wishlist = await getWishlistBySlug(params.slug);
    }
    if (!wishlist) {
        throw new Error("Wishlist not found.");
    }
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const item = (await repos.wishlistItems.list()).find((row)=>row.wishlistId === wishlist.id && row.productId === params.productId);
    if (!item) throw new Error("Gift not found on this wishlist.");
    if (item.reservedByName && item.reservedByName.toLowerCase() !== name.toLowerCase()) {
        throw new Error(`Already reserved by ${item.reservedByName}.`);
    }
    const stamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])();
    const next = {
        ...item,
        reservedByName: name,
        reservedAt: item.reservedAt ?? stamp,
        updatedAt: stamp
    };
    await repos.wishlistItems.upsert(next);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(wishlist.id);
    return {
        productId: params.productId,
        reservedByName: next.reservedByName ?? null,
        reservedAt: next.reservedAt ?? null
    };
}
async function releaseGift(params) {
    const repos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$repositories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRepositories"])();
    const item = (await repos.wishlistItems.list()).find((row)=>{
        if (params.itemId) return row.id === params.itemId;
        if (params.productId) {
            if (params.wishlistId) {
                return row.wishlistId === params.wishlistId && row.productId === params.productId;
            }
            return row.productId === params.productId;
        }
        return false;
    });
    if (!item) throw new Error("Gift not found on this wishlist.");
    if (!item.reservedByName) {
        return {
            productId: item.productId,
            reservedByName: null,
            reservedAt: null
        };
    }
    const next = {
        ...item,
        reservedByName: null,
        reservedAt: null,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])()
    };
    await repos.wishlistItems.upsert(next);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$publish$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publishWishlistSnapshot"])(item.wishlistId);
    return {
        productId: item.productId,
        reservedByName: null,
        reservedAt: null
    };
}
}),
"[project]/src/lib/storage/atomic-write.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "atomicWriteFile",
    ()=>atomicWriteFile
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
;
;
async function atomicWriteFile(filePath, contents) {
    const dir = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath);
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(dir, {
        recursive: true
    });
    const tempName = `.${__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].basename(filePath)}.${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(8).toString("hex")}.tmp`;
    const tempPath = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(dir, tempName);
    try {
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["writeFile"])(tempPath, contents, {
            encoding: "utf8"
        });
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["rename"])(tempPath, filePath);
    } catch (error) {
        try {
            const { unlink } = await __turbopack_context__.A("[externals]/node:fs/promises [external] (node:fs/promises, cjs, async loader)");
            await unlink(tempPath);
        } catch  {
        // ignore cleanup failure
        }
        throw error;
    }
}
}),
"[project]/src/lib/storage/json-fs/collection-store.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "readCollectionFile",
    ()=>readCollectionFile,
    "updateCollectionItems",
    ()=>updateCollectionItems,
    "writeCollectionFile",
    ()=>writeCollectionFile
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage/atomic-write.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$locks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage/json-fs/locks.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage/json-fs/paths.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas/collections.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
async function exists(filePath) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["access"])(filePath);
        return true;
    } catch  {
        return false;
    }
}
async function readCollectionFile(name, schema, emptyItems) {
    const filePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["collectionPath"])(name);
    await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath), {
        recursive: true
    });
    if (!await exists(filePath)) {
        const empty = {
            schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COLLECTIONS_SCHEMA_VERSION"],
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])(),
            items: emptyItems
        };
        const validated = schema.parse(empty);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(filePath, `${JSON.stringify(validated, null, 2)}\n`);
        return validated;
    }
    const raw = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(filePath, "utf8");
    return schema.parse(JSON.parse(raw));
}
async function writeCollectionFile(name, schema, doc) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$locks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withCollectionLock"])(name, async ()=>{
        const validated = schema.parse({
            schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COLLECTIONS_SCHEMA_VERSION"],
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])(),
            items: doc.items
        });
        const filePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["collectionPath"])(name);
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath), {
            recursive: true
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(filePath, `${JSON.stringify(validated, null, 2)}\n`);
        return validated;
    });
}
async function updateCollectionItems(name, schema, updater) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$locks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withCollectionLock"])(name, async ()=>{
        const filePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$json$2d$fs$2f$paths$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["collectionPath"])(name);
        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["mkdir"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(filePath), {
            recursive: true
        });
        let currentItems = [];
        if (await exists(filePath)) {
            const raw = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["readFile"])(filePath, "utf8");
            const parsed = schema.parse(JSON.parse(raw));
            currentItems = parsed.items;
        }
        const nextItems = updater(currentItems);
        const validated = schema.parse({
            schemaVersion: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COLLECTIONS_SCHEMA_VERSION"],
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2f$collections$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nowIso"])(),
            items: nextItems
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2f$atomic$2d$write$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atomicWriteFile"])(filePath, `${JSON.stringify(validated, null, 2)}\n`);
        return validated.items;
    });
}
}),
"[project]/src/lib/storage/json-fs/locks.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "withCollectionLock",
    ()=>withCollectionLock
]);
const queues = new Map();
async function withCollectionLock(key, fn) {
    const previous = queues.get(key) ?? Promise.resolve();
    let release;
    const gate = new Promise((resolve)=>{
        release = resolve;
    });
    const next = previous.then(()=>gate);
    queues.set(key, next.catch(()=>undefined).then(()=>undefined));
    await previous.catch(()=>undefined);
    try {
        return await fn();
    } finally{
        release();
    }
}
}),
"[project]/src/lib/storage/json-fs/paths.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLLECTIONS_DIR",
    ()=>COLLECTIONS_DIR,
    "COLLECTION_FILES",
    ()=>COLLECTION_FILES,
    "collectionPath",
    ()=>collectionPath,
    "getCollectionsDir",
    ()=>getCollectionsDir
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
function getCollectionsDir() {
    return process.env.WISHSOUTS_COLLECTIONS_DIR || __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data", "collections");
}
const COLLECTIONS_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data", "collections");
const COLLECTION_FILES = {
    profiles: "profiles.json",
    wishlists: "wishlists.json",
    wishlistItems: "wishlist-items.json",
    products: "products.json",
    productOffers: "product-offers.json",
    priceHistory: "price-history.json",
    recommendations: "recommendations.json",
    categories: "categories.json"
};
function collectionPath(name) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(getCollectionsDir(), COLLECTION_FILES[name]);
}
}),
"[project]/src/lib/supabase/client.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "assertSupabaseConfigured",
    ()=>assertSupabaseConfigured,
    "getSupabaseAdmin",
    ()=>getSupabaseAdmin,
    "getSupabaseBrowser",
    ()=>getSupabaseBrowser,
    "getSupabaseEnv",
    ()=>getSupabaseEnv,
    "resetSupabaseClientsForTests",
    ()=>resetSupabaseClientsForTests
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
;
let browserClient = null;
let serverClient = null;
function getSupabaseEnv() {
    const url = process.env.SUPABASE_URL;
    const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
    const secretKey = process.env.SUPABASE_SECRET_KEY;
    const jwksUrl = process.env.SUPABASE_JWKS_URL;
    return {
        url,
        publishableKey,
        secretKey,
        jwksUrl
    };
}
function assertSupabaseConfigured() {
    const { url, secretKey } = getSupabaseEnv();
    if (!url || !secretKey) {
        throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY in .env");
    }
    return {
        url,
        secretKey
    };
}
function getSupabaseAdmin() {
    if (serverClient) return serverClient;
    const { url, secretKey } = assertSupabaseConfigured();
    serverClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, secretKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
    return serverClient;
}
function getSupabaseBrowser() {
    if (browserClient) return browserClient;
    const { url, publishableKey } = getSupabaseEnv();
    if (!url || !publishableKey) {
        throw new Error("Supabase browser client requires SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY");
    }
    browserClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, publishableKey);
    return browserClient;
}
function resetSupabaseClientsForTests() {
    browserClient = null;
    serverClient = null;
}
}),
"[project]/src/lib/url/slugify.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "slugifyPersonName",
    ()=>slugifyPersonName
]);
function slugifyPersonName(name) {
    const base = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
    return base || "wishlist";
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0quhw--edd4a-._.js.map