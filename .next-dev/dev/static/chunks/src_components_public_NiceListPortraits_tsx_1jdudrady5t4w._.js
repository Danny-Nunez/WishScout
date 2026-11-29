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
    if ($[0] !== "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1";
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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(56);
    if ($[0] !== "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1") {
        for(let $i = 0; $i < 56; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1";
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
    let t2;
    if ($[3] !== list.name || $[4] !== list.slug || $[5] !== onOpen) {
        t2 = ({
            "NiceListPortrait[<button>.onClick]": ()=>onOpen(list.slug, list.name)
        })["NiceListPortrait[<button>.onClick]"];
        $[3] = list.name;
        $[4] = list.slug;
        $[5] = onOpen;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    const t3 = `View ${list.name}'s list`;
    const t4 = `${index * 0.35}s`;
    let t5;
    if ($[7] !== t4) {
        t5 = {
            animationDelay: t4
        };
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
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
    let t13;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
            side: "left"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HollyAccent, {
            side: "right"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 171,
            columnNumber: 11
        }, this);
        $[22] = t12;
        $[23] = t13;
    } else {
        t12 = $[22];
        t13 = $[23];
    }
    let t14;
    if ($[24] !== list.name) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "font-display text-lg leading-tight text-pine-deep sm:text-2xl",
            children: list.name
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[24] = list.name;
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    let t15;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-0.5 text-[10px] font-semibold text-ink/75 sm:text-xs",
            children: "On the Nice List"
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 188,
            columnNumber: 11
        }, this);
        $[26] = t15;
    } else {
        t15 = $[26];
    }
    const t16 = `${list.name}: ${progressLabel}`;
    const t17 = `${pct}%`;
    let t18;
    if ($[27] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full rounded-full bg-gradient-to-r from-[#2f5d50] to-[#1f6f54] transition-[width] duration-500",
            style: {
                width: t17
            }
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[27] = t17;
        $[28] = t18;
    } else {
        t18 = $[28];
    }
    let t19;
    if ($[29] !== pct || $[30] !== t16 || $[31] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-2 overflow-hidden rounded-full bg-[#d9c9a4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)] sm:h-2.5",
            role: "progressbar",
            "aria-valuenow": pct,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-label": t16,
            children: t18
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 207,
            columnNumber: 11
        }, this);
        $[29] = pct;
        $[30] = t16;
        $[31] = t18;
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    let t20;
    if ($[33] !== progressLabel) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-1 text-[10px] font-semibold leading-snug text-pine-deep/80 sm:mt-1.5 sm:text-xs",
            children: progressLabel
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 217,
            columnNumber: 11
        }, this);
        $[33] = progressLabel;
        $[34] = t20;
    } else {
        t20 = $[34];
    }
    let t21;
    if ($[35] !== active) {
        t21 = active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4",
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                    lineNumber: 225,
                    columnNumber: 22
                }, this),
                "Opening…"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 225,
            columnNumber: 20
        }, this) : "View list";
        $[35] = active;
        $[36] = t21;
    } else {
        t21 = $[36];
    }
    let t22;
    if ($[37] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "nice-list-cta mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide text-white sm:mt-3 sm:px-3 sm:py-2 sm:text-sm",
            children: t21
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 233,
            columnNumber: 11
        }, this);
        $[37] = t21;
        $[38] = t22;
    } else {
        t22 = $[38];
    }
    let t23;
    if ($[39] !== t19 || $[40] !== t20 || $[41] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 px-0.5 sm:mt-3",
            children: [
                t19,
                t20,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[39] = t19;
        $[40] = t20;
        $[41] = t22;
        $[42] = t23;
    } else {
        t23 = $[42];
    }
    let t24;
    if ($[43] !== t14 || $[44] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nice-list-plaque relative z-10 -mt-2 w-full rounded-xl px-2 pb-3 pt-3.5 text-center sm:w-[108%] sm:rounded-2xl sm:px-4 sm:pb-4 sm:pt-5",
            children: [
                t12,
                t13,
                t14,
                t15,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 251,
            columnNumber: 11
        }, this);
        $[43] = t14;
        $[44] = t23;
        $[45] = t24;
    } else {
        t24 = $[45];
    }
    let t25;
    if ($[46] !== t11 || $[47] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full",
            children: [
                t11,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 260,
            columnNumber: 11
        }, this);
        $[46] = t11;
        $[47] = t24;
        $[48] = t25;
    } else {
        t25 = $[48];
    }
    let t26;
    if ($[49] !== active || $[50] !== busy || $[51] !== t2 || $[52] !== t25 || $[53] !== t3 || $[54] !== t5) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t2,
            disabled: busy,
            "aria-busy": active,
            "aria-label": t3,
            className: "nice-list-float group relative mx-auto flex w-full max-w-[10rem] cursor-pointer flex-col items-center text-left outline-none transition enabled:active:scale-[0.98] disabled:cursor-wait sm:max-w-[13.75rem]",
            style: t5,
            children: t25
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 269,
            columnNumber: 11
        }, this);
        $[49] = active;
        $[50] = busy;
        $[51] = t2;
        $[52] = t25;
        $[53] = t3;
        $[54] = t5;
        $[55] = t26;
    } else {
        t26 = $[55];
    }
    return t26;
}
_c1 = NiceListPortrait;
function NiceListPortraits(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "babc8ac16e1bc093eb60f089c9533f1837136ebaf77027eb269c7d33708a1fc1";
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
                            lineNumber: 359,
                            columnNumber: 124
                        }, this)
                    }, list.slug, false, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 359,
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
            lineNumber: 379,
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
                        lineNumber: 387,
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
                        lineNumber: 387,
                        columnNumber: 434
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-white/75",
                        children: "Hang tight — loading gifts and prices."
                    }, void 0, false, {
                        fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                        lineNumber: 387,
                        columnNumber: 515
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/public/NiceListPortraits.tsx",
                lineNumber: 387,
                columnNumber: 182
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/public/NiceListPortraits.tsx",
            lineNumber: 387,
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
            lineNumber: 395,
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