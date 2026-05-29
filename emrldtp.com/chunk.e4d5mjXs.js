var _ = Object.defineProperty;
var y = (s, e, t) => e in s ? _(s, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : s[e] = t;
var d = (s, e, t) => y(s, typeof e != "symbol" ? e + "" : e, t);
import {
    o as k,
    n as g,
    k as b,
    q as m,
    P as N,
    a as w,
    I as P,
    p as S
} from "./chunk.C_R0OOVm.js";
try {
    let s = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {},
        e = new s.Error().stack;
    e && (s._sentryDebugIds = s._sentryDebugIds || {}, s._sentryDebugIds[e] = "a9cc66c7-c225-407f-bc19-12323842e3f7", s._sentryDebugIdIdentifier = "sentry-dbid-a9cc66c7-c225-407f-bc19-12323842e3f7")
} catch {} {
    let s = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {};
    s._sentryModuleMetadata = s._sentryModuleMetadata || {}, s._sentryModuleMetadata[new s.Error().stack] = Object.assign({}, s._sentryModuleMetadata[new s.Error().stack], {
        "_sentryBundlerPluginAppKey:automonetization": !0
    })
}
const T = "/link-switch/v1/convert",
    A = "https://hello2.com/";

function E(s) {
    return async t => {
        const {
            trs: r,
            incoming_url: n,
            ...o
        } = t, i = `${s}${T}?location=${encodeURIComponent(n)}&trs=${r}`;
        try {
            const a = await fetch(i, {
                method: "POST",
                body: JSON.stringify(o)
            });
            if (!a.ok) throw new Error(`HTTP error! status: ${a.status}`);
            const c = await a.json();
            if (!c || !c.results) throw new Error("Invalid response data");
            return c.results
        } catch (a) {
            throw console.error("Error fetching partner URLs:", a), a
        }
    }
}
class M {
    constructor(e, t, r) {
        d(this, "processedNodes");
        d(this, "getAffiliatedUrls");
        d(this, "processedNotSelectedNodes", e => {
            e.forEach(t => {
                const {
                    host: r,
                    path: n,
                    params: o
                } = b(t.href), i = m(t);
                this.collectorApi.collectToolMissing({
                    host: r,
                    path: n,
                    params: o,
                    selector: i,
                    journey_id: "",
                    install_type: P.PARTNER,
                    monetization_version: "",
                    monetization_texts_version: "",
                    recommendation_blocks_version: "",
                    highlights_block_version: "",
                    content: t.textContent ? ? "",
                    product_type: w.Linkswitcher,
                    promo_kind: N.External
                })
            })
        });
        d(this, "processNodes", e => {
            const t = new Map,
                r = [];
            return e.forEach(n => {
                if (!this.addNodeToProcessedNodes(n)) return;
                const {
                    href: o
                } = n;
                r.push(o);
                const i = t.get(o) || [];
                i.push(n), t.set(o, i)
            }), {
                nodesMap: t,
                urls: r
            }
        });
        d(this, "addNodeToProcessedNodes", e => {
            const {
                href: t
            } = e, r = this.processedNodes.get(t) || [];
            return r.includes(e) ? !1 : (r.push(e), this.processedNodes.set(t, r), !0)
        });
        d(this, "getPageUrl", e => {
            const {
                hostname: t
            } = window.location;
            return t === "localhost" ? A : e
        });
        d(this, "addAttributionParams", (e, t, r) => {
            const n = S(e);
            if (!n) return e;
            const o = n.searchParams;
            return (!o.has("product_type") && r !== "tp_unwrapped" || o.get("product_type") === "linkswitcher" || o.get("product_type") === "partner") && (o.set("product_type", "linkswitcher"), t.setAttribute("data-product-type", "linkswitcher")), n.toString()
        });
        d(this, "addRelAttribute", e => {
            e.rel = "noopener nofollow sponsored"
        });
        this.infoSink = e, this.scriptOrigin = t, this.collectorApi = r, this.processedNodes = new Map, this.getAffiliatedUrls = E(this.scriptOrigin)
    }
    async execute({
        nodes: e,
        pageUrl: t,
        marker: r,
        trs: n
    }, o) {
        const i = e.filter(l => /^https?:\/\//i.test(l.href)).filter(l => !k(l.href)),
            {
                nodesMap: a,
                urls: c
            } = this.processNodes(i);
        if (c.length) {
            const l = await this.getAffiliatedUrls({
                incoming_url: this.getPageUrl(t),
                trs: n,
                marker: r,
                origin_urls: c
            });
            this.switchLinks(l, a, o), g("[tp] link_switcher convert links");
            const f = this.infoSink.get("link_switcher_links"),
                p = Object.entries(l).map(([h, {
                    partner_url: u
                }]) => ({
                    originalUrl: h,
                    partnerUrl: u
                }));
            f ? f.push(...p) : this.infoSink.set("link_switcher_links", p)
        }
    }
    switchLinks(e, t, r) {
        const n = new Set;
        Object.entries(e).forEach(([i, {
            partner_url: a,
            status: c
        }]) => {
            const l = t.get(i);
            if (l && (l.forEach(f => n.add(f)), !c || c === "converted" || c === "tp_unwrapped")) {
                const f = l.reduce((p, h) => {
                    const u = this.addAttributionParams(a, h, c);
                    return this.addRelAttribute(h), p.set(h, {
                        href: u,
                        type: "added"
                    }), p
                }, new Map);
                r && r.setHrefs(f)
            }
        });
        const o = Array.from(t.values()).flat().filter(i => !n.has(i));
        this.processedNotSelectedNodes(o)
    }
}

function L({
    collectorApi: s,
    scriptOrigin: e,
    pageUrl: t,
    marker: r,
    trs: n,
    enabled: o,
    subscribe: i,
    protector: a,
    infoSink: c,
    isIncognito: l
}) {
    g("[tp] link_switcher init");
    const f = new M(c, e, s);
    s.collectScriptInit({
        is_incognito: l,
        referrer: document.referrer,
        has_adblock: !1,
        product_type: w.Linkswitcher
    }), o && i(h => {
        h.length > 0 && f.execute({
            nodes: h,
            marker: r,
            pageUrl: t,
            trs: n
        }, a)
    })
}
export {
    L as initLinkSwitcher
};
//# sourceMappingURL=chunk.e4d5mjXs.js.map