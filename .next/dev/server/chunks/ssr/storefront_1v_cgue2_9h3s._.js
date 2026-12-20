module.exports=[(()=>{"use strict";return["[project]/storefront/app/opengraph-image--metadata.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/app/opengraph-image.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/lib/metadata/get-metadata-route.js [app-rsc] (ecmascript)");
;
;
const imageModule = {
    alt: __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alt"],
    contentType: __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contentType"],
    dynamic: __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dynamic"],
    size: __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$app$2f$opengraph$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["size"]
};
async function __TURBOPACK__default__export__(props) {
    const { __metadata_id__: _, ...params } = await props.params;
    const imageUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fillMetadataSegment"])("/", params, "opengraph-image", false);
    function getImageMetadata(imageMetadata, idParam) {
        const data = {
            alt: imageMetadata.alt,
            type: imageMetadata.contentType || 'image/png',
            url: imageUrl + (idParam ? '/' + idParam : '') + '?' + "2d3562b81df07bcc"
        };
        const { size } = imageMetadata;
        if (size) {
            data.width = size.width;
            data.height = size.height;
        }
        return data;
    }
    return [
        getImageMetadata(imageModule, '')
    ];
}
}),"[project]/storefront/app/opengraph-image.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "alt",
    ()=>alt,
    "contentType",
    ()=>contentType,
    "default",
    ()=>OpengraphImage,
    "dynamic",
    ()=>dynamic,
    "size",
    ()=>size
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/og.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/storefront/lib/api.ts [app-rsc] (ecmascript)");
;
;
;
const alt = "Premium Shoe: genuine sports shoes in Kathmandu";
const size = {
    width: 1200,
    height: 630
};
const contentType = "image/png";
const dynamic = "force-static"; // drawn once at build time (static export)
async function OpengraphImage() {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$storefront$2f$lib$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])();
    const accent = /^#[0-9a-fA-F]{6}$/.test(s.accent_color) ? s.accent_color : "#FF5A1F";
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ImageResponse"](/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: "100%",
            height: "100%",
            display: "flex",
            background: "#F6F5F2",
            position: "relative",
            padding: 80,
            flexDirection: "column",
            justifyContent: "flex-end"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    right: -80,
                    top: -40,
                    width: 420,
                    height: 760,
                    background: accent,
                    transform: "skewX(-18deg)"
                }
            }, void 0, false, {
                fileName: "[project]/storefront/app/opengraph-image.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: 30,
                    fontWeight: 700,
                    letterSpacing: 6,
                    color: "#3A3A40",
                    textTransform: "uppercase"
                },
                children: "Kathmandu · Sports shoes"
            }, void 0, false, {
                fileName: "[project]/storefront/app/opengraph-image.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: 150,
                    fontWeight: 900,
                    color: "#0E0E10",
                    lineHeight: 0.9,
                    letterSpacing: -4,
                    textTransform: "uppercase",
                    marginTop: 16
                },
                children: s.shop_name
            }, void 0, false, {
                fileName: "[project]/storefront/app/opengraph-image.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontSize: 36,
                    color: "#3A3A40",
                    marginTop: 28
                },
                children: "Genuine pairs. Cash on delivery. We call to confirm."
            }, void 0, false, {
                fileName: "[project]/storefront/app/opengraph-image.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/storefront/app/opengraph-image.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this), size);
}
}),"[project]/storefront/lib/api.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/**
 * BUILD-TIME client for the PUBLIC API only (/api/public/...). The storefront must never call /api/admin/.
 *
 * The production site is a static export: these calls run once, during `next build`, and their answers are baked
 * into the HTML. The backend starts a new build when products, settings or promotions change
 * (backend/apps/core/sitebuild.py). Anything that must be live is fetched in the browser instead (lib/public-client.ts).
 */ __turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "attempt",
    ()=>attempt,
    "getArticle",
    ()=>getArticle,
    "getArticles",
    ()=>getArticles,
    "getBrands",
    ()=>getBrands,
    "getCategories",
    ()=>getCategories,
    "getCheckoutOptions",
    ()=>getCheckoutOptions,
    "getHome",
    ()=>getHome,
    "getPromotions",
    ()=>getPromotions,
    "getSettings",
    ()=>getSettings,
    "getSitemap",
    ()=>getSitemap,
    "publicGet",
    ()=>publicGet
]);
;
const BASE = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");
class ApiError extends Error {
    status;
    constructor(status, path){
        super(`API ${status} for ${path}`), this.status = status;
    }
}
async function publicGet(path) {
    if (!path.startsWith("/api/public/") && path !== "/api/health/") {
        throw new Error(`storefront may only call the public API, got ${path}`);
    }
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) throw new ApiError(res.status, path);
    return res.json();
}
async function attempt(p) {
    try {
        return {
            data: await p,
            error: null
        };
    } catch (e) {
        return {
            data: null,
            error: e
        };
    }
}
const DEFAULT_SETTINGS = {
    shop_name: "Premium Shoe",
    shop_phone: "",
    shop_email: "",
    shop_address: "",
    shop_hours: "",
    shop_map_url: "",
    accent_color: "#FF5A1F",
    social_instagram: "",
    social_facebook: "",
    social_tiktok: "",
    confirm_call_hours: 4,
    reservation_hold_hours: 48,
    delivery_charge_inside_valley_paisa: 10000,
    delivery_charge_outside_valley_paisa: 25000
};
async function getSettings() {
    try {
        return {
            ...DEFAULT_SETTINGS,
            ...await publicGet("/api/public/settings/")
        };
    } catch  {
        return DEFAULT_SETTINGS;
    }
}
const getHome = ()=>publicGet("/api/public/home/");
const NO_PROMOTIONS = {
    slides: [],
    banners: [],
    bars: [],
    popups: [],
    now: ""
};
async function getPromotions() {
    try {
        return await publicGet("/api/public/promotions/");
    } catch  {
        return NO_PROMOTIONS;
    }
}
const getCategories = ()=>publicGet("/api/public/categories/");
const getBrands = ()=>publicGet("/api/public/brands/");
const getCheckoutOptions = ()=>publicGet("/api/public/checkout/options/");
const getSitemap = ()=>publicGet("/api/public/sitemap/");
function getArticles(query) {
    const qs = typeof query === "string" ? query : query.toString();
    return publicGet(`/api/public/articles/${qs ? `?${qs}` : ""}`);
}
async function getArticle(slug) {
    try {
        return await publicGet(`/api/public/articles/${encodeURIComponent(slug)}/`);
    } catch (e) {
        if (e instanceof ApiError && e.status === 404) return null;
        throw e;
    }
}
})]})(),"[project]/storefront/app/opengraph-image--metadata.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/storefront/app/opengraph-image--metadata.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=storefront_1v_cgue2_9h3s._.js.map