(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>ChevronLeft
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconData = {
    name: "chevron-left",
    size: 24,
    node: [
        [
            "path",
            {
                d: "m15 18-6-6 6-6",
                key: "1wnfg3"
            }
        ]
    ]
};
__iconData.node;
const ChevronLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>",((__turbopack_context__) => {


__turbopack_context__.s([
    "ChevronLeft",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript)");
}),"[project]/storefront/components/Hero.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Hero",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Home hero: one featured shoe at a time (slides become admin-managed in Phase 4). No autoplay: dots and swipe. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Price$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/Price.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$ShoeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/ShoeImage.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/useSwipe.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function Hero({ slides }) {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // which way the last change went (+1 next, -1 back): the new picture slides in from that side. 0 = first paint, no motion.
    const [dir, setDir] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const s = slides[i];
    const go = (n, d)=>{
        setDir(d);
        setI((n + slides.length) % slides.length);
    };
    // swipe: the picture follows the finger, a flick or a third of the width changes slide (lib/useSwipe.ts)
    const swipe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"])({
        onSwipe: {
            "Hero.useSwipe[swipe]": (d)=>go(i - d, -d)
        }["Hero.useSwipe[swipe]"],
        dirs: slides.length > 1 ? [
            1,
            -1
        ] : [],
        share: 0.3,
        finish: "snap"
    });
    if (!s) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "sf-hero sf-wrap",
        "aria-roledescription": "carousel",
        "aria-label": "Featured shoes",
        "data-dir": dir || undefined,
        style: dir ? {
            "--dir": dir
        } : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: swipe,
                className: "sf-hero-slide",
                "aria-roledescription": "slide",
                "aria-label": `${i + 1} of ${slides.length}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-hero-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "ps-display",
                                "aria-live": "polite",
                                children: s.name
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-meta",
                                children: [
                                    s.brand.name,
                                    " · ",
                                    s.category.name,
                                    " · ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GENDER_LABEL"][s.gender] ?? s.gender
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Price$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Price"], {
                                price: s.price_paisa,
                                compareAt: s.compare_at_paisa,
                                className: "sf-price sf-hero-price"
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-lede",
                                children: "Genuine pairs, checked by hand. Order online and we'll call you to confirm your size."
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sf-hero-cta",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["productHref"])(s.slug),
                                        className: "ps-btn ps-btn--accent ps-btn--lg",
                                        children: [
                                            "Shop now ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                size: 18,
                                                "aria-hidden": true
                                            }, void 0, false, {
                                                fileName: "[project]/storefront/components/Hero.tsx",
                                                lineNumber: 61,
                                                columnNumber: 24
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/storefront/components/Hero.tsx",
                                        lineNumber: 60,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/shoes",
                                        className: "ps-btn ps-btn--ghost ps-btn--lg",
                                        children: "All shoes"
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/Hero.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/Hero.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-hero-art",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sf-hero-word",
                                "aria-hidden": true,
                                children: s.category.name
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sf-hero-shoe",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$ShoeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShoeImage"], {
                                    img: s.image,
                                    alt: `${s.brand.name} ${s.name}`,
                                    priority: i === 0,
                                    sizes: "(min-width: 1280px) 700px, (min-width: 900px) 55vw, 100vw"
                                }, s.slug, false, {
                                    fileName: "[project]/storefront/components/Hero.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Hero.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/Hero.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/Hero.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            slides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-hero-nav",
                role: "group",
                "aria-label": "Choose a featured shoe",
                children: slides.map((sl, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "sf-dot-btn",
                        "aria-current": n === i,
                        "aria-label": `Show ${sl.brand.name} ${sl.name}`,
                        onClick: ()=>go(n, n > i ? 1 : -1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/storefront/components/Hero.tsx",
                            lineNumber: 94,
                            columnNumber: 15
                        }, this)
                    }, sl.slug, false, {
                        fileName: "[project]/storefront/components/Hero.tsx",
                        lineNumber: 86,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/storefront/components/Hero.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/Hero.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(Hero, "fdlTvrfQNhppJ1U4m1Gz4y7WZ4Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"]
    ];
});
_c = Hero;
var _c;
__turbopack_context__.k.register(_c, "Hero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/Price.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Price",
    ()=>Price
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/format.ts [app-client] (ecmascript)");
;
;
function Price({ price, compareAt, className = "sf-price" }) {
    const sale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["discountPct"])(price, compareAt) !== null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: `${className}${sale ? " sf-price--sale" : ""}`,
        children: [
            sale && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sf-visually-hidden",
                children: "Sale price "
            }, void 0, false, {
                fileName: "[project]/storefront/components/Price.tsx",
                lineNumber: 15,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rs"])(price)
            }, void 0, false, {
                fileName: "[project]/storefront/components/Price.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            sale && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("s", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sf-visually-hidden",
                        children: "Was "
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/Price.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rs"])(compareAt)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/Price.tsx",
                lineNumber: 18,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/Price.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = Price;
var _c;
__turbopack_context__.k.register(_c, "Price");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/Rail.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Rail",
    ()=>Rail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Horizontal product carousel: native scroll-snap (swipe on phones) + previous/next buttons for mouse and keyboard. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Rail({ title, label, action, children }) {
    _s();
    const track = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [edge, setEdge] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        start: true,
        end: false
    });
    const update = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Rail.useCallback[update]": ()=>{
            const el = track.current;
            if (!el) return;
            setEdge({
                start: el.scrollLeft < 8,
                end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
            });
        }
    }["Rail.useCallback[update]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Rail.useEffect": ()=>{
            update();
        }
    }["Rail.useEffect"], [
        update
    ]);
    const go = (dir)=>{
        const el = track.current;
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollBy({
            left: dir * el.clientWidth * 0.8,
            behavior: reduce ? "auto" : "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sf-rail",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-section-head",
                children: [
                    title,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8
                        },
                        children: [
                            action,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sf-rail-btns",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sf-round-btn",
                                        "aria-label": `Previous: ${label}`,
                                        disabled: edge.start,
                                        onClick: ()=>go(-1),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                            size: 20,
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/storefront/components/Rail.tsx",
                                            lineNumber: 51,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/Rail.tsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sf-round-btn",
                                        "aria-label": `Next: ${label}`,
                                        disabled: edge.end,
                                        onClick: ()=>go(1),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 20,
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/storefront/components/Rail.tsx",
                                            lineNumber: 60,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/Rail.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/Rail.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/Rail.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/Rail.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                ref: track,
                className: "sf-rail-track",
                "aria-label": label,
                onScroll: update,
                children: children
            }, void 0, false, {
                fileName: "[project]/storefront/components/Rail.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/Rail.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(Rail, "4m+io0G6oAVN2MTWae/Xe6Efrvg=");
_c = Rail;
var _c;
__turbopack_context__.k.register(_c, "Rail");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/SlideHero.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SlideHero",
    ()=>SlideHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Admin-managed hero (Phase 4). Photo slides with headline, subtext and a button; light/dark text per slide.
 *  Fixed 12:5 (desktop) / 4:5 (phone) frame, so no layout shift. No autoplay: arrows-free dots and swipe. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/useSwipe.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function SlideHero({ slides }) {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // which way the last change went (+1 next, -1 back): the new picture slides in from that side. 0 = first paint, no motion.
    const [dir, setDir] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const s = slides[i];
    const go = (n, d)=>{
        setDir(d);
        setI((n + slides.length) % slides.length);
    };
    // swipe: the picture follows the finger, a flick or a third of the width changes slide (lib/useSwipe.ts)
    const swipe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"])({
        onSwipe: {
            "SlideHero.useSwipe[swipe]": (d)=>go(i - d, -d)
        }["SlideHero.useSwipe[swipe]"],
        dirs: slides.length > 1 ? [
            1,
            -1
        ] : [],
        share: 0.3,
        finish: "snap"
    });
    if (!s?.image) return null;
    // A slide made in Poster Studio already has its words in the picture: show it whole (12:5 everywhere), clickable.
    const pictureOnly = !s.headline && !s.subtext && !s.button_text;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "sf-hero sf-wrap",
        "aria-roledescription": "carousel",
        "aria-label": "Highlights",
        "data-dir": dir || undefined,
        style: dir ? {
            "--dir": dir
        } : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: swipe,
                className: pictureOnly ? "sf-slide sf-slide--picture" : `sf-slide sf-slide--${s.text_tone}`,
                "aria-roledescription": "slide",
                "aria-label": `${i + 1} of ${slides.length}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: s.image.w800,
                        alt: s.image.alt || s.headline || "",
                        fill: true,
                        priority: i === 0,
                        sizes: "(min-width: 1280px) 1232px, 100vw",
                        className: pictureOnly ? "sf-slide-img sf-slide-img--contain" : "sf-slide-img"
                    }, s.id, false, {
                        fileName: "[project]/storefront/components/SlideHero.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    !pictureOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-slide-copy",
                        children: [
                            s.headline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "ps-display",
                                "aria-live": "polite",
                                children: s.headline
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/SlideHero.tsx",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this),
                            s.subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-lede",
                                children: s.subtext
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/SlideHero.tsx",
                                lineNumber: 62,
                                columnNumber: 27
                            }, this),
                            s.href && s.button_text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: s.href,
                                className: "ps-btn ps-btn--accent ps-btn--lg",
                                children: [
                                    s.button_text,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 18,
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/SlideHero.tsx",
                                        lineNumber: 65,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/SlideHero.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/SlideHero.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this),
                    pictureOnly && s.href && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: s.href,
                        className: "sf-slide-hit",
                        "aria-label": s.image.alt || "Open"
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/SlideHero.tsx",
                        lineNumber: 70,
                        columnNumber: 35
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/SlideHero.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            slides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-hero-nav",
                role: "group",
                "aria-label": "Choose a highlight",
                children: slides.map((sl, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "sf-dot-btn",
                        "aria-current": n === i,
                        "aria-label": `Show ${sl.headline || `highlight ${n + 1}`}`,
                        onClick: ()=>go(n, n > i ? 1 : -1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/storefront/components/SlideHero.tsx",
                            lineNumber: 83,
                            columnNumber: 15
                        }, this)
                    }, sl.id, false, {
                        fileName: "[project]/storefront/components/SlideHero.tsx",
                        lineNumber: 75,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/storefront/components/SlideHero.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/SlideHero.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(SlideHero, "fdlTvrfQNhppJ1U4m1Gz4y7WZ4Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"]
    ];
});
_c = SlideHero;
var _c;
__turbopack_context__.k.register(_c, "SlideHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/site.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "POLICY_LINKS",
    ()=>POLICY_LINKS,
    "SHOP_LINKS",
    ()=>SHOP_LINKS,
    "SITE_URL",
    ()=>SITE_URL,
    "absolute",
    ()=>absolute,
    "productHref",
    ()=>productHref
]);
const SITE_URL = (("TURBOPACK compile-time value", "http://localhost:3000") ?? "http://localhost:3000").replace(/\/$/, "");
function absolute(url) {
    return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}
function productHref(slug, colourSlug) {
    return `/shoes/${slug}${colourSlug ? `-${colourSlug}` : ""}`;
}
const POLICY_LINKS = [
    {
        href: "/size-guide",
        label: "Size guide"
    },
    {
        href: "/exchange-returns",
        label: "Exchange & returns"
    },
    {
        href: "/track",
        label: "Track your order"
    },
    {
        href: "/privacy",
        label: "Privacy"
    },
    {
        href: "/terms",
        label: "Terms"
    }
];
const SHOP_LINKS = [
    {
        href: "/shoes",
        label: "All shoes"
    },
    {
        href: "/shoes?new=1",
        label: "New arrivals"
    },
    {
        href: "/shoes?sale=1",
        label: "Sale"
    },
    {
        href: "/pre-order",
        label: "Pre-order"
    },
    {
        href: "/about",
        label: "About us"
    },
    {
        href: "/contact",
        label: "Contact"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/useSwipe.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSwipe",
    ()=>useSwipe
]);
/** Horizontal swipe on an element (hero slides, bag lines). While the finger is down the element gets
 *  data-swiping and a --drag CSS variable (px) that follows the finger 1:1; CSS decides what moves (with `translate`,
 *  so it never fights a running transform animation). On release it finishes when past `share` of the width or flicked
 *  (>= 0.4 px/ms), else --drag returns to 0 and the CSS spring carries it back.
 *  Needs `touch-action: pan-y` on the element: vertical scrolling stays with the browser, sideways moves come here.
 *  A direction not in `dirs` is left alone, so an outer gesture (closing the bag drawer) can take it. */ var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/brand/gestures.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const OUT_MS = 160;
function useSwipe(options) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(options);
    opts.current = options;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSwipe.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            let g = null;
            let swipedAt = 0;
            const set = {
                "useSwipe.useEffect.set": (px)=>el.style.setProperty("--drag", `${px}px`)
            }["useSwipe.useEffect.set"];
            const start = {
                "useSwipe.useEffect.start": (e)=>{
                    if (e.touches.length !== 1) {
                        g = null;
                        return;
                    }
                    const t = e.touches[0];
                    g = {
                        x0: t.clientX,
                        y0: t.clientY,
                        dir: 0,
                        dx: 0,
                        vel: new __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Velocity"]()
                    };
                }
            }["useSwipe.useEffect.start"];
            const move = {
                "useSwipe.useEffect.move": (e)=>{
                    if (!g || e.touches.length !== 1) return;
                    const t = e.touches[0];
                    const dx = t.clientX - g.x0;
                    if (!g.dir) {
                        const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axisOf"])(dx, t.clientY - g.y0);
                        if (!a) return;
                        const d = dx < 0 ? -1 : 1;
                        if (a !== "x" || !(opts.current.dirs ?? [
                            1,
                            -1
                        ]).includes(d)) {
                            g = null;
                            return;
                        }
                        g.dir = d;
                        el.dataset.swiping = "";
                    }
                    if (e.cancelable) e.preventDefault();
                    g.dx = dx;
                    g.vel.add(dx);
                    // past the start in the other direction: resist
                    set(dx * g.dir > 0 ? dx : (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rubber"])(dx, el.offsetWidth));
                }
            }["useSwipe.useEffect.move"];
            const end = {
                "useSwipe.useEffect.end": ()=>{
                    if (!g?.dir) {
                        g = null;
                        return;
                    }
                    const { dir, dx, vel } = g;
                    g = null;
                    swipedAt = performance.now();
                    const w = el.offsetWidth;
                    delete el.dataset.swiping;
                    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldFinish"])(dx * dir, w, vel.get() * dir, opts.current.share ?? 0.2)) {
                        set(0);
                        return;
                    }
                    if (opts.current.finish === "out" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"])()) {
                        el.dataset.leaving = "";
                        set(dir * w);
                        window.setTimeout({
                            "useSwipe.useEffect.end": ()=>{
                                delete el.dataset.leaving;
                                opts.current.onSwipe(dir);
                            }
                        }["useSwipe.useEffect.end"], OUT_MS);
                        return;
                    }
                    // snap: no spring back, the new content brings its own motion
                    el.dataset.swiping = "";
                    set(0);
                    opts.current.onSwipe(dir);
                    requestAnimationFrame({
                        "useSwipe.useEffect.end": ()=>requestAnimationFrame({
                                "useSwipe.useEffect.end": ()=>delete el.dataset.swiping
                            }["useSwipe.useEffect.end"])
                    }["useSwipe.useEffect.end"]);
                }
            }["useSwipe.useEffect.end"];
            // a swipe that ends over a link or button must not also tap it
            const click = {
                "useSwipe.useEffect.click": (e)=>{
                    if (performance.now() - swipedAt < 350) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                }
            }["useSwipe.useEffect.click"];
            el.addEventListener("touchstart", start, {
                passive: true
            });
            el.addEventListener("touchmove", move, {
                passive: false
            });
            el.addEventListener("touchend", end);
            el.addEventListener("touchcancel", end);
            el.addEventListener("click", click, true);
            return ({
                "useSwipe.useEffect": ()=>{
                    el.removeEventListener("touchstart", start);
                    el.removeEventListener("touchmove", move);
                    el.removeEventListener("touchend", end);
                    el.removeEventListener("touchcancel", end);
                    el.removeEventListener("click", click, true);
                }
            })["useSwipe.useEffect"];
        }
    }["useSwipe.useEffect"], []);
    return ref;
}
_s(useSwipe, "y1PMMeZykO+PMZq/5Wn1AboZa+E=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_03c6wdim9mvnh._.js.map