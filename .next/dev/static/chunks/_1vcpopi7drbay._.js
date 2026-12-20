(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/packages/brand/gestures.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/** Touch gesture maths shared by the website and Studio (docs/BRAND.md, Motion). Pure functions: no DOM. */ /** Rubber band: how far something moves when dragged `drag` px past its edge. Starts near 1:1 and stiffens,
 *  never passing `size` (the iOS curve: offset = (1 - 1 / (drag * c / size + 1)) * size). Sign is kept. */ __turbopack_context__.s([
    "DISMISS_SHARE",
    ()=>DISMISS_SHARE,
    "FLING_SPEED",
    ()=>FLING_SPEED,
    "SLOP",
    ()=>SLOP,
    "Velocity",
    ()=>Velocity,
    "axisOf",
    ()=>axisOf,
    "prefersReducedMotion",
    ()=>prefersReducedMotion,
    "rubber",
    ()=>rubber,
    "shouldFinish",
    ()=>shouldFinish
]);
function rubber(drag, size, c = 0.55) {
    if (!drag || size <= 0) return 0;
    const d = Math.abs(drag);
    return Math.sign(drag) * (1 - 1 / (d * c / size + 1)) * size;
}
const DISMISS_SHARE = 0.25;
const FLING_SPEED = 0.4;
const SLOP = 8;
function shouldFinish(distance, size, velocity, share = DISMISS_SHARE) {
    if (velocity <= -FLING_SPEED) return false; // flicked back the other way
    return distance > size * share || distance > SLOP && velocity >= FLING_SPEED;
}
function axisOf(dx, dy) {
    if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return null;
    return Math.abs(dx) > Math.abs(dy) ? "x" : "y";
}
class Velocity {
    pts = [];
    add(v, t = performance.now()) {
        this.pts.push({
            t,
            v
        });
        while(this.pts.length > 2 && t - this.pts[0].t > 80)this.pts.shift();
    }
    /** px per ms (sign follows the axis) */ get(now = performance.now()) {
        const p = this.pts;
        if (p.length < 2 || now - p[p.length - 1].t > 80) return 0;
        const dt = p[p.length - 1].t - p[0].t;
        return dt > 0 ? (p[p.length - 1].v - p[0].v) / dt : 0;
    }
    reset() {
        this.pts = [];
    }
}
function prefersReducedMotion() {
    return ("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/CartDrawer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartDrawer",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.mjs [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.mjs [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash.mjs [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/undo-2.mjs [app-client] (ecmascript) <export default as Undo2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/cart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/useSwipe.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/Overlay.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
function CartDrawer() {
    _s();
    const cart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { open, setOpen, recheck } = cart;
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [checkError, setCheckError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartDrawer.useEffect": ()=>{
            setOpen(false);
        }
    }["CartDrawer.useEffect"], [
        path,
        setOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartDrawer.useEffect": ()=>{
            if (!open) return;
            setCheckError(false);
            recheck().then(setNotes).catch({
                "CartDrawer.useEffect": ()=>setCheckError(true)
            }["CartDrawer.useEffect"]);
        }
    }["CartDrawer.useEffect"], [
        open,
        recheck
    ]);
    // removing is instant and undoable (no "are you sure?"): swipe a line left or tap the bin, then Undo for 6 s
    const [removed, setRemoved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { remove, restore } = cart;
    const removeLine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartDrawer.useCallback[removeLine]": (line)=>{
            setRemoved({
                line,
                index: cart.lines.findIndex({
                    "CartDrawer.useCallback[removeLine]": (l)=>l.variantId === line.variantId
                }["CartDrawer.useCallback[removeLine]"])
            });
            remove(line.variantId);
        }
    }["CartDrawer.useCallback[removeLine]"], [
        cart.lines,
        remove
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartDrawer.useEffect": ()=>{
            if (!removed) return;
            const t = window.setTimeout({
                "CartDrawer.useEffect.t": ()=>setRemoved(null)
            }["CartDrawer.useEffect.t"], 6000);
            return ({
                "CartDrawer.useEffect": ()=>window.clearTimeout(t)
            })["CartDrawer.useEffect"];
        }
    }["CartDrawer.useEffect"], [
        removed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartDrawer.useEffect": ()=>{
            if (!open) setRemoved(null);
        }
    }["CartDrawer.useEffect"], [
        open
    ]);
    const unavailable = cart.lines.some((l)=>l.unavailable);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
        open: open,
        onClose: ()=>setOpen(false),
        title: `Your bag${cart.count ? ` (${cart.count})` : ""}`,
        side: "right",
        footer: cart.lines.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                display: "grid",
                gap: 12
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sf-sum",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Subtotal"
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 65,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rs"])(cart.subtotal)
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 66,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 64,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sf-muted",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Delivery"
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 69,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "At checkout"
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 70,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 68,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                    lineNumber: 63,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/checkout",
                    className: `ps-btn ps-btn--accent ps-btn--lg ps-btn--block${cart.count === 0 ? " sf-disabled" : ""}`,
                    "aria-disabled": cart.count === 0,
                    onClick: (e)=>{
                        if (cart.count === 0) e.preventDefault();
                    },
                    children: [
                        "Checkout · ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rs"])(cart.subtotal)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                    lineNumber: 73,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "ps-btn ps-btn--ghost ps-btn--block",
                    onClick: ()=>setOpen(false),
                    children: "Keep shopping"
                }, void 0, false, {
                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                    lineNumber: 83,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/storefront/components/CartDrawer.tsx",
            lineNumber: 62,
            columnNumber: 11
        }, this) : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                className: "sf-undo-slot",
                children: removed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sf-undo",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "Removed ",
                                removed.line.brand,
                                " ",
                                removed.line.name,
                                ", size ",
                                removed.line.sizeLabel
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 93,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "ps-btn ps-btn--ghost ps-btn--sm",
                            onClick: ()=>{
                                restore(removed.line, removed.index);
                                setRemoved(null);
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo2$3e$__["Undo2"], {
                                    size: 16,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this),
                                " Undo"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 96,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                    lineNumber: 92,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            !cart.ready ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-busy": "true",
                style: {
                    display: "grid",
                    gap: 16
                },
                children: [
                    0,
                    1
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ps-skeleton",
                        style: {
                            height: 88
                        }
                    }, i, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 112,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, this) : cart.lines.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-state",
                style: {
                    border: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sf-icon-circle",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                            size: 22,
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Your bag is empty"
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Find a pair you like and pick your size."
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 121,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/shoes",
                        className: "ps-btn",
                        onClick: ()=>setOpen(false),
                        children: "Shop shoes"
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 122,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 116,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "grid",
                    gap: 16
                },
                children: [
                    (notes.length > 0 || unavailable) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-alert sf-alert--warn",
                        role: "status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                size: 18,
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 130,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: notes.length ? notes.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: n
                                    }, n, false, {
                                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                                        lineNumber: 133,
                                        columnNumber: 36
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Some sizes in your bag sold out. Remove them to check out."
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 135,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 131,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 129,
                        columnNumber: 13
                    }, this),
                    checkError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sf-small sf-muted",
                        role: "status",
                        children: "Couldn't re-check prices right now. We'll check again at checkout."
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 141,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "sf-bag-lines",
                        children: cart.lines.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BagLine, {
                                line: l,
                                onRemove: removeLine,
                                onOpen: ()=>setOpen(false)
                            }, l.variantId, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 147,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 145,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/CartDrawer.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s(CartDrawer, "HaTTAYiuzMo/ap/c0FbYbRi26bM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = CartDrawer;
/** One line in the bag. Swipe it left to remove (it slides out, a red "Remove" shows underneath); swiping right is
 *  left to the drawer, which closes. */ function BagLine({ line: l, onRemove, onOpen }) {
    _s1();
    const cart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const swipe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"])({
        onSwipe: {
            "BagLine.useSwipe[swipe]": ()=>onRemove(l)
        }["BagLine.useSwipe[swipe]"],
        dirs: [
            -1
        ],
        share: 0.4,
        finish: "out"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        ref: swipe,
        className: "sf-bag-line",
        "data-unavailable": l.unavailable ? "true" : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sf-bag-remove",
                "aria-hidden": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    " Remove"
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sf-bag-line-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-bag-thumb",
                        children: l.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: l.image.src,
                            alt: l.image.alt,
                            fill: true,
                            sizes: "88px"
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                            lineNumber: 175,
                            columnNumber: 51
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["productHref"])(l.slug, l.colourSlug),
                                    onClick: onOpen,
                                    children: [
                                        l.brand,
                                        " ",
                                        l.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-bag-meta",
                                children: [
                                    l.colour,
                                    " · Size ",
                                    l.sizeLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this),
                            l.unavailable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-small",
                                style: {
                                    color: "var(--ps-danger)",
                                    fontWeight: 600
                                },
                                children: "Sold out"
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 186,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sf-small",
                                style: {
                                    fontWeight: 600
                                },
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rs"])(l.pricePaisa * l.qty)
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 190,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sf-bag-row",
                                children: [
                                    !l.unavailable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "sf-qty",
                                        role: "group",
                                        "aria-label": `Quantity, ${l.name} size ${l.sizeLabel}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-label": "One fewer",
                                                disabled: l.qty <= 1,
                                                onClick: ()=>cart.setQty(l.variantId, l.qty - 1),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                    size: 16,
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                                    lineNumber: 203,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                                lineNumber: 197,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                                                "aria-live": "polite",
                                                children: l.qty
                                            }, void 0, false, {
                                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                                lineNumber: 205,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-label": "One more",
                                                disabled: l.qty >= __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_QTY"],
                                                onClick: ()=>cart.setQty(l.variantId, l.qty + 1),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                    size: 16,
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/storefront/components/CartDrawer.tsx",
                                                    lineNumber: 212,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                                lineNumber: 206,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                                        lineNumber: 196,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                                        lineNumber: 216,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sf-icon-btn",
                                        "aria-label": `Remove ${l.name} size ${l.sizeLabel}`,
                                        onClick: ()=>onRemove(l),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                            size: 18,
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/storefront/components/CartDrawer.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                                        lineNumber: 218,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/storefront/components/CartDrawer.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/CartDrawer.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/CartDrawer.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/CartDrawer.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
}
_s1(BagLine, "n1PSztypuQQNCfWUtOVNKEetPsk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$useSwipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"]
    ];
});
_c1 = BagLine;
var _c, _c1;
__turbopack_context__.k.register(_c, "CartDrawer");
__turbopack_context__.k.register(_c1, "BagLine");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/Elastic.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Elastic",
    ()=>Elastic
]);
/** Elastic edges on touch screens: pull the page past its top or bottom, or a swipe row (shoe rails, sport tiles,
 *  chips, photos) past its first or last item, and it stretches with growing resistance, then springs back on
 *  release. The same feel on iPhone and Android: the browser's own bounce / glow / pull-to-refresh is switched off in
 *  styles/gestures.css so it doesn't double up.
 *
 *  One passive listener set for the whole site (no scroll blocking). The page moves #sf-shell (header to footer;
 *  nothing position: fixed lives inside it: overlays and the buy bar are portalled to <body>). A row moves itself.
 *  Off under prefers-reduced-motion and while an overlay is open. */ var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/brand/gestures.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/** nearest ancestor that really scrolls sideways */ function rowOf(el) {
    for(let n = el; n && n !== document.body; n = n.parentElement){
        if (!(n instanceof HTMLElement) || n.closest("[data-no-elastic]")) return null;
        if (n.scrollWidth > n.clientWidth + 1) {
            const ox = getComputedStyle(n).overflowX;
            if (ox === "auto" || ox === "scroll") return n;
        }
    }
    return null;
}
function springBack(el) {
    el.style.transition = "transform var(--ps-dur-spring) var(--ps-spring)";
    el.style.transform = "";
    const done = ()=>{
        el.style.transition = "";
        el.removeEventListener("transitionend", done);
    };
    el.addEventListener("transitionend", done);
    window.setTimeout(done, 600);
}
function Elastic() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Elastic.useEffect": ()=>{
            if (!window.matchMedia("(pointer: coarse)").matches) return;
            const shell = document.getElementById("sf-shell");
            let g = null;
            const start = {
                "Elastic.useEffect.start": (e)=>{
                    if (e.touches.length !== 1 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"])() || document.body.style.overflow === "hidden") {
                        g = null;
                        return;
                    }
                    const t = e.touches[0];
                    g = {
                        x0: t.clientX,
                        y0: t.clientY,
                        axis: null,
                        row: rowOf(e.target),
                        target: null,
                        last: null,
                        anchor: null,
                        edge: 1,
                        moved: false
                    };
                }
            }["Elastic.useEffect.start"];
            const move = {
                "Elastic.useEffect.move": (e)=>{
                    if (!g || e.touches.length !== 1) return;
                    const t = e.touches[0];
                    if (!g.axis) {
                        g.axis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axisOf"])(t.clientX - g.x0, t.clientY - g.y0);
                        if (!g.axis) return;
                        g.target = g.axis === "x" ? g.row : shell;
                        if (!g.target) {
                            g = null;
                            return;
                        }
                    }
                    const el = g.target;
                    const pos = g.axis === "x" ? t.clientX : t.clientY;
                    let atStart, atEnd, size;
                    if (g.axis === "x") {
                        atStart = el.scrollLeft <= 0;
                        atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
                        size = el.clientWidth;
                    } else {
                        const se = document.scrollingElement ?? document.documentElement;
                        atStart = se.scrollTop <= 0;
                        atEnd = se.scrollTop + window.innerHeight >= se.scrollHeight - 1;
                        size = window.innerHeight;
                    }
                    // the stretch starts where the finger keeps pushing past an edge (also mid-gesture, after scrolling to it)
                    if (g.anchor === null && g.last !== null) {
                        const d = pos - g.last;
                        if (atStart && d > 0) [g.anchor, g.edge] = [
                            g.last,
                            1
                        ];
                        else if (atEnd && d < 0) [g.anchor, g.edge] = [
                            g.last,
                            -1
                        ];
                    }
                    g.last = pos;
                    if (g.anchor === null) return;
                    const pull = pos - g.anchor;
                    if (pull * g.edge <= 0) {
                        // went back past where it started stretching: normal scrolling again
                        g.anchor = null;
                        el.style.transform = "";
                        return;
                    }
                    g.moved = true;
                    el.style.transition = "none";
                    const off = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rubber"])(pull, size);
                    el.style.transform = g.axis === "x" ? `translate3d(${off}px,0,0)` : `translate3d(0,${off}px,0)`;
                }
            }["Elastic.useEffect.move"];
            const end = {
                "Elastic.useEffect.end": ()=>{
                    if (g?.moved && g.target) springBack(g.target);
                    g = null;
                }
            }["Elastic.useEffect.end"];
            const opts = {
                passive: true
            };
            document.addEventListener("touchstart", start, opts);
            document.addEventListener("touchmove", move, opts);
            document.addEventListener("touchend", end, opts);
            document.addEventListener("touchcancel", end, opts);
            return ({
                "Elastic.useEffect": ()=>{
                    document.removeEventListener("touchstart", start);
                    document.removeEventListener("touchmove", move);
                    document.removeEventListener("touchend", end);
                    document.removeEventListener("touchcancel", end);
                }
            })["Elastic.useEffect"];
        }
    }["Elastic.useEffect"], []);
    return null;
}
_s(Elastic, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Elastic;
var _c;
__turbopack_context__.k.register(_c, "Elastic");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/HeaderTools.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeaderTools",
    ()=>HeaderTools
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.mjs [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/cart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/Overlay.tsx [app-client] (ecmascript)");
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
function HeaderTools({ nav, phone }) {
    _s();
    const { count, ready, setOpen } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    // the badge pops once when the count goes up (not on page load), so a change in the corner gets noticed
    const prev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [bump, setBump] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderTools.useEffect": ()=>{
            if (!ready) return;
            if (prev.current !== null && count > prev.current) setBump({
                "HeaderTools.useEffect": (b)=>b + 1
            }["HeaderTools.useEffect"]);
            prev.current = count;
        }
    }["HeaderTools.useEffect"], [
        count,
        ready
    ]);
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderTools.useEffect": ()=>{
            setMenu(false);
            setSearch(false);
        }
    }["HeaderTools.useEffect"], [
        path
    ]);
    const label = ready && count ? `Bag, ${count} ${count === 1 ? "pair" : "pairs"}` : "Bag";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "sf-icon-btn sf-only-mobile",
                "aria-label": "Search",
                "aria-expanded": search,
                "aria-controls": "mobile-search",
                onClick: ()=>setSearch((s)=>!s),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                    size: 22,
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/storefront/components/HeaderTools.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "sf-icon-btn",
                "aria-label": label,
                onClick: ()=>setOpen(true),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                        size: 22,
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/HeaderTools.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    ready && count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: bump ? "sf-count sf-count--bump" : "sf-count",
                        "aria-hidden": true,
                        children: count
                    }, bump, false, {
                        fileName: "[project]/storefront/components/HeaderTools.tsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/HeaderTools.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "sf-icon-btn sf-only-mobile",
                "aria-label": "Menu",
                onClick: ()=>setMenu(true),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                    size: 22,
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/storefront/components/HeaderTools.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            search && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "mobile-search",
                className: "sf-mobile-search sf-only-mobile",
                style: {
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: "100%",
                    background: "var(--ps-surface)",
                    borderBottom: "var(--ps-border)",
                    padding: "12px var(--sf-gutter)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    action: "/shoes",
                    role: "search",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            htmlFor: "q-mobile",
                            className: "sf-visually-hidden",
                            children: "Search shoes"
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            id: "q-mobile",
                            name: "q",
                            type: "search",
                            className: "ps-input",
                            placeholder: "Search shoes, brands…",
                            autoFocus: true,
                            enterKeyHint: "search"
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 73,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "ps-btn",
                            type: "submit",
                            children: "Search"
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 82,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                    lineNumber: 69,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/storefront/components/HeaderTools.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
                open: menu,
                onClose: ()=>setMenu(false),
                title: "Menu",
                side: "left",
                footer: phone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    className: "ps-btn ps-btn--ghost ps-btn--block",
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["telHref"])(phone),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                            size: 18,
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 96,
                            columnNumber: 15
                        }, this),
                        " Call ",
                        phone
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                    lineNumber: 95,
                    columnNumber: 13
                }, this) : undefined,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile",
                    className: "sf-menu-links",
                    children: [
                        nav.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: n.href,
                                className: "sf-menu-big",
                                onClick: ()=>setMenu(false),
                                children: [
                                    n.label,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 20,
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/storefront/components/HeaderTools.tsx",
                                        lineNumber: 104,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, n.href, true, {
                                fileName: "[project]/storefront/components/HeaderTools.tsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/track",
                            onClick: ()=>setMenu(false),
                            children: [
                                "Track your order ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    size: 18,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                                    lineNumber: 108,
                                    columnNumber: 30
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/size-guide",
                            onClick: ()=>setMenu(false),
                            children: [
                                "Size guide ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    size: 18,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                                    lineNumber: 111,
                                    columnNumber: 24
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            onClick: ()=>setMenu(false),
                            children: [
                                "Contact ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    size: 18,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                                    lineNumber: 114,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/HeaderTools.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/HeaderTools.tsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/storefront/components/HeaderTools.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/HeaderTools.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(HeaderTools, "Psxik0OOpQPHX9ksRlqgOs0iQos=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = HeaderTools;
var _c;
__turbopack_context__.k.register(_c, "HeaderTools");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/OfferBar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OfferBar",
    ()=>OfferBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Thin announcement bar above the header. Server renders the bar live at render time (no layout shift on load);
 *  the browser re-checks every 30 s so a scheduled bar switches on/off at the right minute even on a cached page. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/promotions.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function OfferBar({ bars, renderedAt }) {
    _s();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(renderedAt);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OfferBar.useEffect": ()=>{
            setNow(Date.now());
            const t = setInterval({
                "OfferBar.useEffect.t": ()=>setNow(Date.now())
            }["OfferBar.useEffect.t"], 30_000);
            return ({
                "OfferBar.useEffect": ()=>clearInterval(t)
            })["OfferBar.useEffect"];
        }
    }["OfferBar.useEffect"], []);
    const bar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pickBar"])(bars, now);
    if (!bar) return null;
    const body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: bar.title
            }, void 0, false, {
                fileName: "[project]/storefront/components/OfferBar.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            bar.text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sf-offerbar-text",
                children: bar.text
            }, void 0, false, {
                fileName: "[project]/storefront/components/OfferBar.tsx",
                lineNumber: 24,
                columnNumber: 20
            }, this),
            bar.href && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sf-offerbar-cta",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sf-offerbar-cta-label",
                        children: bar.button_text || "Shop now"
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/OfferBar.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                        size: 16,
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/OfferBar.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/OfferBar.tsx",
                lineNumber: 26,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/OfferBar.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: `sf-offerbar sf-offerbar--${bar.tone}`,
        "aria-label": "Offer",
        children: bar.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: bar.href,
            className: "sf-offerbar-inner",
            children: body
        }, void 0, false, {
            fileName: "[project]/storefront/components/OfferBar.tsx",
            lineNumber: 36,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sf-offerbar-inner",
            children: body
        }, void 0, false, {
            fileName: "[project]/storefront/components/OfferBar.tsx",
            lineNumber: 40,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/storefront/components/OfferBar.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_s(OfferBar, "7pQM2X5g7mOoJdHmjvMrn6uojJE=");
_c = OfferBar;
var _c;
__turbopack_context__.k.register(_c, "OfferBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/Overlay.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Overlay",
    ()=>Overlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Modal surface for the menu, bag drawer, filter sheet, size guide and photo zoom.
 *  role=dialog + aria-modal, focus moves in and is trapped, Esc closes, focus returns to the opener, page doesn't scroll.
 *  Motion: CSS transitions (so a close can be reversed mid-way); it slides in over 250 ms and stays mounted for a
 *  quicker ease-in exit (data-state="closed") before it unmounts.
 *  Touch: drag a panel back the way it came to close it (bag → right, menu ← left, sheets ↓ down): it follows the
 *  finger 1:1 and the scrim fades with it; past a quarter of the panel or a flick closes, anything less springs back.
 *  Pulling the wrong way stretches with resistance. A sheet's content scrolls first: the pull only takes over at its top.
 *  Rendered into document.body: an ancestor with backdrop-filter/transform (the sticky header) would otherwise
 *  become the containing block for position: fixed and clip the panel to its own box. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/brand/gestures.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/** Matches --ps-dur-exit (140 ms) plus a frame. */ const EXIT_MS = 160;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';
function Overlay({ open, onClose, title, side, children, footer, hideTitle, bare }) {
    _s();
    const panel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const closeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onClose);
    closeRef.current = onClose;
    // stays true while the exit plays; opening again mid-exit just flips data-state back and the transition reverses
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(open);
    if (open && !shown) setShown(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Overlay.useEffect": ()=>{
            if (open || !shown) return;
            const t = window.setTimeout({
                "Overlay.useEffect.t": ()=>setShown(false)
            }["Overlay.useEffect.t"], EXIT_MS);
            return ({
                "Overlay.useEffect": ()=>window.clearTimeout(t)
            })["Overlay.useEffect"];
        }
    }["Overlay.useEffect"], [
        open,
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Overlay.useEffect": ()=>{
            if (!open) return;
            const opener = document.activeElement;
            const { overflow } = document.body.style;
            document.body.style.overflow = "hidden";
            const first = panel.current?.querySelector("[data-autofocus]") ?? panel.current?.querySelector(FOCUSABLE);
            first?.focus();
            const onKey = {
                "Overlay.useEffect.onKey": (e)=>{
                    if (e.key === "Escape") {
                        e.preventDefault();
                        closeRef.current();
                        return;
                    }
                    if (e.key !== "Tab" || !panel.current) return;
                    const items = [
                        ...panel.current.querySelectorAll(FOCUSABLE)
                    ].filter({
                        "Overlay.useEffect.onKey.items": (el)=>el.offsetParent !== null
                    }["Overlay.useEffect.onKey.items"]);
                    if (!items.length) return;
                    const [a, z] = [
                        items[0],
                        items[items.length - 1]
                    ];
                    if (e.shiftKey && document.activeElement === a) {
                        e.preventDefault();
                        z.focus();
                    } else if (!e.shiftKey && document.activeElement === z) {
                        e.preventDefault();
                        a.focus();
                    }
                }
            }["Overlay.useEffect.onKey"];
            document.addEventListener("keydown", onKey);
            return ({
                "Overlay.useEffect": ()=>{
                    document.removeEventListener("keydown", onKey);
                    document.body.style.overflow = overflow;
                    opener?.focus?.();
                }
            })["Overlay.useEffect"];
        }
    }["Overlay.useEffect"], [
        open
    ]);
    // drag to close (touch)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Overlay.useEffect": ()=>{
            const el = panel.current;
            if (!open || !el || side === "center") return;
            const axis = side === "bottom" ? "y" : "x";
            const sign = side === "left" ? -1 : 1; // the direction that closes it
            let g = null;
            const size = {
                "Overlay.useEffect.size": ()=>axis === "y" ? el.offsetHeight : el.offsetWidth
            }["Overlay.useEffect.size"];
            const paint = {
                "Overlay.useEffect.paint": (dist)=>{
                    el.style.transform = axis === "y" ? `translateY(${dist * sign}px)` : `translateX(${dist * sign}px)`;
                    if (scrim.current) scrim.current.style.opacity = String(1 - Math.max(0, dist) / size());
                }
            }["Overlay.useEffect.paint"];
            const start = {
                "Overlay.useEffect.start": (e)=>{
                    const t = e.touches[0];
                    const skip = e.target.closest("input, textarea, select, [data-swiping], [data-no-drag]");
                    g = e.touches.length === 1 && !skip ? {
                        x0: t.clientX,
                        y0: t.clientY,
                        on: false,
                        dist: 0,
                        vel: new __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Velocity"]()
                    } : null;
                }
            }["Overlay.useEffect.start"];
            const move = {
                "Overlay.useEffect.move": (e)=>{
                    if (!g) return;
                    const t = e.touches[0];
                    const dx = t.clientX - g.x0;
                    const dy = t.clientY - g.y0;
                    if (!g.on) {
                        const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axisOf"])(dx, dy);
                        if (!a) return;
                        // an inner swipe (a bag line) claimed it, or it's the other axis: leave it
                        if (a !== axis || e.target.closest("[data-swiping]")) {
                            g = null;
                            return;
                        }
                        if (axis === "y") {
                            const body = el.querySelector(".sf-panel-body");
                            const inBody = !!body?.contains(e.target);
                            // in the content: scrolling wins unless it's already at the top and the finger goes down
                            if (inBody && (body.scrollTop > 0 || dy < 0)) {
                                g = null;
                                return;
                            }
                        }
                        g.on = true;
                        el.style.transition = "none";
                        if (scrim.current) scrim.current.style.transition = "none";
                    }
                    if (e.cancelable) e.preventDefault();
                    const raw = (axis === "x" ? dx : dy) * sign;
                    g.dist = raw > 0 ? raw : (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rubber"])(raw, size());
                    g.vel.add(raw);
                    paint(g.dist);
                }
            }["Overlay.useEffect.move"];
            const end = {
                "Overlay.useEffect.end": ()=>{
                    if (!g?.on) {
                        g = null;
                        return;
                    }
                    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$brand$2f$gestures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldFinish"])(g.dist, size(), g.vel.get());
                    g = null;
                    // closing: the inline position is cleared in the same frame as data-state="closed" (layout effect below), so
                    // the exit transition starts from where the finger let go
                    if (close) return closeRef.current();
                    el.style.transition = "transform var(--ps-dur-spring) var(--ps-spring)";
                    el.style.transform = "";
                    if (scrim.current) {
                        scrim.current.style.transition = "";
                        scrim.current.style.opacity = "";
                    }
                    window.setTimeout({
                        "Overlay.useEffect.end": ()=>{
                            if (!g) el.style.transition = "";
                        }
                    }["Overlay.useEffect.end"], 500);
                }
            }["Overlay.useEffect.end"];
            el.addEventListener("touchstart", start, {
                passive: true
            });
            el.addEventListener("touchmove", move, {
                passive: false
            });
            el.addEventListener("touchend", end);
            el.addEventListener("touchcancel", end);
            return ({
                "Overlay.useEffect": ()=>{
                    el.removeEventListener("touchstart", start);
                    el.removeEventListener("touchmove", move);
                    el.removeEventListener("touchend", end);
                    el.removeEventListener("touchcancel", end);
                }
            })["Overlay.useEffect"];
        }
    }["Overlay.useEffect"], [
        open,
        side,
        shown
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Overlay.useLayoutEffect": ()=>{
            if (open) return;
            for (const n of [
                panel.current,
                scrim.current
            ])n?.removeAttribute("style");
        }
    }["Overlay.useLayoutEffect"], [
        open
    ]);
    if (!shown || typeof document === "undefined") return null;
    const state = open ? "open" : "closed";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scrim,
                className: "sf-overlay",
                "data-state": state,
                onClick: open ? onClose : undefined,
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/storefront/components/Overlay.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: panel,
                "data-state": state,
                inert: !open,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": id,
                className: `sf-panel sf-panel--${side}${bare ? " sf-panel--bare" : ""}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-panel-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: id,
                                className: hideTitle ? "sf-visually-hidden" : undefined,
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Overlay.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "sf-icon-btn",
                                onClick: onClose,
                                "aria-label": "Close",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 22,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/Overlay.tsx",
                                    lineNumber: 196,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/storefront/components/Overlay.tsx",
                                lineNumber: 195,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/storefront/components/Overlay.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-panel-body",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/Overlay.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    footer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sf-panel-foot",
                        children: footer
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/Overlay.tsx",
                        lineNumber: 200,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/storefront/components/Overlay.tsx",
                lineNumber: 182,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/components/Overlay.tsx",
        lineNumber: 180,
        columnNumber: 5
    }, this), document.body);
}
_s(Overlay, "QON+57ln0T+jcBGV3227sYPGRKg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = Overlay;
var _c;
__turbopack_context__.k.register(_c, "Overlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/PageTransition.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PageTransition",
    ()=>PageTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Smooth page changes: the old page fades out quickly and the new one eases in (View Transitions, through React's
 *  <ViewTransition>; Next runs every navigation inside a transition). Keyed by path, so only moving to another page
 *  animates: changing a filter or the sort order on the same page updates in place. Header, footer and the bag stay
 *  still. Browsers without View Transitions just switch pages as before. Styles: app/styles/page-transitions.css. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function PageTransition({ children }) {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ViewTransition"], {
        enter: "sf-page-in",
        exit: "sf-page-out",
        update: "none",
        default: "none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sf-page",
            children: children
        }, void 0, false, {
            fileName: "[project]/storefront/components/PageTransition.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, path, false, {
        fileName: "[project]/storefront/components/PageTransition.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(PageTransition, "kx72sda92+XlSh1QiZvq/YVQxpY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = PageTransition;
var _c;
__turbopack_context__.k.register(_c, "PageTransition");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/PromoPopup.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PromoPopup",
    ()=>PromoPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** At most ONE pop-up per page view: the highest-priority live one for this page that the visitor hasn't closed.
 *  Never on checkout / order / tracking, never while the bag is open. Esc, the X, the backdrop or the button close it,
 *  and closing is remembered (localStorage; "every visit" uses sessionStorage). Focus is trapped while open. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/cart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/promotions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/Overlay.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$ShoeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/components/ShoeImage.tsx [app-client] (ecmascript)");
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
function store() {
    const safe = (fn)=>{
        try {
            return fn();
        } catch  {
            return null;
        }
    };
    return {
        get: (k)=>safe(()=>localStorage.getItem(k)),
        session: (k)=>safe(()=>sessionStorage.getItem(k))
    };
}
function PromoPopup({ popups }) {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const cart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // closing keeps the pop-up's content while Overlay plays its exit
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PromoPopup.useEffect": ()=>{
            setShown(null);
            setDismissed(false);
            if (!popups.length) return;
            const candidate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pickPopup"])(popups, path, Date.now(), store());
            if (!candidate) return;
            const t = setTimeout({
                "PromoPopup.useEffect.t": ()=>{
                    // re-check at the moment of showing: schedule, page and "already closed in another tab"
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pickPopup"])([
                        candidate
                    ], window.location.pathname, Date.now(), store())) setShown(candidate);
                }
            }["PromoPopup.useEffect.t"], Math.max(0, candidate.delay_seconds) * 1000);
            return ({
                "PromoPopup.useEffect": ()=>clearTimeout(t)
            })["PromoPopup.useEffect"];
        }
    }["PromoPopup.useEffect"], [
        popups,
        path
    ]);
    const close = ()=>{
        if (!shown) return;
        try {
            const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$promotions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["popupKey"])(shown);
            if (shown.frequency === "every_visit") sessionStorage.setItem(key, String(Date.now()));
            else localStorage.setItem(key, String(Date.now()));
        } catch  {
        /* private mode: it may show again, that's all */ }
        setDismissed(true);
    };
    const open = !!shown && !dismissed && !cart.open;
    if (!shown) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$Overlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
        open: open,
        onClose: close,
        title: shown.title,
        side: "center",
        hideTitle: true,
        bare: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `sf-popup${shown.image ? " sf-popup--image" : ""}`,
            children: [
                shown.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sf-popup-img",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$components$2f$ShoeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShoeImage"], {
                        img: shown.image,
                        alt: shown.image.alt || "",
                        sizes: "(min-width: 720px) 360px, 90vw"
                    }, void 0, false, {
                        fileName: "[project]/storefront/components/PromoPopup.tsx",
                        lineNumber: 71,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/storefront/components/PromoPopup.tsx",
                    lineNumber: 70,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sf-popup-copy",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "ps-display sf-popup-title",
                            "aria-hidden": true,
                            children: shown.title
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/PromoPopup.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        shown.text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: shown.text
                        }, void 0, false, {
                            fileName: "[project]/storefront/components/PromoPopup.tsx",
                            lineNumber: 78,
                            columnNumber: 26
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sf-popup-cta",
                            children: [
                                shown.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: shown.href,
                                    className: "ps-btn ps-btn--accent ps-btn--lg",
                                    onClick: close,
                                    "data-autofocus": true,
                                    children: [
                                        shown.button_text || "Shop now",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            size: 18,
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/storefront/components/PromoPopup.tsx",
                                            lineNumber: 82,
                                            columnNumber: 51
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/storefront/components/PromoPopup.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "ps-btn ps-btn--ghost",
                                    onClick: close,
                                    "data-autofocus": shown.href ? undefined : true,
                                    children: "No thanks"
                                }, void 0, false, {
                                    fileName: "[project]/storefront/components/PromoPopup.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/storefront/components/PromoPopup.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/storefront/components/PromoPopup.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/storefront/components/PromoPopup.tsx",
            lineNumber: 68,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/storefront/components/PromoPopup.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_s(PromoPopup, "Y3ZM9Zw+/wJEafuRFGu59w5k9s8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$cart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = PromoPopup;
var _c;
__turbopack_context__.k.register(_c, "PromoPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/components/ShoeImage.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ShoeImage",
    ()=>ShoeImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
;
;
function ShoeImage({ img, alt, sizes, priority, className }) {
    if (!img) return null;
    const src = img.w800 || img.w400 || img.w1600;
    if (!src) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        src: src,
        alt: img.alt || alt,
        fill: true,
        sizes: sizes,
        priority: priority,
        className: className,
        fetchPriority: priority ? "high" : undefined
    }, void 0, false, {
        fileName: "[project]/storefront/components/ShoeImage.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = ShoeImage;
var _c;
__turbopack_context__.k.register(_c, "ShoeImage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/cart.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "MAX_LINES",
    ()=>MAX_LINES,
    "MAX_QTY",
    ()=>MAX_QTY,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * The bag lives in localStorage (no account needed). Prices and sizes in it are only a snapshot: the drawer and
 * the checkout re-check every line against the server (/api/public/cart/check/), and the order endpoint prices
 * everything again on the server anyway.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$public$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/public-client.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const MAX_LINES = 10;
const MAX_QTY = 5;
const KEY = "ps-bag-v1";
const EMPTY = [];
let cache = {
    raw: null,
    lines: EMPTY
};
const listeners = new Set();
function read() {
    const raw = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : window.localStorage.getItem(KEY);
    if (raw === cache.raw) return cache.lines;
    let lines = EMPTY;
    try {
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
            lines = parsed.filter((l)=>l && Number.isInteger(l.variantId) && Number.isInteger(l.qty) && l.qty > 0).slice(0, MAX_LINES);
        }
    } catch  {
    /* corrupted storage: start empty */ }
    cache = {
        raw,
        lines
    };
    return lines;
}
function write(lines) {
    try {
        window.localStorage.setItem(KEY, JSON.stringify(lines));
    } catch  {
    /* private mode / full: the bag still works for this page */ }
    cache = {
        raw: JSON.stringify(lines),
        lines
    };
    listeners.forEach((l)=>l());
}
function subscribe(cb) {
    listeners.add(cb);
    const onStorage = (e)=>{
        if (e.key === KEY) cb();
    }; // other tabs
    window.addEventListener("storage", onStorage);
    return ()=>{
        listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
    };
}
const Ctx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function CartProvider({ children }) {
    _s();
    const lines = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, read, {
        "CartProvider.useSyncExternalStore[lines]": ()=>EMPTY
    }["CartProvider.useSyncExternalStore[lines]"]);
    const ready = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "CartProvider.useSyncExternalStore[ready]": ()=>true
    }["CartProvider.useSyncExternalStore[ready]"], {
        "CartProvider.useSyncExternalStore[ready]": ()=>false
    }["CartProvider.useSyncExternalStore[ready]"]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const add = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[add]": (line, qty = 1)=>{
            const current = read();
            const existing = current.find({
                "CartProvider.useCallback[add].existing": (l)=>l.variantId === line.variantId
            }["CartProvider.useCallback[add].existing"]);
            if (!existing && current.length >= MAX_LINES) {
                return {
                    ok: false,
                    message: `Your bag can hold ${MAX_LINES} different shoes. Call us for bigger orders.`
                };
            }
            if (existing && existing.qty >= MAX_QTY) {
                return {
                    ok: false,
                    message: `Up to ${MAX_QTY} pairs of one size per order.`
                };
            }
            const next = existing ? current.map({
                "CartProvider.useCallback[add]": (l)=>l.variantId === line.variantId ? {
                        ...l,
                        ...line,
                        qty: Math.min(MAX_QTY, l.qty + qty),
                        unavailable: false
                    } : l
            }["CartProvider.useCallback[add]"]) : [
                ...current,
                {
                    ...line,
                    qty: Math.min(MAX_QTY, qty)
                }
            ];
            write(next);
            return {
                ok: true
            };
        }
    }["CartProvider.useCallback[add]"], []);
    const setQty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[setQty]": (variantId, qty)=>{
            write(read().map({
                "CartProvider.useCallback[setQty]": (l)=>l.variantId === variantId ? {
                        ...l,
                        qty: Math.max(1, Math.min(MAX_QTY, qty))
                    } : l
            }["CartProvider.useCallback[setQty]"]));
        }
    }["CartProvider.useCallback[setQty]"], []);
    const remove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[remove]": (variantId)=>write(read().filter({
                "CartProvider.useCallback[remove]": (l)=>l.variantId !== variantId
            }["CartProvider.useCallback[remove]"]))
    }["CartProvider.useCallback[remove]"], []);
    const restore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[restore]": (line, index)=>{
            const current = read().filter({
                "CartProvider.useCallback[restore].current": (l)=>l.variantId !== line.variantId
            }["CartProvider.useCallback[restore].current"]);
            write([
                ...current.slice(0, index),
                line,
                ...current.slice(index)
            ]);
        }
    }["CartProvider.useCallback[restore]"], []);
    const clear = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[clear]": ()=>write([])
    }["CartProvider.useCallback[clear]"], []);
    const recheck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[recheck]": async ()=>{
            const current = read();
            if (!current.length) return [];
            const { lines: fresh } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$public$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publicFetch"])(`/api/public/cart/check/?ids=${current.map({
                "CartProvider.useCallback[recheck]": (l)=>l.variantId
            }["CartProvider.useCallback[recheck]"]).join(",")}`);
            const byId = new Map(fresh.map({
                "CartProvider.useCallback[recheck]": (f)=>[
                        f.variant_id,
                        f
                    ]
            }["CartProvider.useCallback[recheck]"]));
            const notes = [];
            const next = current.map({
                "CartProvider.useCallback[recheck].next": (l)=>{
                    const f = byId.get(l.variantId);
                    const label = `${l.brand} ${l.name} (${l.colour}, ${l.sizeLabel})`;
                    if (!f || !f.orderable || f.availability === "sold_out") {
                        if (!l.unavailable) notes.push(`${label} just sold out.`);
                        return {
                            ...l,
                            unavailable: true
                        };
                    }
                    const price = f.price_paisa ?? l.pricePaisa;
                    if (price !== l.pricePaisa) notes.push(`${label} is now ${(price / 100).toLocaleString("en-IN")} rupees.`);
                    return {
                        ...l,
                        unavailable: false,
                        pricePaisa: price,
                        name: f.article_name ?? l.name,
                        colour: f.colour_name ?? l.colour
                    };
                }
            }["CartProvider.useCallback[recheck].next"]);
            write(next);
            return notes;
        }
    }["CartProvider.useCallback[recheck]"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CartProvider.useMemo[value]": ()=>{
            const live = lines.filter({
                "CartProvider.useMemo[value].live": (l)=>!l.unavailable
            }["CartProvider.useMemo[value].live"]);
            return {
                lines,
                ready,
                open,
                setOpen,
                add,
                setQty,
                remove,
                restore,
                clear,
                recheck,
                count: live.reduce({
                    "CartProvider.useMemo[value]": (n, l)=>n + l.qty
                }["CartProvider.useMemo[value]"], 0),
                subtotal: live.reduce({
                    "CartProvider.useMemo[value]": (n, l)=>n + l.qty * l.pricePaisa
                }["CartProvider.useMemo[value]"], 0)
            };
        }
    }["CartProvider.useMemo[value]"], [
        lines,
        ready,
        open,
        add,
        setQty,
        remove,
        restore,
        clear,
        recheck
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Ctx.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/storefront/lib/cart.tsx",
        lineNumber: 182,
        columnNumber: 10
    }, this);
}
_s(CartProvider, "/EQ1iHW5XTOioeSMnK44vD0Lvbg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = CartProvider;
function useCart() {
    _s1();
    const v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(Ctx);
    if (!v) throw new Error("useCart must be used inside <CartProvider>");
    return v;
}
_s1(useCart, "vseRKStixtRCAgA7lJDFgCF8qLI=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/format.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/** Money is integer paisa everywhere; format to "Rs 12,500" only here, for display. */ __turbopack_context__.s([
    "GENDER_LABEL",
    ()=>GENDER_LABEL,
    "dateTime",
    ()=>dateTime,
    "discountPct",
    ()=>discountPct,
    "normalisePhone",
    ()=>normalisePhone,
    "rs",
    ()=>rs,
    "rupeesString",
    ()=>rupeesString,
    "shortDate",
    ()=>shortDate,
    "sizeName",
    ()=>sizeName,
    "telHref",
    ()=>telHref,
    "whatsappHref",
    ()=>whatsappHref
]);
function rs(paisa) {
    const rupees = paisa / 100;
    const whole = Number.isInteger(rupees);
    return `Rs ${rupees.toLocaleString("en-IN", {
        minimumFractionDigits: whole ? 0 : 2,
        maximumFractionDigits: 2
    })}`;
}
function rupeesString(paisa) {
    return (paisa / 100).toFixed(2);
}
function discountPct(price, compareAt) {
    if (!compareAt || compareAt <= price) return null;
    return Math.round(100 * (compareAt - price) / compareAt);
}
const KTM = "Asia/Kathmandu";
function dateTime(iso) {
    return new Intl.DateTimeFormat("en-GB", {
        timeZone: KTM,
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit"
    }).format(new Date(iso));
}
const GENDER_LABEL = {
    men: "Men",
    women: "Women",
    unisex: "Unisex",
    kids: "Kids"
};
function sizeName(system, label) {
    const s = {
        EU: "EU",
        UK: "UK",
        US_M: "US",
        US_W: "US W"
    }[system] ?? system;
    return `${s} ${label}`;
}
function normalisePhone(value) {
    let d = value.replace(/[\s\-().]/g, "");
    if (d.startsWith("+977")) d = d.slice(4);
    else if (d.startsWith("977") && d.length === 13) d = d.slice(3);
    return /^9[78]\d{8}$/.test(d) ? d : null;
}
function telHref(phone) {
    return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
function whatsappHref(phone, text) {
    const d = normalisePhone(phone);
    return d ? `https://wa.me/977${d}?text=${encodeURIComponent(text)}` : null;
}
function shortDate(date) {
    return new Date(`${date}T12:00:00+05:45`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "Asia/Kathmandu"
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/image-loader.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>imageLoader
]);
"use client";
/**
 * next/image loader for backend photos. The backend stores every photo as `<stem>_400.webp`, `_800.webp` and
 * `_1600.webp`; we return the smallest rendition at least as wide as requested. Anything else (local /public
 * files, absolute URLs without a rendition suffix) is returned unchanged.
 */ const RENDITION = /^(.*)_(400|800|1600)\.webp$/;
function imageLoader({ src, width }) {
    const m = RENDITION.exec(src);
    if (!m) return src;
    const w = width <= 400 ? 400 : width <= 800 ? 800 : 1600;
    return `${m[1]}_${w}.webp`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/promotions.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/** Pure rules for pop-ups and the offer bar (unit-tested in storefront.test.ts). Times are ISO strings from the API. */ __turbopack_context__.s([
    "alreadySeen",
    ()=>alreadySeen,
    "isLive",
    ()=>isLive,
    "ktmDay",
    ()=>ktmDay,
    "pickBar",
    ()=>pickBar,
    "pickPopup",
    ()=>pickPopup,
    "popupAllowedOn",
    ()=>popupAllowedOn,
    "popupKey",
    ()=>popupKey
]);
function isLive(w, now) {
    return (!w.starts_at || Date.parse(w.starts_at) <= now) && (!w.ends_at || now < Date.parse(w.ends_at));
}
const pickBar = (bars, now)=>bars.find((b)=>isLive(b, now)) ?? null;
function popupAllowedOn(path, pages) {
    if (/^\/(checkout|order|track)(\/|$)/.test(path)) return false;
    return pages === "all" || path === "/";
}
function ktmDay(ms) {
    return new Date(ms + (5 * 60 + 45) * 60_000).toISOString().slice(0, 10);
}
const popupKey = (p)=>`ps-popup-${p.id}-${p.version}`;
function alreadySeen(p, store, now) {
    const key = popupKey(p);
    if (p.frequency === "every_visit") return store.session(key) !== null;
    const at = store.get(key);
    if (at === null) return false;
    if (p.frequency === "once") return true;
    return ktmDay(Number(at)) === ktmDay(now);
}
function pickPopup(popups, path, now, store) {
    return popups.find((p)=>isLive(p, now) && popupAllowedOn(path, p.pages) && !alreadySeen(p, store, now)) ?? null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/storefront/lib/public-client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PublicApiError",
    ()=>PublicApiError,
    "publicFetch",
    ()=>publicFetch
]);
/**
 * Browser-side calls to the PUBLIC API (placing orders, tracking, payment screenshots, cart re-check, load more).
 * Same rule as the server: only /api/public/. NEXT_PUBLIC_API_BASE is empty in development (Next rewrites to
 * Django); in production the reverse proxy routes /api/public/ straight to Django.
 */ const BASE = (("TURBOPACK compile-time value", "") ?? "").replace(/\/$/, "");
class PublicApiError extends Error {
    status;
    body;
    constructor(status, body){
        super(typeof body.detail === "string" ? body.detail : `Request failed (${status})`), this.status = status, this.body = body;
    }
}
async function publicFetch(path, init) {
    if (!path.startsWith("/api/public/")) throw new Error(`storefront may only call the public API, got ${path}`);
    let res;
    try {
        res = await fetch(`${BASE}${path}`, {
            ...init,
            credentials: "omit"
        });
    } catch  {
        throw new PublicApiError(0, {
            detail: "No connection. Check your internet and try again."
        });
    }
    const body = await res.json().catch(()=>({}));
    if (!res.ok) {
        if (res.status === 429) body.detail = "Too many tries from this connection. Wait a little, or call the shop.";
        throw new PublicApiError(res.status, body);
    }
    return body;
}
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

//# sourceMappingURL=_1vcpopi7drbay._.js.map