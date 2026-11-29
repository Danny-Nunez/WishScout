(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/public/NiceListPortraits.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NiceListPortraits",
    ()=>NiceListPortraits
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-client] (ecmascript) <export default as Loader2>");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function HollyAccent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7";
    }
    const { side } = t0;
    const flip = side === "right" ? "scale-x-[-1]" : "";
    const t1 = `pointer-events-none absolute top-0.5 h-5 w-5 text-[#1f6f54] sm:top-1 sm:h-8 sm:w-8 ${side === "left" ? "left-0 sm:-left-1.5" : "right-0 sm:-right-1.5"} ${flip}`;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M8 20c2-7 7-11 12-12-3 4-3 9-1 13-5 0-9 2-11 6 0-3 0-5 0-7z",
            opacity: "0.9"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 38,
            columnNumber: 10
        }, this);
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M22 8c6 1 10 6 11 12-4-1-8 0-11 3 1-5 1-10 0-15z",
            opacity: "0.85"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 39,
            columnNumber: 10
        }, this);
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "18",
            cy: "22",
            r: "2.4",
            fill: "#c62828"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 40,
            columnNumber: 10
        }, this);
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "23",
            cy: "20",
            r: "2.1",
            fill: "#d32f2f"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "20",
            cy: "26",
            r: "2",
            fill: "#b71c1c"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 42,
            columnNumber: 10
        }, this);
        $[1] = t2;
        $[2] = t3;
        $[3] = t4;
        $[4] = t5;
        $[5] = t6;
    } else {
        t2 = $[1];
        t3 = $[2];
        t4 = $[3];
        t5 = $[4];
        t6 = $[5];
    }
    let t7;
    if ($[6] !== t1) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            "aria-hidden": true,
            viewBox: "0 0 40 36",
            className: t1,
            fill: "currentColor",
            children: [
                t2,
                t3,
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[6] = t1;
        $[7] = t7;
    } else {
        t7 = $[7];
    }
    return t7;
}
_c = HollyAccent;
function NiceListPortrait(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(62);
    if ($[0] !== "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7") {
        for(let $i = 0; $i < 62; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7";
    }
    const { list, index, busy, active, onOpen } = t0;
    let t1;
    if ($[1] !== list) {
        t1 = progressFor(list);
        $[1] = list;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const { giftCount, reservedCount, pct } = t1;
    const progressLabel = giftCount === 0 ? "No gifts yet" : reservedCount === giftCount ? "All gifts reserved" : `${reservedCount} of ${giftCount} reserved`;
    const t2 = `${index * 0.35}s`;
    let t3;
    if ($[3] !== t2) {
        t3 = {
            animationDelay: t2
        };
        $[3] = t2;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== list.name || $[6] !== list.slug || $[7] !== onOpen) {
        t4 = ({
            "NiceListPortrait[<button>.onClick]": ()=>onOpen(list.slug, list.name)
        })["NiceListPortrait[<button>.onClick]"];
        $[5] = list.name;
        $[6] = list.slug;
        $[7] = onOpen;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const t5 = `Open ${list.name}'s wishlist`;
    let t6;
    if ($[9] !== index || $[10] !== list.name || $[11] !== list.profileImageUrl) {
        t6 = list.profileImageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: list.profileImageUrl,
            alt: "",
            fill: true,
            className: "object-cover object-top transition duration-500 group-hover:scale-[1.04]",
            sizes: "(max-width: 640px) 42vw, 220px",
            priority: index < 2
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 120,
            columnNumber: 33
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex h-full w-full items-center justify-center font-display text-4xl text-gold-soft sm:text-5xl",
            children: list.name.slice(0, 1).toUpperCase()
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 120,
            columnNumber: 236
        }, this);
        $[9] = index;
        $[10] = list.name;
        $[11] = list.profileImageUrl;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "aria-hidden": true,
            className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,220,120,0.22),transparent_48%)]"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 130,
            columnNumber: 10
        }, this);
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== active) {
        t8 = active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 z-20 flex items-center justify-center bg-[#1a1420]/55 backdrop-blur-[1px]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                className: "h-8 w-8 animate-spin text-gold-soft",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                lineNumber: 137,
                columnNumber: 127
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 137,
            columnNumber: 19
        }, this) : null;
        $[14] = active;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] !== t6 || $[17] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-full w-full overflow-hidden rounded-[999px_999px_40%_40%] bg-[#1a1420]",
            children: [
                t6,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 145,
            columnNumber: 10
        }, this);
        $[16] = t6;
        $[17] = t8;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute bottom-2 left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-ok shadow-md sm:bottom-3 sm:h-9 sm:w-9",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                className: "h-3.5 w-3.5 text-white sm:h-5 sm:w-5",
                strokeWidth: 3,
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                lineNumber: 154,
                columnNumber: 196
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nice-list-frame relative aspect-[4/5] w-full rounded-[999px_999px_42%_42%] p-[4px] sm:p-[6px]",
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[20] = t9;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== busy || $[23] !== t11 || $[24] !== t4 || $[25] !== t5) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t4,
            disabled: busy,
            className: "relative block w-full cursor-pointer outline-none disabled:cursor-wait",
            "aria-label": t5,
            children: t11
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 169,
            columnNumber: 11
        }, this);
        $[22] = busy;
        $[23] = t11;
        $[24] = t4;
        $[25] = t5;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    let t13;
    let t14;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
            side: "left"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 181,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
            side: "right"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 182,
            columnNumber: 11
        }, this);
        $[27] = t13;
        $[28] = t14;
    } else {
        t13 = $[27];
        t14 = $[28];
    }
    let t15;
    if ($[29] !== list.name) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-display text-lg leading-tight text-pine-deep sm:text-2xl",
            children: list.name
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[29] = list.name;
        $[30] = t15;
    } else {
        t15 = $[30];
    }
    let t16;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-0.5 text-[10px] font-semibold text-ink/75 sm:text-xs",
            children: "On the Nice List"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[31] = t16;
    } else {
        t16 = $[31];
    }
    const t17 = `${list.name}: ${progressLabel}`;
    const t18 = `${pct}%`;
    let t19;
    if ($[32] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full rounded-full bg-gradient-to-r from-[#2f5d50] to-[#1f6f54] transition-[width] duration-500",
            style: {
                width: t18
            }
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        $[32] = t18;
        $[33] = t19;
    } else {
        t19 = $[33];
    }
    let t20;
    if ($[34] !== pct || $[35] !== t17 || $[36] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-2 overflow-hidden rounded-full bg-[#d9c9a4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)] sm:h-2.5",
            role: "progressbar",
            "aria-valuenow": pct,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-label": t17,
            children: t19
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 218,
            columnNumber: 11
        }, this);
        $[34] = pct;
        $[35] = t17;
        $[36] = t19;
        $[37] = t20;
    } else {
        t20 = $[37];
    }
    let t21;
    if ($[38] !== progressLabel) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-1 text-[10px] font-semibold leading-snug text-pine-deep/80 sm:mt-1.5 sm:text-xs",
            children: progressLabel
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 228,
            columnNumber: 11
        }, this);
        $[38] = progressLabel;
        $[39] = t21;
    } else {
        t21 = $[39];
    }
    let t22;
    if ($[40] !== list.name || $[41] !== list.slug || $[42] !== onOpen) {
        t22 = ({
            "NiceListPortrait[<button>.onClick]": ()=>onOpen(list.slug, list.name)
        })["NiceListPortrait[<button>.onClick]"];
        $[40] = list.name;
        $[41] = list.slug;
        $[42] = onOpen;
        $[43] = t22;
    } else {
        t22 = $[43];
    }
    let t23;
    if ($[44] !== active) {
        t23 = active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4",
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                    lineNumber: 248,
                    columnNumber: 22
                }, this),
                "Opening…"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 248,
            columnNumber: 20
        }, this) : "View list";
        $[44] = active;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    let t24;
    if ($[46] !== active || $[47] !== busy || $[48] !== t22 || $[49] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t22,
            disabled: busy,
            "aria-busy": active,
            className: "nice-list-cta mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide text-white disabled:cursor-wait sm:mt-3 sm:px-3 sm:py-2 sm:text-sm",
            children: t23
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 256,
            columnNumber: 11
        }, this);
        $[46] = active;
        $[47] = busy;
        $[48] = t22;
        $[49] = t23;
        $[50] = t24;
    } else {
        t24 = $[50];
    }
    let t25;
    if ($[51] !== t20 || $[52] !== t21 || $[53] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 px-0.5 sm:mt-3",
            children: [
                t20,
                t21,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 267,
            columnNumber: 11
        }, this);
        $[51] = t20;
        $[52] = t21;
        $[53] = t24;
        $[54] = t25;
    } else {
        t25 = $[54];
    }
    let t26;
    if ($[55] !== t15 || $[56] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nice-list-plaque relative z-10 -mt-2 w-full rounded-xl px-2 pb-3 pt-3.5 text-center sm:w-[108%] sm:rounded-2xl sm:px-4 sm:pb-4 sm:pt-5",
            children: [
                t13,
                t14,
                t15,
                t16,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 277,
            columnNumber: 11
        }, this);
        $[55] = t15;
        $[56] = t25;
        $[57] = t26;
    } else {
        t26 = $[57];
    }
    let t27;
    if ($[58] !== t12 || $[59] !== t26 || $[60] !== t3) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nice-list-float group relative mx-auto flex w-full max-w-[10rem] flex-col items-center sm:max-w-[13.75rem]",
            style: t3,
            children: [
                t12,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 286,
            columnNumber: 11
        }, this);
        $[58] = t12;
        $[59] = t26;
        $[60] = t3;
        $[61] = t27;
    } else {
        t27 = $[61];
    }
    return t27;
}
_c1 = NiceListPortrait;
function NiceListPortraits(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ed5e723be58e1d5b427c44617c2cb91d955cd090403b8657177c8ac628437bd7";
    }
    const { lists } = t0;
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isPending, startTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    const [opening, setOpening] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    let t2;
    if ($[1] !== opening) {
        t1 = ({
            "NiceListPortraits[useEffect()]": ()=>{
                if (!opening) {
                    return;
                }
                const previous = document.body.style.cursor;
                document.body.style.cursor = "wait";
                return ()=>{
                    document.body.style.cursor = previous;
                };
            }
        })["NiceListPortraits[useEffect()]"];
        t2 = [
            opening
        ];
        $[1] = opening;
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[4] !== isPending || $[5] !== opening || $[6] !== router) {
        t3 = function openList(slug, name) {
            if (opening || isPending) {
                return;
            }
            setOpening({
                slug,
                name
            });
            startTransition({
                "NiceListPortraits[openList > startTransition()]": ()=>{
                    router.push(`/w/${slug}`);
                }
            }["NiceListPortraits[openList > startTransition()]"]);
        };
        $[4] = isPending;
        $[5] = opening;
        $[6] = router;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    const openList = t3;
    const busy = Boolean(opening) || isPending;
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            animationDelay: "200ms"
        };
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== busy || $[10] !== lists || $[11] !== openList || $[12] !== opening?.slug) {
        let t6;
        if ($[14] !== busy || $[15] !== openList || $[16] !== opening?.slug) {
            t6 = ({
                "NiceListPortraits[lists.map()]": (list, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "w-full min-w-0 max-w-[13.75rem]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NiceListPortrait, {
                            list: list,
                            index: index,
                            busy: busy,
                            active: opening?.slug === list.slug,
                            onOpen: openList
                        }, void 0, false, {
                            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                            lineNumber: 373,
                            columnNumber: 124
                        }, this)
                    }, list.slug, false, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 373,
                        columnNumber: 60
                    }, this)
            })["NiceListPortraits[lists.map()]"];
            $[14] = busy;
            $[15] = openList;
            $[16] = opening?.slug;
            $[17] = t6;
        } else {
            t6 = $[17];
        }
        t5 = lists.map(t6);
        $[9] = busy;
        $[10] = lists;
        $[11] = openList;
        $[12] = opening?.slug;
        $[13] = t5;
    } else {
        t5 = $[13];
    }
    let t6;
    if ($[18] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            id: "scouts",
            className: "animate-fade-up mt-12 grid w-full list-none grid-cols-2 justify-items-center gap-x-3 gap-y-6 px-1 sm:mt-14 sm:gap-x-12 sm:gap-y-10 sm:px-0",
            style: t4,
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 393,
            columnNumber: 10
        }, this);
        $[18] = t5;
        $[19] = t6;
    } else {
        t6 = $[19];
    }
    let t7;
    if ($[20] !== opening) {
        t7 = opening ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-[80] flex items-center justify-center bg-[#0b1520]/55 px-6 backdrop-blur-[2px]",
            role: "status",
            "aria-live": "polite",
            "aria-busy": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex max-w-sm flex-col items-center gap-3 rounded-2xl border border-[#d4b06a]/50 bg-[#1b3022]/95 px-6 py-5 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "h-8 w-8 animate-spin text-[#f4d56a]",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 401,
                        columnNumber: 356
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-display text-lg text-white",
                        children: [
                            "Opening ",
                            opening.name,
                            "'s list…"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 401,
                        columnNumber: 434
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-white/75",
                        children: "Hang tight — loading gifts and prices."
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 401,
                        columnNumber: 515
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                lineNumber: 401,
                columnNumber: 182
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 401,
            columnNumber: 20
        }, this) : null;
        $[20] = opening;
        $[21] = t7;
    } else {
        t7 = $[21];
    }
    let t8;
    if ($[22] !== t6 || $[23] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 409,
            columnNumber: 10
        }, this);
        $[22] = t6;
        $[23] = t7;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    return t8;
}
_s(NiceListPortraits, "gkw9T8rTYHxbF6qrIohY6k6cM5I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"]
    ];
});
_c2 = NiceListPortraits;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "HollyAccent");
__turbopack_context__.k.register(_c1, "NiceListPortrait");
__turbopack_context__.k.register(_c2, "NiceListPortraits");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_public_NiceListPortraits_tsx_1jdudrady5t4w._.js.map