(function() {
    if (!window.location.protocol.startsWith("http")) return;
    const u = {
        WindowOpen: window.open.bind(window),
        SetAttribute: Element.prototype.setAttribute,
        CloneNode: Element.prototype.cloneNode,
        replaceChild: Element.prototype.replaceChild
    };
    let w = document.currentScript;
    w || (w = document.body.querySelector("script"));
    const m = new URL(w.src),
        v = m.searchParams,
        M = m.origin,
        A = m.host,
        O = m.pathname,
        C = window.location.origin + window.location.pathname,
        k = new URL(window.location.href).searchParams.get("monetization-debug");
    if (k ? .startsWith("dev-") && !m.pathname.includes("/dev")) {
        const n = k.slice(4),
            t = document.createElement("script");
        t.src = `${M}/dev/${n}/entrypoint.js?${m.searchParams.toString()}`, document.head.appendChild(t);
        return
    }
    const R = "0a568f15-f903-46cd-90dc-f6d36b964e30",
        U = "chunk.C_R0OOVm.js",
        W = 4,
        L = "tp.media",
        $ = "tp.media/r",
        H = ["tp.st", "tpo.li", "tpo.lu", "tpo.lv", "tpo.mx", "tpk.lu", "tpk.lv", "tpk.mx", "tpk.ro", "tpx.gr", "tpx.li", "tpx.lt", "tpx.lu", "tpx.lv", "tpm.li", "tpm.lv"],
        x = n => H.some(t => n.endsWith(t)),
        D = /^https?:\/\/(www\.)?c\d+.travelpayouts.com/gm,
        N = {
            165174: [L, ...H],
            218415: [L, ...H],
            200286: [L, ...H]
        },
        z = [177246],
        B = "re";
    class j {
        constructor(t) {
            this.domain = t
        }
        swap(t) {
            if (this.domain.includes("localhost")) return t;
            try {
                const r = new URL(t);
                return (r.hostname + r.pathname).endsWith($) ? (r.host = this.domain, r.pathname = B, r.toString()) : t
            } catch {}
            return t
        }
    }
    class F {
        constructor(t, r) {
            this.linkSwapper = r;
            t && N[t] && this.setIgnoredHosts(N[t]), this.protectHrefSetAttribute(), this.protectCloneAttribute(), this.protectReplaceChild(), this.addGlobalClickInterceptor()
        }
        nodes = new Set;
        tpHrefs = new WeakMap;
        ignoredHosts = [];
        removedTpAnchorsSubscribers = new Set;
        removedTpAnchors = new Set;
        setIgnoredHosts(t) {
            this.ignoredHosts.push(...t)
        }
        addedAnchorsUpdate = (t, r) => {
            if (t) {
                const o = new Set(Array.from(t).filter(s => !this.nodes.has(s)));
                this.protectHref(o);
                const e = new Map;
                o.forEach(s => {
                    this.nodes.add(s), _(s.href) && e.set(s, {
                        href: s.href,
                        type: "partner"
                    })
                }), this.setHrefs(e)
            }
            if (r) {
                r.forEach(e => {
                    this.nodes.delete(e)
                });
                const o = r.filter(e => this.tpHrefs.has(e));
                o.length > 0 && o.forEach(e => {
                    this.removedTpAnchors.add(e)
                }), this.notifyRemovedTpAnchors()
            }
        };
        setHrefs = t => {
            const r = new Set(t.keys());
            this.protectHref(r), t.forEach((o, e) => {
                try {
                    const s = this.tpHrefs.get(e),
                        c = s ? { ...s,
                            href: o.href
                        } : o;
                    c.href = this.linkSwapper.swap(c.href), this.tpHrefs.set(e, c), u.SetAttribute.call(e, "href", c.href)
                } catch {}
            })
        };
        protectHref(t) {
            t.forEach(r => {
                if (!this.nodes.has(r)) try {
                    Object.defineProperty(r, "href", {
                        get: () => {
                            const o = this.tpHrefs.get(r) ? .href ? ? r.getAttribute("href");
                            if (o === null) return "";
                            try {
                                return new URL(o, window.location.origin).href
                            } catch {
                                return o
                            }
                        },
                        set: o => {
                            r.setAttribute("href", o)
                        },
                        configurable: !1
                    })
                } catch {}
            })
        }
        removedTpAnchorsSubscribe(t) {
            this.removedTpAnchorsSubscribers.add(t)
        }
        notifyRemovedTpAnchors() {
            this.removedTpAnchorsSubscribers.size > 0 && (this.removedTpAnchorsSubscribers.forEach(t => t(this.removedTpAnchors)), this.removedTpAnchors = new Set)
        }
        protectHrefSetAttribute() {
            const {
                tpHrefs: t,
                ignoredHosts: r
            } = this;
            Element.prototype.setAttribute = function(o, e) {
                try {
                    if (o === "href" && T(this)) {
                        const s = t.get(this),
                            c = r.some(f => this.href.includes(f)),
                            d = s ? .type === "partner";
                        if ((!s || s && c && d) && u.SetAttribute.call(this, o, e), s && !c && _(e)) {
                            u.SetAttribute.call(this, o, e);
                            const f = { ...s,
                                href: e
                            };
                            t.set(this, f)
                        }
                    } else u.SetAttribute.call(this, o, e)
                } catch {}
            }
        }
        protectCloneAttribute() {
            const {
                tpHrefs: t,
                ignoredHosts: r
            } = this;
            Element.prototype.cloneNode = function(o) {
                try {
                    if (T(this)) {
                        const e = t.get(this),
                            s = r.some(d => this.href.includes(d)),
                            c = e ? .type === "partner";
                        if (!e || e && s && c) return u.CloneNode.call(this, o);
                        if (e && !s) return this
                    }
                } catch {}
                return u.CloneNode.call(this, o)
            }
        }
        protectReplaceChild() {
            const {
                tpHrefs: t,
                ignoredHosts: r
            } = this;
            Element.prototype.replaceChild = function(o, e) {
                try {
                    if (T(e)) {
                        const s = t.get(e),
                            c = r.some(f => e.href.includes(f)),
                            d = s ? .type === "partner";
                        if (!s || s && c && d) return u.replaceChild.call(this, o, e);
                        if (s && !c) return e
                    }
                } catch {}
                return u.replaceChild.call(this, o, e)
            }
        }
        addGlobalClickInterceptor() {
            const {
                tpHrefs: t,
                ignoredHosts: r
            } = this;
            document.addEventListener("click", o => {
                const e = o.target instanceof HTMLElement ? o.target : null,
                    s = e ? e.closest("a") : null;
                if (s && T(s) && this.nodes.has(s)) {
                    const c = t.get(s),
                        d = r.some(g => s.href.includes(g)),
                        f = c ? .type === "partner";
                    if (c && !(d && f)) {
                        const g = s.getAttribute("target") || "_self";
                        o.preventDefault(), u.WindowOpen(c.href, g)
                    }
                }
            }, {
                capture: !0
            })
        }
    }
    try {
        K()
    } catch (n) {
        P(n)
    }

    function K() {
        console.log("[tp] entrypoint init");
        const {
            marker: n,
            trs: t
        } = q();
        if (!n && !t) return;
        const r = new j(A),
            s = t && z.includes(t) ? void 0 : new F(t, r);
        Y(() => {
            const c = V();
            s && c(s.addedAnchorsUpdate), P({
                marker: n,
                trs: t,
                pageUrl: C,
                primordials: u,
                protector: s,
                linkSwapper: r,
                scriptOrigin: M,
                subscribe: c
            })
        })
    }

    function q() {
        const n = v.get("marker"),
            t = v.get("t"),
            r = t ? parseInt(t, 10) : null;
        return {
            marker: n,
            trs: r
        }
    }

    function I(n) {
        window[R] = n
    }

    function P(n) {
        if (window.location.href.startsWith("http://localhost:8080")) {
            I(n);
            return
        }
        const t = document.createElement("script"),
            r = `//${A}${O.split("/").slice(0,-1).join("/")}/${U}`;
        t.type = "module", t.async = !0, t.src = r, document.head.appendChild(t), I(n)
    }

    function G(n) {
        return A.includes("localhost") ? !1 : n.endsWith(A)
    }

    function _(n) {
        if (!n) return !1;
        let t;
        try {
            t = new URL(n).hostname
        } catch {
            return !1
        }
        return !!(t.endsWith(L) || x(t) || G(t) || n.match(D) !== null)
    }

    function T(n) {
        return n.nodeType === Node.ELEMENT_NODE && n.nodeName === "A"
    }

    function J(n) {
        return n.href === ""
    }

    function X(n) {
        try {
            const t = window.location,
                r = new URL(n.href),
                o = `${t.host}${t.pathname}${t.search}`,
                e = `${r.host}${r.pathname}${r.search}`;
            return o === e
        } catch {
            return !1
        }
    }

    function Q(n) {
        const t = n.href.trim();
        return t.startsWith("http://") || t.startsWith("https://")
    }

    function b(n) {
        return T(n) && Q(n) && !J(n) && !X(n)
    }

    function V() {
        function n(a, h) {
            if (a instanceof HTMLElement) {
                const l = a.getElementsByTagName("a") ? ? [];
                for (let i = 0; i < l.length; i += 1) b(l[i]) && h.add(l[i])
            }
        }

        function t(a) {
            let h;
            const l = new Set,
                i = new Set;
            return (p, y, S) => {
                clearTimeout(h), y.forEach(E => l.add(E)), S.forEach(E => i.add(E)), h = setTimeout(() => {
                    p.forEach(E => E(Array.from(l), Array.from(i))), l.clear(), i.clear()
                }, a)
            }
        }
        const r = t(0);

        function o(a, h, l) {
            a.forEach(i => {
                const p = new MutationObserver(y => {
                    y.forEach(S => {
                        S.type === "attributes" && b(S.target) && r(l, new Set([S.target]), new Set)
                    })
                });
                p.observe(i, {
                    attributes: !0,
                    attributeFilter: ["href"]
                }), h.set(i, () => p.disconnect())
            })
        }
        const e = new Set,
            s = new Set,
            c = new WeakMap,
            d = Array.from(document.querySelectorAll("a")).filter(a => b(a));
        r(e, new Set(d), new Set), d.forEach(a => s.add(a)), o(d, c, e);
        const f = a => typeof a != "function" || e.has(a) || e.size >= W ? null : (e.add(a), a(Array.from(s), null), () => {
            e.delete(a)
        });
        return new MutationObserver(a => {
            const h = new Set,
                l = new Set;
            a.forEach(i => {
                i.type === "childList" && (i.removedNodes.forEach(p => {
                    b(p) ? l.add(p) : n(p, l)
                }), i.addedNodes.forEach(p => {
                    b(p) ? h.add(p) : n(p, h)
                }))
            }), h.forEach(i => {
                if (l.has(i)) {
                    h.delete(i), l.delete(i);
                    return
                }
                s.add(i), o([i], c, e)
            }), l.forEach(i => {
                s.delete(i), c.get(i) ? .(), c.delete(i)
            }), (h.size > 0 || l.size > 0) && r(e, h, l)
        }).observe(document.body, {
            childList: !0,
            subtree: !0
        }), f
    }

    function Y(n) {
        if (document.body) {
            n();
            return
        }
        const r = setInterval(() => {
            document.body && (clearInterval(r), n())
        }, 20);
        setTimeout(() => {
            clearInterval(r)
        }, 1e4)
    }
})();