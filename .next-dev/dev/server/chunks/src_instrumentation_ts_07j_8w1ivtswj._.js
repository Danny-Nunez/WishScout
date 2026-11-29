module.exports = [
"[project]/src/instrumentation.ts [instrumentation] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "register",
    ()=>register
]);
async function register() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (process.env.NEXT_PHASE === "phase-production-build") return;
    const { startDailyPriceCheckScheduler } = await __turbopack_context__.A("[project]/src/lib/services/daily-price-check.ts [instrumentation] (ecmascript, async loader)");
    startDailyPriceCheckScheduler();
}
}),
];

//# sourceMappingURL=src_instrumentation_ts_07j_8w1ivtswj._.js.map