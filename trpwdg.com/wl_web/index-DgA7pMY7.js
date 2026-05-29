import {
    g as Fc,
    w as Ac,
    a as Ec,
    _ as w,
    i as Sn,
    f as fi,
    b as Ri,
    c as bn,
    d as zs,
    k as Ie,
    h as Mc,
    N as Sc,
    x as Ic,
    I as Dc,
    e as me,
    u as o,
    j as B,
    A as St,
    l as Z,
    m as Oc,
    n as q,
    s as _,
    y as ee,
    F as Lc,
    o as Rc,
    p as Hr,
    q as vi,
    r as Be,
    t as We,
    v as _t,
    z as Je,
    S as Wa,
    B as Ze,
    C as _e,
    D as ut,
    E as Ut,
    G as Hs,
    T as Dr,
    H as Cn,
    J as Gs,
    K as Pc,
    L as Zs,
    M as Se,
    O as Bc,
    P as Ks,
    Q as $c,
    R as To,
    U as In,
    V as jc,
    W as Vc,
    X as za,
    Y as qc,
    Z as Ha,
    $ as Uc,
    a0 as Qc,
    a1 as Wc,
    a2 as zc,
    a3 as ua,
    a4 as Hc,
    a5 as ko,
    a6 as Gc,
    a7 as At,
    a8 as Ys,
    a9 as da,
    aa as qr,
    ab as Ct,
    ac as T,
    ad as nt,
    ae as Kt,
    af as Yt,
    ag as Mt,
    ah as Zc,
    ai as Kc,
    aj as Yc,
    ak as Jc,
    al as Xc,
    am as eu,
    an as No,
    ao as tu,
    ap as ru,
    aq as nu,
    ar as iu
} from "./main-C2rk_mqw.js";
var au = {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
};
const ou = /* @__PURE__ */ Fc(au);
var su = /\s([^'"/\s><]+?)[\s/>]|([^\s=]+)=\s?(".*?"|'.*?')/g;

function xo(t) {
    var e = {
            type: "tag",
            name: "",
            voidElement: !1,
            attrs: {},
            children: []
        },
        r = t.match(/<\/?([^\s]+?)[/\s>]/);
    if (r && (e.name = r[1], (ou[r[1]] || t.charAt(t.length - 2) === "/") && (e.voidElement = !0), e.name.startsWith("!--"))) {
        var n = t.indexOf("-->");
        return {
            type: "comment",
            comment: n !== -1 ? t.slice(4, n) : ""
        };
    }
    for (var i = new RegExp(su), a = null;
        (a = i.exec(t)) !== null;)
        if (a[0].trim())
            if (a[1]) {
                var s = a[1].trim(),
                    l = [s, ""];
                s.indexOf("=") > -1 && (l = s.split("=")), e.attrs[l[0]] = l[1], i.lastIndex--;
            } else a[2] && (e.attrs[a[2]] = a[3].trim().substring(1, a[3].length - 1));
    return e;
}
var lu = /<[a-zA-Z0-9\-\!\/](?:"[^"]*"|'[^']*'|[^'">])*>/g,
    cu = /^\s*$/,
    uu = /* @__PURE__ */ Object.create(null);

function Js(t, e) {
    switch (e.type) {
        case "text":
            return t + e.content;
        case "tag":
            return t += "<" + e.name + (e.attrs ? function(r) {
                var n = [];
                for (var i in r) n.push(i + '="' + r[i] + '"');
                return n.length ? " " + n.join(" ") : "";
            }(e.attrs) : "") + (e.voidElement ? "/>" : ">"), e.voidElement ? t : t + e.children.reduce(Js, "") + "</" + e.name + ">";
        case "comment":
            return t + "<!--" + e.comment + "-->";
    }
}
var du = {
    parse: function(t, e) {
        e || (e = {}), e.components || (e.components = uu);
        var r, n = [],
            i = [],
            a = -1,
            s = !1;
        if (t.indexOf("<") !== 0) {
            var l = t.indexOf("<");
            n.push({
                type: "text",
                content: l === -1 ? t : t.substring(0, l)
            });
        }
        return t.replace(lu, function(c, u) {
            if (s) {
                if (c !== "</" + r.name + ">") return;
                s = !1;
            }
            var h, d = c.charAt(1) !== "/",
                f = c.startsWith("<!--"),
                p = u + c.length,
                m = t.charAt(p);
            if (f) {
                var y = xo(c);
                return a < 0 ? (n.push(y), n) : ((h = i[a]).children.push(y), n);
            }
            if (d && (a++, (r = xo(c)).type === "tag" && e.components[r.name] && (r.type = "component", s = !0), r.voidElement || s || !m || m === "<" || r.children.push({
                    type: "text",
                    content: t.slice(p, t.indexOf("<", p))
                }), a === 0 && n.push(r), (h = i[a - 1]) && h.children.push(r), i[a] = r), (!d || r.voidElement) && (a > -1 && (r.voidElement || r.name === c.slice(2, -1)) && (a--, r = a === -1 ? n : i[a]), !s && m !== "<" && m)) {
                h = a === -1 ? n : i[a].children;
                var v = t.indexOf("<", p),
                    g = t.slice(p, v === -1 ? void 0 : v);
                cu.test(g) && (g = " "), (v > -1 && a + h.length >= 0 || g !== " ") && h.push({
                    type: "text",
                    content: g
                });
            }
        }), n;
    },
    stringify: function(t) {
        return t.reduce(function(e, r) {
            return e + Js("", r);
        }, "");
    }
};
const Pi = (t, e) => {
        var n;
        if (!t) return !1;
        const r = ((n = t.props) == null ? void 0 : n.children) ? ? t.children;
        return e ? r.length > 0 : !!r;
    },
    Bi = (t) => {
        var r, n;
        if (!t) return [];
        const e = ((r = t.props) == null ? void 0 : r.children) ? ? t.children;
        return (n = t.props) != null && n.i18nIsDynamicList ? Or(e) : e;
    },
    hu = (t) => Array.isArray(t) && t.every(fi),
    Or = (t) => Array.isArray(t) ? t : [t],
    fu = (t, e) => {
        const r = {
            ...e
        };
        return r.props = Object.assign(t.props, e.props), r;
    },
    Xs = (t, e) => {
        if (!t) return "";
        let r = "";
        const n = Or(t),
            i = e != null && e.transSupportBasicHtmlNodes ? e.transKeepBasicHtmlNodesFor ? ? [] : [];
        return n.forEach((a, s) => {
            if (Sn(a))
                r += `${a}`;
            else if (fi(a)) {
                const {
                    props: l,
                    type: c
                } = a, u = Object.keys(l).length, h = i.indexOf(c) > -1, d = l.children;
                if (!d && h && !u)
                    r += `<${c}/>`;
                else if (!d && (!h || u) || l.i18nIsDynamicList)
                    r += `<${s}></${s}>`;
                else if (h && u === 1 && Sn(d))
                    r += `<${c}>${d}</${c}>`;
                else {
                    const f = Xs(d, e);
                    r += `<${s}>${f}</${s}>`;
                }
            } else if (a === null)
                Ri("Trans: the passed in value is invalid - seems you passed in a null child.");
            else if (bn(a)) {
                const {
                    format: l,
                    ...c
                } = a, u = Object.keys(c);
                if (u.length === 1) {
                    const h = l ? `${u[0]}, ${l}` : u[0];
                    r += `{{${h}}}`;
                } else
                    Ri("react-i18next: the passed in object contained more than one variable - the object should look like {{ value, format }} where format is optional.", a);
            } else
                Ri("Trans: the passed in value is invalid - seems you passed in a variable like {number} - please pass in variables for interpolation as full objects like {{number}}.", a);
        }), r;
    },
    pu = (t, e, r, n, i, a) => {
        if (e === "") return [];
        const s = n.transKeepBasicHtmlNodesFor || [],
            l = e && new RegExp(s.map((v) => `<${v}`).join("|")).test(e);
        if (!t && !l && !a) return [e];
        const c = {},
            u = (v) => {
                Or(v).forEach((b) => {
                    Sn(b) || (Pi(b) ? u(Bi(b)) : bn(b) && !fi(b) && Object.assign(c, b));
                });
            };
        u(t);
        const h = du.parse(`<0>${e}</0>`),
            d = {
                ...c,
                ...i
            },
            f = (v, g, b) => {
                var x;
                const C = Bi(v),
                    F = m(C, g.children, b);
                return hu(C) && F.length === 0 || (x = v.props) != null && x.i18nIsDynamicList ? C : F;
            },
            p = (v, g, b, C, F) => {
                v.dummy ? (v.children = g, b.push(Mc(v, {
                    key: C
                }, F ? void 0 : g))) : b.push(...Sc.map([v], (x) => {
                    const k = {
                        ...x.props
                    };
                    return delete k.i18nIsDynamicList, w(x.type, {
                        ...k,
                        key: C,
                        ref: x.ref
                    }, F ? null : g);
                }));
            },
            m = (v, g, b) => {
                const C = Or(v);
                return Or(g).reduce((x, k, D) => {
                    var P, L;
                    const S = ((L = (P = k.children) == null ? void 0 : P[0]) == null ? void 0 : L.content) && r.services.interpolator.interpolate(k.children[0].content, d, r.language);
                    if (k.type === "tag") {
                        let N = C[parseInt(k.name, 10)];
                        b.length === 1 && !N && (N = b[0][k.name]), N || (N = {});
                        const E = Object.keys(k.attrs).length !== 0 ? fu({
                                props: k.attrs
                            }, N) : N,
                            O = fi(E),
                            U = O && Pi(k, !0) && !k.voidElement,
                            W = l && bn(E) && E.dummy && !O,
                            ie = bn(t) && Object.hasOwnProperty.call(t, k.name);
                        if (Sn(E)) {
                            const $ = r.services.interpolator.interpolate(E, d, r.language);
                            x.push($);
                        } else if (Pi(E) || U) {
                            const $ = f(E, k, b);
                            p(E, $, x, D);
                        } else if (W) {
                            const $ = m(C, k.children, b);
                            p(E, $, x, D);
                        } else if (Number.isNaN(parseFloat(k.name)))
                            if (ie) {
                                const $ = f(E, k, b);
                                p(E, $, x, D, k.voidElement);
                            } else if (n.transSupportBasicHtmlNodes && s.indexOf(k.name) > -1)
                            if (k.voidElement)
                                x.push(w(k.name, {
                                    key: `${k.name}-${D}`
                                }));
                            else {
                                const $ = m(C, k.children, b);
                                x.push(w(k.name, {
                                    key: `${k.name}-${D}`
                                }, $));
                            }
                        else if (k.voidElement)
                            x.push(`<${k.name} />`);
                        else {
                            const $ = m(C, k.children, b);
                            x.push(`<${k.name}>${$}</${k.name}>`);
                        } else if (bn(E) && !O) {
                            const $ = k.children[0] ? S : null;
                            $ && x.push($);
                        } else
                            p(E, S, x, D, k.children.length !== 1 || !S);
                    } else if (k.type === "text") {
                        const N = n.transWrapTextNodes,
                            E = a ? n.unescape(r.services.interpolator.interpolate(k.content, d, r.language)) : r.services.interpolator.interpolate(k.content, d, r.language);
                        N ? x.push(w(N, {
                            key: `${k.name}-${D}`
                        }, E)) : x.push(E);
                    }
                    return x;
                }, []);
            },
            y = m([{
                dummy: !0,
                children: t || []
            }], h, Or(t || []));
        return Bi(y[0]);
    };

function _u({
    children: t,
    count: e,
    parent: r,
    i18nKey: n,
    context: i,
    tOptions: a = {},
    values: s,
    defaults: l,
    components: c,
    ns: u,
    i18n: h,
    t: d,
    shouldUnescape: f,
    ...p
}) {
    var N, E, O, U;
    const m = h || zs();
    if (!m)
        return Ac("You will need to pass in an i18next instance by using i18nextReactModule"), t;
    const y = d || m.t.bind(m) || ((W) => W),
        v = {
            ...Ec(),
            ...(N = m.options) == null ? void 0 : N.react
        };
    let g = u || y.ns || ((E = m.options) == null ? void 0 : E.defaultNS);
    g = Sn(g) ? [g] : g || ["translation"];
    const b = Xs(t, v),
        C = l || b || v.transEmptyNodeValue || n,
        {
            hashTransKey: F
        } = v,
        x = n || (F ? F(b || C) : b || C);
    (U = (O = m.options) == null ? void 0 : O.interpolation) != null && U.defaultVariables && (s = s && Object.keys(s).length > 0 ? {
        ...s,
        ...m.options.interpolation.defaultVariables
    } : {
        ...m.options.interpolation.defaultVariables
    });
    const k = s || e !== void 0 || !t ? a.interpolation : {
            interpolation: {
                ...a.interpolation,
                prefix: "#$?",
                suffix: "?$#"
            }
        },
        D = {
            ...a,
            context: i || a.context,
            count: e,
            ...s,
            ...k,
            defaultValue: C,
            ns: g
        },
        S = x ? y(x, D) : C;
    c && Object.keys(c).forEach((W) => {
        const ie = c[W];
        if (typeof ie.type == "function" || !ie.props || !ie.props.children || S.indexOf(`${W}/>`) < 0 && S.indexOf(`${W} />`) < 0) return;

        function $() {
            return w(Ie, null, ie);
        }
        c[W] = w($);
    });
    const P = pu(c || t, S, m, v, D, f),
        L = r ? ? v.defaultTransParent;
    return L ? w(L, p, P) : P;
}

function gu({
    children: t,
    count: e,
    parent: r,
    i18nKey: n,
    context: i,
    tOptions: a = {},
    values: s,
    defaults: l,
    components: c,
    ns: u,
    i18n: h,
    t: d,
    shouldUnescape: f,
    ...p
}) {
    var b;
    const {
        i18n: m,
        defaultNS: y
    } = Ic(Dc) || {}, v = h || m || zs(), g = d || (v == null ? void 0 : v.t.bind(v));
    return _u({
        children: t,
        count: e,
        parent: r,
        i18nKey: n,
        context: i,
        tOptions: a,
        values: s,
        defaults: l,
        components: c,
        ns: u || (g == null ? void 0 : g.ns) || y || ((b = v == null ? void 0 : v.options) == null ? void 0 : b.defaultNS),
        i18n: v,
        t: d,
        shouldUnescape: f,
        ...p
    });
}
const mu = "ClearableParameter-module__root___RwC7Z",
    vu = "ClearableParameter-module__clickable___goVVu",
    yu = "ClearableParameter-module__medium___-37D3",
    bu = "ClearableParameter-module__valueChanged___AkF5w",
    Cu = "ClearableParameter-module__clearBtn___omVNx",
    Jr = {
        root: mu,
        clickable: vu,
        medium: yu,
        valueChanged: bu,
        clearBtn: Cu
    },
    wu = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("circle", {
        cx: 8,
        cy: 8,
        r: 8,
        fill: "white"
    }), /* @__PURE__ */ w("path", {
        d: "M10.9248 4.18448C11.1708 3.93851 11.5696 3.93851 11.8155 4.18448C12.0615 4.43045 12.0615 4.82925 11.8155 5.07522L8.89074 8L11.8155 10.9248C12.0615 11.1708 12.0615 11.5696 11.8155 11.8155C11.5696 12.0615 11.1708 12.0615 10.9248 11.8155L8 8.89074L5.07522 11.8155C4.82925 12.0615 4.43045 12.0615 4.18448 11.8155C3.93851 11.5696 3.93851 11.1708 4.18448 10.9248L7.10926 8L4.18448 5.07522C3.93851 4.82925 3.93851 4.43045 4.18448 4.18448C4.43045 3.93851 4.82925 3.93851 5.07522 4.18448L8 7.10926L10.9248 4.18448Z",
        fill: "#07C369"
    }), /* @__PURE__ */ w("path", {
        d: "M10.9248 4.18448C11.1708 3.93851 11.5696 3.93851 11.8155 4.18448C12.0615 4.43045 12.0615 4.82925 11.8155 5.07522L8.89074 8L11.8155 10.9248C12.0615 11.1708 12.0615 11.5696 11.8155 11.8155C11.5696 12.0615 11.1708 12.0615 10.9248 11.8155L8 8.89074L5.07522 11.8155C4.82925 12.0615 4.43045 12.0615 4.18448 11.8155C3.93851 11.5696 3.93851 11.1708 4.18448 10.9248L7.10926 8L4.18448 5.07522C3.93851 4.82925 3.93851 4.43045 4.18448 4.18448C4.43045 3.93851 4.82925 3.93851 5.07522 4.18448L8 7.10926L10.9248 4.18448Z",
        fill: "black",
        fillOpacity: 0.1
    })),
    Tu = me(wu),
    tr = ({
        valueChanged: t,
        onClear: e,
        onClick: r,
        children: n,
        className: i,
        size: a = "small"
    }) => /* @__PURE__ */ o(
        "button", {
            type: "button",
            className: B(Jr.root, i, Jr[a], {
                [Jr.valueChanged]: t,
                [Jr.clickable]: r
            }),
            onClick: t ? e : r,
            disabled: !t && !r,
            children: [
                n,
                t && /* @__PURE__ */ o("div", {
                    className: Jr.clearBtn,
                    children: /* @__PURE__ */ o(Tu, {})
                })
            ]
        }
    ),
    ku = "RangeInput-module__root___QmXdI",
    Nu = "RangeInput-module__line___3-yN1",
    xu = "RangeInput-module__before___bdp2P",
    Fu = "RangeInput-module__after___sjiMR",
    Au = "RangeInput-module__current___TfscY",
    Eu = "RangeInput-module__label___IZLKi",
    Mu = "RangeInput-module__control___CDnrj",
    vt = {
        root: ku,
        line: Nu,
        before: xu,
        after: Fu,
        current: Au,
        label: Eu,
        control: Mu
    },
    Su = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("circle", {
        cx: 10,
        cy: 10,
        r: 9,
        fill: "white",
        stroke: "#07C369",
        strokeWidth: 2
    })),
    Fo = me(Su),
    yi = (t, e) => t.filter(
        (r, n) => t.findIndex((i) => e(r, i)) === n
    ),
    Xr = (t, e, r) => Math.min(Math.max(e, t), r),
    bi = ({
        min: t,
        max: e,
        labels: r,
        minValue: n,
        maxValue: i,
        showMax: a = !0,
        showMin: s = !0,
        options: l,
        className: c,
        onSelectionEnd: u
    }) => {
        var x, k;
        const h = St(null),
            d = t ? ? ((x = l == null ? void 0 : l.at(0)) == null ? void 0 : x.value) ? ? 0,
            f = e ? ? ((k = l == null ? void 0 : l.at(-1)) == null ? void 0 : k.value) ? ? 0,
            p = l == null ? void 0 : l.map((D, S) => S / (l.length - 1));
        let m = !1;
        const {
            i18n: y
        } = Z(), v = y.dir(y.language) === "rtl", g = (D) => (D - d) / (f - d) * 100, b = (D) => {
            m = !0;
            const S = v ? h.current.getBoundingClientRect().right : h.current.getBoundingClientRect().left,
                P = v ? h.current.getBoundingClientRect().left : h.current.getBoundingClientRect().right,
                L = (E) => {
                    if (!m) return;
                    const O = "pageX" in E ? E.pageX : E.touches[0].pageX,
                        U = v ? Xr(0, (S - O) / (S - P), 1) : Xr(0, (O - S) / (P - S), 1),
                        W = p == null ? void 0 : p.reduce(
                            (ie, $, xe) => Math.abs(U - $) < Math.abs(p[ie] - $) / 2 ? xe : ie,
                            0
                        );
                    D.value = W !== void 0 ? l[W].value : U * (f - d) + d;
                },
                N = () => {
                    m = !1, u == null || u(), window.removeEventListener("mousemove", L), window.removeEventListener("mouseup", N), window.removeEventListener("touchmove", L), window.removeEventListener("touchend", N);
                };
            window.addEventListener("mousemove", L), window.addEventListener("mouseup", N), window.addEventListener("touchmove", L), window.addEventListener("touchend", N);
        };
        Oc(() => {
            i.value < n.value && (i.value = n.value);
        });
        const C = (D, S) => {
                if (!S || S.length === 0) return D;
                const P = S.reduce(
                    (L, N, E) => Math.abs(N.value - D) < Math.abs(S[L].value - D) ? E : L,
                    0
                );
                return S[P].value;
            },
            F = (D) => {
                if (!h.current) return;
                const S = h.current.getBoundingClientRect(),
                    P = v ? S.right - D.pageX : D.pageX - S.left;
                let N = Xr(0, P / S.width, 1) * (f - d) + d;
                if (l && l.length > 0 && (N = C(N, l)), !s)
                    i.value = N;
                else {
                    const E = Math.abs(n.value - N),
                        O = Math.abs(i.value - N);
                    if (E === O) {
                        const U = Math.abs(d - N),
                            W = Math.abs(f - N);
                        U > W ? n.value = N : i.value = N;
                    } else E < O ? n.value = Xr(d, N, i.value) : i.value = Xr(n.value, N, f);
                }
                u == null || u();
            };
        return /* @__PURE__ */ o("div", {
            className: B(vt.root, c),
            children: [
                /* @__PURE__ */
                o("span", {
                    className: vt.line,
                    ref: h,
                    onClick: F,
                    children: [
                        /* @__PURE__ */
                        o(
                            "span", {
                                className: vt.before,
                                style: {
                                    width: `${g(n.value)}%`,
                                    zIndex: 3
                                }
                            }
                        ),
                        /* @__PURE__ */
                        o(
                            "span", {
                                className: vt.current,
                                style: {
                                    width: `${(i.value - d) / (f - d) * 100}%`,
                                    zIndex: 2
                                }
                            }
                        ),
                        /* @__PURE__ */
                        o("span", {
                            className: vt.after,
                            style: {
                                width: "100%",
                                zIndex: 1
                            }
                        })
                    ]
                }),
                yi(r ? ? [], (D, S) => D.value === S.value).map(
                    (D) => /* @__PURE__ */ o(
                        "span", {
                            className: vt.label,
                            style: {
                                [v ? "right" : "left"]: `${g(D.value)}%`
                            },
                            children: D.label
                        },
                        D.value
                    )
                ),
                s && /* @__PURE__ */ o(
                    "span", {
                        className: B(vt.control, vt.minControl),
                        onMouseDown: () => b(n),
                        onTouchStart: () => b(n),
                        style: {
                            [v ? "right" : "left"]: `${g(
            n.value
          )}%`
                        },
                        children: /* @__PURE__ */ o(Fo, {})
                    }
                ),
                a && /* @__PURE__ */ o(
                    "span", {
                        className: B(vt.control, vt.maxControl),
                        onMouseDown: () => b(i),
                        onTouchStart: () => b(i),
                        style: {
                            [v ? "right" : "left"]: `${g(
            i.value
          )}%`
                        },
                        children: /* @__PURE__ */ o(Fo, {})
                    }
                )
            ]
        });
    },
    Iu = "TimeRangeInput-module__root___Uiha5",
    Du = "TimeRangeInput-module__info___CKS4o",
    Ou = "TimeRangeInput-module__infoLabel___LX0ac",
    Lu = "TimeRangeInput-module__range___nLqrE",
    Wn = {
        root: Iu,
        info: Du,
        infoLabel: Ou,
        range: Lu
    },
    ha = 60 * 24,
    Ru = ha / 30 + 1,
    Pu = Array.from({
        length: Ru
    }).map((t, e) => e * 30),
    $i = Pu.map((t) => ({
        value: t
    })),
    Ao = (t) => {
        const e = t === 0 ? 0 : t / 60,
            r = 60 * (e - Math.trunc(e));
        return Math.trunc(e).toString().padStart(2, "0") + ":" + r.toString().padStart(2, "0");
    },
    Eo = (t, e) => {
        const r = t === 0 ? 0 : t / 60,
            n = 60 * (r - Math.trunc(r));
        return (e || "") + " " + Math.trunc(r).toString().padStart(2, "0") + ":" + n.toString().padStart(2, "0");
    },
    zn = (t) => {
        if (!t) return 0;
        try {
            const r = t.split(" ");
            return r.length === 2 ? e(r[1]) : e(t);
        } catch {
            return console.error(`Failed to parse time: ${t}`), 0;
        }

        function e(r) {
            const [n, i] = r.split(":").map(Number);
            if (n === 24 && i === 0)
                return 1440;
            if (isNaN(n) || isNaN(i))
                throw new Error("Invalid time format");
            return n * 60 + i;
        }
    },
    Mo = ({
        segmentIdx: t,
        type: e,
        dateCurrent: r
    }) => {
        var u, h, d, f, p, m, y, v;
        const {
            t: n
        } = Z(), i = q(
            zn((h = (u = _.filters.values.segments[t]) == null ? void 0 : u[e][0]) == null ? void 0 : h.min) ? ? $i.at(0).value
        ), a = q(
            zn((f = (d = _.filters.values.segments[t]) == null ? void 0 : d[e][0]) == null ? void 0 : f.max) ? ? $i.at(-1).value
        ), s = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.segments[t] || (_.filters.values.segments[t] = {
                departureTime: [{
                    min: "",
                    max: ""
                }],
                arrivalTime: [{
                    min: "",
                    max: ""
                }],
                arrivalDate: [],
                directionAirports: [],
                airportsArrival: []
            }), _.filters.values.segments[t][e][0].min = Eo(
                i.value,
                r
            ), _.filters.values.segments[t][e][0].max = Eo(
                a.value,
                r
            );
        }, l = () => {
            i.value = 0, a.value = ha;
        }, c = () => {
            l(), s();
        };
        return ee(() => {
            var b, C;
            const g = zn(
                (C = (b = _.filters.values.segments[t]) == null ? void 0 : b[e][0]) == null ? void 0 : C.min
            );
            i.value !== g && (i.value = g);
        }, [(m = (p = _.filters.values.segments[t]) == null ? void 0 : p[e][0]) == null ? void 0 : m.min]), ee(() => {
            var b, C;
            const g = zn(
                (C = (b = _.filters.values.segments[t]) == null ? void 0 : b[e][0]) == null ? void 0 : C.max
            );
            a.value !== g && (a.value = g);
        }, [(v = (y = _.filters.values.segments[t]) == null ? void 0 : y[e][0]) == null ? void 0 : v.max]), /* @__PURE__ */ o("div", {
            className: B(Wn.root),
            children: [
                /* @__PURE__ */
                o("div", {
                    className: Wn.info,
                    children: [
                        /* @__PURE__ */
                        o("p", {
                            className: Wn.infoLabel,
                            children: n(e === "departureTime" ? "filters.departure" : "filters.arrival")
                        }),
                        /* @__PURE__ */
                        o(
                            tr, {
                                valueChanged: i.value !== 0 || a.value !== ha,
                                onClear: c,
                                children: `${Ao(i.value)} - ${Ao(a.value)}`
                            }
                        )
                    ]
                }),
                /* @__PURE__ */
                o(
                    bi, {
                        options: $i,
                        minValue: i,
                        maxValue: a,
                        onSelectionEnd: s,
                        className: Wn.range
                    }
                )
            ]
        });
    },
    Bu = "Checklist-module__root___RqsjG",
    $u = "Checklist-module__option___UTutL",
    ju = "Checklist-module__checkboxOnRight___iASKb",
    Vu = "Checklist-module__checkbox___4NkD1",
    qu = "Checklist-module__active___7o0de",
    Uu = "Checklist-module__label___iboyI",
    Qu = "Checklist-module__nativeInput___gnB4T",
    Qt = {
        root: Bu,
        option: $u,
        checkboxOnRight: ju,
        checkbox: Vu,
        active: qu,
        label: Uu,
        nativeInput: Qu
    },
    rr = ({
        options: t,
        values: e,
        className: r,
        checkboxOnRight: n,
        onChange: i
    }) => {
        const a = (s) => {
            if (!(e != null && e.value)) return;
            const l = e.value.findIndex((u) => u === s),
                c = [...e.value];
            l === -1 ? c.push(s) : c.splice(l, 1), e.value = c, i && i();
        };
        return /* @__PURE__ */ o("div", {
            className: B(Qt.root, r),
            children: t.map((s) => {
                var l, c;
                return /* @__PURE__ */ o(
                    "label", {
                        className: B(Qt.option, {
                            [Qt.checkboxOnRight]: n
                        }),
                        children: [
                            /* @__PURE__ */
                            o(
                                "input", {
                                    type: "checkbox",
                                    checked: (l = e == null ? void 0 : e.value) == null ? void 0 : l.includes(s.value),
                                    onChange: () => a(s.value),
                                    value: s.value,
                                    className: Qt.nativeInput
                                }
                            ),
                            (c = e == null ? void 0 : e.value) != null && c.includes(s.value) ? /* @__PURE__ */ o(Lc, {
                                className: B(Qt.checkbox, Qt.active)
                            }) : /* @__PURE__ */ o(Rc, {
                                className: Qt.checkbox
                            }),
                            /* @__PURE__ */
                            o("span", {
                                className: Qt.label,
                                children: s.label
                            })
                        ]
                    },
                    s.key ? ? s.value
                );
            })
        });
    },
    Wu = "Expandable-module__header___ID97A",
    zu = "Expandable-module__arrowIcon___HXMJS",
    Hu = "Expandable-module__isOpen___HWAJz",
    Hn = {
        header: Wu,
        arrowIcon: zu,
        isOpen: Hu
    },
    Gu = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M2.24429 7.20159L7.5927 12.3377C7.81784 12.5541 8.18157 12.5541 8.4073 12.3377L13.7557 7.20159C14.0814 6.88919 14.0814 6.3809 13.7557 6.06794C13.43 5.75554 12.9013 5.75554 12.5756 6.06794L7.99971 10.4616L3.42496 6.06794C3.09866 5.75554 2.57001 5.75554 2.24429 6.06794C1.91857 6.3809 1.91857 6.88919 2.24429 7.20159Z",
        fill: "#9EA9B7"
    })),
    Zu = me(Gu),
    Ot = ({
        header: t,
        children: e,
        isOpen: r = !1,
        withArrowIcon: n,
        onToggle: i,
        classNames: a
    }) => {
        const s = q(r),
            l = () => {
                s.value = !s.value;
            };
        return ee(() => {
            i == null || i(s.value);
        }, [s.value]), /* @__PURE__ */ o("div", {
            className: B(Hn.root, a == null ? void 0 : a.root),
            children: [
                /* @__PURE__ */
                o(
                    "button", {
                        className: B(Hn.header, a == null ? void 0 : a.header, {
                            [a == null ? void 0 : a.closed]: !s.value
                        }),
                        onClick: l,
                        children: [
                            t,
                            n && /* @__PURE__ */ o(
                                Zu, {
                                    className: B(Hn.arrowIcon, {
                                        [Hn.isOpen]: s.value
                                    })
                                }
                            )
                        ]
                    }
                ),
                s.value && e
            ]
        });
    },
    Ku = "ArrivalTo-module__body___x0BtU",
    Yu = "ArrivalTo-module__ranges___KJlAx",
    Ju = "ArrivalTo-module__dates___mu6jk",
    Xu = "ArrivalTo-module__datesLabel___PdvCR",
    en = {
        body: Ku,
        ranges: Yu,
        dates: Ju,
        datesLabel: Xu
    },
    ed = ({
        classNames: t,
        fromIata: e,
        title: r,
        toIata: n,
        segmentIdx: i,
        arrivalDateTimes: a
    }) => {
        var v;
        const {
            t: s,
            i18n: l
        } = Z(), c = Hr(l.language), u = yi(
            a.map((g) => new Date(g)),
            (g, b) => g.getDate() === b.getDate()
        ).sort((g, b) => g.getDate() - b.getDate()), {
            formatShortDateWithWeekDay: h
        } = vi(), d = () => u.map((g) => ({
            value: We(
                _t(g),
                "yyyy-MM-dd", {
                    locale: c
                }
            ),
            label: h(g, c)
        })), [f, p] = Be(d()), m = St(a.length);
        ee(() => {
            a.length > m.current && (p(d()), m.current = a.length);
        }, [a.length]), ee(() => {
            p(d());
        }, [e, n, i]);
        const y = (g) => !Array.isArray(g) || g.length === 0 ? null : We(
            _t(g[0]),
            "yyyy-MM-dd", {
                locale: c
            }
        );
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                header: r ? ? `${e} - ${n}`,
                classNames: {
                    root: en.root,
                    header: t == null ? void 0 : t.header
                },
                children: /* @__PURE__ */ o("div", {
                    className: B(en.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: en.ranges,
                            children: [
                                /* @__PURE__ */
                                o(
                                    Mo, {
                                        dateCurrent: y(u),
                                        segmentIdx: i,
                                        type: "departureTime"
                                    }
                                ),
                                /* @__PURE__ */
                                o(
                                    Mo, {
                                        dateCurrent: y(u),
                                        segmentIdx: i,
                                        type: "arrivalTime"
                                    }
                                )
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: en.dates,
                            children: [
                                /* @__PURE__ */
                                o("span", {
                                    className: en.datesLabel,
                                    children: s("filters.arrival_date")
                                }),
                                ((v = _.filters.values.segments[i]) == null ? void 0 : v.$arrivalDate) && /* @__PURE__ */ o(
                                    rr, {
                                        options: f,
                                        values: _.filters.values.segments[i].$arrivalDate,
                                        onChange: () => {
                                            _.filters.setIsUserInteraction(!0);
                                        }
                                    }
                                )
                            ]
                        })
                    ]
                })
            }
        );
    },
    td = "FlightFiltersContent-module__root___HU2wS",
    rd = "FlightFiltersContent-module__filterHeader___xHuF-",
    nd = "FlightFiltersContent-module__filterBody___mNMPZ",
    fa = {
        root: td,
        filterHeader: rd,
        filterBody: nd
    },
    id = "SelectAllBtn-module__root___ESa4o",
    ad = {
        root: id
    },
    Ci = ({
        options: t,
        value: e,
        className: r,
        onClick: n
    }) => {
        const i = e.value.length,
            {
                t: a
            } = Z(),
            s = (u) => {
                u.stopPropagation(), e.value = t;
            },
            l = (u) => {
                u.stopPropagation(), e.value = [];
            };
        return /* @__PURE__ */ o(
            "button", {
                type: "button",
                onClick: (u) => {
                    n && n(), i ? l(u) : s(u);
                },
                className: B(ad.root, r),
                children: a(i ? "filters.reset" : "inputs.selectall")
            }
        );
    },
    wi = (t) => t && !isNaN(t) && t !== 0 && t !== -1 / 0 && t !== 1 / 0,
    od = "Agencies-module__root___p067U",
    sd = "Agencies-module__body___hG9lX",
    ld = "Agencies-module__header___dmD-I",
    cd = "Agencies-module__label___zrSQh",
    ud = "Agencies-module__price___HVIfr",
    tn = {
        root: od,
        body: sd,
        header: ld,
        label: cd,
        price: ud
    },
    dd = ({
        agencies: t,
        classNames: e
    }) => {
        const r = q(""),
            {
                t: n
            } = Z(),
            {
                priceFormatter: i
            } = Je(),
            a = t.filter(
                (l) => {
                    var c;
                    return (c = l.name) == null ? void 0 : c.toString().toLowerCase().includes(r.value.toLowerCase());
                }
            ).map((l) => ({
                value: l.id,
                label: /* @__PURE__ */ o("div", {
                    className: tn.label,
                    children: [
                        /* @__PURE__ */
                        o("span", {
                            children: l.name
                        }),
                        wi(l.lowestPrice) && /* @__PURE__ */ o("span", {
                            className: tn.price,
                            children: i.format(l.lowestPrice)
                        })
                    ]
                })
            })),
            s = () => _.filters.setIsUserInteraction(!0);
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: tn.root,
                    header: e == null ? void 0 : e.header
                },
                header: /* @__PURE__ */ o("div", {
                    className: tn.header,
                    children: [
                        /* @__PURE__ */
                        o("span", {
                            children: n("agencies.agencies")
                        }),
                        /* @__PURE__ */
                        o(
                            Ci, {
                                options: a.map((l) => l.value),
                                value: _.filters.values.$agents,
                                onClick: s
                            }
                        )
                    ]
                }),
                children: /* @__PURE__ */ o("div", {
                    className: B(tn.body, e == null ? void 0 : e.body),
                    children: [
                        /* @__PURE__ */
                        o(Wa, {
                            value: r,
                            placeholder: n("agencies.agency_name")
                        }),
                        /* @__PURE__ */
                        o(rr, {
                            options: a,
                            values: _.filters.values.$agents,
                            onChange: s
                        })
                    ]
                })
            }
        );
    },
    hd = "Toggle-module__root___Lt4QM",
    fd = "Toggle-module__large___aWHTC",
    pd = "Toggle-module__disabled___OJEJ-",
    ji = {
        root: hd,
        large: fd,
        disabled: pd
    },
    gt = ({
        value: t,
        tabIndex: e,
        className: r,
        size: n = "default",
        disabled: i = !1,
        onChange: a
    }) => {
        const s = () => {
            t.value = !t.value, a && a();
        };
        return /* @__PURE__ */ o(
            "label", {
                className: B(ji.root, ji[n], r, {
                    [ji.disabled]: i
                }),
                tabIndex: e,
                children: [
                    /* @__PURE__ */
                    o(
                        "input", {
                            type: "checkbox",
                            onChange: s,
                            checked: !!t.value,
                            disabled: i
                        }
                    ),
                    /* @__PURE__ */
                    o("span", {})
                ]
            }
        );
    },
    _d = "AirportsIn-module__body___ALBoq",
    gd = "AirportsIn-module__header___y7K0A",
    md = "AirportsIn-module__label___BudqI",
    vd = "AirportsIn-module__labelInfo___UENlq",
    yd = "AirportsIn-module__price___MN7i7",
    bd = "AirportsIn-module__iata___sZXaW",
    Cd = "AirportsIn-module__sameAirportToggle___jcUpS",
    Wt = {
        body: _d,
        header: gd,
        label: md,
        labelInfo: vd,
        price: yd,
        iata: bd,
        sameAirportToggle: Cd
    },
    wd = ({
        classNames: t,
        placeIata: e,
        cityNameWhere: r,
        airports: n,
        isRoundTrip: i,
        airportCity: a,
        changeAirportCity: s
    }) => {
        const {
            priceFormatter: l
        } = Je(), {
            t: c
        } = Z(), u = q(
            _.filters.values.sameAirportsDepartureAndArrival.includes(e)
        );
        a == null || a.subscribe((d) => {
            s != null && s(d);
        }), ee(() => {
            u.value && _.filters.values.sameAirportsDepartureAndArrival.push(e);
        }, [u.value]), ee(() => {
            u.value || _.filters.values.sameAirportsDepartureAndArrival.splice(
                _.filters.values.sameAirportsDepartureAndArrival.indexOf(e),
                1
            );
        }, [u.value]);
        const h = () => _.filters.setIsUserInteraction(!0);
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: Wt.root,
                    header: t == null ? void 0 : t.header
                },
                header: /* @__PURE__ */ o("div", {
                    className: Wt.header,
                    children: [
                        /* @__PURE__ */
                        o("span", {
                            children: c("airportsin.airports", {
                                cityNameWhere: r
                            })
                        }),
                        /* @__PURE__ */
                        o(
                            Ci, {
                                options: n.map((d) => d.iata),
                                value: a,
                                onClick: h
                            }
                        )
                    ]
                }),
                children: /* @__PURE__ */ o("div", {
                    className: B(Wt.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o(
                            rr, {
                                options: n.map((d) => ({
                                    value: d.iata,
                                    label: /* @__PURE__ */ o("div", {
                                        className: Wt.label,
                                        children: [
                                            /* @__PURE__ */
                                            o("div", {
                                                className: Wt.labelInfo,
                                                children: [
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        children: d.name
                                                    }),
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        className: Wt.iata,
                                                        children: d.iata
                                                    })
                                                ]
                                            }),
                                            wi(d.lowestPrice) && /* @__PURE__ */ o("span", {
                                                className: Wt.price,
                                                children: l.format(d.lowestPrice)
                                            })
                                        ]
                                    })
                                })),
                                values: a,
                                onChange: h
                            }
                        ),
                        i && /* @__PURE__ */ o("div", {
                            className: Wt.sameAirportToggle,
                            children: [
                                /* @__PURE__ */
                                o("span", {
                                    children: c("airportsin.departure_and_arrival_the_same_airport")
                                }),
                                /* @__PURE__ */
                                o(gt, {
                                    value: u,
                                    size: "large",
                                    onChange: h
                                })
                            ]
                        })
                    ]
                })
            }
        );
    },
    Td = (t, e) => /* @__PURE__ */ w("svg", {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M13 9C13 8.44772 12.5523 8 12 8C11.4477 8 11 8.44772 11 9C11 9.55228 11.4477 10 12 10C12.5523 10 13 9.55228 13 9Z",
        fill: "#9EA9B7"
    }), /* @__PURE__ */ w("path", {
        d: "M13 15C13 15.5523 12.5523 16 12 16C11.4477 16 11 15.5523 11 15V12C11 11.4477 11.4477 11 12 11C12.5523 11 13 11.4477 13 12V15Z",
        fill: "#9EA9B7"
    }), /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12ZM19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12Z",
        fill: "#9EA9B7"
    })),
    Et = me(Td),
    kd = "SingleAirlineModal-module__root___SP2Uc",
    Nd = "SingleAirlineModal-module__title___OiYU-",
    xd = "SingleAirlineModal-module__button___-HYoz",
    Vi = {
        root: kd,
        title: Nd,
        button: xd
    },
    Fd = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Vi.root,
            children: [
                /* @__PURE__ */
                o("h1", {
                    className: Vi.title,
                    children: t(
                        "singleairlinemodal.filter_out_flights_operated_by_multiple_airlines"
                    )
                }),
                /* @__PURE__ */
                o(
                    Ze, {
                        className: Vi.button,
                        onClick: () => _.modal.closeLastModal(),
                        children: t("singleairlinemodal.confirm")
                    }
                )
            ]
        });
    },
    Ad = "Alliances-module__body___J8ptC",
    Ed = "Alliances-module__label___dL1ij",
    Md = "Alliances-module__labelMain___edsJr",
    Sd = "Alliances-module__price___t1YF-",
    Id = "Alliances-module__alliancesHeader___bg5Qi",
    Dd = "Alliances-module__alliances___xydRh",
    Od = "Alliances-module__airlinesHeader___POUEv",
    Ld = "Alliances-module__airlinesTitle___gxN-S",
    Rd = "Alliances-module__airlinesToggles___r5Ztm",
    Pd = "Alliances-module__toggleLine___7tgQD",
    Bd = "Alliances-module__info___MmKlQ",
    $d = "Alliances-module__infoBtn___Yc0r5",
    jd = "Alliances-module__search___Y2wWY",
    Vd = "Alliances-module__airlines___Mn706",
    Qe = {
        body: Ad,
        label: Ed,
        labelMain: Md,
        price: Sd,
        alliancesHeader: Id,
        alliances: Dd,
        airlinesHeader: Od,
        airlinesTitle: Ld,
        airlinesToggles: Rd,
        toggleLine: Pd,
        info: Bd,
        infoBtn: $d,
        search: jd,
        airlines: Vd
    },
    So = ({
        id: t,
        name: e,
        lowestPrice: r,
        isAlliance: n
    }) => {
        const {
            priceFormatter: i
        } = Je();
        return /* @__PURE__ */ o("span", {
            className: Qe.label,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: Qe.labelMain,
                    children: [
                        /* @__PURE__ */
                        o(
                            "img", {
                                src: `https://pics.avs.io/night_square/48/48/${n ? "alliance_" : ""}${t}.png`,
                                alt: t
                            }
                        ),
                        /* @__PURE__ */
                        o("span", {
                            children: e
                        })
                    ]
                }),
                wi(r) && /* @__PURE__ */ o("div", {
                    className: Qe.price,
                    children: i.format(r)
                })
            ]
        });
    },
    qd = ({
        classNames: t,
        alliances: e,
        airlines: r,
        hasLowcosts: n
    }) => {
        var u;
        const i = q(""),
            {
                t: a
            } = Z(),
            s = r.filter((h) => {
                var d;
                return !((d = _.filters.values.$isNoLowcost) != null && d.value && h.is_lowcost);
            }).filter(
                (h) => {
                    var d;
                    return h.iata.toLowerCase().includes(i.value.toLowerCase()) || ((d = h.name[_e()]) == null ? void 0 : d.default.toLowerCase().includes(i.value.toLowerCase()));
                }
            );
        ee(() => {
            var d;
            if (!((d = _.filters.values.$isNoLowcost) != null && d.value)) return;
            const h = r.filter((f) => f.is_lowcost).map((f) => f.iata);
            _.filters.values.airlines = _.filters.values.airlines.filter(
                (f) => !h.includes(f)
            );
        }, [(u = _.filters.values.$isNoLowcost) == null ? void 0 : u.value]);
        const l = () => _.modal.openModal({
                content: /* @__PURE__ */ o(Fd, {})
            }),
            c = () => _.filters.setIsUserInteraction(!0);
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: Qe.root,
                    header: t == null ? void 0 : t.header
                },
                header: a("alliances.alliances_and_airlines"),
                children: /* @__PURE__ */ o("div", {
                    className: B(Qe.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: Qe.alliancesHeader,
                            children: a("alliances.alliances")
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: Qe.alliances,
                            children: /* @__PURE__ */ o(
                                rr, {
                                    options: e.map((h) => ({
                                        value: h.id,
                                        label: /* @__PURE__ */ o(
                                            So, {
                                                id: h.id,
                                                name: h.name,
                                                lowestPrice: h.lowestPrice,
                                                isAlliance: !0
                                            }
                                        )
                                    })),
                                    values: _.filters.values.$alliances,
                                    checkboxOnRight: !0,
                                    onChange: c
                                }
                            )
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: Qe.airlinesHeader,
                            children: [
                                /* @__PURE__ */
                                o("span", {
                                    className: Qe.airlinesTitle,
                                    children: a("filters.airlines")
                                }),
                                /* @__PURE__ */
                                o(
                                    Ci, {
                                        options: r.map((h) => h.iata),
                                        value: _.filters.values.$airlines,
                                        className: Qe.selectAll,
                                        onClick: c
                                    }
                                )
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: Qe.airlinesToggles,
                            children: [
                                n && /* @__PURE__ */ o("div", {
                                    className: Qe.toggleLine,
                                    children: [
                                        /* @__PURE__ */
                                        o("div", {
                                            children: a("alliances.no_lowcost_airlines")
                                        }),
                                        /* @__PURE__ */
                                        o(
                                            gt, {
                                                value: _.filters.values.$isNoLowcost,
                                                size: "large",
                                                onChange: c
                                            }
                                        )
                                    ]
                                }),
                                /* @__PURE__ */
                                o("div", {
                                    className: Qe.toggleLine,
                                    children: [
                                        /* @__PURE__ */
                                        o("div", {
                                            children: a("alliances.flights_operated_by_a_single_airline")
                                        }),
                                        /* @__PURE__ */
                                        o("div", {
                                            className: Qe.info,
                                            children: [
                                                /* @__PURE__ */
                                                o(
                                                    "button", {
                                                        type: "button",
                                                        onClick: l,
                                                        className: Qe.infoBtn,
                                                        children: /* @__PURE__ */ o(Et, {})
                                                    }
                                                ),
                                                /* @__PURE__ */
                                                o(
                                                    gt, {
                                                        value: _.filters.values.$isSingleAirline,
                                                        size: "large",
                                                        onChange: c
                                                    }
                                                )
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /* @__PURE__ */
                        o(
                            Wa, {
                                value: i,
                                placeholder: "Airline, IATA code",
                                className: Qe.search
                            }
                        ),
                        /* @__PURE__ */
                        o("div", {
                            className: Qe.airlines,
                            children: /* @__PURE__ */ o(
                                rr, {
                                    options: s.map((h) => {
                                        var d;
                                        return {
                                            value: h.iata,
                                            label: /* @__PURE__ */ o(
                                                So, {
                                                    id: h.iata,
                                                    name: (d = h.name[_e()]) == null ? void 0 : d.default,
                                                    lowestPrice: h.lowestPrice
                                                }
                                            )
                                        };
                                    }),
                                    values: _.filters.values.$airlines,
                                    checkboxOnRight: !0,
                                    onChange: c
                                }
                            )
                        })
                    ]
                })
            }
        );
    },
    Ud = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M4 4L16 16",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round"
    }), /* @__PURE__ */ w("path", {
        d: "M4 16L16 4",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round"
    })),
    wt = me(Ud),
    Qd = (t, e) => /* @__PURE__ */ w("svg", {
        width: 28,
        height: 28,
        viewBox: "0 0 28 28",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M19.1336 2.80078C18.5148 2.80078 17.9213 3.04661 17.4837 3.4842C17.0461 3.92178 16.8003 4.51528 16.8003 5.13411C16.8003 5.75295 17.0461 6.34645 17.4837 6.78403C17.9213 7.22162 18.5148 7.46745 19.1336 7.46745C19.7525 7.46745 20.346 7.22162 20.7836 6.78403C21.2211 6.34645 21.467 5.75295 21.467 5.13411C21.467 4.51528 21.2211 3.92178 20.7836 3.4842C20.346 3.04661 19.7525 2.80078 19.1336 2.80078ZM17.2646 8.40078C16.8983 8.40078 16.5553 8.49411 16.2461 8.64578C16.1291 8.681 16.0201 8.73887 15.9253 8.81612L13.1253 11.0479C13.07 11.0919 13.0199 11.142 12.976 11.1973L10.4688 14.3543C10.3886 14.4498 10.3284 14.5605 10.2917 14.6797C10.255 14.7989 10.2425 14.9243 10.2551 15.0484C10.2677 15.1725 10.305 15.2928 10.3649 15.4022C10.4247 15.5117 10.5059 15.608 10.6036 15.6855C10.7014 15.763 10.8136 15.8202 10.9338 15.8536C11.054 15.887 11.1797 15.8959 11.3034 15.88C11.4271 15.864 11.5463 15.8233 11.6541 15.7605C11.7618 15.6976 11.8559 15.6138 11.9306 15.5139L11.9563 15.4813L11.9551 15.4883L13.9256 13.3206L14.4086 13.0278C14.271 13.7639 14.0505 14.9201 14.0493 14.9248L14.047 14.9306V14.9341C13.9634 15.3462 13.9935 15.7732 14.1341 16.1694C14.2747 16.5657 14.5204 16.9162 14.845 17.1834L14.8531 17.2056L18.4861 20.0675L19.5245 23.9781L19.6108 24.4168C19.6548 24.6605 19.7937 24.8767 19.9971 25.0179C20.2004 25.1591 20.4516 25.2138 20.6952 25.1699C20.9389 25.1259 21.1551 24.987 21.2964 24.7836C21.4376 24.5803 21.4923 24.3291 21.4483 24.0854L20.515 19.4188C20.49 19.2923 20.4392 19.1724 20.3656 19.0664L18.6191 15.8709C18.6215 15.8628 18.6191 15.8534 18.6215 15.8453L19.5385 11.2591L19.5361 11.2568C19.5758 11.0888 19.6003 10.9149 19.6003 10.7341C19.6003 9.44728 18.555 8.40078 17.2646 8.40078ZM20.893 11.8938L20.4555 14.0078L20.8428 14.3566C20.9128 14.4196 20.9945 14.4733 21.0808 14.5118L23.8808 15.7834C24.0642 15.8685 24.2703 15.8915 24.468 15.849C24.6656 15.8066 24.8441 15.7009 24.9764 15.5481C25.1087 15.3952 25.1876 15.2035 25.2013 15.0018C25.2149 14.8001 25.1626 14.5994 25.0521 14.4301C24.9551 14.279 24.8166 14.1591 24.6531 14.0848L24.6298 14.0731H24.6275L21.9826 12.8714L20.893 11.8938ZM9.97531 15.8698C9.79159 15.8644 9.61036 15.9134 9.45431 16.0105C9.29826 16.1076 9.17431 16.2486 9.09798 16.4158L8.49131 17.7458L6.79031 16.9734C6.56721 16.8709 6.32586 16.8139 6.08044 16.8059C5.83502 16.7979 5.59047 16.839 5.36115 16.9268C4.89448 17.1018 4.52465 17.4494 4.32048 17.8998L2.96715 20.8584C2.76339 21.3098 2.74697 21.8236 2.92151 22.287C3.09604 22.7505 3.44727 23.1258 3.89815 23.3306L4.75798 23.7203C4.99131 22.9584 5.69481 22.4008 6.53365 22.4008C7.16365 22.4008 7.71665 22.7135 8.05615 23.1918C8.05848 23.1848 8.06431 23.1801 8.06665 23.1743L10.7966 17.1904C10.8603 17.0504 10.8884 16.8967 10.8784 16.7432C10.8684 16.5897 10.8207 16.441 10.7394 16.3103C10.6582 16.1796 10.5459 16.0711 10.4126 15.9942C10.2793 15.9174 10.1291 15.8746 9.97531 15.8698ZM13.9595 18.4108L13.4811 19.9939L11.401 23.6713L11.331 23.7879L11.3333 23.7903C11.3222 23.8082 11.3117 23.8265 11.3018 23.8451L11.2948 23.8591C11.1939 24.0688 11.175 24.3086 11.2417 24.5315C11.3084 24.7544 11.456 24.9443 11.6554 25.0641C11.8549 25.1838 12.092 25.2248 12.3201 25.1788C12.5482 25.1329 12.7509 25.0034 12.8885 24.8158H12.8896L12.9048 24.7948L12.906 24.7924L16.0105 20.0791L13.9595 18.4108ZM6.53365 23.3341C6.28611 23.3341 6.04871 23.4324 5.87368 23.6075C5.69865 23.7825 5.60031 24.0199 5.60031 24.2674C5.60031 24.515 5.69865 24.7524 5.87368 24.9274C6.04871 25.1024 6.28611 25.2008 6.53365 25.2008C6.78118 25.2008 7.01858 25.1024 7.19361 24.9274C7.36865 24.7524 7.46698 24.515 7.46698 24.2674C7.46698 24.0199 7.36865 23.7825 7.19361 23.6075C7.01858 23.4324 6.78118 23.3341 6.53365 23.3341Z",
        fill: "white"
    })),
    Wd = me(Qd),
    zd = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M2.27116 18.1875C1.99338 18.1875 1.7497 18.1194 1.54012 17.9833C1.33067 17.8472 1.16463 17.6722 1.04199 17.4583C0.916992 17.2639 0.854492 17.041 0.854492 16.7896C0.854492 16.5383 0.916992 16.289 1.04199 16.0417L8.77116 2.70833C8.89616 2.45833 9.07394 2.27778 9.30449 2.16667C9.53519 2.05556 9.76783 2 10.0024 2C10.2371 2 10.4691 2.05556 10.6982 2.16667C10.9274 2.27778 11.1045 2.45833 11.2295 2.70833L18.9587 16.0417C19.0837 16.289 19.1462 16.5383 19.1462 16.7896C19.1462 17.041 19.0837 17.2639 18.9587 17.4583C18.8337 17.6667 18.667 17.8403 18.4587 17.9792C18.2503 18.1181 18.0073 18.1875 17.7295 18.1875H2.27116ZM10.0003 15.1458C10.292 15.1458 10.5385 15.0451 10.7399 14.8438C10.9413 14.6424 11.042 14.3958 11.042 14.1042C11.042 13.8264 10.9413 13.5868 10.7399 13.3854C10.5385 13.184 10.292 13.0833 10.0003 13.0833C9.72255 13.0833 9.47949 13.184 9.27116 13.3854C9.06283 13.5868 8.95866 13.8264 8.95866 14.1042C8.95866 14.3958 9.06283 14.6424 9.27116 14.8438C9.47949 15.0451 9.72255 15.1458 10.0003 15.1458ZM10.0003 12.5417C10.2642 12.5417 10.4864 12.4479 10.667 12.2604C10.8475 12.0729 10.9378 11.8542 10.9378 11.6042V9.5C10.9378 9.23611 10.8475 9.01389 10.667 8.83333C10.4864 8.65278 10.2642 8.5625 10.0003 8.5625C9.75033 8.5625 9.53158 8.65278 9.34408 8.83333C9.15658 9.01389 9.06283 9.23611 9.06283 9.5V11.6042C9.06283 11.8542 9.15658 12.0729 9.34408 12.2604C9.53158 12.4479 9.75033 12.5417 10.0003 12.5417Z",
        fill: "#FFBC11"
    })),
    rn = me(zd),
    Hd = "RepeatCheckInModal-module__root___9uEFw",
    Gd = "RepeatCheckInModal-module__container___0qOLj",
    Zd = "RepeatCheckInModal-module__icon___HF8yz",
    Kd = "RepeatCheckInModal-module__title___Qyzeu",
    Yd = "RepeatCheckInModal-module__description___FulMC",
    Jd = "RepeatCheckInModal-module__list___SvqqI",
    Xd = "RepeatCheckInModal-module__close___8d9zC",
    lr = {
        root: Hd,
        container: Gd,
        icon: Zd,
        title: Kd,
        description: Yd,
        list: Jd,
        close: Xd
    },
    Ga = () => {
        const t = () => {
                _.modal.closeLastModal();
            },
            {
                t: e
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: lr.root,
            children: /* @__PURE__ */ o("div", {
                className: lr.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: lr.close,
                        type: "button",
                        onClick: t,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: lr.icon,
                        children: /* @__PURE__ */ o(Wd, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: lr.title,
                        children: e("repeatcheckinmodal.repeat_checkin")
                    }),
                    /* @__PURE__ */
                    o("p", {
                        className: lr.description,
                        children: e(
                            "repeatcheckinmodal.ticket_consists_several_separate_bookings_this_option_is"
                        )
                    }),
                    /* @__PURE__ */
                    o("ul", {
                        className: lr.list,
                        children: [
                            /* @__PURE__ */
                            o("li", {
                                children: [
                                    /* @__PURE__ */
                                    o(rn, {}),
                                    /* @__PURE__ */
                                    o("p", {
                                        children: e(
                                            "repeatcheckinmodal.the_layover_will_involve_entering_the_country_if"
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("li", {
                                children: [
                                    /* @__PURE__ */
                                    o(rn, {}),
                                    /* @__PURE__ */
                                    o("p", {
                                        children: e("repeatcheckinmodal.if_the_country_is_closed_tourists_you_may")
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("li", {
                                children: [
                                    /* @__PURE__ */
                                    o(rn, {}),
                                    /* @__PURE__ */
                                    o("p", {
                                        children: e(
                                            "repeatcheckinmodal.if_quarantine_is_required_upon_arrival_the_country"
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("li", {
                                children: [
                                    /* @__PURE__ */
                                    o(rn, {}),
                                    /* @__PURE__ */
                                    o("p", {
                                        children: e(
                                            "repeatcheckinmodal.youaposll_need_check_the_next_flight_the_connecting"
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("li", {
                                children: [
                                    /* @__PURE__ */
                                    o(rn, {}),
                                    /* @__PURE__ */
                                    o("p", {
                                        children: e(
                                            "repeatcheckinmodal.the_exchange_and_refund_terms_each_ticket_are"
                                        )
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        });
    },
    eh = "BaggageFilter-module__root___DpiNe",
    th = "BaggageFilter-module__body___CJfM1",
    rh = "BaggageFilter-module__checks___ZWX3V",
    nh = "BaggageFilter-module__toggle___1o2jF",
    ih = "BaggageFilter-module__info___-7FUg",
    ah = "BaggageFilter-module__infoBtn___qxGDX",
    wr = {
        root: eh,
        body: th,
        checks: rh,
        toggle: nh,
        info: ih,
        infoBtn: ah
    },
    oh = ({
        classNames: t
    }) => {
        const {
            t: e
        } = Z(), r = () => {
            _.modal.openModal({
                content: /* @__PURE__ */ o(Ga, {}),
                variant: "popup"
            });
        }, n = [{
            value: "full_baggage",
            label: e("flightmatrix.baggage_included")
        }];
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: wr.root,
                    header: t == null ? void 0 : t.header
                },
                header: e("filters.baggage"),
                children: /* @__PURE__ */ o("div", {
                    className: B(wr.body, t == null ? void 0 : t.body),
                    children: /* @__PURE__ */ o("div", {
                        className: wr.checks,
                        children: [
                            /* @__PURE__ */
                            o(
                                rr, {
                                    options: n,
                                    values: _.filters.values.$baggage,
                                    onChange: () => _.filters.setIsUserInteraction(!0)
                                }
                            ),
                            /* @__PURE__ */
                            o("div", {
                                className: wr.toggle,
                                children: [
                                    /* @__PURE__ */
                                    o("span", {
                                        children: e("baggagefilter.no_repeat_checkin")
                                    }),
                                    /* @__PURE__ */
                                    o("div", {
                                        className: wr.info,
                                        children: [
                                            /* @__PURE__ */
                                            o(
                                                "button", {
                                                    type: "button",
                                                    onClick: r,
                                                    className: wr.infoBtn,
                                                    children: /* @__PURE__ */ o(Et, {})
                                                }
                                            ),
                                            /* @__PURE__ */
                                            o(
                                                gt, {
                                                    value: _.filters.values.$isNoRepeatCheckIn,
                                                    size: "large",
                                                    onChange: () => _.filters.setIsUserInteraction(!0)
                                                }
                                            )
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            }
        );
    },
    sh = "ConnectingAirports-module__root___8hdvv",
    lh = "ConnectingAirports-module__body___PUmXw",
    ch = "ConnectingAirports-module__header___W-ffh",
    uh = "ConnectingAirports-module__label___O3Key",
    dh = "ConnectingAirports-module__price___uenuU",
    hh = "ConnectingAirports-module__additional___vqeuC",
    fh = "ConnectingAirports-module__search___IRU5H",
    zt = {
        root: sh,
        body: lh,
        header: ch,
        label: uh,
        price: dh,
        additional: hh,
        search: fh
    },
    ph = ({
        airports: t,
        classNames: e
    }) => {
        const r = q(""),
            {
                t: n
            } = Z(),
            {
                priceFormatter: i
            } = Je(),
            a = t.filter(
                (l) => Object.values(l).some(
                    (c) => c.toString().toLowerCase().includes(r.value.toLowerCase())
                )
            ),
            s = () => _.filters.setIsUserInteraction(!0);
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: zt.root,
                    header: e == null ? void 0 : e.header
                },
                header: /* @__PURE__ */ o("div", {
                    className: zt.header,
                    children: [
                        /* @__PURE__ */
                        o("span", {
                            children: n("filters.stops_airports")
                        }),
                        /* @__PURE__ */
                        o(
                            Ci, {
                                options: a.map((l) => l.cityIata),
                                value: _.filters.values.$connectingAirports,
                                onClick: s
                            }
                        )
                    ]
                }),
                children: /* @__PURE__ */ o("div", {
                    className: B(zt.body, e == null ? void 0 : e.body),
                    children: [
                        /* @__PURE__ */
                        o(
                            Wa, {
                                className: zt.search,
                                value: r,
                                placeholder: n("connecting_airports.search_input_placeholder")
                            }
                        ),
                        /* @__PURE__ */
                        o(
                            rr, {
                                options: a.map((l) => ({
                                    value: l.cityIata,
                                    key: `${l.cityIata}-${l.iata}`,
                                    label: /* @__PURE__ */ o("span", {
                                        className: zt.label,
                                        children: [
                                            /* @__PURE__ */
                                            o("span", {
                                                className: zt.labelInfo,
                                                children: [
                                                    l.cityName,
                                                    ",",
                                                    " ",
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        className: zt.additional,
                                                        children: [
                                                            l.name,
                                                            " ",
                                                            l.iata,
                                                            " ",
                                                            /* @__PURE__ */
                                                            o("br", {}),
                                                            " ",
                                                            l.countryName
                                                        ]
                                                    })
                                                ]
                                            }),
                                            wi(l.lowestPrice) && /* @__PURE__ */ o("span", {
                                                className: zt.price,
                                                children: i.format(l.lowestPrice)
                                            })
                                        ]
                                    })
                                })),
                                values: _.filters.values.$connectingAirports,
                                onChange: s
                            }
                        )
                    ]
                })
            }
        );
    },
    _h = "Convenience-module__root___NXIue",
    gh = "Convenience-module__header___bPL1X",
    mh = "Convenience-module__toggleAll___c-vvt",
    vh = "Convenience-module__toggles___0lKM3",
    yh = "Convenience-module__toggle___WbV2c",
    bh = "Convenience-module__label___bgBfn",
    Ch = "Convenience-module__info___-LMsB",
    wh = "Convenience-module__infoBtn___h5aWh",
    at = {
        root: _h,
        header: gh,
        toggleAll: mh,
        toggles: vh,
        toggle: yh,
        label: bh,
        info: Ch,
        infoBtn: wh
    },
    Th = "VisaModal-module__root___6q28U",
    kh = "VisaModal-module__title___Ndapl",
    Nh = "VisaModal-module__button___MQ3wC",
    qi = {
        root: Th,
        title: kh,
        button: Nh
    },
    xh = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: qi.root,
            children: [
                /* @__PURE__ */
                o("h1", {
                    className: qi.title,
                    children: t("visamodal.filter_by_visa_requirements")
                }),
                /* @__PURE__ */
                o(
                    Ze, {
                        className: qi.button,
                        onClick: () => _.modal.closeLastModal(),
                        children: t("visamodal.confirm")
                    }
                )
            ]
        });
    },
    Fh = ({
        classNames: t
    }) => {
        const {
            t: e,
            i18n: r
        } = Z(), n = ut(() => r.language === "ru" ? _.filters.values.isNoLayoversWithVisa || _.filters.values.isNoOvernightLayovers || _.filters.values.isNoAirportChanges : _.filters.values.isNoOvernightLayovers || _.filters.values.isNoAirportChanges), i = () => {
            s();
            const l = !n.value;
            _.filters.values.isNoLayoversWithVisa = r.language === "ru" ? l : void 0, _.filters.values.isNoOvernightLayovers = l, _.filters.values.isNoAirportChanges = l;
        }, a = () => _.modal.openModal({
            content: /* @__PURE__ */ o(xh, {})
        }), s = () => {
            _.filters.setIsUserInteraction(!0);
        };
        return /* @__PURE__ */ o("div", {
            className: at.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: B(at.header, t == null ? void 0 : t.header),
                    children: [
                        /* @__PURE__ */
                        o("span", {
                            children: e("convenience.convenience")
                        }),
                        /* @__PURE__ */
                        o(
                            "button", {
                                type: "button",
                                onClick: i,
                                className: at.toggleAll,
                                children: n.value ? e("filters.reset") : e("inputs.selectall")
                            }
                        )
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: B(at.body, t == null ? void 0 : t.body),
                    children: /* @__PURE__ */ o("div", {
                        className: at.toggles,
                        children: [
                            r.language === "ru" && /* @__PURE__ */ o("div", {
                                className: at.toggle,
                                children: [
                                    /* @__PURE__ */
                                    o("span", {
                                        className: at.label,
                                        children: e("convenience.no_layovers_requiring_visas")
                                    }),
                                    /* @__PURE__ */
                                    o("div", {
                                        className: at.info,
                                        children: [
                                            /* @__PURE__ */
                                            o(
                                                "button", {
                                                    type: "button",
                                                    onClick: a,
                                                    className: at.infoBtn,
                                                    children: /* @__PURE__ */ o(Et, {})
                                                }
                                            ),
                                            /* @__PURE__ */
                                            o(
                                                gt, {
                                                    value: _.filters.values.$isNoLayoversWithVisa,
                                                    size: "large",
                                                    onChange: s
                                                }
                                            )
                                        ]
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("div", {
                                className: at.toggle,
                                children: [
                                    /* @__PURE__ */
                                    o("span", {
                                        className: at.label,
                                        children: e("convenience.no_overnight_layovers")
                                    }),
                                    /* @__PURE__ */
                                    o(
                                        gt, {
                                            value: _.filters.values.$isNoOvernightLayovers,
                                            size: "large",
                                            onChange: s
                                        }
                                    )
                                ]
                            }),
                            /* @__PURE__ */
                            o("div", {
                                className: at.toggle,
                                children: [
                                    /* @__PURE__ */
                                    o("span", {
                                        className: at.label,
                                        children: e("convenience.no_airport_changes")
                                    }),
                                    /* @__PURE__ */
                                    o(
                                        gt, {
                                            value: _.filters.values.$isNoAirportChanges,
                                            size: "large",
                                            onChange: s
                                        }
                                    )
                                ]
                            })
                        ]
                    })
                })
            ]
        });
    },
    Ah = "LayoverDuration-module__info___2cJf2",
    Eh = "LayoverDuration-module__infoLabel___z5wh2",
    Mh = "LayoverDuration-module__range___Etszv",
    Gn = {
        info: Ah,
        infoLabel: Eh,
        range: Mh
    },
    Er = 0,
    Mr = 24 * 60,
    Sh = (Mr - Er) / 60,
    Ui = Array.from({
        length: Sh + 1
    }).map((t, e) => ({
        value: e * 60
    })),
    Ih = [4, 8, 12].map((t) => ({
        value: t * 60,
        label: t.toString()
    })),
    Dh = () => {
        const t = q(
            _.filters.values.layoverDurationMin ? ? Ui.at(0).value
        );
        ee(() => {
            t.value = Er;
        }, [Er]);
        const e = q(
            _.filters.values.layoverDurationMax ? ? Ui.at(-1).value
        );
        ee(() => {
            _.filters.values.travelTime === void 0 && (e.value = Mr);
        }, [Mr]);
        const r = () => {
                _.filters.setIsUserInteraction(!0), _.filters.values.layoverDurationMin = t.value, _.filters.values.layoverDurationMax = e.value;
            },
            n = () => {
                t.value = Er, e.value = Mr;
            },
            i = () => {
                n(), r();
            };
        ee(() => {
            t.value !== _.filters.values.layoverDurationMin && (t.value = _.filters.values.layoverDurationMin ? ? Er);
        }, [_.filters.values.layoverDurationMin]), ee(() => {
            e.value !== _.filters.values.layoverDurationMax && (e.value = _.filters.values.layoverDurationMax ? ? Mr);
        }, [_.filters.values.layoverDurationMax]);
        const {
            t: a
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: B(Gn.root),
            children: [
                /* @__PURE__ */
                o("div", {
                    className: Gn.info,
                    children: [
                        /* @__PURE__ */
                        o("p", {
                            className: Gn.infoLabel,
                            children: a("layoverduration.layover_duration")
                        }),
                        /* @__PURE__ */
                        o(
                            tr, {
                                valueChanged: t.value !== Er || e.value !== Mr,
                                onClear: i,
                                children: t.value ? a("traveltime.from_to", {
                                    timeFrom: t.value / 60,
                                    timeTo: e.value / 60
                                }) : a("traveltime.up_to", {
                                    time: e.value / 60
                                })
                            }
                        )
                    ]
                }),
                /* @__PURE__ */
                o(
                    bi, {
                        options: Ui,
                        labels: Ih,
                        minValue: t,
                        maxValue: e,
                        onSelectionEnd: r,
                        className: Gn.range
                    }
                )
            ]
        });
    },
    Oh = "Layovers-module__root___ISoIo",
    Lh = "Layovers-module__duration___Wv1-U",
    Rh = "Layovers-module__body___c84bP",
    Ph = "Layovers-module__label___KjsI9",
    Bh = "Layovers-module__price___u0I4R",
    Tr = {
        root: Oh,
        duration: Lh,
        body: Rh,
        label: Ph,
        price: Bh
    },
    $h = ({
        classNames: t,
        options: e
    }) => {
        const {
            priceFormatter: r
        } = Je(), {
            t: n
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Tr.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: B(Tr.header, t == null ? void 0 : t.header),
                    children: n("layovers.layovers")
                }),
                /* @__PURE__ */
                o("div", {
                    className: B(Tr.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o(
                            rr, {
                                options: yi(
                                    e,
                                    (i, a) => i.layoversCount === a.layoversCount
                                ).sort((i, a) => i.layoversCount > a.layoversCount ? 1 : -1).map((i) => ({
                                    value: i.layoversCount,
                                    label: /* @__PURE__ */ o("div", {
                                        className: Tr.label,
                                        children: [
                                            /* @__PURE__ */
                                            o("span", {
                                                children: i.layoversCount === 0 ? n("filters.stops_zero") : n("layovers.count_layovers", {
                                                    count: i.layoversCount
                                                })
                                            }),
                                            /* @__PURE__ */
                                            o("span", {
                                                className: Tr.price,
                                                children: r.format(i.lowestPrice)
                                            })
                                        ]
                                    })
                                })),
                                values: _.filters.values.$layoversCounts,
                                onChange: () => {
                                    _.filters.setIsUserInteraction(!0);
                                }
                            }
                        ),
                        /* @__PURE__ */
                        o("div", {
                            className: Tr.duration,
                            children: /* @__PURE__ */ o(Dh, {})
                        })
                    ]
                })
            ]
        });
    },
    jh = "Popular-module__body___41ohT",
    Qi = {
        body: jh
    },
    Vh = ({
        classNames: t
    }) => {
        const {
            t: e
        } = Z(), r = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.baggage = ["full_baggage"];
        }, n = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.baggage = [];
        }, i = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.layoversCounts = [0];
        }, a = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.layoversCounts = [];
        };
        return /* @__PURE__ */ o("div", {
            className: Qi.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: B(Qi.header, t == null ? void 0 : t.header),
                    children: e("popular.popular_filters")
                }),
                /* @__PURE__ */
                o("div", {
                    className: B(Qi.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o(
                            tr, {
                                valueChanged: _.filters.values.baggage.length === 1,
                                onClick: r,
                                onClear: n,
                                children: e("flightmatrix.baggage_included")
                            }
                        ),
                        /* @__PURE__ */
                        o(
                            tr, {
                                valueChanged: _.filters.values.layoversCounts.length === 1 && _.filters.values.layoversCounts.includes(0),
                                onClick: i,
                                onClear: a,
                                children: e("flightmatrix.no_layovers")
                            }
                        )
                    ]
                })
            ]
        });
    },
    qh = "PriceFilter-module__body___-06mH",
    Uh = "PriceFilter-module__info___xecPl",
    Qh = "PriceFilter-module__infoLabel___rDCC5",
    Wh = "PriceFilter-module__range___C26oX",
    nn = {
        body: qh,
        info: Uh,
        infoLabel: Qh,
        range: Wh
    },
    zh = ({
        classNames: t,
        maxPrice: e,
        minPrice: r
    }) => {
        const {
            t: n
        } = Z(), i = q(r), {
            priceFormatter: a
        } = Je();
        ee(() => {
            i.value = r, _.filters.values.priceMin = r;
        }, [r]);
        const s = q(
            _.filters.values.priceMax ? ? e
        );
        ee(() => {
            _.filters.values.priceMax === void 0 && (s.value = e);
        }, [e]);
        const l = () => {
            _.filters.setIsUserInteraction(!0), _.filters.values.priceMin = i.value, _.filters.values.priceMax = s.value;
        };
        ee(() => {
            i.value !== _.filters.values.priceMin && (i.value = _.filters.values.priceMin ? ? r);
        }, [_.filters.values.priceMin]), ee(() => {
            s.value !== _.filters.values.priceMax && (s.value = _.filters.values.priceMax ? ? e);
        }, [_.filters.values.priceMax]);
        const c = () => {
            s.value = e, l();
        };
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: nn.root,
                    header: t == null ? void 0 : t.header
                },
                header: n("sorting.price"),
                children: /* @__PURE__ */ o("div", {
                    className: B(nn.body, t == null ? void 0 : t.body),
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: nn.info,
                            children: [
                                /* @__PURE__ */
                                o("p", {
                                    className: nn.infoLabel,
                                    children: n("pricefilter.total")
                                }),
                                /* @__PURE__ */
                                o(
                                    tr, {
                                        valueChanged: s.value !== e,
                                        onClear: c,
                                        children: n("to_price", {
                                            price: a.format(s.value)
                                        })
                                    }
                                )
                            ]
                        }),
                        /* @__PURE__ */
                        o(
                            bi, {
                                min: r,
                                max: e,
                                minValue: i,
                                maxValue: s,
                                onSelectionEnd: l,
                                showMin: !1,
                                className: nn.range
                            }
                        )
                    ]
                })
            }
        );
    },
    Hh = "Radiolist-module__root___RXRYc",
    Gh = "Radiolist-module__option___F2zBL",
    Zh = "Radiolist-module__nativeInput___361IY",
    Kh = "Radiolist-module__radio___q96O-",
    Yh = "Radiolist-module__active___uJmRe",
    cr = {
        root: Hh,
        option: Gh,
        nativeInput: Zh,
        radio: Kh,
        active: Yh
    },
    Jh = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("circle", {
        cx: 10,
        cy: 10,
        r: 10,
        fill: "#07C369"
    }), /* @__PURE__ */ w("circle", {
        cx: 10,
        cy: 10,
        r: 4,
        fill: "white"
    })),
    Xh = me(Jh),
    ef = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("circle", {
        cx: 10,
        cy: 10,
        r: 9.5,
        stroke: "#E0E2E8"
    })),
    tf = me(ef),
    rf = ({
        options: t,
        className: e,
        value: r
    }) => /* @__PURE__ */ o("div", {
        className: B(cr.root, e),
        children: t.map((n) => /* @__PURE__ */ o("label", {
            className: cr.option,
            children: [
                /* @__PURE__ */
                o(
                    "input", {
                        type: "radio",
                        checked: n.value === r.value,
                        onChange: () => r.value = n.value,
                        value: n.value,
                        className: cr.nativeInput,
                        tabIndex: 0
                    }
                ),
                n.value === r.value ? /* @__PURE__ */ o(Xh, {
                    className: B(cr.radio, cr.active)
                }) : /* @__PURE__ */ o(tf, {
                    className: cr.radio
                }),
                /* @__PURE__ */
                o("span", {
                    className: cr.label,
                    children: n.label
                })
            ]
        }, n.value))
    }),
    nf = "SortBy-module__closed___YSRrx",
    Zn = {
        closed: nf
    },
    af = ({
        classNames: t
    }) => {
        const {
            t: e
        } = Z(), r = [{
                value: Ut.Best,
                label: e("sorting.recommended_first")
            },
            {
                value: Ut.Cheapest,
                label: e("sorting.cheapest_first")
            },
            {
                value: Ut.DepartureTime,
                label: e("sorting.departure_time")
            },
            {
                value: Ut.ArrivalTime,
                label: e("sorting.arrival_time")
            },
            {
                value: Ut.LayoverDuration,
                label: e("sorting.layover_duration")
            },
            {
                value: Ut.TripDuration,
                label: e("sorting.trip_duration")
            },
            {
                value: Ut.Rating,
                label: e("sorting.rating_sort")
            },
            {
                value: Ut.Popularity,
                label: e("sorting.popularity")
            }
        ];
        return /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: Zn.root,
                    header: B(Zn.header, t == null ? void 0 : t.header),
                    closed: Zn.closed
                },
                header: e("filters.sorting"),
                children: /* @__PURE__ */ o("div", {
                    className: B(Zn.body, t == null ? void 0 : t.body),
                    children: /* @__PURE__ */ o(rf, {
                        options: r,
                        value: _.filters.values.$order
                    })
                })
            }
        );
    },
    of = "TravelTime-module__body___KWBoi",
    sf = "TravelTime-module__info___eKDho",
    lf = "TravelTime-module__infoLabel___HcHzZ",
    cf = "TravelTime-module__range___5SHFV",
    an = {
        body: of ,
        info: sf,
        infoLabel: lf,
        range: cf
    },
    uf = ({
        minTime: t,
        maxTime: e,
        classNames: r
    }) => {
        const {
            t: n
        } = Z(), i = Math.ceil(t / 60) * 60, a = Math.ceil(e / 60) * 60, s = i / 60, c = a / 60 - s, u = Array.from({
            length: c + 1
        }).map((m, y, v) => ({
            value: y === v.length - 1 ? a : (s + y) * 60
        })), h = q(u.at(0).value);
        ee(() => {
            h.value = i;
        }, [i]);
        const d = q(
            _.filters.values.travelTime ? ? u.at(-1).value
        );
        ee(() => {
            _.filters.values.travelTime === void 0 && (d.value = a);
        }, [a]);
        const f = () => {
                _.filters.setIsUserInteraction(!0), _.filters.values.travelTime = d.value;
            },
            p = () => {
                d.value = a, f();
            };
        return ee(() => {
            d.value !== _.filters.values.travelTime && (d.value = _.filters.values.travelTime ? ? a);
        }, [_.filters.values.travelTime]), /* @__PURE__ */ o(
            Ot, {
                withArrowIcon: !0,
                classNames: {
                    root: an.root,
                    header: r == null ? void 0 : r.header
                },
                header: n("filters.duration_of_flight"),
                children: /* @__PURE__ */ o("div", {
                    className: B(an.body, r == null ? void 0 : r.body),
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: an.info,
                            children: [
                                /* @__PURE__ */
                                o("p", {
                                    className: an.infoLabel,
                                    children: n("pricefilter.total")
                                }),
                                /* @__PURE__ */
                                o(
                                    tr, {
                                        valueChanged: d.value !== a,
                                        onClear: p,
                                        children: n("traveltime.up_to", {
                                            time: Math.ceil(d.value / 60)
                                        })
                                    }
                                )
                            ]
                        }),
                        /* @__PURE__ */
                        o(
                            bi, {
                                options: u,
                                minValue: h,
                                maxValue: d,
                                onSelectionEnd: f,
                                showMin: !1,
                                className: an.range
                            }
                        )
                    ]
                })
            }
        );
    },
    st = {
        header: fa.filterHeader,
        body: fa.filterBody
    },
    Kn = (t) => !isNaN(t) && t !== 1 / 0 && t !== -1 / 0,
    df = (t) => t.reduce(
        (e, r) => r.price.value < e.price.value ? r : e, {
            price: {
                value: 1 / 0
            }
        }
    ).price.value,
    hf = (t, e) => df(
        t.filter(
            (r) => r.airports.arrival.find(
                (n) => n.code === e.code
            ) || r.airports.departure.find(
                (n) => n.code === e.code
            )
        )
    ),
    Io = ({
        initialInfo: {
            agencies: t,
            places: {
                cities: e = {},
                airports: r = {},
                countries: n = {}
            } = {},
            selectedIatas: i,
            alliances: a,
            airlines: s,
            tickets: l,
            flightLegs: c,
            filter_boundaries: u
        },
        className: h
    }) => {
        var L;
        const {
            i18n: d
        } = Z(), {
            t: f
        } = Z(), p = ((L = _.search.params) == null ? void 0 : L.directions) ? ? [], m = Object.values(e ? ? {}), y = Object.values(r ? ? {}), v = Object.values(n ? ? {}), g = p.map((N) => ({
            ...N,
            city: m.find((E) => E.code === N.origin)
        })), b = /* @__PURE__ */ new Set(), C = y.filter((N) => !i.includes(N.code)).filter((N) => !i.includes(N == null ? void 0 : N.city_code)).filter((N) => b.has(N.city_code) ? !1 : (b.add(N.city_code), !0)).map((N) => {
            var U, W, ie;
            const E = m.find(
                ($) => $.code === (N == null ? void 0 : N.city_code)
            );
            if (!E) return null;
            const O = v.find(
                ($) => $.code === (E == null ? void 0 : E.country)
            );
            return O ? {
                iata: N.code,
                cityIata: N.city_code,
                name: (U = N.name[_e()]) == null ? void 0 : U.default,
                cityName: (W = E.name[_e()]) == null ? void 0 : W.default,
                countryName: (ie = O.name[_e()]) == null ? void 0 : ie.default,
                lowestPrice: hf(l, N)
            } : null;
        }).filter(Boolean), F = (N, E) => {
            var ie;
            const O = (ie = v.find(
                    ($) => $.code === N
                )) == null ? void 0 : ie.code,
                U = m.filter(($) => $.code === N || $.country === N).map(($) => $.code),
                W = y.filter(
                    ($) => $.code === N || U.includes($ == null ? void 0 : $.city_code)
                ).map(($) => $.code);
            return [
                O,
                ...U,
                ...W
            ].includes(E);
        }, x = [...v, ...y, ...m], k = (N) => Dr(() => {
            var O;
            const E = x.find((U) => U.code === N);
            return E == null || (E == null ? void 0 : E.name[d.language]) == null ? "[not-fond]" : (O = E == null ? void 0 : E.name[_e()]) == null ? void 0 : O.default;
        }, [d.language, N]), D = () => u != null && u.agents ? Object.entries(u.agents).map(([N, E]) => {
            var U;
            const O = t[N];
            return {
                id: Number(N),
                name: (U = O.label[_e()]) == null ? void 0 : U.default,
                lowestPrice: E
            };
        }) : [], S = (N) => {
            var E, O;
            return (O = (E = u == null ? void 0 : u.airports) == null ? void 0 : E[N]) != null && O.departure ? Object.entries(u.airports[N].departure).map(
                ([U, W]) => {
                    var $;
                    return {
                        name: ($ = r[U].name[_e()]) == null ? void 0 : $.default,
                        iata: U,
                        lowestPrice: W
                    };
                }
            ) : [];
        }, P = () => {
            const N = u.departure_arrival_time;
            let E = N[0].trip_duration.min,
                O = N[0].trip_duration.max;
            for (const U in N) {
                const W = N[U].trip_duration;
                W.min > E && (E = W.min), W.max > O && (O = W.max);
            }
            return {
                min: E,
                max: O
            };
        };
        return /* @__PURE__ */ o("div", {
            className: B(fa.root, h),
            children: [
                /* @__PURE__ */
                o(Vh, {
                    classNames: st
                }),
                /* @__PURE__ */
                o(
                    $h, {
                        options: Object.entries(u.transfers_count ? ? {}).map(
                            ([N, E]) => ({
                                layoversCount: Number(N),
                                lowestPrice: E
                            })
                        ),
                        classNames: st
                    }
                ),
                /* @__PURE__ */
                o(Fh, {
                    classNames: st
                }),
                g.map((N, E) => /* @__PURE__ */ o(
                    ed, {
                        title: g.length === 2 && g[1].destination === g[0].origin ? `${f(E === 0 ? "filters.departure_to" : "filters.return_to")} ${k(N.destination)}` : void 0,
                        fromIata: N.origin,
                        toIata: N.destination,
                        arrivalDateTimes: c.filter(
                            (O) => new Date(N.date) <= new Date(O.local_departure_date_time)
                        ).filter(
                            (O) => F(N.destination, O.destination)
                        ).filter(Boolean).map((O) => O.local_arrival_date_time),
                        segmentIdx: E,
                        classNames: st
                    },
                    `${N.origin}-${N.destination}-${E}`
                )),
                /* @__PURE__ */
                o(oh, {
                    classNames: st
                }),
                /* @__PURE__ */
                o(
                    qd, {
                        alliances: Object.entries((u == null ? void 0 : u.alliances) ? ? {}).map(
                            ([N, E]) => {
                                const O = a[N];
                                return {
                                    id: N,
                                    name: (O == null ? void 0 : O.name) ? ? "-",
                                    lowestPrice: Number(E)
                                };
                            }
                        ),
                        airlines: Object.entries((u == null ? void 0 : u.airlines) ? ? {}).map(
                            ([N, E]) => ({
                                ...s[N],
                                lowestPrice: Number(E)
                            })
                        ),
                        hasLowcosts: u == null ? void 0 : u.has_lowcosts,
                        classNames: st
                    }
                ),
                Kn(P().min) && Kn(P().max) && /* @__PURE__ */ o(
                    uf, {
                        minTime: P().min,
                        maxTime: P().max,
                        classNames: st
                    }
                ),
                /* @__PURE__ */
                o(
                    ph, {
                        airports: C,
                        classNames: st
                    }
                ),
                g.map((N, E) => {
                    var O, U, W;
                    return /* @__PURE__ */ o(
                        wd, {
                            placeIata: N.origin,
                            airportCity: ((O = _.filters.values.segments[E]) == null ? void 0 : O.$directionAirports) || Hs([]),
                            changeAirportCity: (ie) => {
                                _.filters.isUserInteraction && (_.filters.values.segments[E] || (_.filters.values.segments[E] = {
                                    arrivalTime: [{
                                        min: "00:00",
                                        max: "24:00"
                                    }],
                                    departureTime: [{
                                        min: "00:00",
                                        max: "24:00"
                                    }],
                                    arrivalDate: [],
                                    directionAirports: [],
                                    airportsArrival: []
                                }), _.filters.values.segments[E].directionAirports = ie);
                            },
                            isRoundTrip: i.reduce(
                                (ie, $) => $ === N.origin ? ie + 1 : ie,
                                0
                            ) > 1,
                            airports: S(E),
                            classNames: st,
                            cityNameWhere: ((W = (U = N.city) == null ? void 0 : U.name[_e()]) == null ? void 0 : W.where) ? ? ""
                        },
                        N.origin
                    );
                }),
                Kn(u.price.min) && Kn(u.price.max) && /* @__PURE__ */ o(
                    zh, {
                        classNames: st,
                        minPrice: u.price.min,
                        maxPrice: u.price.max
                    }
                ),
                /* @__PURE__ */
                o(dd, {
                    agencies: D(),
                    classNames: st
                }),
                /* @__PURE__ */
                o(af, {
                    classNames: st
                })
            ]
        });
    },
    ff = "FlightFiltersMobileMenu-module__root___vey-7",
    pf = "FlightFiltersMobileMenu-module__list___5LFtK",
    _f = "FlightFiltersMobileMenu-module__chip___o8Hew",
    on = {
        root: ff,
        list: pf,
        chip: _f
    },
    gf = ({
        className: t,
        onMoreFiltersRequested: e,
        isLegacyResults: r,
        openUpdateModal: n
    }) => {
        const {
            t: i
        } = Z(), a = () => {
            if (r != null && r.value) {
                n == null || n();
                return;
            }
            _.filters.values.baggage = ["full_baggage"];
        }, s = () => {
            if (r != null && r.value) {
                n == null || n();
                return;
            }
            _.filters.values.layoversCounts = [0];
        }, l = () => {
            if (r != null && r.value) {
                n == null || n();
                return;
            }
            e == null || e();
        };
        return /* @__PURE__ */ o("div", {
            className: B(on.root, t),
            children: /* @__PURE__ */ o("div", {
                className: on.list,
                children: [
                    /* @__PURE__ */
                    o(
                        tr, {
                            valueChanged: _.filters.values.baggage.length === 1,
                            onClick: a,
                            onClear: () => _.filters.values.baggage = [],
                            className: on.chip,
                            size: "medium",
                            children: i("flightmatrix.baggage_included")
                        }
                    ),
                    /* @__PURE__ */
                    o(
                        tr, {
                            valueChanged: _.filters.values.layoversCounts.length === 1 && _.filters.values.layoversCounts.includes(0),
                            onClick: s,
                            onClear: () => _.filters.values.layoversCounts = [],
                            className: on.chip,
                            size: "medium",
                            children: i("flightmatrix.no_layovers")
                        }
                    ),
                    /* @__PURE__ */
                    o("button", {
                        className: on.chip,
                        onClick: l,
                        children: [
                            /* @__PURE__ */
                            o("span", {
                                children: i("card.checkboxes.more")
                            }),
                            /* @__PURE__ */
                            o(Cn, {})
                        ]
                    })
                ]
            })
        });
    },
    mf = "FlightFiltersMobileModal-module__root___871l1",
    vf = "FlightFiltersMobileModal-module__header___cp9Um",
    yf = "FlightFiltersMobileModal-module__content___KvPwe",
    bf = "FlightFiltersMobileModal-module__resetBtn___IjTPV",
    Cf = "FlightFiltersMobileModal-module__title___ioMKp",
    wf = "FlightFiltersMobileModal-module__submitBtn___vgiSF",
    Tf = "FlightFiltersMobileModal-module__closeBtn___tGEmA",
    ur = {
        root: mf,
        header: vf,
        content: yf,
        resetBtn: bf,
        title: Cf,
        submitBtn: wf,
        closeBtn: Tf
    },
    kf = ({
        children: t
    }) => {
        const {
            t: e
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: ur.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: ur.header,
                    children: [
                        /* @__PURE__ */
                        o(
                            "button", {
                                className: ur.resetBtn,
                                onClick: () => _.filters.reset(),
                                children: e("filters.reset")
                            }
                        ),
                        /* @__PURE__ */
                        o("h1", {
                            className: ur.title,
                            children: e("filters.header")
                        }),
                        /* @__PURE__ */
                        o(
                            "button", {
                                className: ur.closeBtn,
                                onClick: () => _.modal.closeAllModals(),
                                children: /* @__PURE__ */ o(Gs, {})
                            }
                        )
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: ur.content,
                    children: t
                }),
                /* @__PURE__ */
                o(
                    Ze, {
                        className: ur.submitBtn,
                        onClick: () => _.modal.closeAllModals(),
                        children: e("flight_filters_modal.confirm")
                    }
                )
            ]
        });
    },
    Nf = "FlightFilters-module__contentDesktop___ufEwC",
    xf = "FlightFilters-module__contentDesktopLegacy___7lAgT",
    Ff = "FlightFilters-module__resetLegacy___olAtu",
    Af = "FlightFilters-module__filerContainer___YsfW4",
    Ef = "FlightFilters-module__menuMobile___EeKT-",
    Mf = "FlightFilters-module__filtersMobileView___COqGv",
    sn = {
        contentDesktop: Nf,
        contentDesktopLegacy: xf,
        resetLegacy: Ff,
        filerContainer: Af,
        menuMobile: Ef,
        filtersMobileView: Mf
    },
    Sf = "FlightFiltersReset-module__root___YUC1H",
    If = "FlightFiltersReset-module__text___ESImy",
    Df = "FlightFiltersReset-module__button___fyGtE",
    Yn = {
        root: Sf,
        text: If,
        button: Df
    },
    Of = ({
        className: t,
        onReset: e,
        onOkay: r,
        isSavedFromPrevSearch: n = !1
    }) => {
        const {
            t: i
        } = Z(), a = i(n ? "filters.we_applied_filters_from_your_previous_search" : "filters.we_cleared_filters_from_your_previous_search");
        return n === null ? null : /* @__PURE__ */ o("div", {
            className: B(Yn.root, t),
            children: [
                /* @__PURE__ */
                o("p", {
                    className: Yn.text,
                    children: a
                }),
                n ? /* @__PURE__ */ o(Ze, {
                    className: Yn.button,
                    onClick: e,
                    children: i("filters.reset_filters")
                }) : /* @__PURE__ */ o(Ze, {
                    className: Yn.button,
                    onClick: r,
                    children: i("filters.okay")
                })
            ]
        });
    },
    Lf = ({
        initialInfo: t,
        classNames: e,
        isStale: r,
        openUpdateModal: n
    }) => {
        const i = () => _.modal.openModal({
                content: /* @__PURE__ */ o(kf, {
                    children: /* @__PURE__ */ o(Io, {
                        initialInfo: t
                    })
                }),
                variant: "fullscreen",
                name: "filtersMobileModal"
            }),
            a = q(!1);
        ee(() => {
            a.value = !!r, r && _.modal.modals.find((u) => u.name === "filtersMobileModal") && _.modal.closeAllModals();
        }, [r]);
        const s = () => {
                _.filters.reset(), c();
            },
            l = q(_.filters.isSavedFromPrevSearch !== null),
            c = () => {
                l.value = !1;
            };
        return /* @__PURE__ */ o(Ie, {
            children: [
                /* @__PURE__ */
                o(
                    gf, {
                        className: B(sn.menuMobile, e == null ? void 0 : e.mobileMenu),
                        onMoreFiltersRequested: i,
                        isLegacyResults: a,
                        openUpdateModal: n
                    }
                ),
                /* @__PURE__ */
                o("div", {
                    className: sn.filerContainer,
                    children: [
                        l.value && /* @__PURE__ */ o(
                            Of, {
                                className: B({
                                    [sn.resetLegacy]: a.value
                                }),
                                onReset: s,
                                onOkay: c,
                                isSavedFromPrevSearch: _.filters.isSavedFromPrevSearch
                            }
                        ),
                        /* @__PURE__ */
                        o(
                            Io, {
                                initialInfo: t,
                                className: B(sn.contentDesktop, e == null ? void 0 : e.contentDesktop, {
                                    [sn.contentDesktopLegacy]: a.value
                                })
                            }
                        )
                    ]
                })
            ]
        });
    },
    Rf = "ChangeFlightClassModal-module__root___zXAde",
    Pf = "ChangeFlightClassModal-module__title___XgM6C",
    Bf = "ChangeFlightClassModal-module__content___y0ftI",
    $f = "ChangeFlightClassModal-module__description___36vnD",
    jf = "ChangeFlightClassModal-module__button___Ls44A",
    Jn = {
        root: Rf,
        title: Pf,
        content: Bf,
        description: $f,
        button: jf
    },
    Vf = ({
        onChangeClass: t
    }) => {
        const {
            t: e
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Jn.root,
            children: [
                /* @__PURE__ */
                o("h1", {
                    className: Jn.title,
                    children: e("changeflightclassmodal.no_business_tickets_found")
                }),
                /* @__PURE__ */
                o("div", {
                    className: Jn.content,
                    children: [
                        /* @__PURE__ */
                        o("p", {
                            children: e("changeflightclassmodal.but_we_have_economy_one")
                        }),
                        /* @__PURE__ */
                        o("p", {
                            children: e("changeflightclassmodal.if_you_want_you_can_try_searching_them")
                        })
                    ]
                }),
                /* @__PURE__ */
                o(Ze, {
                    className: Jn.button,
                    onClick: t,
                    children: e("changeflightclassmodal.search_economy_class")
                })
            ]
        });
    },
    qf = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M8 15.5C11.866 15.5 15 12.366 15 8.5C15 4.63401 11.866 1.5 8 1.5C4.13401 1.5 1 4.63401 1 8.5C1 12.366 4.13401 15.5 8 15.5ZM7.53033 11.5303L12.0303 7.03033L10.9697 5.96967L7 9.93934L5.03033 7.96967L3.96967 9.03033L6.46967 11.5303H7.53033Z",
        fill: "#3BBF56"
    })),
    Xt = me(qf),
    Uf = (t, e) => /* @__PURE__ */ w("svg", {
        width: 14,
        height: 14,
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M1.76206 10.7322C1.89943 10.9032 2.09237 11.0002 2.29427 11L5.14978 10.9955C5.37513 10.9952 5.59724 10.9342 5.79814 10.8175L12.1628 7.12609C12.7477 6.78683 13.272 6.30256 13.6288 5.66829C14.0293 4.95626 14.0729 4.44099 13.9147 4.07697C13.757 3.71271 13.3735 3.4452 12.6405 3.3907C11.9876 3.34219 11.3381 3.5387 10.7532 3.87772L8.5983 5.12752L3.81433 3.07593C3.75681 3.03165 3.68999 3.00572 3.62076 3.00084C3.55154 2.99596 3.48244 3.01231 3.42059 3.04818L1.98234 3.88247C1.74894 4.01772 1.6925 4.37374 1.86925 4.59574L5.28649 7.04834L3.02882 8.35789L1.44619 7.44611C1.39167 7.41469 1.33144 7.39836 1.27038 7.39845C1.20931 7.39854 1.14912 7.41503 1.09467 7.44661L0.216839 7.95588C-0.0115313 8.08838 -0.0716864 8.4339 0.0949979 8.65791L1.76206 10.7322Z",
        fill: "#FF3B30"
    })),
    Qf = me(Uf),
    Wf = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M12.6931 3.78799C12.3083 3.404 11.6846 3.404 11.2998 3.78799L7.98111 7.10028L4.70018 3.82569C4.31545 3.44171 3.69168 3.44171 3.30695 3.82569C2.92222 4.20968 2.92221 4.83224 3.30694 5.21623L6.58788 8.49082L3.28855 11.7838C2.90382 12.1678 2.90382 12.7903 3.28855 13.1743C3.67328 13.5583 4.29705 13.5583 4.68178 13.1743L7.98111 9.88135L11.3182 13.212C11.703 13.596 12.3267 13.596 12.7115 13.212C13.0962 12.828 13.0962 12.2055 12.7115 11.8215L9.37434 8.49082L12.6931 5.17852C13.0778 4.79454 13.0778 4.17197 12.6931 3.78799Z",
        fill: "#9EA9B7"
    })),
    wn = me(Wf),
    zf = (t, e) => /* @__PURE__ */ w("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M11.3748 2.27221L8.27709 5.56899C7.90764 5.93194 7.90764 6.59735 8.27709 6.9603C8.41918 7.11153 8.64653 7.20227 8.87389 7.17202C9.10124 7.17202 9.32859 7.08128 9.4991 6.89981L11 5.1758V15.0624C11 15.5437 11.5 16 12 16C12.5 16 13 15.59 13 15.0624V5.1758L14.4725 6.93006C14.643 7.11153 14.8987 7.20227 15.1261 7.20227C15.3534 7.20227 15.5524 7.11153 15.7229 6.9603C16.0923 6.59735 16.0923 5.96219 15.7229 5.56899L12.6252 2.27221C12.2842 1.90926 11.7158 1.90926 11.3748 2.27221Z",
        fill: "#9EA9B7"
    }), /* @__PURE__ */ w("path", {
        d: "M8 9C8.55228 9 9 9.44772 9 10C9 10.5523 8.55228 11 8 11H7C6.44772 11 6 11.4477 6 12V19C6 19.5523 6.44772 20 7 20H17C17.5523 20 18 19.5523 18 19V12C18 11.4477 17.5523 11 17 11H16C15.4477 11 15 10.5523 15 10C15 9.44772 15.4477 9 16 9H17C18.6569 9 20 10.3431 20 12V19C20 20.6569 18.6569 22 17 22H7C5.34315 22 4 20.6569 4 19V12C4 10.3431 5.34315 9 7 9H8Z",
        fill: "#9EA9B7"
    })),
    pa = me(zf),
    Hf = "Tooltip-module__tooltipContainer___8bHLD",
    Gf = "Tooltip-module__tooltipBox___ME2TR",
    Zf = "Tooltip-module__arrow___leG7P",
    Kf = "Tooltip-module__text___yUtb9",
    Yf = "Tooltip-module__tooltipTop___tQXJ0",
    Jf = "Tooltip-module__tooltipRight___hG7Ro",
    Xf = "Tooltip-module__tooltipBottom___6xlYv",
    ep = "Tooltip-module__tooltipLeft___eWjSs",
    tp = "Tooltip-module__tooltipDisabled___oFfn0",
    rp = "Tooltip-module__leftAlign___-lKhU",
    np = "Tooltip-module__rightAlign___ijdg2",
    ip = "Tooltip-module__centerTextAlign___ZCe63",
    ap = "Tooltip-module__rightTextAlign___vkpaJ",
    op = "Tooltip-module__leftTextAlign___3GXs1",
    sp = "Tooltip-module__arrowTop___p-LhB",
    lp = "Tooltip-module__arrowRight___Fu8xj",
    cp = "Tooltip-module__arrowBottom___t1FMR",
    up = "Tooltip-module__arrowLeft___UCnYd",
    Tt = {
        tooltipContainer: Hf,
        tooltipBox: Gf,
        arrow: Zf,
        text: Kf,
        tooltipTop: Yf,
        tooltipRight: Jf,
        tooltipBottom: Xf,
        tooltipLeft: ep,
        tooltipDisabled: tp,
        leftAlign: rp,
        rightAlign: np,
        centerTextAlign: ip,
        rightTextAlign: ap,
        leftTextAlign: op,
        arrowTop: sp,
        arrowRight: lp,
        arrowBottom: cp,
        arrowLeft: up
    },
    Ge = ({
        text: t,
        children: e,
        direction: r = "top",
        disabled: n,
        style: i,
        className: a,
        maxWidth: s,
        align: l,
        textAlign: c = "left"
    }) => {
        const [u, h] = Be(!0), d = St(null), f = q("");
        ee(() => {
            u && d.current && r === "top" && p();
        }, [u]);
        const p = () => {
            if (!d.current) return;
            const m = d.current.getBoundingClientRect();
            m && (f.value = `${m.height}px`);
        };
        return /* @__PURE__ */ o(
            "div", {
                ref: d,
                className: B(Tt.tooltipContainer, a),
                onMouseEnter: () => h(!0),
                onMouseLeave: () => h(!1),
                style: i,
                children: [
                    e,
                    u && t && /* @__PURE__ */ o(Ie, {
                        children: [
                            /* @__PURE__ */
                            o(
                                "div", {
                                    className: B(
                                        Tt.arrow,
                                        Tt[`arrow${r == null ? void 0 : r.charAt(0).toUpperCase()}${r == null ? void 0 : r.slice(1)}`]
                                    )
                                }
                            ),
                            /* @__PURE__ */
                            o(
                                "div", {
                                    className: B(
                                        Tt.tooltipBox,
                                        Tt[`tooltip${r.charAt(0).toUpperCase()}${r == null ? void 0 : r.slice(1)}`], {
                                            [Tt.tooltipDisabled]: n
                                        }, {
                                            [Tt[`${l}Align`]]: l
                                        }, {
                                            [Tt[`${c}TextAlign`]]: c
                                        }
                                    ),
                                    style: {
                                        ...s ? {
                                            maxWidth: s
                                        } : void 0,
                                        ...f.value ? {
                                            top: f.value
                                        } : void 0
                                    },
                                    children: /* @__PURE__ */ o("div", {
                                        className: B(Tt.text),
                                        children: t
                                    })
                                }
                            )
                        ]
                    })
                ]
            }
        );
    },
    Dn = (t) => {
        if (!t) return !1;
        const e = {
                weight: 8,
                width: 25,
                length: 35,
                height: 55
            },
            {
                weight: r,
                length: n,
                width: i,
                height: a
            } = t;
        return !(!r || r < e.weight || !i || i < e.width || !n || n < e.length || !a || a < e.height);
    },
    kn = (t, e, r, n) => {
        var m, y, v;
        const i = e.minimum_fare,
            a = ((m = i == null ? void 0 : i.baggage) == null ? void 0 : m.count) || 0,
            s = a > 0 ? t("flightmatrix.baggage_included").toLowerCase() : "",
            l = Dn(i == null ? void 0 : i.handbags) ? 1 : 0,
            c = (y = i == null ? void 0 : i.change_before_flight) != null && y.available ? 1 : 0,
            u = c ? t("flightmatrix.changeable") : "",
            h = (v = i == null ? void 0 : i.return_before_flight) != null && v.available ? 1 : 0,
            d = h ? t("flightmatrix.refundable") : "",
            f = [s, u, d].filter(Boolean),
            p = `${a}_${l}_${h}_${c}`;
        return {
            isBasic: r === 0,
            id: p,
            options: {
                baggage: e.minimum_fare.baggage,
                handbags: e.minimum_fare.handbags,
                return_before_flight: e.minimum_fare.return_before_flight,
                change_before_flight: e.minimum_fare.change_before_flight,
                fare_key: e.minimum_fare.fare_key
            },
            price: e.price,
            unified_price: e.unified_price,
            labels: f.length ? f : [t("ticket.baggage.basic_fare")],
            flight_terms: e.flight_terms,
            title: n || "",
            tags: e.tags
        };
    },
    _a = (t, e) => {
        const r = {};
        e.forEach((a, s) => {
            const l = kn(t, a, s);
            r[l.id] || (r[l.id] = l);
        });
        let n = !1;
        const i = Object.values(r);
        return i.forEach((a, s) => {
            var l, c, u, h, d;
            s === 0 ? (c = (l = a == null ? void 0 : a.options) == null ? void 0 : l.baggage) != null && c.count ? (a.title = t("ticket.baggage.cheap_fare_included"), n = !0) : a.title = t("ticket.baggage.cheap_fare") : (h = (u = a == null ? void 0 : a.options) == null ? void 0 : u.baggage) != null && h.count && !n ? (a.title = t("ticket.baggage.cheap_fare_included"), n = !0) : a.title = (d = a.labels) != null && d.length ? a.labels.join(" + ") : "";
        }), i;
    },
    dp = (t) => {
        const e = St(null);
        return ee(() => {
            var r;
            if (e.current) {
                const n = e.current.querySelectorAll(
                        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
                    ),
                    i = n[0],
                    a = n[n.length - 1],
                    s = (l) => {
                        l.key === "Tab" && (l.shiftKey ? document.activeElement === i && (a.focus(), l.preventDefault()) : document.activeElement === a && (i.focus(), l.preventDefault()));
                    };
                return (r = e.current) == null || r.addEventListener("keydown", s), () => {
                    var l;
                    (l = e.current) == null || l.removeEventListener("keydown", s);
                };
            }
        }, [t]), e;
    },
    hp = "TicketDetail-module__root___8FH0b",
    fp = "TicketDetail-module__wrapper___a-NpT",
    pp = "TicketDetail-module__close___VlIfc",
    _p = "TicketDetail-module__share___bHDH6",
    gp = "TicketDetail-module__head___yjh5i",
    mp = "TicketDetail-module__fixed___NDBRl",
    vp = "TicketDetail-module__body___Sszgu",
    yp = "TicketDetail-module__content___YELtV",
    bp = "TicketDetail-module__main___snLFZ",
    Cp = "TicketDetail-module__flights___S8k26",
    ot = {
        root: hp,
        wrapper: fp,
        close: pp,
        share: _p,
        head: gp,
        fixed: mp,
        body: vp,
        content: yp,
        main: bp,
        flights: Cp
    },
    wp = (t, e) => /* @__PURE__ */ w("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M23.8537 44.8011C35.4215 44.8011 44.7991 35.4235 44.7991 23.8556C44.7991 12.2878 35.4215 2.91016 23.8537 2.91016C12.2858 2.91016 2.9082 12.2878 2.9082 23.8556C2.9082 35.4235 12.2858 44.8011 23.8537 44.8011Z",
        fill: "url(#paint0_radial_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        opacity: 0.5,
        d: "M23.8537 44.8011C35.4215 44.8011 44.7991 35.4235 44.7991 23.8556C44.7991 12.2878 35.4215 2.91016 23.8537 2.91016C12.2858 2.91016 2.9082 12.2878 2.9082 23.8556C2.9082 35.4235 12.2858 44.8011 23.8537 44.8011Z",
        fill: "url(#paint1_radial_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M19.3234 13.8954C19.271 12.8874 18.3285 12.3114 16.7707 12.3899C15.4485 12.4685 12.5816 13.5027 10.7489 16.6968C10.4085 17.2859 10.9976 17.5739 11.338 17.1812C12.503 15.859 15.7103 14.0656 18.3023 14.2619C19.3496 14.3405 19.3234 13.8954 19.3234 13.8954Z",
        fill: "url(#paint2_linear_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M17.0199 24.7605C18.1333 24.7605 19.0359 23.3949 19.0359 21.7103C19.0359 20.0258 18.1333 18.6602 17.0199 18.6602C15.9065 18.6602 15.0039 20.0258 15.0039 21.7103C15.0039 23.3949 15.9065 24.7605 17.0199 24.7605Z",
        fill: "url(#paint3_radial_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M17.0199 19.6934C17.8839 19.6934 18.6432 20.4527 19.0359 21.5654C19.0097 19.9159 18.1195 18.5938 17.0199 18.5938C15.9203 18.5938 15.0301 19.9159 15.0039 21.5654C15.3966 20.4396 16.1428 19.6934 17.0199 19.6934Z",
        fill: "url(#paint4_linear_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M30.6879 24.7605C31.8013 24.7605 32.7039 23.3949 32.7039 21.7103C32.7039 20.0258 31.8013 18.6602 30.6879 18.6602C29.5745 18.6602 28.6719 20.0258 28.6719 21.7103C28.6719 23.3949 29.5745 24.7605 30.6879 24.7605Z",
        fill: "url(#paint5_radial_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M28.3829 13.9579C28.4352 12.9499 29.3778 12.3739 30.9356 12.4524C32.2578 12.531 35.1247 13.5652 36.9574 16.7593C37.2978 17.3484 36.7087 17.6364 36.3683 17.2437C35.2032 15.9215 31.996 14.1281 29.404 14.3244C28.3567 14.4161 28.3829 13.9579 28.3829 13.9579Z",
        fill: "url(#paint6_linear_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M30.6879 19.7598C29.8239 19.7598 29.0646 20.5191 28.6719 21.6318C28.6981 19.9823 29.5882 18.6602 30.6879 18.6602C31.7875 18.6602 32.6777 19.9823 32.7039 21.6318C32.3111 20.5191 31.565 19.7598 30.6879 19.7598Z",
        fill: "url(#paint7_linear_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M33.0975 35.8984C33.5033 35.5711 33.5818 34.9689 33.2677 34.55C31.4218 32.0628 28.4764 29.8242 23.8553 29.8242C19.2342 29.8242 16.2887 32.0628 14.4429 34.55C14.1287 34.9689 14.2073 35.5711 14.6131 35.8984C15.0451 36.2519 15.6997 36.1733 16.0269 35.7151C17.6109 33.6206 20.0327 31.8664 23.8422 31.8664C27.6517 31.8664 30.0866 33.6206 31.6575 35.7151C32.0109 36.1733 32.6524 36.2519 33.0975 35.8984Z",
        fill: "url(#paint8_radial_4625_70643)"
    }), /* @__PURE__ */ w("path", {
        d: "M33.4516 35.2439C33.4778 35.0082 33.4254 34.7595 33.2683 34.55C31.4225 32.0628 28.4771 29.8242 23.856 29.8242C19.2349 29.8242 16.2894 32.0628 14.4436 34.55C14.2865 34.7595 14.2342 35.0082 14.2603 35.2439C16.2632 32.8089 19.3003 30.7537 23.856 30.7537C28.4116 30.7537 31.4618 32.8089 33.4516 35.2439Z",
        fill: "url(#paint9_linear_4625_70643)"
    }), /* @__PURE__ */ w("defs", null, /* @__PURE__ */ w("radialGradient", {
        id: "paint0_radial_4625_70643",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(19.7326 15.3714) scale(25.268)"
    }, /* @__PURE__ */ w("stop", {
        stopColor: "#FFE030"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#FFB92E"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint1_radial_4625_70643",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(19.7326 15.3714) scale(19.8794)"
    }, /* @__PURE__ */ w("stop", {
        stopColor: "#FFEA5F"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#FFBC47",
        stopOpacity: 0
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint2_linear_4625_70643",
        x1: 15.0078,
        y1: 15.8094,
        x2: 14.8621,
        y2: 13.1656,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#7A4400"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint3_radial_4625_70643",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(16.405 21.7863) rotate(73.8539) scale(2.95944 1.91471)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint4_linear_4625_70643",
        x1: 17.0149,
        y1: 18.6386,
        x2: 17.0149,
        y2: 21.4812,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint5_radial_4625_70643",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(30.0835 21.7868) rotate(73.854) scale(2.95944 1.9147)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint6_linear_4625_70643",
        x1: 32.711,
        y1: 15.8819,
        x2: 32.8567,
        y2: 13.238,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#7A4400"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint7_linear_4625_70643",
        x1: 30.6929,
        y1: 18.7144,
        x2: 30.6929,
        y2: 21.557,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint8_radial_4625_70643",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(28.0506 30.2408) scale(8.13807 9.17896)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint9_linear_4625_70643",
        x1: 14.2479,
        y1: 32.5338,
        x2: 33.4641,
        y2: 32.5338,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })))),
    el = me(wp),
    Tp = (t, e) => /* @__PURE__ */ w("svg", {
        width: 40,
        height: 40,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M20.5 7.66667C18.0402 7.6673 15.6325 8.37482 13.5634 9.70499C11.4943 11.0352 9.85109 12.9319 8.82939 15.1695C7.80769 17.407 7.45055 19.8911 7.8005 22.3258C8.15046 24.7605 9.19275 27.0434 10.8033 28.9026C12.4138 30.7618 14.5247 32.119 16.8847 32.8126C19.2447 33.5062 21.7542 33.5069 24.1146 32.8147C26.475 32.1226 28.5867 30.7666 30.1983 28.9084C31.81 27.0501 32.8536 24.7679 33.205 22.3333H36.8992C36.4257 26.5207 34.3682 30.3682 31.1486 33.0871C27.929 35.8059 23.7912 37.19 19.5837 36.9555C15.3762 36.7211 11.4178 34.8858 8.52016 31.8261C5.62255 28.7664 4.00529 24.714 4 20.5C4.00007 17.3148 4.92205 14.1978 6.65466 11.525C8.38726 8.85234 10.8564 6.73823 13.7641 5.43793C16.6717 4.13762 19.8936 3.7067 23.0408 4.19717C26.188 4.68765 29.1259 6.07855 31.5 8.202V4H35.1667V13.1667L33.3333 15H24.1667V11.3333H29.4815C27.0853 8.97918 23.8592 7.66213 20.5 7.66667Z",
        fill: "white"
    }), /* @__PURE__ */ w("path", {
        d: "M20.5 7.66667C18.0402 7.6673 15.6325 8.37482 13.5634 9.70499C11.4943 11.0352 9.85109 12.9319 8.82939 15.1695C7.80769 17.407 7.45055 19.8911 7.8005 22.3258C8.15046 24.7605 9.19275 27.0434 10.8033 28.9026C12.4138 30.7618 14.5247 32.119 16.8847 32.8126C19.2447 33.5062 21.7542 33.5069 24.1146 32.8147C26.475 32.1226 28.5867 30.7666 30.1983 28.9084C31.81 27.0501 32.8536 24.7679 33.205 22.3333H36.8992C36.4257 26.5207 34.3682 30.3682 31.1486 33.0871C27.929 35.8059 23.7912 37.19 19.5837 36.9555C15.3762 36.7211 11.4178 34.8858 8.52016 31.8261C5.62255 28.7664 4.00529 24.714 4 20.5C4.00007 17.3148 4.92205 14.1978 6.65466 11.525C8.38726 8.85234 10.8564 6.73823 13.7641 5.43793C16.6717 4.13762 19.8936 3.7067 23.0408 4.19717C26.188 4.68765 29.1259 6.07855 31.5 8.202V4H35.1667V13.1667L33.3333 15H24.1667V11.3333H29.4815C27.0853 8.97918 23.8592 7.66213 20.5 7.66667Z",
        fill: "white"
    })),
    kp = me(Tp),
    Np = "PartiallyRefundableModal-module__root___RqAFZ",
    xp = "PartiallyRefundableModal-module__container___VVC6N",
    Fp = "PartiallyRefundableModal-module__icon___OsPP6",
    Ap = "PartiallyRefundableModal-module__title___-y5vb",
    Ep = "PartiallyRefundableModal-module__content___aqVc0",
    Mp = "PartiallyRefundableModal-module__list___QU13U",
    Sp = "PartiallyRefundableModal-module__close___GulfJ",
    kt = {
        root: Np,
        container: xp,
        icon: Fp,
        title: Ap,
        content: Ep,
        list: Mp,
        close: Sp
    },
    Ip = () => {
        const t = () => {
                _.modal.closeLastModal();
            },
            {
                t: e
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: kt.root,
            children: /* @__PURE__ */ o("div", {
                className: kt.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: kt.close,
                        type: "button",
                        onClick: t,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: kt.icon,
                        children: /* @__PURE__ */ o(kp, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: kt.title,
                        children: e("partiallyrefundablemodal.partial_refunds_what_are_they")
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: kt.content,
                        children: [
                            /* @__PURE__ */
                            o("p", {
                                className: kt.description,
                                children: e(
                                    "partiallyrefundablemodal.its_when_you_can_get_your_ticket_refunded"
                                )
                            }),
                            /* @__PURE__ */
                            o("ul", {
                                className: kt.list,
                                children: [
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "partiallyrefundablemodal.you_can_find_out_the_additional_fee_amount"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "partiallyrefundablemodal.if_youre_booking_an_agency_they_might_charge"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "partiallyrefundablemodal.its_often_the_case_that_the_earlier_you"
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("p", {
                                className: kt.description,
                                children: e(
                                    "partiallyrefundablemodal.only_the_seller_can_refund_your_ticket_however"
                                )
                            })
                        ]
                    })
                ]
            })
        });
    },
    Dp = (t, e) => /* @__PURE__ */ w("svg", {
        width: 40,
        height: 40,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        xmlnsXlink: "http://www.w3.org/1999/xlink",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("mask", {
        id: "mask0_3655_70990",
        style: {
            maskType: "alpha"
        },
        maskUnits: "userSpaceOnUse",
        x: 0,
        y: 0,
        width: 40,
        height: 40
    }, /* @__PURE__ */ w("rect", {
        width: 40,
        height: 40,
        fill: "url(#pattern0_3655_70990)"
    })), /* @__PURE__ */ w("g", {
        mask: "url(#mask0_3655_70990)"
    }, /* @__PURE__ */ w("rect", {
        width: 40,
        height: 40,
        fill: "white"
    })), /* @__PURE__ */ w("defs", null, /* @__PURE__ */ w("pattern", {
        id: "pattern0_3655_70990",
        patternContentUnits: "objectBoundingBox",
        width: 1,
        height: 1
    }, /* @__PURE__ */ w("use", {
        xlinkHref: "#image0_3655_70990",
        transform: "scale(0.0104167)"
    })), /* @__PURE__ */ w("image", {
        id: "image0_3655_70990",
        width: 96,
        height: 96,
        xlinkHref: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAAJKklEQVR4nO2db4wU5R3Hv7+ZvduD2xU4dnbm5kSuetjG0yJ9QZtoU/8UDEZabS2pVUhTTYyx1sbYF4itocWmb1patWlJJFHrC1u0SEFJlJRW0aZCqKGeYkQ5KTf7zN2iyO1yeNw8v764g17o/puZZ2f/3H7e3e7z/J7vzneeZ56/c0CLFi1atGjRokWLFi1mGlRrAbXGNM3LAO0OgK8F0Dv18SBAuwD5uOu6b1Wz/BlrQF9fXzyXy21kxp0AtCLJPGb83jDm3zcwMDBeDR0z0oC+vr746GhuJ4CrK8zy11Rq/opqmKCrDtgItLe3PwbgWz6yfObkybF5+Xxup2otM64GTLb59CaKNzvF8IiwWAgxoFKPXxFNgHYHgv1unZlvV65GdcD6h78aPC8tU6djkhloAC4IkXehMhVTzEQDuEZ5CzITDfhPiLxHlKmYYgYaQC8Hzkl4SaUSYEYaIB8H4AXI6AHYrFhM/Y8DLMtaykw/BHgZgHGABgC5g5lfGB4efj9IzHTaeowId/vLRY+4bubeIOWVjKo6oCosy+pnxkMAbkZxnR8AtAOQ21Op1CuVThX09/e3Z7PHXgRwbWVqaJfrZq4HcLqy9JVTdwbYtv05KeUDzPgO/E2V5AHsBmi7553ens1mM6UST5nwSwB3lSjHA+i3rpu5H1W4+EAdGdDd3b1QSvkAQN8DEAsZTgL4FxF2ENH2TCazH0W6kJM1jW+fGmT1Tn08OPXA3SyEeDuklpLU3ICenp7zJyYmHpy68G3VKIMZp4noRUA+WO35fb/UzADbtlOeJ+8H8AMAsyIqlpmxyTDm31ut+X2/RG6AYRgJTYutA/geAJ1Rlz8JvZ5KdV1dDyZEasDcub1z4/FTewD0R1luIZixc3hYXF9rHZEuyMyZM+sXAFYGyUuEPQD/DKBjAGwAiTBaiLAokUg6+Xxuf5g4YYm0BpimdQDAZT6zHSDCBiHElukfWpbVD+AGZvoJwLMDSsrF4+0XHDly5OOA+UMT9VREykfaAwDf6Lri8nMvPgAIIQaI6BlmGeYBnhgfH/9NiPyhidqAvRWkOQjwt11XLHFddxtKTAFLyQ8RUahazIzV6XT3TWFihCHSJsi27S94nnwNQEeBrw8TYb0Q4mlUMFmWTqcvItIOIvygDQCGiXCpEGJEQSxfRFoDHMfZzyyvAfDGtI8/YKa7XFd8VgjxJCqeqdR+DDUXHwDSzLxJUSxf1GwglkqluuPxuD40NHTUb17DMPo0TX8H6gwAADDT6uHhzNMqY5aj5lMRQbAs6ylmrK5C6E90Xfu84zjKV76K0XALMoZhLGLGLVUKP8fzeDMivDEbbmdcMjnnUQCLq1jEhZ2dSZHP5/ZVsYyzNFQTlEr1XKzr3tuo/o2Tl9JbMjIy8l6Vy2msJkjXvfUIf/GZiMrtjOjUtNgTCsoqS8PUAMuyLmHGvxH6puHnNU3bKCXvDh8LADAK8C5d19c6jvOu38wNUwOkxE8RXi9rmvZwJpN5hQi/VqELQBKgmzxPvt7T03O+38wNYYBt20uI8I3wkXhbJpPZBwAdHR3rALwTPuZZuiYmvF/5zdQQBkgpn0X45pI1TXv4zB+Dg4OnNI3WAJgIGXc61/nNUPcGmKZ5DTMuDB+J/nLm7j9DJpPZR4Sfh499Ft97R+veAIBuVBCENQ0bCn0hhNjADCWLMkTY5TdPAxhQ6eapUvyv7S/A6VhMuxXARyEL+cjzvLV+MzWCAWH28wPntP2FcBznoJTeF4nwHMDHfcY/QYTnpPS+FGTgVvfjANO0TgBIBo/Az7uuW7MFl3I0Qg0Is58f5e7+WtMABgTfz8/MHjNnVapRTQMYEHg/P4hIB/A7tXrUUvfT0fl8frizM5EmwtKAIfo6O5Nv5fM5laNeZTRADQAMY/59qGxHRUGI+NF58+bNUShJGQ1hwMDAwLiua1cBOBwwRHd7e8d6dYrUUffd0HPQTbN7C8BBupWermtLHcep6VbEc2mIGjANz3Uz3ySC71lHALrnyU2os+deXYk5g2EYfSdPnhzF5EmX/yOXy72UTCZOAfD72gE7mUwM53K5wM8T1dRdE2QYxiJN018FsLetLbbq6NGjY8XSWpZ1NzMegb+afGJiInbJsWNHh0KLVUBd1QDbthcAtBtAD4CLpZRXxuPtfx4bG/u0UPpcLre3szP5PhFWovLfEtc02ZPP555VpTsMSmqAbdsLpJQbmbEcoeZtCrI3FtNXDA0NHSuWwDTNlQD9CYX3nBaECDcIIV5QojAEoQ2wbXuB58k3AXQp0FOMAc+bWJ7NZp1iCSzLuooZ2wCcV2HMDwHud103r0ZiMEL3gqSUG1Hdiw8A/boee9U0zaIrY0KIvxFhGYCiNeUcFhLRj9TIC05oA6aanSiwpNTtUgmEEG8Q4SsAitaU6TDjHtS4K94o44BxItw8MuLsKZdw8p1ufCWASt4j0ZVKpazw8oKjwAD2vQ7qE48ItwkhKn5joeu6hz1v4ssAlVuh+jSRSIRdigxFaAN0XV+L8OupxZAA31nojFg5stmsALjc73t5cHDwVEBtSghtgOM478Zi+mIAWwCcCC8JAHAK4NeYtRWu6wZ6R49h2FcAuKhUGiI8GUidQpScMJk65bJKRSxVaJq3pkwv++NEIrE9Kj3FaJSHsC96e3s7UObNuER45tChQwVH2FHSlAaMjY19HaC5pdIw81NR6SlFUxoA0Joy37/nuu4/o9FSmqYzwDTNNFBucCifQBXeARqEpjOAWbsNpTsXUtf1SI+ilqLpDCCS5Y6v7o7yGGo5msoA0zQvBejyUmmYqeZ9/+k0lQFE9N0ySfLME1uj0FIpzWSAPvWqy6IwY8vIyEguKkGV0DQGWJa1HEB3qTSahrro+0+naQxgRpm+Pz4UQvw9EjE+aAoDurq6zgPwtdKp+A8oss2lljSFAW1tbasAlHxvXD31/afTFAYAdGuZBP8Icoo9CprBAA3AFaUS1FvffzrNYABQum0/NT4e/2NkSnzSDAZIoPi/FiHCluPHB/2efIyMZjAAuq59H4XXpYWmaeui1uOHutobGpTR0dFPZs+etZVISwNIY/Ls7lZd125xHCfUKcsWLVq0aNGiRYsWLVq0UM1/ASUf75CbXKMFAAAAAElFTkSuQmCC"
    }))),
    tl = me(Dp),
    Op = "ExchangeableFreeForChargeModal-module__root___PY5vh",
    Lp = "ExchangeableFreeForChargeModal-module__container___AXjeH",
    Rp = "ExchangeableFreeForChargeModal-module__icon___6Ozwr",
    Pp = "ExchangeableFreeForChargeModal-module__title___iofVN",
    Bp = "ExchangeableFreeForChargeModal-module__content___nKl-B",
    $p = "ExchangeableFreeForChargeModal-module__list___lLk-r",
    jp = "ExchangeableFreeForChargeModal-module__close___1lwvo",
    Nt = {
        root: Op,
        container: Lp,
        icon: Rp,
        title: Pp,
        content: Bp,
        list: $p,
        close: jp
    },
    Vp = () => {
        const t = () => {
                _.modal.closeLastModal();
            },
            {
                t: e
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: Nt.root,
            children: /* @__PURE__ */ o("div", {
                className: Nt.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: Nt.close,
                        type: "button",
                        onClick: t,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Nt.icon,
                        children: /* @__PURE__ */ o(tl, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: Nt.title,
                        children: e("exchangeablefreeforchargemodal.exchangeable_free_charge")
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Nt.content,
                        children: [
                            /* @__PURE__ */
                            o("p", {
                                className: Nt.description,
                                children: e(
                                    "exchangeablefreeforchargemodal.its_when_you_can_exchange_your_ticket_but"
                                )
                            }),
                            /* @__PURE__ */
                            o("ul", {
                                className: Nt.list,
                                children: [
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "exchangeablefreeforchargemodal.you_can_find_out_the_additional_fee_amount"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "exchangeablefreeforchargemodal.if_youre_booking_an_agency_they_might_charge"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "exchangeablefreeforchargemodal.its_often_the_case_that_the_earlier_you"
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("p", {
                                className: Nt.description,
                                children: e(
                                    "exchangeablefreeforchargemodal.you_can_only_exchange_your_ticket_via_the"
                                )
                            })
                        ]
                    })
                ]
            })
        });
    },
    qp = "FareOptions-module__root___Dzk-9",
    Up = "FareOptions-module__option___yC-Ud",
    Qp = "FareOptions-module__box___Ua5zI",
    Wp = "FareOptions-module__note___BSxxM",
    zp = "FareOptions-module__infoIcon___v0Pov",
    Hp = "FareOptions-module__tooltip___RGP-u",
    Gp = "FareOptions-module__statusIcon___qpgxh",
    fe = {
        root: qp,
        option: Up,
        box: Qp,
        note: Wp,
        infoIcon: zp,
        tooltip: Hp,
        statusIcon: Gp
    },
    rl = ({
        fare: t,
        isAvailableAddBaggage: e
    }) => {
        var l, c, u, h, d, f, p, m, y, v, g, b, C, F;
        const {
            t: r
        } = Z(), n = (l = t == null ? void 0 : t.baggage) != null && l.height && ((c = t == null ? void 0 : t.baggage) != null && c.width) && ((u = t == null ? void 0 : t.baggage) != null && u.length) ? {
            height: t.baggage.height,
            width: t.baggage.width,
            length: t.baggage.length
        } : null, i = (h = t == null ? void 0 : t.handbags) != null && h.height && ((d = t == null ? void 0 : t.handbags) != null && d.width) && ((f = t == null ? void 0 : t.handbags) != null && f.length) ? {
            height: t.handbags.height,
            width: t.handbags.width,
            length: t.handbags.length
        } : null, a = (x) => {
            x.stopPropagation(), _.modal.openModal({
                content: /* @__PURE__ */ o(Vp, {}),
                variant: "popup"
            });
        }, s = (x) => {
            x.stopPropagation(), _.modal.openModal({
                content: /* @__PURE__ */ o(Ip, {}),
                variant: "popup"
            });
        };
        return /* @__PURE__ */ o("ul", {
            className: fe.root,
            children: [
                (p = t == null ? void 0 : t.handbags) != null && p.count ? /* @__PURE__ */ o("li", {
                    className: fe.option,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: fe.box,
                            children: [
                                /* @__PURE__ */
                                o(Xt, {
                                    className: fe.statusIcon
                                }),
                                (m = t == null ? void 0 : t.handbags) != null && m.weight ? r("flightmatrix.carry_on", {
                                    count: t.handbags.count,
                                    weight: t.handbags.weight
                                }) : r("flightmatrix.personal_item")
                            ]
                        }),
                        i && i.length && i.height && i.width && /* @__PURE__ */ o("span", {
                            className: fe.note,
                            children: r("ticket.baggage.handbags_size", {
                                height: i.height,
                                width: i.width,
                                length: i.length
                            })
                        })
                    ]
                }) : /* @__PURE__ */ o("li", {
                    className: fe.option,
                    children: /* @__PURE__ */ o("div", {
                        className: fe.box,
                        children: [
                            /* @__PURE__ */
                            o(Xt, {
                                className: fe.statusIcon
                            }),
                            " ",
                            r("flightmatrix.personal_item")
                        ]
                    })
                }),
                e ? (y = t == null ? void 0 : t.baggage) != null && y.count ? /* @__PURE__ */ o("li", {
                    className: fe.option,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: fe.box,
                            children: [
                                /* @__PURE__ */
                                o(Xt, {
                                    className: fe.statusIcon
                                }),
                                (v = t == null ? void 0 : t.baggage) != null && v.weight ? r("flightmatrix.baggage_kg", {
                                    count: t.baggage.count,
                                    weight: t.baggage.weight
                                }) : r("flightmatrix.baggage_included")
                            ]
                        }),
                        n && /* @__PURE__ */ o("span", {
                            className: fe.note,
                            children: [
                                n.height,
                                "x",
                                n.width,
                                "x",
                                n.length,
                                " ",
                                r("ticket.baggage.measurement")
                            ]
                        })
                    ]
                }) : /* @__PURE__ */ o("li", {
                    className: fe.option,
                    children: /* @__PURE__ */ o("div", {
                        className: fe.box,
                        children: [
                            /* @__PURE__ */
                            o(wn, {
                                className: fe.statusIcon
                            }),
                            " ",
                            r("flightmatrix.baggage_not_included")
                        ]
                    })
                }) : /* @__PURE__ */ o("li", {
                    className: fe.option,
                    children: /* @__PURE__ */ o("div", {
                        className: fe.box,
                        children: /* @__PURE__ */ o(
                            Ge, {
                                className: fe.tooltip,
                                text: r("flightmatrix.you_can_add_baggage_later"),
                                direction: "top",
                                align: "left",
                                maxWidth: "20rem",
                                children: [
                                    /* @__PURE__ */
                                    o(wn, {
                                        className: fe.statusIcon
                                    }),
                                    r("flightmatrix.checked_baggage_paid"),
                                    /* @__PURE__ */
                                    o(Et, {
                                        className: fe.infoIcon
                                    })
                                ]
                            }
                        )
                    })
                }),
                /* @__PURE__ */
                o("li", {
                    className: fe.option,
                    children: /* @__PURE__ */ o("div", {
                        className: fe.box,
                        children: (g = t == null ? void 0 : t.change_before_flight) != null && g.available ? /* @__PURE__ */ o(Ie, {
                            children: [
                                /* @__PURE__ */
                                o(Xt, {
                                    className: fe.statusIcon
                                }),
                                (b = t.change_before_flight) != null && b.penalty && !t.change_before_flight.penalty.value ? r("flightmatrix.exchangeable") : /* @__PURE__ */ o(
                                    "span", {
                                        className: fe.tooltip,
                                        onClick: a,
                                        children: [
                                            r("flightmatrix.exchangeable_for_fee"),
                                            " ",
                                            /* @__PURE__ */
                                            o(Et, {
                                                className: fe.infoIcon
                                            })
                                        ]
                                    }
                                )
                            ]
                        }) : /* @__PURE__ */ o(Ie, {
                            children: [
                                /* @__PURE__ */
                                o(wn, {
                                    className: fe.statusIcon
                                }),
                                " ",
                                r("flightmatrix.non_exchangeable")
                            ]
                        })
                    })
                }),
                /* @__PURE__ */
                o("li", {
                    className: fe.option,
                    children: /* @__PURE__ */ o("div", {
                        className: fe.box,
                        children: (C = t == null ? void 0 : t.return_before_flight) != null && C.available ? /* @__PURE__ */ o(Ie, {
                            children: [
                                /* @__PURE__ */
                                o(Xt, {
                                    className: fe.statusIcon
                                }),
                                (F = t.return_before_flight) != null && F.penalty && !t.return_before_flight.penalty.value ? r("flightmatrix.refundable") : /* @__PURE__ */ o(
                                    "span", {
                                        className: fe.tooltip,
                                        onClick: s,
                                        children: [
                                            r("flightmatrix.partially_refundable"),
                                            " ",
                                            /* @__PURE__ */
                                            o(Et, {
                                                className: fe.infoIcon
                                            })
                                        ]
                                    }
                                )
                            ]
                        }) : /* @__PURE__ */ o(Ie, {
                            children: /* @__PURE__ */ o(
                                Ge, {
                                    className: fe.tooltip,
                                    text: r("flightmatrix.non_refundable_tooltip"),
                                    direction: "bottom",
                                    align: "left",
                                    maxWidth: "20rem",
                                    children: [
                                        /* @__PURE__ */
                                        o(wn, {
                                            className: fe.statusIcon
                                        }),
                                        " ",
                                        r("flightmatrix.non_refundable"),
                                        /* @__PURE__ */
                                        o(Et, {
                                            className: fe.infoIcon
                                        })
                                    ]
                                }
                            )
                        })
                    })
                })
            ]
        });
    },
    Zp = "FareCard-module__root___ujUg4",
    Kp = "FareCard-module__active___M-Fxg",
    Yp = "FareCard-module__head___q8ciJ",
    Jp = "FareCard-module__box___mxquV",
    Xp = "FareCard-module__label___sXFf-",
    e_ = "FareCard-module__price___oSheG",
    t_ = "FareCard-module__button___Lg4c2",
    dr = {
        root: Zp,
        active: Kp,
        head: Yp,
        box: Jp,
        label: Xp,
        price: e_,
        button: t_
    },
    r_ = ({
        fare: t,
        label: e,
        price: r,
        isActive: n,
        onClick: i
    }) => {
        const {
            t: a
        } = Z(), s = a(n ? "flightschedule.selected" : "flightschedule.select"), {
            priceFormatter: l
        } = Je(), c = () => {
            n || i();
        };
        return /* @__PURE__ */ o(
            "div", {
                className: B(dr.root, {
                    [dr.active]: n
                }),
                onClick: c,
                children: [
                    /* @__PURE__ */
                    o("div", {
                        className: dr.head,
                        children: [
                            /* @__PURE__ */
                            o("div", {
                                className: dr.box,
                                children: [
                                    e && /* @__PURE__ */ o("span", {
                                        className: dr.label,
                                        children: [
                                            " ",
                                            e
                                        ]
                                    }),
                                    (r == null ? void 0 : r.value) && /* @__PURE__ */ o("span", {
                                        className: dr.price,
                                        children: l.format(r.value)
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o(
                                Ze, {
                                    className: dr.button,
                                    disabled: n,
                                    tabindex: n ? -1 : 0,
                                    children: s
                                }
                            )
                        ]
                    }),
                    /* @__PURE__ */
                    o(rl, {
                        fare: t,
                        isAvailableAddBaggage: !0
                    })
                ]
            }
        );
    },
    n_ = "FareModal-module__root___Wp224",
    i_ = "FareModal-module__container___a3O8B",
    a_ = "FareModal-module__head___u1IxJ",
    o_ = "FareModal-module__close___ASTGB",
    s_ = "FareModal-module__title___wocOV",
    l_ = "FareModal-module__filters___O9ICy",
    c_ = "FareModal-module__label___OqX0R",
    u_ = "FareModal-module__checked___bRV0S",
    d_ = "FareModal-module__checkbox___4Tiug",
    h_ = "FareModal-module__list___iUuw1",
    f_ = "FareModal-module__empty___vMJhz",
    p_ = "FareModal-module__emptyIcon___-yCJS",
    __ = "FareModal-module__emptyText___lnAMa",
    lt = {
        root: n_,
        container: i_,
        head: a_,
        close: o_,
        title: s_,
        filters: l_,
        label: c_,
        checked: u_,
        checkbox: d_,
        list: h_,
        empty: f_,
        emptyIcon: p_,
        emptyText: __
    },
    g_ = (t, e) => t.filter((r) => {
        var n, i, a, s, l;
        return !(e.largeCarryOn && !((n = r.options.handbags) != null && n.count) && !Dn(r.options.handbags) || e.baggageIncluded && !((a = (i = r.options) == null ? void 0 : i.baggage) != null && a.count) || e.changeable && !((s = r.options.change_before_flight) != null && s.available) || e.refundable && !((l = r.options.return_before_flight) != null && l.available));
    }),
    m_ = ({
        onClose: t,
        onSelect: e,
        fares: r = [],
        currentFare: n
    }) => {
        const {
            t: i
        } = Z(), a = q({
            largeCarryOn: !1,
            baggageIncluded: !1,
            changeable: !1,
            refundable: !1
        }), s = q(r), l = [{
                name: "baggageIncluded",
                label: i("flightmatrix.baggage_included")
            },
            {
                name: "changeable",
                label: i("flightmatrix.changeable")
            },
            {
                name: "refundable",
                label: i("flightmatrix.refundable")
            },
            {
                name: "largeCarryOn",
                label: i("flightmatrix.large_carry_allowance")
            }
        ], c = {
            largeCarryOn: (d) => {
                var f;
                return ((f = d.options.handbags) == null ? void 0 : f.count) && Dn(d.options.handbags);
            },
            baggageIncluded: (d) => {
                var f;
                return (f = d.options.baggage) == null ? void 0 : f.count;
            },
            changeable: (d) => {
                var f;
                return (f = d.options.change_before_flight) == null ? void 0 : f.available;
            },
            refundable: (d) => {
                var f;
                return (f = d.options.return_before_flight) == null ? void 0 : f.available;
            }
        }, u = (d) => r.some((f) => c[d](f)), h = (d, f) => {
            const p = d.target;
            a.value = {
                ...a.value,
                [f]: p.checked
            }, s.value = g_(r, a.value);
        };
        return /* @__PURE__ */ o("div", {
            className: lt.root,
            children: /* @__PURE__ */ o("div", {
                className: lt.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: lt.close,
                        type: "button",
                        onClick: t,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("h3", {
                        className: lt.title,
                        children: i("faremodal.fares")
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: lt.filters,
                        children: l.map(
                            (d) => u(d.name) && /* @__PURE__ */ o(
                                "label", {
                                    className: B(lt.label, {
                                        [lt.checked]: a.value[d.name]
                                    }),
                                    tabIndex: 0,
                                    children: [
                                        /* @__PURE__ */
                                        o(
                                            "input", {
                                                type: "checkbox",
                                                className: lt.checkbox,
                                                checked: a.value[d.name],
                                                onChange: (f) => h(f, d.name)
                                            }
                                        ),
                                        d.label
                                    ]
                                },
                                d.name
                            )
                        )
                    }), !!s.value.length && /* @__PURE__ */ o("div", {
                        className: lt.list,
                        children: s.value.map((d) => {
                            var f, p;
                            return /* @__PURE__ */ o(
                                r_, {
                                    label: (f = d.labels) != null && f.length ? d.labels.join(" + ") : "",
                                    fare: d.options,
                                    isActive: d.id === ((p = n.value) == null ? void 0 : p.id),
                                    price: d.price,
                                    onClick: () => e(d)
                                },
                                d.id
                            );
                        })
                    }), !s.value.length && /* @__PURE__ */ o("div", {
                        className: lt.empty,
                        children: [
                            /* @__PURE__ */
                            o(el, {
                                className: lt.emptyIcon
                            }),
                            /* @__PURE__ */
                            o("p", {
                                className: lt.emptyText,
                                children: i("faremodal.no_fares_found_matching_these_criteria")
                            })
                        ]
                    })
                ]
            })
        });
    },
    v_ = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M2.27214 18.1879C1.99436 18.1879 1.75068 18.1198 1.54109 17.9837C1.33165 17.8476 1.16561 17.6726 1.04297 17.4587C0.917969 17.2643 0.855469 17.0413 0.855469 16.79C0.855469 16.5387 0.917969 16.2894 1.04297 16.042L8.77214 2.7087C8.89714 2.4587 9.07491 2.27814 9.30547 2.16703C9.53616 2.05592 9.7688 2.00037 10.0034 2.00037C10.2381 2.00037 10.4701 2.05592 10.6992 2.16703C10.9284 2.27814 11.1055 2.4587 11.2305 2.7087L18.9596 16.042C19.0846 16.2894 19.1471 16.5387 19.1471 16.79C19.1471 17.0413 19.0846 17.2643 18.9596 17.4587C18.8346 17.667 18.668 17.8406 18.4596 17.9795C18.2513 18.1184 18.0082 18.1879 17.7305 18.1879H2.27214ZM10.0013 15.1462C10.293 15.1462 10.5395 15.0455 10.7409 14.8441C10.9423 14.6427 11.043 14.3962 11.043 14.1045C11.043 13.8268 10.9423 13.5872 10.7409 13.3858C10.5395 13.1844 10.293 13.0837 10.0013 13.0837C9.72352 13.0837 9.48047 13.1844 9.27214 13.3858C9.0638 13.5872 8.95964 13.8268 8.95964 14.1045C8.95964 14.3962 9.0638 14.6427 9.27214 14.8441C9.48047 15.0455 9.72352 15.1462 10.0013 15.1462ZM10.0013 12.542C10.2652 12.542 10.4874 12.4483 10.668 12.2608C10.8485 12.0733 10.9388 11.8545 10.9388 11.6045V9.50037C10.9388 9.23648 10.8485 9.01426 10.668 8.8337C10.4874 8.65314 10.2652 8.56287 10.0013 8.56287C9.7513 8.56287 9.53255 8.65314 9.34505 8.8337C9.15755 9.01426 9.0638 9.23648 9.0638 9.50037V11.6045C9.0638 11.8545 9.15755 12.0733 9.34505 12.2608C9.53255 12.4483 9.7513 12.542 10.0013 12.542Z",
        fill: "#FFBC11"
    })),
    Do = me(v_),
    y_ = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M6.92891 14C7.18768 14 7.39336 13.9068 7.57251 13.7338L12.6616 8.74875C12.8872 8.52246 12.9934 8.28952 13 8.00333C13 7.71714 12.8938 7.47754 12.6616 7.2579L7.57251 2.26622C7.39336 2.09318 7.18104 2 6.92891 2C6.41137 2 6 2.41265 6 2.92512C6 3.17804 6.10616 3.41764 6.29194 3.60399L10.8038 8.00333L6.29194 12.396C6.10616 12.5824 6 12.822 6 13.0749C6 13.5874 6.41137 14 6.92891 14Z",
        fill: "currentColor"
    })),
    yr = me(y_),
    b_ = "TicketAlerts-module__root___KbAlJ",
    C_ = "TicketAlerts-module__item___ZpMMp",
    w_ = "TicketAlerts-module__text___vRw1P",
    T_ = "TicketAlerts-module__arrow___GnU7k",
    hr = {
        root: b_,
        item: C_,
        text: w_,
        arrow: T_
    },
    k_ = (t, e) => /* @__PURE__ */ w("svg", {
        width: 64,
        height: 64,
        viewBox: "0 0 64 64",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M26.6689 46.4751L28.3514 52.4834C28.6632 53.5967 28.3502 54.7916 27.5327 55.6091L27.0918 56.0499C26.3583 56.7834 25.1315 56.6358 24.593 55.7493L18.9659 46.4861L9.70244 40.8587C8.81589 40.3202 8.66827 39.0934 9.40176 38.3599L9.84263 37.919C10.6601 37.1015 11.855 36.7885 12.9683 37.1003L18.9766 38.7828L27.292 30.4674L9.96685 23.4634C8.90426 23.0339 8.62471 21.6591 9.43515 20.8487L11.2416 19.0422C11.9331 18.3507 12.9029 18.0134 13.8743 18.1264L36.9473 20.8121L49.4459 8.31345C51.57 6.18937 55.0142 6.1897 57.1382 8.31378C59.2623 10.4379 59.2623 13.8817 57.1382 16.0058L44.6396 28.5044L47.3253 51.5774C47.4383 52.5488 47.101 53.5186 46.4095 54.2101L44.603 56.0165C43.7926 56.827 42.4178 56.5474 41.9883 55.4848L34.9843 38.1597L26.6689 46.4751Z",
        fill: "#07C369"
    })),
    N_ = me(k_),
    x_ = "CharterModal-module__root___1hPCC",
    F_ = "CharterModal-module__container___PEIM6",
    A_ = "CharterModal-module__icon___Y2nKQ",
    E_ = "CharterModal-module__title___D1LUg",
    M_ = "CharterModal-module__content___VUaNi",
    S_ = "CharterModal-module__list___XSVux",
    I_ = "CharterModal-module__close___Wm-oc",
    fr = {
        root: x_,
        container: F_,
        icon: A_,
        title: E_,
        content: M_,
        list: S_,
        close: I_
    },
    D_ = () => {
        const t = () => {
                _.modal.closeLastModal();
            },
            {
                t: e
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: fr.root,
            children: /* @__PURE__ */ o("div", {
                className: fr.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: fr.close,
                        type: "button",
                        onClick: t,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: fr.icon,
                        children: /* @__PURE__ */ o(N_, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: fr.title,
                        children: e("chartermodal.charter_ticket")
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: fr.content,
                        children: [
                            /* @__PURE__ */
                            o("p", {
                                children: e("chartermodal.cheap_flights_tour_operator_tips")
                            }),
                            /* @__PURE__ */
                            o("ul", {
                                className: fr.list,
                                children: [
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e("chartermodal.tickets_delivery_info")
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e("chartermodal.tour_operator_ticket_discount_reason")
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e("chartermodal.flight_rules_online_checkin_animals")
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e("chartermodal.charter_seats_on_regular_flights")
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        });
    },
    O_ = ({
        alerts: t
    }) => {
        const {
            t: e
        } = Z(), r = () => {
            _.modal.openModal({
                content: /* @__PURE__ */ o(Ga, {}),
                variant: "popup"
            });
        }, n = () => {
            _.modal.openModal({
                content: /* @__PURE__ */ o(D_, {}),
                variant: "popup"
            });
        };
        return /* @__PURE__ */ o("div", {
            className: hr.root,
            children: [
                t.recheck_baggage && /* @__PURE__ */ o("div", {
                    className: hr.item,
                    onClick: r,
                    children: [
                        /* @__PURE__ */
                        o(Do, {}),
                        /* @__PURE__ */
                        o("span", {
                            className: hr.text,
                            children: e("ticketalerts.repeat_checkin_layover")
                        }),
                        /* @__PURE__ */
                        o(yr, {
                            className: hr.arrow
                        })
                    ]
                }),
                t.is_charter && /* @__PURE__ */ o("div", {
                    className: hr.item,
                    onClick: n,
                    children: [
                        /* @__PURE__ */
                        o(Do, {}),
                        /* @__PURE__ */
                        o("span", {
                            className: hr.text,
                            children: e("ticketalerts.ticket_incudes_charter_flights")
                        }),
                        /* @__PURE__ */
                        o(yr, {
                            className: hr.arrow
                        })
                    ]
                })
            ]
        });
    },
    L_ = "TicketFare-module__root___2TjDo",
    R_ = "TicketFare-module__title___JGmNF",
    P_ = "TicketFare-module__actions___Qes3b",
    B_ = "TicketFare-module__baggageAction___0lvDY",
    $_ = "TicketFare-module__fareAction___Nz9ND",
    j_ = "TicketFare-module__actionText___jU-bZ",
    V_ = "TicketFare-module__changeText___A8wDB",
    q_ = "TicketFare-module__baggagePrice___dO9Cf",
    U_ = "TicketFare-module__minimumFare___MYcRa",
    Q_ = "TicketFare-module__arrow___P3Pad",
    yt = {
        root: L_,
        title: R_,
        actions: P_,
        baggageAction: B_,
        fareAction: $_,
        actionText: j_,
        changeText: V_,
        baggagePrice: q_,
        minimumFare: U_,
        arrow: Q_
    },
    W_ = ({
        priceDiff: t,
        isCheckedBaggage: e,
        onClickBaggage: r,
        fare: n,
        isAvailableAddBaggage: i,
        isAvailableCancelBaggage: a,
        isAvailableChangeFare: s,
        isLegacyResults: l,
        onClickChangeFare: c,
        isShowAddBaggageToggle: u
    }) => {
        var f, p, m;
        const {
            priceFormatter: h
        } = Je(), {
            t: d
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: yt.root,
            children: [
                /* @__PURE__ */
                o("span", {
                    className: yt.title,
                    children: [
                        " ",
                        n == null ? void 0 : n.title
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: yt.minimumFare,
                    children: /* @__PURE__ */ o(
                        rl, {
                            fare: (n == null ? void 0 : n.options) || {},
                            isAvailableAddBaggage: i
                        }
                    )
                }),
                (i && a || s) && !l && /* @__PURE__ */ o("div", {
                    className: yt.actions,
                    children: [
                        i && a && u && /* @__PURE__ */ o(
                            "div", {
                                className: yt.baggageAction,
                                onClick: r,
                                tabIndex: 0,
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: yt.actionText,
                                        onClick: r,
                                        children: [
                                            d("ticket.baggage.add_baggage"), !!((f = t == null ? void 0 : t.value) != null && f.value) && /* @__PURE__ */ o("span", {
                                                className: yt.baggagePrice,
                                                children: ((p = t == null ? void 0 : t.value) == null ? void 0 : p.value) <= 0 ? null : "+" + h.format((m = t == null ? void 0 : t.value) == null ? void 0 : m.value)
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */
                                    o(gt, {
                                        value: e,
                                        size: "large"
                                    })
                                ]
                            }
                        ),
                        s && /* @__PURE__ */ o(
                            "div", {
                                className: yt.fareAction,
                                tabIndex: 0,
                                onClick: c,
                                children: /* @__PURE__ */ o("div", {
                                    className: yt.changeText,
                                    children: [
                                        d("ticket.baggage.change_exchange_refund_policy"),
                                        /* @__PURE__ */
                                        o(yr, {
                                            className: yt.arrow
                                        })
                                    ]
                                })
                            }
                        )
                    ]
                })
            ]
        });
    },
    z_ = (t, e) => /* @__PURE__ */ w("svg", {
        width: 40,
        height: 40,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M19.9974 12.3087C19.9974 7.35036 24.1007 3.33203 29.1641 3.33203C34.2274 3.33203 38.3307 7.35036 38.3307 12.3087C38.3307 17.3287 34.0241 20.0654 32.2741 21.1754C32.0489 21.3096 31.8318 21.4571 31.6241 21.617C30.8607 22.2887 30.2307 23.637 29.9774 24.4904C29.9282 24.6695 29.8224 24.8279 29.6759 24.9421C29.5293 25.0562 29.3498 25.1199 29.1641 25.1237C28.9783 25.1199 28.7988 25.0562 28.6522 24.9421C28.5057 24.8279 28.3999 24.6695 28.3507 24.4904C28.0957 23.6354 27.4657 22.2887 26.7041 21.617C26.5924 21.517 26.3624 21.372 26.0541 21.177C24.3041 20.0654 19.9974 17.3254 19.9974 12.3087ZM31.7824 12.3087C31.7824 10.892 30.6107 9.7437 29.1641 9.7437C27.7174 9.7437 26.5441 10.892 26.5441 12.3104C26.5441 13.727 27.7174 14.8737 29.1641 14.8737C30.6107 14.8737 31.7824 13.7254 31.7824 12.3087ZM10.8307 14.8754C5.7674 14.8754 1.66406 18.892 1.66406 23.8504C1.66406 28.8704 5.97073 31.607 7.72073 32.717C8.02906 32.9154 8.25906 33.0604 8.37073 33.1587C9.1324 33.8304 9.7624 35.177 10.0174 36.032C10.0666 36.2112 10.1723 36.3696 10.3189 36.4837C10.4655 36.5979 10.645 36.6616 10.8307 36.6654C11.0165 36.6616 11.196 36.5979 11.3425 36.4837C11.4891 36.3696 11.5949 36.2112 11.6441 36.032C11.8974 35.1787 12.5274 33.832 13.2907 33.1587C13.4024 33.0587 13.6324 32.9154 13.9407 32.7187C15.6907 31.6054 19.9974 28.8654 19.9974 23.852C19.9974 18.8937 15.8941 14.8754 10.8307 14.8754ZM13.4491 23.8504C13.4491 22.4337 12.2774 21.287 10.8307 21.287C9.38406 21.287 8.2124 22.4337 8.2124 23.8504C8.2124 25.267 9.38406 26.417 10.8307 26.417C12.2774 26.417 13.4491 25.267 13.4491 23.8504Z",
        fill: "black"
    })),
    H_ = me(z_),
    G_ = "AirportChangeLayoverModal-module__root___Cy16m",
    Z_ = "AirportChangeLayoverModal-module__container___7Y18v",
    K_ = "AirportChangeLayoverModal-module__icon___qpTur",
    Y_ = "AirportChangeLayoverModal-module__title___nB2Fq",
    J_ = "AirportChangeLayoverModal-module__content___PCC4q",
    X_ = "AirportChangeLayoverModal-module__description___1F3aP",
    e1 = "AirportChangeLayoverModal-module__list___4EhLA",
    t1 = "AirportChangeLayoverModal-module__close___Z2QcA",
    Ht = {
        root: G_,
        container: Z_,
        icon: K_,
        title: Y_,
        content: J_,
        description: X_,
        list: e1,
        close: t1
    },
    r1 = ({
        nameWhere: t
    }) => {
        const {
            t: e
        } = Z(), r = () => {
            _.modal.closeLastModal();
        };
        return /* @__PURE__ */ o("div", {
            className: Ht.root,
            children: /* @__PURE__ */ o("div", {
                className: Ht.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: Ht.close,
                        type: "button",
                        onClick: r,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Ht.icon,
                        children: /* @__PURE__ */ o(H_, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: Ht.title,
                        children: e("airportchangelayovermodal.layover_airport_change", {
                            nameWhere: t
                        })
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Ht.content,
                        children: [
                            /* @__PURE__ */
                            o("p", {
                                className: Ht.description,
                                children: e(
                                    "airportchangelayovermodal.itaposs_not_difficult_but_there_are_things_consider"
                                )
                            }),
                            /* @__PURE__ */
                            o("ul", {
                                className: Ht.list,
                                children: [
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e("airportchangelayovermodal.expect_transfer_costs_airports")
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "airportchangelayovermodal.you_will_have_collect_and_recheck_your_baggage"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: e(
                                            "airportchangelayovermodal.there_is_a_risk_getting_stuck_traffic_and"
                                        )
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        });
    },
    n1 = "ItineraryFlight-module__root___dbsyJ",
    i1 = "ItineraryFlight-module__airline___TAAkP",
    a1 = "ItineraryFlight-module__airlineLogo___hgk-k",
    o1 = "ItineraryFlight-module__airlinePicture___Xmadh",
    s1 = "ItineraryFlight-module__airlineImage___0Z7Qb",
    l1 = "ItineraryFlight-module__partnerLogo___PSnCA",
    c1 = "ItineraryFlight-module__partnerImage___OeZvR",
    u1 = "ItineraryFlight-module__airlineBox___vc9s1",
    d1 = "ItineraryFlight-module__airlineName___K5-ih",
    h1 = "ItineraryFlight-module__airlinePartner___vLPjb",
    f1 = "ItineraryFlight-module__airlineTime___FOKWV",
    p1 = "ItineraryFlight-module__details___mEuId",
    _1 = "ItineraryFlight-module__airlineChip___UsHjM",
    et = {
        root: n1,
        airline: i1,
        airlineLogo: a1,
        airlinePicture: o1,
        airlineImage: s1,
        partnerLogo: l1,
        partnerImage: c1,
        airlineBox: u1,
        airlineName: d1,
        airlinePartner: h1,
        airlineTime: f1,
        details: p1,
        airlineChip: _1
    },
    g1 = "FlightItem-module__root___d48qY",
    m1 = "FlightItem-module__date___wNchb",
    v1 = "FlightItem-module__time___YKmzu",
    y1 = "FlightItem-module__day___u3Pt4",
    b1 = "FlightItem-module__place___JkxvD",
    C1 = "FlightItem-module__city___xI4TJ",
    w1 = "FlightItem-module__airport___Rj8Gw",
    T1 = "FlightItem-module__highlightDate___UydM-",
    k1 = "FlightItem-module__highlightAirport___EHd9E",
    xt = {
        root: g1,
        date: m1,
        time: v1,
        day: y1,
        place: b1,
        city: C1,
        airport: w1,
        highlightDate: T1,
        highlightAirport: k1
    },
    Oo = ({
        time: t,
        day: e,
        cityName: r,
        airportName: n,
        airportCode: i,
        isChangeDate: a,
        isChangeAirport: s
    }) => /* @__PURE__ */ o("div", {
        className: xt.root,
        children: [
            /* @__PURE__ */
            o("div", {
                className: xt.date,
                children: [
                    /* @__PURE__ */
                    o("span", {
                        className: xt.time,
                        children: t
                    }),
                    /* @__PURE__ */
                    o(
                        "span", {
                            className: B(xt.day, a && xt.highlightDate),
                            children: e
                        }
                    )
                ]
            }),
            /* @__PURE__ */
            o("div", {
                className: xt.place,
                children: [
                    /* @__PURE__ */
                    o("span", {
                        className: xt.city,
                        children: r
                    }),
                    /* @__PURE__ */
                    o("p", {
                        children: /* @__PURE__ */ o(
                            "span", {
                                className: B(
                                    xt.airport,
                                    s && xt.highlightAirport
                                ),
                                children: [
                                    n,
                                    ", ",
                                    i
                                ]
                            }
                        )
                    })
                ]
            })
        ]
    }),
    N1 = "FlightStop-module__root___3-BLt",
    x1 = {
        root: N1
    },
    F1 = ({
        children: t
    }) => /* @__PURE__ */ o("div", {
        className: x1.root,
        children: t
    }),
    A1 = ({
        departure: t,
        arrival: e,
        time: r,
        marketingCarrier: n,
        operatingCarrier: i,
        isChangeDepartureAirport: a,
        isChangeArrivalAirport: s,
        stopPlaces: l = [],
        isCharter: c
    }) => {
        var d, f, p, m;
        const u = n.iata === i.iata,
            {
                t: h
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: et.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: et.airline,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: et.airlineLogo,
                            children: [
                                /* @__PURE__ */
                                o("picture", {
                                    className: et.airlinePicture,
                                    children: [
                                        /* @__PURE__ */
                                        o(
                                            "source", {
                                                src: `https://pics.avs.io/al_square/64/64/${n.iata}.webp`
                                            }
                                        ),
                                        /* @__PURE__ */
                                        o(
                                            "img", {
                                                className: et.airlineImage,
                                                src: `https://pics.avs.io/al_square/64/64/${n.iata}.png`,
                                                alt: ""
                                            }
                                        )
                                    ]
                                }), !u && /* @__PURE__ */ o("div", {
                                    className: et.partnerLogo,
                                    children: /* @__PURE__ */ o("picture", {
                                        className: et.airlinePicture,
                                        children: [
                                            /* @__PURE__ */
                                            o(
                                                "source", {
                                                    src: `https://pics.avs.io/al_square/40/40/${i.iata}.webp`
                                                }
                                            ),
                                            /* @__PURE__ */
                                            o(
                                                "img", {
                                                    className: et.airlineImage,
                                                    src: `https://pics.avs.io/al_square/40/40/${i.iata}.png`,
                                                    alt: ""
                                                }
                                            )
                                        ]
                                    })
                                })
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: et.airlineBox,
                            children: [
                                /* @__PURE__ */
                                o("span", {
                                    className: et.airlineName,
                                    children: (n == null ? void 0 : n.name[_e()].default) || ""
                                }), !u && /* @__PURE__ */ o("span", {
                                    className: et.airlinePartner,
                                    children: h("itineraryflight.operated_by", {
                                        operatingCarrier: (i == null ? void 0 : i.name[_e()].default) || ""
                                    })
                                }),
                                /* @__PURE__ */
                                o("span", {
                                    className: et.airlineTime,
                                    children: [
                                        " ",
                                        h("flighthead.in_flight", {
                                            time: r
                                        })
                                    ]
                                })
                            ]
                        }),
                        c && /* @__PURE__ */ o("div", {
                            className: et.airlineChip,
                            children: h("ticket.charter_ticket")
                        })
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: et.details,
                    children: [
                        /* @__PURE__ */
                        o(
                            Oo, {
                                day: t.day,
                                time: t.time,
                                cityName: ((d = t.city) == null ? void 0 : d.name[_e()].default) || "",
                                airportName: ((f = t.airport) == null ? void 0 : f.name[_e()].default) || "",
                                airportCode: t.airport.code,
                                isChangeAirport: a,
                                isChangeDate: t.highlight
                            }
                        ),
                        l.map((y, v) => /* @__PURE__ */ o(F1, {
                            children: [
                                "Technical stop",
                                /* @__PURE__ */
                                o("br", {}),
                                " ",
                                y.city,
                                " (",
                                y.airport,
                                ")"
                            ]
                        }, v)),
                        /* @__PURE__ */
                        o(
                            Oo, {
                                day: e.day,
                                time: e.time,
                                cityName: ((p = e.city) == null ? void 0 : p.name[_e()].default) || "",
                                airportName: ((m = e.airport) == null ? void 0 : m.name[_e()].default) || "",
                                airportCode: e.airport.code,
                                isChangeDate: e.highlight,
                                isChangeAirport: s
                            }
                        )
                    ]
                })
            ]
        });
    },
    E1 = "ItineraryTransfer-module__root___KdAYF",
    M1 = "ItineraryTransfer-module__icon___TmPAB",
    S1 = "ItineraryTransfer-module__box___vTKNY",
    I1 = "ItineraryTransfer-module__notes___ges3a",
    D1 = "ItineraryTransfer-module__time___O0tjl",
    ln = {
        root: E1,
        icon: M1,
        box: S1,
        notes: I1,
        time: D1
    },
    O1 = (t, e) => /* @__PURE__ */ w("svg", {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M13.1235 3C12.6265 3 12.1498 3.19754 11.7984 3.54917C11.4469 3.90081 11.2495 4.37772 11.2495 4.875C11.2495 5.37228 11.4469 5.84919 11.7984 6.20083C12.1498 6.55246 12.6265 6.75 13.1235 6.75C13.6206 6.75 14.0972 6.55246 14.4487 6.20083C14.8002 5.84919 14.9976 5.37228 14.9976 4.875C14.9976 4.37772 14.8002 3.90081 14.4487 3.54917C14.0972 3.19754 13.6206 3 13.1235 3ZM11.6228 7.5C11.326 7.5 11.0494 7.57616 10.8 7.69922C10.7623 7.71095 10.7256 7.72565 10.6902 7.74316L7.75466 9.14941C7.59526 9.22526 7.46772 9.35494 7.39449 9.51562L6.06948 12.4395C6.02647 12.5294 6.00183 12.627 5.99698 12.7266C5.99213 12.8262 6.00718 12.9258 6.04125 13.0195C6.07532 13.1132 6.12772 13.1992 6.19538 13.2724C6.26305 13.3456 6.34463 13.4046 6.43534 13.4458C6.52606 13.4871 6.62409 13.5099 6.72371 13.5129C6.82333 13.5158 6.92254 13.4988 7.01553 13.4629C7.10851 13.4271 7.19342 13.373 7.26528 13.3039C7.33714 13.2348 7.3945 13.1521 7.43402 13.0605L8.51893 10.6685L9.48963 10.377C9.28996 11.4308 9.04135 12.7362 9.04015 12.7427C9.03983 12.7442 9.039 12.7455 9.03869 12.7471C9.03869 12.7471 9.03869 12.75 9.03869 12.75C9.0141 12.8712 9.00062 12.9966 9.00062 13.125C9.00062 13.7033 9.26844 14.2136 9.67996 14.5576L9.68582 14.5752L12.6038 16.875L13.4383 20.0215L13.513 20.3965C13.5469 20.5666 13.6386 20.7197 13.7726 20.8297C13.9066 20.9398 14.0746 21 14.248 21C14.4468 21 14.6375 20.921 14.778 20.7803C14.9186 20.6397 14.9976 20.4489 14.9976 20.25C14.9975 20.2008 14.9926 20.1517 14.983 20.1035V20.1006C14.982 20.0977 14.981 20.0947 14.98 20.0918L14.2333 16.3535C14.2132 16.252 14.1724 16.1557 14.1133 16.0708L12.7107 13.5029C12.712 13.4963 12.7109 13.489 12.7121 13.4824L13.4486 9.79688L13.4471 9.79541C13.4783 9.65984 13.4984 9.52 13.4984 9.375C13.4984 8.34049 12.6589 7.5008 11.6228 7.5ZM14.5364 10.3066L14.185 12.0059L14.4969 12.2856C14.5531 12.3366 14.6182 12.3794 14.6872 12.4102L16.9361 13.4326V13.4312C17.0334 13.476 17.1393 13.4995 17.2465 13.5C17.4453 13.5 17.636 13.421 17.7765 13.2803C17.9171 13.1397 17.9961 12.9489 17.9961 12.75C17.9958 12.6063 17.9542 12.4657 17.8764 12.3449C17.7985 12.2242 17.6876 12.1284 17.5569 12.0688V12.0674L15.4119 11.0918L14.5364 10.3066ZM8.96841 15.5435L8.58335 16.8164L6.9128 19.771L6.85717 19.8647L6.85863 19.8662C6.84978 19.8815 6.84148 19.8972 6.83374 19.9131L6.82788 19.9219C6.77797 20.0241 6.75193 20.1363 6.75175 20.25C6.75175 20.4489 6.83073 20.6397 6.97131 20.7803C7.11189 20.921 7.30256 21 7.50137 21C7.61961 21 7.73616 20.9719 7.84151 20.9182C7.94685 20.8645 8.038 20.7866 8.10751 20.6909H8.10898L8.12069 20.6733C8.12118 20.6724 8.12167 20.6714 8.12215 20.6704L10.6155 16.8838L8.96841 15.5435Z",
        fill: "#9EA9B7"
    })),
    L1 = me(O1),
    R1 = "ItineraryNote-module__root___qvmN0",
    P1 = "ItineraryNote-module__highlight___KLwGC",
    B1 = "ItineraryNote-module__light___nZHwd",
    $1 = "ItineraryNote-module__dark___OybuN",
    j1 = "ItineraryNote-module__clickable___8KQiL",
    V1 = "ItineraryNote-module__unclickable___UwGgP",
    q1 = "ItineraryNote-module__icon___ie-C7",
    kr = {
        root: R1,
        highlight: P1,
        light: B1,
        dark: $1,
        clickable: j1,
        unclickable: V1,
        icon: q1
    },
    cn = ({
        backgroundColor: t,
        withIcon: e,
        textTheme: r = "dark",
        onClick: n,
        children: i
    }) => /* @__PURE__ */ o("div", {
        className: kr.root,
        onClick: n,
        tabIndex: n ? 0 : -1,
        children: /* @__PURE__ */ o(
            "span", {
                className: B([kr[r]], {
                    [kr.highlight]: t,
                    [kr.clickable]: n,
                    [kr.unclickable]: !n
                }),
                style: {
                    backgroundColor: t
                },
                children: [
                    i,
                    e && /* @__PURE__ */ o("span", {
                        className: kr.icon,
                        children: /* @__PURE__ */ o(Et, {})
                    })
                ]
            }
        )
    }),
    U1 = ({
        time: t,
        tags: e,
        cityNameWhere: r,
        onClickTag: n
    }) => {
        const {
            t: i
        } = Z(), a = () => e.recheck_baggage && r && !e.night_transfer && !e.airport_change && !e.short_layover;
        return /* @__PURE__ */ o("div", {
            className: ln.root,
            children: [
                /* @__PURE__ */
                o(L1, {
                    className: ln.icon
                }),
                /* @__PURE__ */
                o("div", {
                    className: ln.box,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: ln.notes,
                            children: [
                                e.night_transfer && /* @__PURE__ */ o(
                                    cn, {
                                        withIcon: !0,
                                        textTheme: "light",
                                        backgroundColor: "#9EA9B7",
                                        onClick: () => n({
                                            tag: "night_transfer",
                                            cityNameWhere: r
                                        }),
                                        children: [
                                            i("itinerarynote.overnight_layover"),
                                            /* @__PURE__ */
                                            o("span", {
                                                children: [
                                                    " ",
                                                    r
                                                ]
                                            })
                                        ]
                                    }
                                ),
                                e.airport_change && /* @__PURE__ */ o(
                                    cn, {
                                        withIcon: !0,
                                        textTheme: "dark",
                                        backgroundColor: "#FFBD12",
                                        onClick: () => n({
                                            tag: "airport_change",
                                            cityNameWhere: r
                                        }),
                                        children: [
                                            i("itinerarynote.changing_the_airport"),
                                            /* @__PURE__ */
                                            o("span", {
                                                children: [
                                                    " ",
                                                    r
                                                ]
                                            })
                                        ]
                                    }
                                ),
                                e.short_layover && /* @__PURE__ */ o(
                                    cn, {
                                        withIcon: !0,
                                        textTheme: "light",
                                        backgroundColor: "#388AFA",
                                        onClick: () => n({
                                            tag: "short_layover",
                                            cityNameWhere: r,
                                            time: t
                                        }),
                                        children: [
                                            i("itinerarynote.short_layover"),
                                            /* @__PURE__ */
                                            o("span", {
                                                children: [
                                                    " ",
                                                    r
                                                ]
                                            })
                                        ]
                                    }
                                ),
                                e.recheck_baggage && /* @__PURE__ */ o(
                                    cn, {
                                        withIcon: !0,
                                        textTheme: "light",
                                        backgroundColor: "#F14C18",
                                        onClick: () => n({
                                            tag: "recheck_baggage",
                                            cityNameWhere: r
                                        }),
                                        children: [
                                            i("itinerarynote.repeat_checkin"),
                                            a() && /* @__PURE__ */ o("span", {
                                                children: [
                                                    " ",
                                                    r
                                                ]
                                            })
                                        ]
                                    }
                                ), !e.night_transfer && !e.airport_change && !e.short_layover && !e.recheck_baggage && /* @__PURE__ */ o(cn, {
                                    children: [
                                        i("itinerarynote.layover"),
                                        /* @__PURE__ */
                                        o("span", {
                                            children: [
                                                " ",
                                                r
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /* @__PURE__ */
                        o("span", {
                            className: ln.time,
                            children: t
                        })
                    ]
                })
            ]
        });
    },
    Q1 = (t, e) => /* @__PURE__ */ w("svg", {
        width: 40,
        height: 40,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M30.11 27.3117C21.3517 27.3117 14.2517 20.4267 14.2517 11.935C14.2517 9.435 14.8783 7.085 15.9683 5C9.60667 7 5 12.7867 5 19.6233C5 28.115 12.1 35 20.8583 35C27.0417 35 32.3833 31.5633 35 26.5583C33.4583 27.0417 31.8167 27.3117 30.11 27.3117Z",
        fill: "white"
    }), /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M22.6656 2.78753C22.658 2.43163 22.7918 2.08724 23.0377 1.82982C23.2835 1.57239 23.6214 1.42293 23.9773 1.41419C24.1563 1.41169 24.334 1.44556 24.4996 1.51374C24.6652 1.58192 24.8152 1.683 24.9406 1.81086C25.0672 1.9397 25.167 2.09235 25.2342 2.25999C25.3014 2.42762 25.3348 2.60693 25.3323 2.78753V4.14252H26.6656C26.9028 4.13997 27.1364 4.2009 27.3421 4.319C27.5478 4.4371 27.7182 4.60807 27.8356 4.81419C27.9549 5.02217 28.0177 5.25776 28.0177 5.49752C28.0177 5.73729 27.9549 5.97288 27.8356 6.18086C27.7182 6.38698 27.5478 6.55795 27.3421 6.67605C27.1364 6.79415 26.9028 6.85508 26.6656 6.85252H25.3323V8.20752C25.3363 8.44653 25.2773 8.68237 25.1611 8.89129C25.0449 9.10021 24.8758 9.27482 24.6706 9.39753C24.4673 9.5181 24.2353 9.58173 23.999 9.58173C23.7626 9.58173 23.5306 9.5181 23.3273 9.39753C23.1221 9.27482 22.953 9.10021 22.8368 8.89129C22.7206 8.68237 22.6616 8.44653 22.6656 8.20752V6.85086H21.3323C21.0951 6.85341 20.8615 6.79248 20.6558 6.67438C20.4501 6.55628 20.2797 6.38531 20.1623 6.17919C20.0431 5.97116 19.9805 5.73559 19.9805 5.49586C19.9805 5.25612 20.0431 5.02056 20.1623 4.81253C20.2797 4.6064 20.4501 4.43543 20.6558 4.31733C20.8615 4.19923 21.0951 4.1383 21.3323 4.14086H22.6656V2.78586V2.78753ZM30.6656 12.2709C30.6656 11.5242 31.2623 10.9175 31.999 10.9175C32.7356 10.9175 33.3323 11.5242 33.3323 12.2725V13.6259C33.3323 14.3759 33.929 14.9809 34.6656 14.9809H35.999C36.7356 14.9809 37.3323 15.5892 37.3323 16.3359C37.3349 16.6923 37.196 17.0352 36.946 17.2893C36.696 17.5433 36.3554 17.6878 35.999 17.6909H34.6656C33.929 17.6909 33.3323 18.2975 33.3323 19.0459V20.4009C33.335 20.7573 33.196 21.1002 32.946 21.3543C32.696 21.6083 32.3554 21.7528 31.999 21.7559C31.6425 21.7528 31.3019 21.6083 31.0519 21.3543C30.8019 21.1002 30.663 20.7573 30.6656 20.4009V19.0459C30.6683 18.6894 30.5294 18.3465 30.2794 18.0924C30.0293 17.8384 29.6887 17.6939 29.3323 17.6909H27.999C27.6425 17.6878 27.3019 17.5433 27.0519 17.2893C26.8019 17.0352 26.663 16.6923 26.6656 16.3359C26.6656 15.5892 27.2623 14.9809 27.999 14.9809H29.3323C30.069 14.9809 30.6656 14.3742 30.6656 13.6259V12.2709Z",
        fill: "white"
    })),
    W1 = me(Q1),
    z1 = "OvernightLayoverModal-module__root___Ivfnw",
    H1 = "OvernightLayoverModal-module__icon___hNXTU",
    G1 = "OvernightLayoverModal-module__title___cyynU",
    Z1 = "OvernightLayoverModal-module__description___HjVcB",
    K1 = "OvernightLayoverModal-module__close___X1dR2",
    un = {
        root: z1,
        icon: H1,
        title: G1,
        description: Z1,
        close: K1
    },
    Y1 = ({
        nameWhere: t
    }) => {
        const {
            t: e
        } = Z(), r = () => {
            _.modal.closeLastModal();
        };
        return /* @__PURE__ */ o("div", {
            className: un.root,
            children: [
                /* @__PURE__ */
                o("button", {
                    className: un.close,
                    type: "button",
                    onClick: r,
                    children: /* @__PURE__ */ o(wt, {})
                }),
                /* @__PURE__ */
                o("div", {
                    className: un.icon,
                    children: /* @__PURE__ */ o(W1, {})
                }),
                /* @__PURE__ */
                o("h1", {
                    className: un.title,
                    children: e("overnightlayovermodal.overnight_layover", {
                        nameWhere: t
                    })
                }),
                /* @__PURE__ */
                o("p", {
                    className: un.description,
                    children: e("overnightlayovermodal.you_will_have_spend_money_a_hotel_or")
                })
            ]
        });
    },
    J1 = "ShortLayoverModal-module__root___YZQyS",
    X1 = "ShortLayoverModal-module__container___9l9bj",
    eg = "ShortLayoverModal-module__icon___lrSwm",
    tg = "ShortLayoverModal-module__title___133tx",
    rg = "ShortLayoverModal-module__content___ojIpa",
    ng = "ShortLayoverModal-module__description___FD-ky",
    ig = "ShortLayoverModal-module__list___maMSW",
    ag = "ShortLayoverModal-module__close___7dWqt",
    Gt = {
        root: J1,
        container: X1,
        icon: eg,
        title: tg,
        content: rg,
        description: ng,
        list: ig,
        close: ag
    },
    og = ({
        layoverTime: t,
        nameWhere: e
    }) => {
        const r = () => {
                _.modal.closeLastModal();
            },
            {
                t: n
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: Gt.root,
            children: /* @__PURE__ */ o("div", {
                className: Gt.container,
                children: [
                    /* @__PURE__ */
                    o("button", {
                        className: Gt.close,
                        type: "button",
                        onClick: r,
                        children: /* @__PURE__ */ o(wt, {})
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Gt.icon,
                        children: /* @__PURE__ */ o(tl, {})
                    }),
                    /* @__PURE__ */
                    o("h1", {
                        className: Gt.title,
                        children: n("shortlayovermodal.short_layover", {
                            nameWhere: e || ""
                        })
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: Gt.content,
                        children: [
                            /* @__PURE__ */
                            o("p", {
                                className: Gt.description,
                                children: n("shortlayovermodal.you_will_have_to_hurry", {
                                    layoverTime: t || ""
                                })
                            }),
                            /* @__PURE__ */
                            o("ul", {
                                className: Gt.list,
                                children: [
                                    /* @__PURE__ */
                                    o("li", {
                                        children: n(
                                            "shortlayovermodal.your_baggage_may_not_get_transferred_time_and"
                                        )
                                    }),
                                    /* @__PURE__ */
                                    o("li", {
                                        children: n("shortlayovermodal.your_may_not_be_time_the_next_flight")
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        });
    },
    Nn = (t) => {
        const e = Math.floor(t / 3600),
            r = Math.floor(e / 24),
            n = e % 24,
            i = Math.floor(t % 3600 / 60);
        return {
            days: r,
            hours: n,
            minutes: i
        };
    },
    Ti = () => {
        const {
            i18n: t
        } = Z();
        return {
            timeFormatter: Dr(() => ({
                format: (r) => {
                    const n = Pc(r);
                    if (!n)
                        return "";
                    try {
                        return n.toLocaleTimeString(Zs(), {
                            hour: "2-digit",
                            minute: "2-digit"
                        }).toLowerCase();
                    } catch (i) {
                        return console.error("Time format error:", i, r), "";
                    }
                }
            }), [t.language])
        };
    },
    sg = (t) => t.length ? t[t.length - 1].arrival_unix_timestamp - t[0].departure_unix_timestamp : 0,
    lg = (t) => t.length ? t.map((e, r) => {
        const n = e.arrival_unix_timestamp - e.departure_unix_timestamp,
            i = r === t.length - 1 ? 0 : t[r + 1].departure_unix_timestamp - t[r].arrival_unix_timestamp;
        return {
            flight: n,
            transfer: i
        };
    }) : [],
    cg = "FlightHead-module__root___cTUL4",
    ug = "FlightHead-module__title___-8zc2",
    dg = "FlightHead-module__time___o5145",
    Wi = {
        root: cg,
        title: ug,
        time: dg
    },
    hg = ({
        title: t,
        time: e,
        isShowTime: r
    }) => {
        const {
            t: n
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Wi.root,
            children: [
                /* @__PURE__ */
                o("span", {
                    className: Wi.title,
                    children: t
                }),
                r && /* @__PURE__ */ o("span", {
                    className: Wi.time,
                    children: n("flighthead.travel_time", {
                        time: e
                    })
                })
            ]
        });
    },
    fg = "FlightSchedule-module__root___2MJAG",
    pg = "FlightSchedule-module__list___kyjT7",
    _g = "FlightSchedule-module__item___19NrK",
    gg = "FlightSchedule-module__status___nn4eo",
    mg = "FlightSchedule-module__datetime___nlR-C",
    vg = "FlightSchedule-module__sliderItem___iie0f",
    yg = "FlightSchedule-module__disabledSlide___p1B2O",
    bg = "FlightSchedule-module__current___nNCy0",
    Cg = "FlightSchedule-module__price___M7PjY",
    wg = "FlightSchedule-module__lower___vrr7W",
    Tg = "FlightSchedule-module__higher___2UK8c",
    kg = "FlightSchedule-module__button___dj-3K",
    Ng = "FlightSchedule-module__prev___QNwCJ",
    xg = "FlightSchedule-module__next___ezCTa",
    Fg = "FlightSchedule-module__disabled___bZczT",
    Ag = "FlightSchedule-module__loaderBox___gyEzI",
    Eg = "FlightSchedule-module__loader___fZ3pP",
    Mg = "FlightSchedule-module__rotation___odW-l",
    Me = {
        root: fg,
        list: pg,
        item: _g,
        status: gg,
        datetime: mg,
        sliderItem: vg,
        disabledSlide: yg,
        current: bg,
        price: Cg,
        lower: wg,
        higher: Tg,
        button: kg,
        prev: Ng,
        next: xg,
        disabled: Fg,
        loaderBox: Ag,
        loader: Eg,
        rotation: Mg
    },
    Sg = 5,
    Ig = ({
        list: t,
        onClick: e,
        isDisabled: r
    }) => {
        const {
            timeFormatter: n
        } = Ti(), {
            priceFormatter: i
        } = Je(), {
            t: a
        } = Z(), s = t.value.length > Sg, l = St(null), c = q(!1), u = q(!1), h = St(null), d = q(-1), f = (b) => b.isCurrent ? /* @__PURE__ */ o("span", {
            className: Me.status,
            children: a("flightschedule.selected")
        }) : b.isAvailable ? b.priceDiff.value === 0 ? /* @__PURE__ */ o("span", {
            className: Me.status,
            children: a("flightschedule.same_price")
        }) : b.priceDiff.value < 0 ? /* @__PURE__ */ o("span", {
            className: B(Me.price, Me.lower),
            children: i.format(b.priceDiff.value, !0, !1, b.priceDiff.currencyCode)
        }) : /* @__PURE__ */ o("span", {
            className: B(Me.price, Me.higher),
            children: [
                "+ ",
                i.format(b.priceDiff.value, !0, !1, b.priceDiff.currencyCode)
            ]
        }) : /* @__PURE__ */ o("span", {
            className: Me.status,
            children: a("flightschedule.unavailable")
        }), p = () => {
            if (!l.current) return;
            const {
                scrollLeft: b,
                offsetWidth: C
            } = l.current;
            y(b - C);
        }, m = () => {
            if (!l.current) return;
            const {
                scrollLeft: b,
                offsetWidth: C
            } = l.current;
            y(b + C);
        }, y = (b) => {
            l.current && (l.current.scrollLeft = b);
        }, v = () => {
            if (!l.current) return;
            const {
                scrollLeft: b,
                scrollWidth: C,
                offsetWidth: F
            } = l.current;
            b ? c.value = !1 : c.value = !0, b < C - F ? u.value = !1 : u.value = !0;
        };
        ee(() => {
            if (h.current && l.current) {
                const b = h.current;
                d.value = -1, b.scrollIntoView({
                    inline: "center",
                    block: "nearest"
                });
            }
        }, [t.value]);
        const g = (b, C) => {
            d.value = b, e(C);
        };
        return /* @__PURE__ */ o("div", {
            className: Me.root,
            children: [
                s && /* @__PURE__ */ o(
                    "button", {
                        type: "button",
                        className: B(Me.button, Me.prev, {
                            [Me.disabled]: c.value
                        }),
                        onClick: p,
                        disabled: c.value,
                        tabIndex: 0,
                        children: /* @__PURE__ */ o(yr, {})
                    }
                ),
                /* @__PURE__ */
                o("ul", {
                    className: Me.list,
                    ref: l,
                    onScroll: v,
                    children: t.value.map((b, C) => /* @__PURE__ */ o(
                        "li", {
                            className: B(Me.item, {
                                [Me.current]: b.isCurrent,
                                [Me.sliderItem]: s,
                                [Me.disabledSlide]: r || !b.isAvailable,
                                [Me.loadedSlide]: d.value === C
                            }),
                            ref: b.isCurrent ? h : null,
                            onClick: () => g(C, b),
                            tabIndex: b.isCurrent || r || d.value === C ? -1 : 0,
                            children: d.value === C ? /* @__PURE__ */ o("div", {
                                className: Me.loaderBox,
                                children: /* @__PURE__ */ o("div", {
                                    className: Me.loader
                                })
                            }) : /* @__PURE__ */ o(Ie, {
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: Me.datetime,
                                        children: n.format(b.datetime)
                                    }),
                                    f(b)
                                ]
                            })
                        },
                        b.signature
                    ))
                }),
                s && /* @__PURE__ */ o(
                    "button", {
                        type: "button",
                        className: B(Me.button, Me.next, {
                            [Me.disabled]: u.value
                        }),
                        onClick: m,
                        disabled: u.value,
                        tabIndex: 0,
                        children: /* @__PURE__ */ o(yr, {})
                    }
                )
            ]
        });
    },
    Dg = "SkeletonFlightSchedule-module__root___9F-U5",
    Og = "SkeletonFlightSchedule-module__slider___jFI6A",
    Lg = "SkeletonFlightSchedule-module__button___aS-PB",
    Rg = "SkeletonFlightSchedule-module__prev___5dNHy",
    Pg = "SkeletonFlightSchedule-module__disabled___jadN8",
    pr = {
        root: Dg,
        slider: Og,
        button: Lg,
        prev: Rg,
        disabled: Pg
    },
    Bg = () => /* @__PURE__ */ o("div", {
        className: pr.root,
        children: [
            /* @__PURE__ */
            o(
                "button", {
                    type: "button",
                    className: B(pr.button, pr.prev, pr.disabled),
                    children: /* @__PURE__ */ o(yr, {})
                }
            ),
            /* @__PURE__ */
            o("div", {
                className: pr.slider,
                children: /* @__PURE__ */ o(Se, {
                    height: "1.875rem",
                    margin: "0"
                })
            }),
            /* @__PURE__ */
            o("button", {
                type: "button",
                className: B(pr.button, pr.next),
                children: /* @__PURE__ */ o(yr, {})
            })
        ]
    }),
    $g = "SkeletonItinaryFlight-module__root___cs9gp",
    jg = "SkeletonItinaryFlight-module__logo___VozMv",
    Vg = "SkeletonItinaryFlight-module__desktop___pbQIh",
    qg = "SkeletonItinaryFlight-module__mobile___LtjhO",
    Ug = "SkeletonItinaryFlight-module__box___NU7pd",
    Nr = {
        root: $g,
        logo: jg,
        desktop: Vg,
        mobile: qg,
        box: Ug
    },
    Qg = ({
        isSkeletonFlightStop: t = !1
    }) => /* @__PURE__ */ o("div", {
        className: Nr.root,
        children: [
            /* @__PURE__ */
            o(
                Se, {
                    className: Nr.logo,
                    height: "2rem",
                    width: "2rem",
                    margin: "0",
                    borderRadius: "50%"
                }
            ),
            /* @__PURE__ */
            o("div", {
                className: Nr.desktop,
                children: [
                    /* @__PURE__ */
                    o(Se, {
                        height: "2rem",
                        width: "6.69rem",
                        margin: "0 0 1.5rem 0"
                    }),
                    /* @__PURE__ */
                    o(Se, {
                        height: "2.25rem",
                        margin: "0 0 0.75rem 0"
                    }), !t && /* @__PURE__ */ o(
                        Se, {
                            height: "2rem",
                            width: "5.31rem",
                            margin: "0 0 0.75rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(Se, {
                        height: "2.25rem",
                        margin: "0 0 0.75rem 0"
                    })
                ]
            }),
            /* @__PURE__ */
            o("div", {
                className: Nr.mobile,
                children: [
                    /* @__PURE__ */
                    o(
                        Se, {
                            height: "1.94rem",
                            width: "6.75rem",
                            margin: "0 0 1.5rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o("div", {
                        className: Nr.box,
                        children: [
                            /* @__PURE__ */
                            o(Se, {
                                height: "2.12rem",
                                width: "4.38rem",
                                margin: "0"
                            }),
                            /* @__PURE__ */
                            o(Se, {
                                height: "3.5rem",
                                margin: "0"
                            })
                        ]
                    }), !t && /* @__PURE__ */ o(
                        Se, {
                            height: "2.12rem",
                            width: "4.38rem",
                            margin: "0 0 0.75rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o("div", {
                        className: Nr.box,
                        children: [
                            /* @__PURE__ */
                            o(Se, {
                                height: "2.12rem",
                                width: "4.38rem",
                                margin: "0"
                            }),
                            /* @__PURE__ */
                            o(Se, {
                                height: "3.5rem",
                                margin: "0"
                            })
                        ]
                    })
                ]
            })
        ]
    }),
    Wg = "TicketFlights-module__root___uLpjI",
    zg = "TicketFlights-module__list___np1SL",
    Lo = {
        root: Wg,
        list: zg
    },
    Ro = ({
        segment: t,
        schedule: e,
        onClickScheduleItem: r,
        isShowTravelTime: n = !0,
        isLoading: i,
        isLegacyResults: a,
        proposals: s,
        fare: l
    }) => {
        const {
            flights: c,
            transfers: u,
            airports: h,
            cities: d,
            airlines: f
        } = t, p = q(-1), m = q(-1), y = (R, M) => R !== M, {
            t: v,
            i18n: g
        } = Z(), {
            timeFormatter: b
        } = Ti(), C = Hr(g.language), {
            formatShortDateWithWeekDay: F
        } = vi(), x = (R) => {
            const M = h[R.origin];
            return {
                day: F(R.local_departure_date_time, C),
                time: b.format(R.local_departure_date_time),
                city: d[M.city_code],
                airport: M
            };
        }, k = (R) => {
            const M = h[R.destination];
            return {
                day: F(R.local_arrival_date_time, C),
                time: b.format(R.local_arrival_date_time),
                city: d[M.city_code],
                airport: M
            };
        }, D = () => {
            const R = h[c[0].origin],
                M = d[R.city_code].name[_e()].default,
                H = h[c[c.length - 1].destination],
                Y = d[H.city_code].name[_e()].default;
            return `${M} - ${Y}`;
        }, S = sg(c), P = () => {
            const {
                days: R,
                hours: M,
                minutes: H
            } = Nn(S);
            return R ? R + v("base.d") + " " + M + v("base.h") + " " + H + v("base.m") : M + v("base.h") + " " + H + v("base.m");
        }, L = (R) => R ? c[R].origin !== c[R - 1].destination : !1, N = (R) => R === c.length - 1 ? !1 : c[R].destination !== c[R + 1].origin, E = lg(c), O = (R) => {
            const M = E[R].flight,
                {
                    days: H,
                    hours: Y,
                    minutes: X
                } = Nn(M);
            return H ? H + v("base.d") + " " + Y + v("base.h") + " " + X + v("base.m") : Y + v("base.h") + " " + X + v("base.m");
        }, U = (R) => {
            const M = E[R].transfer,
                {
                    days: H,
                    hours: Y,
                    minutes: X
                } = Nn(M);
            return H ? H + v("base.d") + " " + Y + v("base.h") + " " + X + v("base.m") : Y ? Y + v("base.h") + " " + X + v("base.m") : X + v("base.m");
        }, W = (R) => c[R].technical_stops.map((M) => {
            var X, A;
            const H = h[M.airport_code];
            return {
                city: ((A = (X = d[H.city_code].name) == null ? void 0 : X[_e()]) == null ? void 0 : A.where) || "",
                airport: (M == null ? void 0 : M.airport_code) || ""
            };
        }), ie = (R) => {
            var Y, X, A, j, te;
            return {
                recheck_baggage: !!((Y = s == null ? void 0 : s.value) == null ? void 0 : Y.some((he) => {
                    var ye;
                    return (ye = he.transfer_terms) == null ? void 0 : ye.some((Fe) => Fe.some(
                        (V, ue) => V.is_virtual_interline && ue === R
                    ));
                })),
                night_transfer: u[R].night_transfer,
                airport_change: ((A = (X = u[R]) == null ? void 0 : X.tags) == null ? void 0 : A.includes("airport_change")) || !1,
                short_layover: ((te = (j = u[R]) == null ? void 0 : j.tags) == null ? void 0 : te.includes("short_layover")) || !1
            };
        }, $ = (R) => {
            const M = h[c[R].destination];
            return d[M.city_code].name[_e()].where || "";
        }, xe = (R) => f[R.marketing_carrier_designator.carrier], z = (R) => f[R.operating_carrier_designator.carrier], ae = () => {
            let R = x(c[0]).day;
            for (let M = 0; M < c.length && !(m.value !== -1 && p.value !== -1); M++) {
                const H = c[M],
                    Y = x(H).day,
                    X = k(H).day;
                y(R, Y) && (p.value = M), (y(R, X) || y(Y, X)) && m.value === -1 && (m.value = M), R = Y;
            }
        }, Te = (R) => {
            var H, Y, X;
            const M = c[R].id;
            return M === void 0 ? !1 : !!((X = (Y = (H = l.value) == null ? void 0 : H.flight_terms) == null ? void 0 : Y[M]) != null && X.is_charter);
        }, ve = {
            recheck_baggage: () => /* @__PURE__ */ o(Ga, {}),
            night_transfer: (R) => /* @__PURE__ */ o(Y1, {
                nameWhere: R
            }),
            airport_change: (R) => /* @__PURE__ */ o(r1, {
                nameWhere: R
            }),
            short_layover: (R, M) => /* @__PURE__ */ o(
                og, {
                    nameWhere: R,
                    layoverTime: M || ""
                }
            )
        }, Ee = ({
            cityNameWhere: R,
            tag: M,
            time: H
        }) => {
            _.modal.openModal({
                content: ve[M](R, H),
                variant: "popup"
            });
        };
        return ee(() => {
            ae();
        }, []), /* @__PURE__ */ o("div", {
            className: Lo.root,
            children: [
                /* @__PURE__ */
                o(
                    hg, {
                        title: D(),
                        time: P(),
                        isShowTime: n
                    }
                ),
                (i == null ? void 0 : i.value) && /* @__PURE__ */ o(Bg, {}), !(i != null && i.value) && (e == null ? void 0 : e.value) && /* @__PURE__ */ o(
                    Ig, {
                        list: e,
                        onClick: (R) => r == null ? void 0 : r(R),
                        isDisabled: a == null ? void 0 : a.value
                    }
                ),
                /* @__PURE__ */
                o("div", {
                    className: Lo.list,
                    children: c.map((R, M) => {
                        var H;
                        return /* @__PURE__ */ o("div", {
                            children: [
                                (i == null ? void 0 : i.value) && /* @__PURE__ */ o(
                                    Qg, {
                                        isSkeletonFlightStop: !!((H = W(M)) != null && H.length)
                                    }
                                ), !(i != null && i.value) && /* @__PURE__ */ o(
                                    A1, {
                                        departure: {
                                            ...x(R),
                                            highlight: p.value !== -1 && M >= p.value
                                        },
                                        arrival: {
                                            ...k(R),
                                            highlight: m.value !== -1 && M >= m.value
                                        },
                                        time: O(M),
                                        stopPlaces: W(M),
                                        marketingCarrier: xe(R),
                                        operatingCarrier: z(R),
                                        isChangeDepartureAirport: L(M),
                                        isChangeArrivalAirport: N(M),
                                        isCharter: Te(M)
                                    }
                                ),
                                u[M] && /* @__PURE__ */ o(
                                    U1, {
                                        time: U(M),
                                        tags: ie(M),
                                        cityNameWhere: $(M),
                                        onClickTag: Ee
                                    }
                                )
                            ]
                        }, M);
                    })
                })
            ]
        });
    },
    Hg = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M17.1946 8.37699L10.5091 14.7971C10.2277 15.0676 9.77303 15.0676 9.49088 14.7971L2.80537 8.37699C2.39821 7.98648 2.39821 7.35113 2.80537 6.95993C3.21252 6.56942 3.87332 6.56942 4.28048 6.95993L10.0004 12.452L15.7188 6.95993C16.1267 6.56942 16.7875 6.56942 17.1946 6.95993C17.6018 7.35113 17.6018 7.98649 17.1946 8.37699Z",
        fill: "currentColor"
    })),
    Gg = me(Hg),
    Zg = "ProposaCard-module__root___mXrcJ",
    Kg = "ProposaCard-module__logo___N1P7f",
    Yg = "ProposaCard-module__logoPicture___OcbF2",
    Jg = "ProposaCard-module__logoImage___iL6LO",
    Xg = "ProposaCard-module__wrapper___J7Z8-",
    e0 = "ProposaCard-module__box___76Xy4",
    t0 = "ProposaCard-module__price___bLwS9",
    r0 = "ProposaCard-module__name___OsKDu",
    n0 = "ProposaCard-module__disabled___ovhsk",
    dt = {
        root: Zg,
        logo: Kg,
        logoPicture: Yg,
        logoImage: Jg,
        wrapper: Xg,
        box: e0,
        price: t0,
        name: r0,
        disabled: n0
    },
    i0 = ({
        id: t,
        name: e,
        price: r,
        disabled: n,
        children: i
    }) => {
        const {
            priceFormatter: a
        } = Je(), {
            t: s
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: dt.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: dt.logo,
                    children: /* @__PURE__ */ o("picture", {
                        className: dt.logoPicture,
                        children: [
                            /* @__PURE__ */
                            o(
                                "source", {
                                    src: `https://pics.avs.io/as_gates_square/ru/48/48/${t}.webp`
                                }
                            ),
                            /* @__PURE__ */
                            o(
                                "img", {
                                    className: dt.logoImage,
                                    src: `https://pics.avs.io/as_gates_square/ru/48/48/${t}.png`,
                                    alt: ""
                                }
                            )
                        ]
                    })
                }),
                /* @__PURE__ */
                o("div", {
                    className: dt.wrapper,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: dt.box,
                            children: [
                                /* @__PURE__ */
                                o("span", {
                                    className: B(dt.price, {
                                        [dt.disabled]: n
                                    }),
                                    children: a.format(r)
                                }),
                                /* @__PURE__ */
                                o("span", {
                                    className: B(dt.name, {
                                        [dt.disabled]: n
                                    }),
                                    children: n ? s("proposal_card.prices_are_outdated") : e
                                })
                            ]
                        }),
                        i && /* @__PURE__ */ o("div", {
                            className: dt.actions,
                            children: i
                        })
                    ]
                })
            ]
        });
    },
    a0 = "TicketProposals-module__root___lnzKO",
    o0 = "TicketProposals-module__list___uigII",
    s0 = "TicketProposals-module__button___a-l7S",
    l0 = "TicketProposals-module__more___A4kub",
    c0 = "TicketProposals-module__allProposals___I4iuR",
    dn = {
        root: a0,
        list: o0,
        button: s0,
        more: l0,
        allProposals: c0
    },
    zi = 3,
    u0 = ({
        proposals: t,
        isLegacyResults: e,
        onUpdate: r,
        onBuy: n,
        isLoadingPrices: i,
        shareUrl: a
    }) => {
        const {
            t: s,
            i18n: l
        } = Z(), c = q(s("ticket.update")), u = q(!1), h = u.value ? t : t.slice(0, zi);
        ee(() => {
            u.value = !1;
        }, [t]), ee(() => {
            c.value = s(e ? "ticket.update" : "ticket.buy");
        }, [e]);
        const d = () => {
                u.value = !u.value;
            },
            f = (p) => {
                var k, D, S, P;
                const y = new URL(
                        import.meta.url).hostname,
                    v = ((D = (k = p.agent) == null ? void 0 : k.label[_e()]) == null ? void 0 : D.default) || "",
                    g = l.language,
                    b = ((S = _.search.requestRes) == null ? void 0 : S.results_url) || "",
                    C = ((P = _.search.requestRes) == null ? void 0 : P.search_id) || "",
                    F = encodeURIComponent(
                        `https://${b}/searches/${C}/clicks/${p.id}`
                    ),
                    x = encodeURIComponent((a == null ? void 0 : a.value) || "");
                return `https://${y}/wl/redirect?locale=${g}&gate_name=${v}&redirect_url=${F}&fallback_url=${x}`;
            };
        return /* @__PURE__ */ o("div", {
            className: dn.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: dn.list,
                    children: h.map((p, m) => {
                        var v, g;
                        const y = e ? {
                            onClick: () => {
                                r();
                            }
                        } : {
                            onClick: () => {
                                var b;
                                n(p.id), (b = window.TPWL_BACKEND_CONFIGURATION) != null && b.onBuyButtonClick && typeof window[window.TPWL_BACKEND_CONFIGURATION.onBuyButtonClick] == "function" && window[window.TPWL_BACKEND_CONFIGURATION.onBuyButtonClick]();
                            },
                            link: f(p),
                            target: "_blank"
                        };
                        return /* @__PURE__ */ o(
                            i0, {
                                id: p.agent_id,
                                price: p.price.value,
                                disabled: e,
                                name: ((g = (v = p.agent) == null ? void 0 : v.label[_e()]) == null ? void 0 : g.default) || "",
                                children: /* @__PURE__ */ o(
                                    Ze, {
                                        className: dn.button,
                                        variant: m > 0 ? "secondary" : "primary",
                                        isLoading: i == null ? void 0 : i.value,
                                        ...y,
                                        children: c
                                    }
                                )
                            },
                            p.id
                        );
                    })
                }),
                t.length > zi && /* @__PURE__ */ o(
                    "button", {
                        className: B(dn.more, {
                            [dn.allProposals]: u.value
                        }),
                        type: "button",
                        onClick: d,
                        children: [
                            /* @__PURE__ */
                            o(Gg, {}),
                            u.value ? s("ticket_proposals.less") : s("ticket_proposals.more_offers", {
                                count: t.length - zi
                            })
                        ]
                    }
                )
            ]
        });
    },
    d0 = "SkeletonTicketFare-module__root___4TLyX",
    h0 = "SkeletonTicketFare-module__desktop___1MKYC",
    f0 = "SkeletonTicketFare-module__mobile___DlfD7",
    Hi = {
        root: d0,
        desktop: h0,
        mobile: f0
    },
    p0 = () => /* @__PURE__ */ o("div", {
        className: Hi.root,
        children: [
            /* @__PURE__ */
            o("div", {
                className: Hi.desktop,
                children: [
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "5.88rem",
                            height: "1.44rem",
                            margin: "0 0 0.5rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "11rem",
                            height: "1.44rem",
                            margin: "0 0 0.3125rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "13.31rem",
                            height: "1.44rem",
                            margin: "0 0 0.3125rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "11rem",
                            height: "1.44rem",
                            margin: "0 0 0.3125rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "13.31rem",
                            height: "1.44rem",
                            margin: "0 0 0.75rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(Se, {
                        height: "5.81rem",
                        margin: "0"
                    })
                ]
            }),
            /* @__PURE__ */
            o("div", {
                className: Hi.mobile,
                children: [
                    /* @__PURE__ */
                    o(
                        Se, {
                            width: "5.88rem",
                            height: "1.44rem",
                            margin: "0 0 0.75rem 0"
                        }
                    ),
                    /* @__PURE__ */
                    o(Se, {
                        width: "11.38rem",
                        height: "6.25rem",
                        margin: "0 0 1rem 0"
                    }),
                    /* @__PURE__ */
                    o(Se, {
                        height: "6.25rem",
                        margin: "0"
                    })
                ]
            })
        ]
    }),
    _0 = "SkeletonTicketProposals-module__root___tVtWZ",
    g0 = "SkeletonTicketProposals-module__logo___byIDM",
    m0 = "SkeletonTicketProposals-module__text___eUC1e",
    v0 = "SkeletonTicketProposals-module__button___8objY",
    Xn = {
        root: _0,
        logo: g0,
        text: m0,
        button: v0
    },
    y0 = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Xn.root,
            children: [
                /* @__PURE__ */
                o(
                    Se, {
                        className: Xn.logo,
                        width: "1.5rem",
                        height: "1.5rem",
                        margin: "0"
                    }
                ),
                /* @__PURE__ */
                o("span", {
                    className: Xn.text,
                    children: t("skeletonticketproposals.loading_prices")
                }),
                /* @__PURE__ */
                o(Ze, {
                    className: Xn.button,
                    isLoading: !0
                })
            ]
        });
    },
    b0 = (t, e) => !t || !e ? [] : (t == null ? void 0 : t.proposals.filter((r) => {
        var c, u, h, d, f, p, m, y, v, g;
        const n = r.minimum_fare,
            i = (((c = n.baggage) == null ? void 0 : c.count) || 0) === (((h = (u = e.options) == null ? void 0 : u.baggage) == null ? void 0 : h.count) || 0),
            a = (Dn(n == null ? void 0 : n.handbags) || 0) === (Dn((d = e.options) == null ? void 0 : d.handbags) || 0),
            s = ((f = n.return_before_flight) == null ? void 0 : f.available) === ((m = (p = e.options) == null ? void 0 : p.return_before_flight) == null ? void 0 : m.available),
            l = ((y = n.change_before_flight) == null ? void 0 : y.available) === ((g = (v = e.options) == null ? void 0 : v.change_before_flight) == null ? void 0 : g.available);
        return i && a && s && l;
    }).sort((r, n) => r.price.value - n.price.value)) || [],
    ga = ({
        ticket: t,
        isLegacyResults: e,
        onUpdateTickets: r,
        currentFare: n,
        onChangeFare: i,
        fareOptions: a,
        onToggleBaggage: s,
        directFlightSchedule: l,
        onClickScheduleItem: c,
        isLoadingPrices: u,
        isDirectFlight: h,
        isStartLoading: d,
        seatsAvailable: f,
        isFromUrl: p
    }) => {
        var Fe, V, ue, Ke, Pe, it;
        const m = q(!1),
            y = St(null),
            v = q(!1),
            g = q(!0),
            b = q(!1),
            {
                t: C
            } = Z(),
            F = () => {
                var Q;
                return (Q = t.value) == null ? void 0 : Q.segments.reduce(
                    (G, se) => {
                        var Ce;
                        return G + (((Ce = se.flights) == null ? void 0 : Ce.length) || 0);
                    },
                    0
                );
            },
            x = () => {
                var Q;
                return (Q = t.value) == null ? void 0 : Q.segments.reduce(
                    (G, se) => {
                        var Ce;
                        return G + (((Ce = se.transfers) == null ? void 0 : Ce.length) || 0);
                    },
                    0
                );
            },
            k = (Q) => Q.reduce((G, se) => {
                const Ce = se.flights;
                if (!Ce || Ce.length < 2) return G;
                const Ve = Ce.reduce(
                    (ze, He, qe) => {
                        if (qe === Ce.length - 1) return ze;
                        const mt = Ce[qe + 1];
                        return ze + (mt.departure_unix_timestamp - He.arrival_unix_timestamp);
                    },
                    0
                );
                return G + Ve;
            }, 0),
            D = (Q) => {
                var Ve;
                const G = [],
                    se = [];
                return Ks((Ve = _.search.params) == null ? void 0 : Ve.directions).type === "roundtrip" ? Q.forEach((ze, He) => {
                    He === 0 ? ze.flights.forEach((qe) => {
                        G.push({
                            local_arrival_date_time: qe.local_arrival_date_time,
                            local_departure_date_time: qe.local_departure_date_time
                        });
                    }) : He === 1 && ze.flights.forEach((qe) => {
                        se.push({
                            local_arrival_date_time: qe.local_arrival_date_time,
                            local_departure_date_time: qe.local_departure_date_time
                        });
                    });
                }) : Q.forEach((ze) => {
                    ze.flights.forEach((He) => {
                        G.push({
                            local_arrival_date_time: He.local_arrival_date_time,
                            local_departure_date_time: He.local_departure_date_time
                        });
                    });
                }), se.length ? [G, se] : [G];
            };
        ee(() => {
            var G, se, Ce, Ve, ze, He, qe, mt, Lt, Rt, Pt, re, ne, ke, Le, Bt, $t, Xe, jt, Vt, qt, Yr, bo, Co;
            const Q = () => {
                if (!y.current) return;
                const kc = 0,
                    wo = y.current.scrollTop,
                    Nc = y.current.scrollHeight,
                    xc = y.current.clientHeight;
                wo + xc >= Nc || (wo > kc ? v.value = !0 : v.value = !1);
            };
            return y.current && y.current.addEventListener("scroll", Q), window.addEventListener("resize", Q), Bc({
                ticket_signature: (G = t.value) == null ? void 0 : G.signature,
                ticket_request_id: (se = t.value) == null ? void 0 : se.id,
                source: h != null && h.value ? "search_results--direct_schedule" : "search_results",
                ticket_position: (Ce = t.value) == null ? void 0 : Ce.position,
                flights_count: F(),
                baggage_upsell_available: U.value && W.value && g.value,
                baggage_option: (ze = (Ve = n.value) == null ? void 0 : Ve.options) == null ? void 0 : ze.baggage,
                fare_key: (qe = (He = n.value) == null ? void 0 : He.options) == null ? void 0 : qe.fare_key,
                fare_baggage: (mt = n.value) == null ? void 0 : mt.options.baggage,
                fare_handbags: (Lt = n.value) == null ? void 0 : Lt.options.handbags,
                price: (Pt = (Rt = n.value) == null ? void 0 : Rt.price) == null ? void 0 : Pt.value,
                unified_price: (ne = (re = n.value) == null ? void 0 : re.unified_price) == null ? void 0 : ne.value,
                second_unified_price: (Le = (ke = n.value) == null ? void 0 : ke.unified_price) == null ? void 0 : Le.value,
                currency: ($t = (Bt = n.value) == null ? void 0 : Bt.price) == null ? void 0 : $t.currency_code,
                flights_time: D(((Xe = t.value) == null ? void 0 : Xe.segments) || []),
                layovers_count: x(),
                layovers_length: k(((jt = t.value) == null ? void 0 : jt.segments) || []),
                main_badge: ((Yr = (qt = (Vt = t.value) == null ? void 0 : Vt.badges) == null ? void 0 : qt[0]) == null ? void 0 : Yr.type) || [],
                ticket_badges: ((bo = t.value) == null ? void 0 : bo.badges) || [],
                seats_available: f ? ? void 0,
                flight_terms: (Co = n.value) == null ? void 0 : Co.flight_terms
            }), () => {
                y.current && y.current.removeEventListener("scroll", Q), window.removeEventListener("resize", Q);
            };
        }, []);
        const S = () => {
            var Q, G, se;
            return !!((se = (G = (Q = n.value) == null ? void 0 : Q.options) == null ? void 0 : G.baggage) != null && se.count);
        };
        ee(() => {
            Te(n == null ? void 0 : n.value), m.value = S();
        }, []), ee(() => {
            m.value = S();
        }, [n == null ? void 0 : n.value]);
        const P = ut(() => {
                var Q;
                return ((Q = t.value) == null ? void 0 : Q.proposals.filter((G) => {
                    var se;
                    return (se = G.minimum_fare.baggage) == null ? void 0 : se.count;
                }).sort((G, se) => G.price.value - se.price.value)) || [];
            }),
            L = ut(() => {
                var Q;
                return ((Q = t.value) == null ? void 0 : Q.proposals.filter((G) => {
                    var se;
                    return !((se = G.minimum_fare.baggage) != null && se.count);
                }).sort((G, se) => G.price.value - se.price.value)) || [];
            }),
            N = ut(() => m.value ? P.value : L.value),
            E = ut(
                () => b0(t.value, n == null ? void 0 : n.value)
            ),
            O = ut(() => {
                var Q, G, se;
                return m.value || !(n != null && n.value) || !P.value[0] ? null : {
                    value: Math.round(
                        P.value[0].price.value - (((Q = n.value.price) == null ? void 0 : Q.value) || 0)
                    ),
                    currency_code: (se = (G = P.value[0]) == null ? void 0 : G.price) == null ? void 0 : se.currency_code
                };
            }),
            U = ut(() => !!P.value.length),
            W = ut(() => !!L.value.length),
            ie = a.value.length > 1;
        ee(() => {
            b.value ? s == null || s(m.value || !1) : b.value = !0;
        }, [m.value]);
        const z = {
                recheck_baggage: ((V = (Fe = t.value) == null ? void 0 : Fe.proposals) == null ? void 0 : V.some(
                    (Q) => {
                        var G;
                        return (G = Q.transfer_terms) == null ? void 0 : G.some(
                            (se) => se.some((Ce) => Ce.is_virtual_interline)
                        );
                    }
                )) || !1,
                is_charter: (() => {
                    var Q;
                    return (Q = n.value) != null && Q.flight_terms ? Object.values(n.value.flight_terms).some(
                        (G) => G.is_charter
                    ) : !1;
                })()
            },
            ae = async (Q) => {
                var Ce, Ve, ze, He, qe, mt, Lt, Rt, Pt, re, ne, ke;
                if (!((Ce = _.search.requestRes) != null && Ce.results_url) || !((Ve = _.search.requestRes) != null && Ve.search_id) || !Q)
                    return;
                const G = N.value.find(
                        (Le) => Le.id === Q
                    ),
                    se = N.value.findIndex(
                        (Le) => Le.id === Q
                    );
                G && $c({
                    ticket_signature: (ze = t.value) == null ? void 0 : ze.signature,
                    ticket_request_id: (He = t.value) == null ? void 0 : He.id,
                    source: h != null && h.value ? "search_results--direct_schedule" : "search_results",
                    ticket_position: (qe = t.value) == null ? void 0 : qe.position,
                    proposal_position: se + 1,
                    gate_id: G.agent_id,
                    flights_count: F(),
                    baggage_option: G.minimum_fare.baggage,
                    fare_key: G.minimum_fare.fare_key,
                    fare_baggage: G.minimum_fare.baggage,
                    fare_handbags: G.minimum_fare.handbags,
                    fare_return: G.minimum_fare.return_before_flight,
                    fare_change: G.minimum_fare.change_before_flight,
                    price: (Lt = (mt = n.value) == null ? void 0 : mt.price) == null ? void 0 : Lt.value,
                    unified_price: (Rt = G.unified_price) == null ? void 0 : Rt.value,
                    second_unified_price: (re = (Pt = n.value) == null ? void 0 : Pt.unified_price) == null ? void 0 : re.value,
                    currency: (ke = (ne = n.value) == null ? void 0 : ne.price) == null ? void 0 : ke.currency_code,
                    layovers_count: x(),
                    flight_terms: G.flight_terms
                });
            },
            Te = (Q) => {
                var G, se;
                Q != null && Q.isBasic ? g.value = !0 : g.value = !((se = (G = Q == null ? void 0 : Q.options) == null ? void 0 : G.baggage) != null && se.count);
            },
            ve = (Q) => {
                var G, se;
                Te(Q), m.value = !!((se = (G = Q == null ? void 0 : Q.options) == null ? void 0 : G.baggage) != null && se.count), i(Q), R();
            },
            Ee = dp(!0),
            R = () => {
                _.modal.closeLastModal();
            },
            M = () => {
                _.modal.openModal({
                    content: /* @__PURE__ */ o(
                        m_, {
                            onSelect: ve,
                            onClose: R,
                            fares: a.value,
                            currentFare: n
                        }
                    ),
                    variant: "fullHeight"
                });
            },
            H = () => {
                m.value = !m.value;
            },
            Y = () => {
                _.modal.closeLastModal();
            },
            X = ut(() => {
                var Q;
                return ((Q = l == null ? void 0 : l.value) == null ? void 0 : Q.departures) || [];
            }),
            A = ut(() => {
                var Q;
                return ((Q = l == null ? void 0 : l.value) == null ? void 0 : Q.returns) || [];
            }),
            j = q(!1),
            te = q(null);
        ee(() => {
            var G;
            const Q = (G = t.value) == null ? void 0 : G.id;
            if (!Q) {
                te.value = null;
                return;
            }
            te.value = _.search.getTicketLinkFromParams({
                ticketId: Q
            });
        }, [(ue = t.value) == null ? void 0 : ue.id]);
        const he = (Q) => {
                Q.stopPropagation(), te.value && navigator.clipboard && navigator.clipboard.writeText(te.value).then(() => {
                    j.value = !0, setTimeout(() => {
                        j.value = !1;
                    }, 1500);
                }).catch((G) => {
                    console.error(G);
                });
            },
            ye = (Q) => {
                const G = [],
                    se = /* @__PURE__ */ new Set();
                return Q.forEach((Ce) => {
                    const Ve = Ce.agent_id;
                    se.has(Ve) || (G.push(Ce), se.add(Ve));
                }), G.sort((Ce, Ve) => Ce.price.value - Ve.price.value);
            };
        return /* @__PURE__ */ o("div", {
            className: ot.root,
            ref: Ee,
            children: /* @__PURE__ */ o("div", {
                className: ot.wrapper,
                children: [
                    /* @__PURE__ */
                    o(
                        "div", {
                            className: B(ot.head, {
                                [ot.fixed]: v.value
                            }),
                            children: [
                                /* @__PURE__ */
                                o(
                                    "button", {
                                        className: ot.close,
                                        type: "button",
                                        onClick: Y,
                                        children: [
                                            /* @__PURE__ */
                                            o(wt, {}),
                                            C("calendar.close")
                                        ]
                                    }
                                ),
                                j.value ? /* @__PURE__ */ o(Ge, {
                                    text: C("inputs.link_copied"),
                                    direction: "top",
                                    children: /* @__PURE__ */ o("button", {
                                        className: ot.share,
                                        type: "button",
                                        children: [
                                            /* @__PURE__ */
                                            o(pa, {}),
                                            C("inputs.share")
                                        ]
                                    })
                                }) : /* @__PURE__ */ o(
                                    "button", {
                                        className: ot.share,
                                        type: "button",
                                        onClick: he,
                                        children: [
                                            /* @__PURE__ */
                                            o(pa, {}),
                                            C("inputs.share")
                                        ]
                                    }
                                )
                            ]
                        }
                    ),
                    /* @__PURE__ */
                    o("div", {
                        className: ot.body,
                        ref: y,
                        children: /* @__PURE__ */ o("div", {
                            className: ot.content,
                            children: [
                                /* @__PURE__ */
                                o("div", {
                                    className: ot.main,
                                    children: [
                                        (d == null ? void 0 : d.value) && /* @__PURE__ */ o(p0, {}), !(d != null && d.value) && /* @__PURE__ */ o(
                                            W_, {
                                                isCheckedBaggage: m,
                                                onClickBaggage: H,
                                                priceDiff: O,
                                                fare: n.value,
                                                isAvailableAddBaggage: U.value,
                                                isAvailableCancelBaggage: W.value,
                                                isAvailableChangeFare: ie,
                                                isShowAddBaggageToggle: g.value,
                                                isLegacyResults: e.value,
                                                onClickChangeFare: M
                                            }
                                        ),
                                        Object.values(z).some(Boolean) && !(d != null && d.value) && /* @__PURE__ */ o(O_, {
                                            alerts: z
                                        }),
                                        /* @__PURE__ */
                                        o("div", {
                                            className: ot.flights,
                                            children: (Ke = t.value) == null ? void 0 : Ke.segments.map((Q, G) => l != null && l.value ? /* @__PURE__ */ o(
                                                Ro, {
                                                    segment: Q,
                                                    schedule: G === 0 ? X : A,
                                                    onClickScheduleItem: c,
                                                    isShowTravelTime: !(h != null && h.value),
                                                    isLoading: d,
                                                    isLegacyResults: e,
                                                    proposals: N,
                                                    fare: n
                                                },
                                                G
                                            ) : /* @__PURE__ */ o(
                                                Ro, {
                                                    segment: Q,
                                                    proposals: N,
                                                    fare: n
                                                },
                                                G
                                            ))
                                        })
                                    ]
                                }),
                                /* @__PURE__ */
                                o("div", {
                                    className: ot.side,
                                    children: /* @__PURE__ */ o("div", {
                                        className: ot.proposals,
                                        children: d != null && d.value || p && !((Pe = t.value) != null && Pe.isLast) ? /* @__PURE__ */ o(y0, {}) : /* @__PURE__ */ o(
                                            u0, {
                                                proposals: (it = n.value) != null && it.isBasic ? ye(N.value) : ye(E.value),
                                                onBuy: ae,
                                                onUpdate: r,
                                                isLegacyResults: e.value,
                                                isLoadingPrices: u,
                                                shareUrl: te
                                            }
                                        )
                                    })
                                })
                            ]
                        })
                    })
                ]
            })
        });
    },
    C0 = "AirCompany-module__cardAirCompany___SCY8L",
    w0 = "AirCompany-module__cardAirCompanyWrap___yLvhc",
    Po = {
        cardAirCompany: C0,
        cardAirCompanyWrap: w0
    },
    Bo = ({
        air: t,
        oneAirline: e
    }) => {
        var r, n, i;
        return /* @__PURE__ */ o("div", {
            className: Po.cardAirCompany,
            children: /* @__PURE__ */ o(
                Ge, {
                    text: (r = t == null ? void 0 : t.name[_e()]) != null && r.default ? (n = t.name[_e()]) == null ? void 0 : n.default : "",
                    direction: "bottom",
                    disabled: e === 1,
                    children: /* @__PURE__ */ o("div", {
                        className: Po.cardAirCompanyWrap,
                        children: [
                            /* @__PURE__ */
                            o("picture", {
                                children: [
                                    /* @__PURE__ */
                                    o(
                                        "source", {
                                            src: `https://img.avs.io/pics/al_square/${t == null ? void 0 : t.iata}@avif?rs=fit:128:128`
                                        }
                                    ),
                                    /* @__PURE__ */
                                    o(
                                        "img", {
                                            src: `https://img.avs.io/pics/al_square/${t == null ? void 0 : t.iata}@avif?rs=fit:128:128`,
                                            alt: ""
                                        }
                                    )
                                ]
                            }),
                            e === 1 ? (i = t.name[_e()]) == null ? void 0 : i.default : null
                        ]
                    })
                }
            )
        });
    },
    T0 = "FilterTicket-module__cardFilterTicket___ptM2F",
    k0 = {
        cardFilterTicket: T0
    },
    N0 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20%3e%3cpath%20d='M13.5318%2011.4008C12.997%2011.5742%2012.4262%2011.668%2011.8336%2011.668C8.79605%2011.668%206.33362%209.20553%206.33362%206.16797C6.33362%204.30919%207.2557%202.66578%208.66739%201.67019C8.61187%201.66871%208.55616%201.66797%208.50029%201.66797C5.09453%201.66797%202.33362%204.42888%202.33362%207.83464C2.33362%2011.2404%205.09453%2014.0013%208.50029%2014.0013C10.5773%2014.0013%2012.4144%2012.9745%2013.5318%2011.4008Z'%20stroke='%23F4764F'%20stroke-width='1.5'%20stroke-linejoin='bevel'%20/%3e%3c/svg%3e",
    x0 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20%3e%3cpath%20d='M7.83362%2013.334C4.79605%2013.334%202.33362%2010.8716%202.33362%207.83398C2.33362%207.06465%202.49158%206.3322%202.77683%205.66732M7.83362%202.33398C10.8712%202.33398%2013.3336%204.79642%2013.3336%207.83398C13.3336%208.73421%2013.1173%209.58392%2012.7339%2010.334'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.33393%203.93186V0.734371C8.33393%200.1616%207.65932%20-0.144522%207.22826%200.232652L5.40113%201.8314C5.09757%202.097%205.09757%202.56922%205.40113%202.83483L7.22826%204.43358C7.65932%204.81075%208.33393%204.50463%208.33393%203.93186Z'%20fill='%23F4764F'%20/%3e%3cpath%20d='M7.33393%2011.7344L7.33393%2014.9319C7.33393%2015.5046%208.00854%2015.8108%208.4396%2015.4336L10.2667%2013.8348C10.5703%2013.5692%2010.5703%2013.097%2010.2667%2012.8314L8.4396%2011.2327C8.00855%2010.8555%207.33393%2011.1616%207.33393%2011.7344Z'%20fill='%23F4764F'%20/%3e%3c/svg%3e",
    F0 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20%3e%3cpath%20d='M3.00073%202.66602H13.0007'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20d='M3.00073%2013.334H13.0007'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20d='M5.00073%202.66602V4.39713C5.00073%204.99221%205.25521%205.55888%205.69997%205.95423L8.00073%207.99935M11.0007%202.66602V4.39713C11.0007%204.99221%2010.7463%205.55888%2010.3015%205.95423L8.00073%207.99935M11.0007%2013.3327V11.6016C11.0007%2011.0065%2010.7463%2010.4398%2010.3015%2010.0445L8.00073%207.99935M5.00073%2013.3327V11.6016C5.00073%2011.0065%205.25521%2010.4398%205.69997%2010.0445L8.00073%207.99935'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20d='M10.833%205.33398H5.16638L7.99972%207.83398L10.833%205.33398Z'%20fill='%23F4764F'%20/%3e%3c/svg%3e",
    A0 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20%3e%3cpath%20d='M1.00073%205.66797H14.6674'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20d='M4.85706%2015.3027L11.1511%200.616609'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3cpath%20d='M1.00073%2010.332H14.6674'%20stroke='%23F4764F'%20stroke-width='1.5'%20/%3e%3c/svg%3e",
    E0 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.1864%202.86667H11.3333V1H3.86667L5.1864%202.86667ZM5.1108%203.8L3.86667%205.35586H5.52613C5.52613%206.98733%206.6648%208.46666%208.32613%208.46666C9.98746%208.46666%2011.3333%207.1432%2011.3333%205.51173V3.8H5.1108ZM5.05387%2014.5427C5.72472%2014.8453%206.45245%2015.0012%207.1884%2015H8.0116C9.38773%2014.9997%2010.7074%2014.4529%2011.6804%2013.4797C12.6534%2012.5066%2013.2%2011.1868%2013.2%209.81066C13.2%209.70175%2013.1567%209.59729%2013.0797%209.52028C13.0027%209.44326%2012.8982%209.4%2012.7893%209.4H12.4001L5.05387%2014.5427ZM10.4569%209.4H2.4116C2.35759%209.39987%202.30409%209.41041%202.25416%209.43099C2.20423%209.45157%202.15885%209.4818%202.12061%209.51995C2.08238%209.55809%202.05205%209.60341%202.03135%209.65329C2.01066%209.70318%202%209.75665%202%209.81066C1.99925%2010.6026%202.18008%2011.3841%202.5286%2012.0952C2.87711%2012.8064%203.38404%2013.4281%204.0104%2013.9127L10.4569%209.4Z'%20fill='%23F4764F'/%3e%3c/svg%3e",
    M0 = {
        night: N0,
        change: x0,
        long: F0,
        noLine: A0,
        visa: E0
    },
    hn = ({
        name: t
    }) => {
        const {
            t: e
        } = Z(), r = {
            night: e("filterticket.overnight_layover"),
            change: e("filterticket.airport_change"),
            long: e("filterticket.long_layover"),
            noLine: e(
                "filterticket.your_return_flight_wont_land_at_the_same_airport_you_left_from"
            ),
            visa: e("filterticket.visa_required")
        };
        return /* @__PURE__ */ o(Ge, {
            text: r[t],
            direction: "bottom",
            children: /* @__PURE__ */ o("div", {
                className: k0.cardFilterTicket,
                children: /* @__PURE__ */ o("img", {
                    src: M0[t],
                    alt: ""
                })
            })
        });
    },
    S0 = (t, e) => /* @__PURE__ */ w("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M16.1089 14.0185L13.39 12.7507C12.5949 10.8064 11.2117 8.2314 10.2094 5.76167L9.01659 5.19441C9.07723 6.8679 9.24638 9.09449 9.3116 10.8489L6.59268 9.58102C6.02852 8.52281 5.29696 7.51227 4.84781 6.67404C4.60309 6.21828 4.06296 6.26629 4.08565 6.87196C4.18893 9.73001 4.22539 10.8781 4.22539 10.8781C4.24405 11.3746 4.40754 11.8682 4.87167 12.0886L17.3168 17.8919C18.2516 18.2902 18.7237 17.8487 18.9758 17.3352C19.5228 16.1621 18.4276 15.1213 16.1089 14.0185Z",
        fill: "#9EA9B7"
    })),
    I0 = me(S0),
    D0 = (t, e) => /* @__PURE__ */ w("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M16.9542 9.79262L14.2353 11.0605C12.2348 10.4198 9.37319 9.82421 6.837 9.00452L5.63573 9.55363C6.95667 10.5829 8.77106 11.8845 10.1569 12.9623L7.438 14.2301C6.26473 13.9821 5.02038 13.8929 4.08955 13.6982C3.58311 13.5927 3.2727 14.0373 3.75126 14.4093C6.00703 16.1673 6.90994 16.8773 6.90994 16.8773C7.30232 17.1822 7.7855 17.3742 8.2527 17.1603L20.6979 11.3571C21.6038 10.897 21.5691 10.2516 21.3378 9.72841C20.7908 8.5553 19.2894 8.72531 16.9542 9.79262Z",
        fill: "#9EA9B7"
    })),
    O0 = me(D0),
    L0 = (t) => {
        if (t.length === 0)
            return {
                totalTravelTime: 0,
                times: []
            };
        const e = t[t.length - 1].arrival_unix_timestamp - t[0].departure_unix_timestamp,
            r = t.map((n, i) => {
                const a = n.arrival_unix_timestamp - n.departure_unix_timestamp;
                let s = 0;
                return i > 0 && (s = t[i].departure_unix_timestamp - t[i - 1].arrival_unix_timestamp), {
                    flightTime: a,
                    transferTime: s
                };
            });
        return {
            totalTravelTime: e,
            times: r
        };
    },
    R0 = "Flight-module__cardFlight___SVPPm",
    P0 = "Flight-module__cardFlightInfo___DSEpA",
    B0 = "Flight-module__cardFlightTime___e3wta",
    $0 = "Flight-module__cardFlightCity___ybLJu",
    j0 = "Flight-module__cardFlightDay___JA3s5",
    V0 = "Flight-module__cardFlightAirport___VNFZA",
    q0 = "Flight-module__cardFlightTravel___OSIil",
    U0 = "Flight-module__cardFlightTravelMobile___jVSlI",
    Q0 = "Flight-module__cardFlightTravelDetailMobile___7DWB1",
    W0 = "Flight-module__cardFlightTravelTop___XRPrQ",
    z0 = "Flight-module__cardFlightTravelTime___dANk4",
    H0 = "Flight-module__cardFlightTravelLineTop___1E8vM",
    G0 = "Flight-module__cardFlightTravelLineTopFlight___7R-l-",
    Z0 = "Flight-module__cardFlightTravelLineTopTransfer___KPiSN",
    K0 = "Flight-module__cardFlightTravelLineOrigin___K6YK3",
    Y0 = "Flight-module__cardFlightTravelLineDestination___MIXG8",
    J0 = "Flight-module__cardFlightTravelLineTransfer___Cd8jK",
    X0 = "Flight-module__cardFlightTravelLineAirport___L-bJ9",
    em = "Flight-module__airportCode___Zn-3D",
    tm = "Flight-module__differentAirportsLine___UgJUU",
    rm = "Flight-module__differentAirportsText___fYxUH",
    pe = {
        cardFlight: R0,
        cardFlightInfo: P0,
        cardFlightTime: B0,
        cardFlightCity: $0,
        cardFlightDay: j0,
        cardFlightAirport: V0,
        cardFlightTravel: q0,
        cardFlightTravelMobile: U0,
        cardFlightTravelDetailMobile: Q0,
        cardFlightTravelTop: W0,
        cardFlightTravelTime: z0,
        cardFlightTravelLineTop: H0,
        cardFlightTravelLineTopFlight: G0,
        cardFlightTravelLineTopTransfer: Z0,
        cardFlightTravelLineOrigin: K0,
        cardFlightTravelLineDestination: Y0,
        cardFlightTravelLineTransfer: J0,
        cardFlightTravelLineAirport: X0,
        airportCode: em,
        differentAirportsLine: tm,
        differentAirportsText: rm
    },
    nm = ({
        segment: t
    }) => {
        var U, W, ie, $, xe;
        const {
            t: e,
            i18n: r
        } = Z(), {
            timeFormatter: n
        } = Ti(), i = t.flights[0].local_departure_date_time, a = t.flights[t.flights.length - 1].local_arrival_date_time, s = Hr(r.language), {
            formatShortDateWithWeekDay: l
        } = vi(), c = l(
            t.flights[0].local_departure_date_time,
            s
        ), u = l(
            t.flights[t.flights.length - 1].local_arrival_date_time,
            s
        ), h = (z) => {
            const ae = Nn(z);
            return `${ae.days ? ae.days + e("base.d") : ""} ${ae.hours ? ae.hours + e("base.h") : ""} ${ae.minutes ? ae.minutes + e("base.m") : ""}`;
        }, {
            totalTravelTime: d,
            times: f
        } = L0(t.flights), p = d / 100, m = Nn(d), y = t.flights[0].origin, v = t.cities[(U = t.airports[y]) == null ? void 0 : U.city_code], g = (W = v == null ? void 0 : v.name[_e()]) == null ? void 0 : W.default, b = t.flights[t.flights.length - 1].destination, C = t.airports[b], F = (ie = C == null ? void 0 : C.name[_e()]) == null ? void 0 : ie.default, x = t.cities[($ = t.airports[b]) == null ? void 0 : $.city_code], k = (xe = x == null ? void 0 : x.name[_e()]) == null ? void 0 : xe.default, D = e("filters.flight_departs", {
            airport: g,
            city: g,
            time: n.format(i),
            interpolation: {
                escapeValue: !1
            }
        }), S = e("filters.flight_arrives", {
            airport: F,
            city: k,
            time: n.format(a),
            interpolation: {
                escapeValue: !1
            }
        }), P = (z) => {
            var H, Y, X, A, j, te, he;
            const ae = t.flights[z],
                Te = t.flights[z - 1],
                ve = (Y = (H = t.airports[Te.destination]) == null ? void 0 : H.name[r.language]) == null ? void 0 : Y.default,
                Ee = (A = (X = t.airports[ae.origin]) == null ? void 0 : X.name[_e()]) == null ? void 0 : A.default,
                R = (he = (te = t.cities[(j = t.airports[Te.destination]) == null ? void 0 : j.city_code]) == null ? void 0 : te.name[_e()]) == null ? void 0 : he.where,
                M = h(f[z].transferTime);
            return e("flight.airport_change", {
                previousAirport: ve,
                currentAirport: Ee,
                cityWhere: R,
                transferTime: M
            });
        }, L = () => t.transfers.map(
            (z, ae) => {
                var Y, X, A, j, te, he;
                const Te = t.flights[ae + 1],
                    ve = t.flights[ae],
                    Ee = Te.departure_unix_timestamp - ve.arrival_unix_timestamp,
                    R = h(Ee),
                    M = (A = (X = t.cities[(Y = t.airports[ve.destination]) == null ? void 0 : Y.city_code]) == null ? void 0 : X.name[_e()]) == null ? void 0 : A.default,
                    H = [];
                return z.recheck_baggage && H.push(e("transfer.repeat_check-in")), z.night_transfer && H.push(e("transfer.overnight")), (j = z.tags) != null && j.includes("airport_change") && H.push(e("transfer.airport_change")), (te = z.tags) != null && te.includes("short_layover") && H.push(e("transfer.short_layover")), (he = z.visa_rules) != null && he.required && H.push(e("transfer.visa_required")), {
                    transferTime: R,
                    transferCity: M,
                    transferConditions: H
                };
            }
        ), N = t.transfers.length, E = new Intl.PluralRules(Zs()), O = N ? e(`search_results.layovers_plural.${E.select(N)}`, {
            count: N
        }) : e("search_results.layovers_direct");
        return /* @__PURE__ */ o("div", {
            className: pe.cardFlight,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: pe.cardFlightInfo,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightTime,
                            children: n.format(i)
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightCity,
                            children: g
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightDay,
                            children: c
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightAirport,
                            children: y
                        })
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: pe.cardFlightTravel,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightTravelTop,
                            children: [
                                /* @__PURE__ */
                                o(
                                    Ge, {
                                        text: D,
                                        direction: "bottom",
                                        maxWidth: "12rem",
                                        textAlign: "center",
                                        children: /* @__PURE__ */ o(O0, {})
                                    }
                                ),
                                /* @__PURE__ */
                                o("div", {
                                    className: pe.cardFlightTravelTime,
                                    children: [
                                        /* @__PURE__ */
                                        o("div", {
                                            className: pe.cardFlightTravelMobile,
                                            children: O
                                        }),
                                        /* @__PURE__ */
                                        o("span", {
                                            children: [
                                                e("filters.duration_of_flight"),
                                                ": "
                                            ]
                                        }),
                                        m.days ? /* @__PURE__ */ o(Ie, {
                                            children: [
                                                m.days,
                                                e("base.d"),
                                                " ",
                                                m.hours ? m.hours + e("base.h") : null
                                            ]
                                        }) : /* @__PURE__ */ o(Ie, {
                                            children: [
                                                m.hours,
                                                e("base.h"),
                                                " ",
                                                m.minutes ? m.minutes + e("base.min") : null
                                            ]
                                        })
                                    ]
                                }),
                                /* @__PURE__ */
                                o(
                                    Ge, {
                                        text: S,
                                        direction: "bottom",
                                        maxWidth: "12rem",
                                        textAlign: "center",
                                        children: /* @__PURE__ */ o(I0, {})
                                    }
                                )
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightTravelLine,
                            children: [
                                /* @__PURE__ */
                                o("div", {
                                    className: pe.cardFlightTravelLineTop,
                                    children: f.map((z, ae) => /* @__PURE__ */ o(Ie, {
                                        children: [
                                            z.transferTime !== 0 ? /* @__PURE__ */ o(
                                                Ge, {
                                                    text: t.flights[ae].origin === t.flights[ae - 1].destination ? e("flight.transfer_time", {
                                                        time: h(z.transferTime)
                                                    }) : P(ae),
                                                    direction: "bottom",
                                                    style: `width: ${z.transferTime / p}%;`,
                                                    textAlign: "center",
                                                    children: /* @__PURE__ */ o(
                                                        "div", {
                                                            className: B(pe.cardFlightTravelLineTopTransfer, {
                                                                [pe.differentAirportsLine]: t.flights[ae].origin !== t.flights[ae - 1].destination
                                                            })
                                                        }
                                                    )
                                                }
                                            ) : null,
                                            /* @__PURE__ */
                                            o(
                                                Ge, {
                                                    text: e("flight.travel_time", {
                                                        time: h(z.flightTime)
                                                    }),
                                                    direction: "bottom",
                                                    style: `width: ${z.flightTime / p}%;`,
                                                    textAlign: "center",
                                                    children: /* @__PURE__ */ o("div", {
                                                        className: pe.cardFlightTravelLineTopFlight
                                                    })
                                                }
                                            )
                                        ]
                                    }, ae))
                                }),
                                /* @__PURE__ */
                                o("div", {
                                    className: pe.cardFlightTravelLineAirport,
                                    children: f.map((z, ae) => /* @__PURE__ */ o(Ie, {
                                        children: [!!(z != null && z.transferTime) && /* @__PURE__ */ o(
                                                "div", {
                                                    className: pe.cardFlightTravelLineTransfer,
                                                    style: {
                                                        width: `${(z == null ? void 0 : z.transferTime) / p}%`
                                                    },
                                                    children: t.flights[ae].origin === t.flights[ae - 1].destination ? /* @__PURE__ */ o(
                                                        Ge, {
                                                            text: t.flights[ae].origin === t.flights[ae - 1].destination ? e("flight.transfer_time", {
                                                                time: h(z.transferTime)
                                                            }) : P(ae),
                                                            direction: "bottom",
                                                            textAlign: "center",
                                                            children: /* @__PURE__ */ o("span", {
                                                                className: B([pe.airportCode]),
                                                                children: [
                                                                    " ",
                                                                    t.flights[ae].origin,
                                                                    " "
                                                                ]
                                                            })
                                                        }
                                                    ) : /* @__PURE__ */ o(
                                                        Ge, {
                                                            text: P(ae),
                                                            direction: "bottom",
                                                            textAlign: "center",
                                                            children: /* @__PURE__ */ o("span", {
                                                                className: pe.differentAirportsText,
                                                                children: [
                                                                    t.flights[ae - 1].destination,
                                                                    (z == null ? void 0 : z.transferTime) / p < 25 ? /* @__PURE__ */ o("br", {}) : " - ",
                                                                    t.flights[ae].origin
                                                                ]
                                                            })
                                                        }
                                                    )
                                                }
                                            ),
                                            ae === 0 && /* @__PURE__ */ o(
                                                "div", {
                                                    className: B([
                                                        pe.cardFlightTravelLineFlight,
                                                        pe.cardFlightTravelLineOrigin
                                                    ]),
                                                    style: {
                                                        width: `${z.flightTime / p}%`
                                                    },
                                                    children: /* @__PURE__ */ o(
                                                        Ge, {
                                                            text: D,
                                                            direction: "bottom",
                                                            maxWidth: "12rem",
                                                            textAlign: "center",
                                                            children: /* @__PURE__ */ o("span", {
                                                                className: B([pe.airportCode]),
                                                                children: t.flights[ae].origin
                                                            })
                                                        }
                                                    )
                                                }
                                            ),
                                            ae === f.length - 1 && /* @__PURE__ */ o(
                                                "div", {
                                                    className: B([
                                                        pe.cardFlightTravelLineFlight,
                                                        pe.cardFlightTravelLineDestination
                                                    ]),
                                                    style: {
                                                        width: `${z.flightTime / p}%`
                                                    },
                                                    children: /* @__PURE__ */ o(
                                                        Ge, {
                                                            text: S,
                                                            direction: "bottom",
                                                            maxWidth: "12rem",
                                                            textAlign: "center",
                                                            children: /* @__PURE__ */ o("span", {
                                                                className: B([pe.airportCode]),
                                                                children: t.flights[ae].destination
                                                            })
                                                        }
                                                    )
                                                }
                                            ),
                                            ae !== 0 && ae !== f.length - 1 && /* @__PURE__ */ o(
                                                "div", {
                                                    className: pe.cardFlightTravelLineFlight,
                                                    style: {
                                                        width: `${z.flightTime / p}%`
                                                    }
                                                }
                                            )
                                        ]
                                    }, ae))
                                })
                            ]
                        })
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: pe.cardFlightInfo,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightTime,
                            children: n.format(a)
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightCity,
                            children: k
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightDay,
                            children: u
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: pe.cardFlightAirport,
                            children: b
                        })
                    ]
                }), !!L().length && /* @__PURE__ */ o("div", {
                    className: pe.cardFlightTravelDetailMobile,
                    children: L().map((z, ae) => /* @__PURE__ */ o("div", {
                        children: [
                            z.transferTime,
                            " ",
                            z.transferCity,
                            z.transferConditions.length > 0 && /* @__PURE__ */ o("span", {
                                children: z.transferConditions.join(", ")
                            })
                        ]
                    }, ae))
                })
            ]
        });
    },
    im = "FlightCard-module__card___udWY6",
    am = "FlightCard-module__cardBadges___vNRBb",
    om = "FlightCard-module__cardTooltipBaggage___kJy1u",
    sm = "FlightCard-module__cardTooltipBaggageItem___SDJ2Z",
    lm = "FlightCard-module__cardTooltipBaggageItemInactive___9tsyt",
    cm = "FlightCard-module__cardLeft___wpAwV",
    um = "FlightCard-module__cardLeftPrice___gUaJq",
    dm = "FlightCard-module__cardLeftBaggage___RcnKS",
    hm = "FlightCard-module__cardLeftBaggageLeft___ZSIzQ",
    fm = "FlightCard-module__cardLeftBaggageLeftPc___ZC8h8",
    pm = "FlightCard-module__cardLeftBaggageLeftMobile___EQFoy",
    _m = "FlightCard-module__cardLeftBaggageRight___3iKAx",
    gm = "FlightCard-module__cardLeftButton___hKpVE",
    mm = "FlightCard-module__cardLeftLast___9gDNZ",
    vm = "FlightCard-module__cardRight___JquTn",
    ym = "FlightCard-module__cardTop___5lNmF",
    bm = "FlightCard-module__cardTopLeft___gVwY7",
    Cm = "FlightCard-module__cardTopRight___AohPn",
    wm = "FlightCard-module__cardTopRightWrap___dDkK7",
    Tm = "FlightCard-module__cardBlockFlight___ywkSv",
    km = "FlightCard-module__cardBlockFlightAirCompany___4ZWcF",
    Nm = "FlightCard-module__cardTicketText___vXd6s",
    xm = "FlightCard-module__priceDiff___PXf-Z",
    Fm = "FlightCard-module__share___wdU3R",
    Am = "FlightCard-module__airCompany___MUKFY",
    Em = "FlightCard-module__cardTooltipBaggageLabel___gSFEH",
    Mm = "FlightCard-module__handbagsSize___7ifVw",
    Sm = "FlightCard-module__cardChips___XmSIy",
    Im = "FlightCard-module__cardChipsDesktop___hJR7G",
    Dm = "FlightCard-module__cardChipsMobile___-qiFM",
    ce = {
        card: im,
        cardBadges: am,
        cardTooltipBaggage: om,
        cardTooltipBaggageItem: sm,
        cardTooltipBaggageItemInactive: lm,
        cardLeft: cm,
        cardLeftPrice: um,
        cardLeftBaggage: dm,
        cardLeftBaggageLeft: hm,
        cardLeftBaggageLeftPc: fm,
        cardLeftBaggageLeftMobile: pm,
        cardLeftBaggageRight: _m,
        cardLeftButton: gm,
        cardLeftLast: mm,
        cardRight: vm,
        cardTop: ym,
        cardTopLeft: bm,
        cardTopRight: Cm,
        cardTopRightWrap: wm,
        cardBlockFlight: Tm,
        cardBlockFlightAirCompany: km,
        cardTicketText: Nm,
        priceDiff: xm,
        share: Fm,
        airCompany: Am,
        cardTooltipBaggageLabel: Em,
        handbagsSize: Mm,
        cardChips: Sm,
        cardChipsDesktop: Im,
        cardChipsMobile: Dm
    },
    Om = ({
        isChecked: t,
        currentFare: e
    }) => {
        var i, a, s, l, c, u, h, d, f, p, m, y, v, g, b, C, F, x, k, D, S, P, L;
        const {
            t: r
        } = Z(), n = (a = (i = e.value) == null ? void 0 : i.options.handbags) != null && a.height && ((l = (s = e.value) == null ? void 0 : s.options.handbags) != null && l.width) && ((u = (c = e.value) == null ? void 0 : c.options.handbags) != null && u.length) ? {
            height: (h = e.value) == null ? void 0 : h.options.handbags.height,
            width: (d = e.value) == null ? void 0 : d.options.handbags.width,
            length: (f = e.value) == null ? void 0 : f.options.handbags.length
        } : null;
        return /* @__PURE__ */ o("div", {
            className: ce.cardTooltipBaggage,
            children: [
                ((p = e.value.labels) == null ? void 0 : p.length) && /* @__PURE__ */ o("p", {
                    className: ce.cardTooltipBaggageLabel,
                    children: e.value.labels.join(", ")
                }),
                (y = (m = e.value.options) == null ? void 0 : m.handbags) != null && y.count ? /* @__PURE__ */ o("div", {
                    className: ce.cardTooltipBaggageItem,
                    children: [
                        /* @__PURE__ */
                        o(Xt, {}),
                        (g = (v = e.value.options) == null ? void 0 : v.handbags) != null && g.weight ? r("flightmatrix.carry_on", {
                            count: e.value.options.handbags.count,
                            weight: e.value.options.handbags.weight
                        }) : r("flightmatrix.personal_item"),
                        n && /* @__PURE__ */ o("span", {
                            className: ce.handbagsSize,
                            children: r("ticket.baggage.handbags_size", {
                                height: n.height,
                                width: n.width,
                                length: n.length
                            })
                        })
                    ]
                }) : /* @__PURE__ */ o("div", {
                    className: B([ce.cardTooltipBaggageItem]),
                    children: [
                        /* @__PURE__ */
                        o(Xt, {}),
                        " ",
                        r("flightmatrix.personal_item")
                    ]
                }),
                (C = (b = e.value.options) == null ? void 0 : b.baggage) != null && C.count && t ? /* @__PURE__ */ o("div", {
                    className: ce.cardTooltipBaggageItem,
                    children: [
                        /* @__PURE__ */
                        o(Xt, {}),
                        (k = (x = (F = e.value) == null ? void 0 : F.options) == null ? void 0 : x.baggage) != null && k.weight ? /* @__PURE__ */ o("span", {
                            children: [
                                " ",
                                r("flightmatrix.baggage_kg", {
                                    count: (S = (D = e.value.options) == null ? void 0 : D.baggage) == null ? void 0 : S.count,
                                    weight: (L = (P = e.value.options) == null ? void 0 : P.baggage) == null ? void 0 : L.weight
                                }),
                                " "
                            ]
                        }) : r("flightmatrix.baggage_included")
                    ]
                }) : /* @__PURE__ */ o(
                    "div", {
                        className: B([
                            ce.cardTooltipBaggageItem,
                            ce.cardTooltipBaggageItemInactive
                        ]),
                        children: [
                            /* @__PURE__ */
                            o(wn, {}),
                            " ",
                            r("flightmatrix.baggage_not_included")
                        ]
                    }
                )
            ]
        });
    },
    $o = ({
        item: t,
        isStale: e,
        tabIndex: r,
        updateTickets: n,
        ticketForDetail: i,
        searchId: a,
        resultUrl: s,
        isFromUrl: l,
        openUpdateModal: c
    }) => {
        var ve, Ee, R, M, H, Y, X;
        const {
            t: u,
            i18n: h
        } = Z(), {
            priceFormatter: d
        } = Je(), f = q(u("inputs.share")), p = h.dir(h.language) === "rtl", m = () => t == null ? void 0 : t.proposals.find(
            (A) => {
                var j, te;
                return !((te = (j = A.minimum_fare) == null ? void 0 : j.baggage) != null && te.count);
            }
        ), y = () => t == null ? void 0 : t.proposals.find(
            (A) => {
                var j, te;
                return (te = (j = A.minimum_fare) == null ? void 0 : j.baggage) == null ? void 0 : te.count;
            }
        ), v = q(m()), g = q(y()), b = q([]), C = () => {
            var j, te, he, ye, Fe;
            const A = (te = (j = _.search) == null ? void 0 : j.params) == null ? void 0 : te.ticketId;
            A && l && A === ((he = i == null ? void 0 : i.value) == null ? void 0 : he.id) && (ye = i == null ? void 0 : i.value) != null && ye.isLast && _.modal.updateModalContent({
                name: (Fe = i == null ? void 0 : i.value) == null ? void 0 : Fe.id,
                content: /* @__PURE__ */ o(
                    ga, {
                        ticket: i,
                        isLegacyResults: $,
                        onUpdateTickets: n,
                        resultUrl: s,
                        searchId: a,
                        currentFare: k,
                        onChangeFare: ie,
                        fareOptions: b,
                        onToggleBaggage: z,
                        isFromUrl: l
                    }
                )
            });
        };
        ee(() => {
            var A;
            (A = i.value) != null && A.proposals && (b.value = _a(
                u,
                i.value.proposals
            )), C();
        }, [i.value]);
        const F = () => {
                var A, j, te;
                return {
                    ...kn(
                        u,
                        t.proposals[0],
                        0,
                        (te = (j = (A = t.proposals[0]) == null ? void 0 : A.minimum_fare) == null ? void 0 : j.baggage) != null && te.count ? u("ticket.baggage.cheap_fare_included") : u("ticket.baggage.cheap_fare")
                    )
                };
            },
            x = () => {
                var A, j;
                return !!((j = (A = k.value.options) == null ? void 0 : A.baggage) != null && j.count);
            },
            k = q(F()),
            D = q(x());
        ee(() => {
            k.value = F(), v.value = m(), g.value = y(), D.value = x();
        }, [JSON.stringify(t)]);
        const S = (ve = g.value) == null ? void 0 : ve.price,
            P = ut(() => {
                var A;
                return S != null && S.value ? (S == null ? void 0 : S.value) - (((A = k.value.price) == null ? void 0 : A.value) || 0) : 0;
            }),
            L = (A, j) => {
                A.stopPropagation();
                const te = j.id,
                    he = _.search.getTicketLinkFromParams({
                        ticketId: te
                    });
                navigator.clipboard && navigator.clipboard.writeText(he).then(() => {
                    f.value = u("inputs.link_copied"), setTimeout(() => {
                        f.value = u("inputs.share");
                    }, 2e3);
                }).catch((ye) => {
                    console.error(ye);
                });
            },
            N = (A, j, te, he) => {
                A.forEach((ye) => {
                    const Fe = ye.marketing_carrier_designator.carrier;
                    if (j[Fe]) {
                        const V = j[Fe];
                        te.has(Fe) || (te.add(Fe), he.push(V));
                    }
                });
            },
            E = (A) => {
                const j = [],
                    te = /* @__PURE__ */ new Set();
                return N(
                    A.flights,
                    A.airlines,
                    te,
                    j
                ), j;
            },
            U = ((A) => {
                const j = [],
                    te = /* @__PURE__ */ new Set();
                return A.segments.forEach((he) => {
                    N(
                        he.flights,
                        he.airlines,
                        te,
                        j
                    );
                }), j;
            })(t);
        ee(() => {
            if (D.value) {
                if (!g.value) return;
                k.value = kn(
                    u,
                    g.value,
                    0,
                    u("ticket.baggage.cheap_fare_included")
                );
            } else {
                if (!v.value) return;
                k.value = kn(
                    u,
                    v.value,
                    void 0,
                    u("ticket.baggage.cheap_fare")
                );
            }
        }, [D.value]);
        const W = ({
                baggage: A
            }) => P.value && !D.value ? /* @__PURE__ */ o(Ie, {
                children: [
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardLeftBaggageLeftPc,
                        children: [
                            u("filters.baggage"),
                            /* @__PURE__ */
                            o("span", {
                                className: ce.priceDiff,
                                children: P.value <= 0 ? null : "+" + d.format(P.value)
                            })
                        ]
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardLeftBaggageLeftMobile,
                        children: [
                            d.format(P.value),
                            A && A.count && /* @__PURE__ */ o("span", {
                                className: ce.cardTooltipBaggageItem,
                                children: [
                                    u("flightmatrix.baggage_included"),
                                    " ",
                                    A.count,
                                    "x",
                                    A.weight,
                                    " ",
                                    u("ticket.baggage.units")
                                ]
                            })
                        ]
                    })
                ]
            }) : /* @__PURE__ */ o(Ie, {
                children: [
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardLeftBaggageLeftPc,
                        children: u("flightcard.baggage_included")
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardLeftBaggageLeftMobile,
                        children: A && A.count && /* @__PURE__ */ o("div", {
                            className: ce.cardTooltipBaggageItem,
                            children: [
                                u("flightmatrix.baggage_included"),
                                " ",
                                A.count,
                                "x",
                                A.weight,
                                " ",
                                u("ticket.baggage.units")
                            ]
                        })
                    })
                ]
            }),
            ie = (A) => {
                k.value = A;
            },
            $ = q(!1);
        ee(() => {
            $.value = !!e;
        }, [e]), ee(() => {
            var A, j, te;
            ((j = (A = _.search) == null ? void 0 : A.params) == null ? void 0 : j.ticketId) === ((te = i == null ? void 0 : i.value) == null ? void 0 : te.id) && l && (xe(), _.search.setIsParamsFromUrl(!1));
        }, [(R = (Ee = _.search) == null ? void 0 : Ee.params) == null ? void 0 : R.ticketId]);
        const xe = () => {
                var A;
                _.modal.openModal({
                    content: /* @__PURE__ */ o(
                        ga, {
                            ticket: i,
                            isLegacyResults: $,
                            onUpdateTickets: n,
                            resultUrl: s,
                            searchId: a,
                            currentFare: k,
                            onChangeFare: ie,
                            fareOptions: b,
                            onToggleBaggage: z,
                            isFromUrl: l,
                            seatsAvailable: t.seats_available
                        }
                    ),
                    variant: "fullHeight",
                    name: (A = i.value) == null ? void 0 : A.id
                });
            },
            z = (A) => {
                D.value = A;
            },
            ae = (A) => {
                A.stopPropagation(), e ? n() : xe();
            },
            Te = () => {
                e ? c == null || c() : xe();
            };
        return /* @__PURE__ */ o(
            "div", {
                className: ce.card,
                onClick: Te,
                children: [
                    t.badges && /* @__PURE__ */ o(
                        "div", {
                            className: ce.cardBadges,
                            style: `background-color: ${t.badges.meta.colors.light}`,
                            children: t.badges.meta.name[h.language]
                        }
                    ),
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardLeft,
                        children: [
                            /* @__PURE__ */
                            o("div", {
                                className: ce.cardLeftPrice,
                                children: d.format(((H = (M = k.value) == null ? void 0 : M.price) == null ? void 0 : H.value) ? ? 0)
                            }),
                            /* @__PURE__ */
                            o(
                                "div", {
                                    className: ce.cardLeftBaggage,
                                    onClick: (A) => A.stopPropagation(),
                                    children: [
                                        /* @__PURE__ */
                                        o("div", {
                                            className: ce.cardLeftBaggageLeft,
                                            children: g.value ? W(g.value.minimum_fare) : u("flightmatrix.baggage_not_included")
                                        }),
                                        g.value ? /* @__PURE__ */ o(
                                            Ge, {
                                                text: /* @__PURE__ */ o(
                                                    Om, {
                                                        currentFare: k,
                                                        isChecked: !(g.value && P.value) || D.value
                                                    }
                                                ),
                                                direction: p ? "right" : "left",
                                                children: /* @__PURE__ */ o(
                                                    gt, {
                                                        value: D,
                                                        tabIndex: parseInt(`${r}1`),
                                                        disabled: D.value && !v.value
                                                    }
                                                )
                                            }
                                        ) : /* @__PURE__ */ o("div", {
                                            className: ce.cardLeftBaggageRight,
                                            children: /* @__PURE__ */ o(
                                                Ge, {
                                                    text: /* @__PURE__ */ o("span", {
                                                        children: u("flightmatrix.checked_baggage_can_be_added")
                                                    }),
                                                    direction: p ? "right" : "left",
                                                    children: /* @__PURE__ */ o(Et, {})
                                                }
                                            )
                                        })
                                    ]
                                }
                            ),
                            Object.values(((Y = k.value) == null ? void 0 : Y.flight_terms) || {}).some(
                                (A) => A.is_charter
                            ) && /* @__PURE__ */ o("div", {
                                className: B(ce.cardChips, ce.cardChipsMobile),
                                children: u("ticket.charter_ticket")
                            }),
                            /* @__PURE__ */
                            o(
                                Ze, {
                                    className: ce.cardLeftButton,
                                    tabIndex: parseInt(`${r}2`),
                                    onClick: ae,
                                    children: /* @__PURE__ */ o("span", {
                                        children: e ? u("ticket.update") : /* @__PURE__ */ o(Ie, {
                                            children: [
                                                u("inputs.select"),
                                                " ",
                                                /* @__PURE__ */
                                                o("span", {
                                                    className: ce.cardTicketText,
                                                    children: u("flightcard.ticket")
                                                })
                                            ]
                                        })
                                    })
                                }
                            ),
                            t.seats_available && /* @__PURE__ */ o("div", {
                                className: ce.cardLeftLast,
                                children: [
                                    /* @__PURE__ */
                                    o(Qf, {}),
                                    /* @__PURE__ */
                                    o(
                                        gu, {
                                            i18nKey: "flightcard.only_seats_remaining_for",
                                            count: t.seats_available
                                        }
                                    )
                                ]
                            })
                        ]
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: ce.cardRight,
                        children: [
                            /* @__PURE__ */
                            o("div", {
                                className: ce.cardTop,
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: ce.cardTopLeft,
                                        children: U.map((A) => /* @__PURE__ */ o(
                                            Bo, {
                                                air: A,
                                                oneAirline: U.length
                                            },
                                            A.iata
                                        ))
                                    }),
                                    /* @__PURE__ */
                                    o("div", {
                                        className: ce.cardTopRight,
                                        children: [
                                            Object.values(((X = k.value) == null ? void 0 : X.flight_terms) || {}).some(
                                                (A) => A.is_charter
                                            ) && /* @__PURE__ */ o(
                                                "div", {
                                                    className: B([ce.cardChips, ce.cardChipsDesktop]),
                                                    children: u("ticket.charter_ticket")
                                                }
                                            ),
                                            (t.tags.airport_change || t.tags.night_transfer || t.tags.long_layover || t.tags.airport_different || t.tags.need_visa) && /* @__PURE__ */ o("div", {
                                                className: ce.cardTopRightWrap,
                                                children: [
                                                    t.tags.airport_change && /* @__PURE__ */ o(hn, {
                                                        name: "change"
                                                    }),
                                                    t.tags.night_transfer && /* @__PURE__ */ o(hn, {
                                                        name: "night"
                                                    }),
                                                    t.tags.long_layover && /* @__PURE__ */ o(hn, {
                                                        name: "long"
                                                    }),
                                                    t.tags.airport_different && /* @__PURE__ */ o(hn, {
                                                        name: "noLine"
                                                    }),
                                                    t.tags.need_visa && /* @__PURE__ */ o(hn, {
                                                        name: "visa"
                                                    })
                                                ]
                                            }),
                                            /* @__PURE__ */
                                            o(Ge, {
                                                text: f.value,
                                                direction: "bottom",
                                                children: /* @__PURE__ */ o(
                                                    "button", {
                                                        className: ce.share,
                                                        onClick: (A) => L(A, t),
                                                        tabIndex: parseInt(`${r}3`),
                                                        children: /* @__PURE__ */ o(pa, {})
                                                    }
                                                )
                                            })
                                        ]
                                    })
                                ]
                            }),
                            t.segments.map((A, j) => /* @__PURE__ */ o("div", {
                                className: ce.cardBlockFlight,
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: ce.cardBlockFlightAirCompany,
                                        children: E(A).map((te, he) => /* @__PURE__ */ o("div", {
                                            className: ce.airCompany,
                                            children: /* @__PURE__ */ o(Bo, {
                                                air: te,
                                                oneAirline: 2
                                            }, te.iata)
                                        }, `${he}${te}`))
                                    }),
                                    /* @__PURE__ */
                                    o(nm, {
                                        segment: A
                                    }, t.id)
                                ]
                            }, j))
                        ]
                    })
                ]
            }
        );
    },
    Lm = (t, e) => /* @__PURE__ */ w("svg", {
        width: 48,
        height: 49,
        viewBox: "0 0 48 49",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M23.8546 45.4026C35.4225 45.4026 44.8001 36.025 44.8001 24.4572C44.8001 12.8893 35.4225 3.51172 23.8546 3.51172C12.2868 3.51172 2.90918 12.8893 2.90918 24.4572C2.90918 36.025 12.2868 45.4026 23.8546 45.4026Z",
        fill: "url(#paint0_radial_441_61996)"
    }), /* @__PURE__ */ w("path", {
        opacity: 0.5,
        d: "M23.8546 45.4026C35.4225 45.4026 44.8001 36.025 44.8001 24.4572C44.8001 12.8893 35.4225 3.51172 23.8546 3.51172C12.2868 3.51172 2.90918 12.8893 2.90918 24.4572C2.90918 36.025 12.2868 45.4026 23.8546 45.4026Z",
        fill: "url(#paint1_radial_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M19.3244 14.4969C19.272 13.4889 18.3295 12.9129 16.7717 12.9915C15.4495 13.07 12.5826 14.1042 10.7498 17.2984C10.4095 17.8875 10.9986 18.1755 11.3389 17.7828C12.504 16.4606 15.7113 14.6671 18.3033 14.8635C19.3506 14.942 19.3244 14.4969 19.3244 14.4969Z",
        fill: "url(#paint2_linear_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M17.0219 25.3621C18.1353 25.3621 19.0379 23.9965 19.0379 22.3119C19.0379 20.6273 18.1353 19.2617 17.0219 19.2617C15.9084 19.2617 15.0059 20.6273 15.0059 22.3119C15.0059 23.9965 15.9084 25.3621 17.0219 25.3621Z",
        fill: "url(#paint3_radial_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M17.0219 20.295C17.8859 20.295 18.6451 21.0542 19.0379 22.167C19.0117 20.5175 18.1215 19.1953 17.0219 19.1953C15.9222 19.1953 15.032 20.5175 15.0059 22.167C15.3986 21.0411 16.1448 20.295 17.0219 20.295Z",
        fill: "url(#paint4_linear_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M30.6879 25.3621C31.8013 25.3621 32.7039 23.9965 32.7039 22.3119C32.7039 20.6273 31.8013 19.2617 30.6879 19.2617C29.5745 19.2617 28.6719 20.6273 28.6719 22.3119C28.6719 23.9965 29.5745 25.3621 30.6879 25.3621Z",
        fill: "url(#paint5_radial_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M28.3838 14.5594C28.4362 13.5514 29.3788 12.9754 30.9366 13.054C32.2588 13.1325 35.1257 14.1667 36.9584 17.3609C37.2987 17.95 36.7097 18.238 36.3693 17.8453C35.2042 16.5231 31.9969 14.7296 29.4049 14.926C28.3577 15.0176 28.3838 14.5594 28.3838 14.5594Z",
        fill: "url(#paint6_linear_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M30.6879 20.3614C29.8239 20.3614 29.0646 21.1206 28.6719 22.2334C28.6981 20.5839 29.5882 19.2617 30.6879 19.2617C31.7875 19.2617 32.6777 20.5839 32.7039 22.2334C32.3111 21.1206 31.565 20.3614 30.6879 20.3614Z",
        fill: "url(#paint7_linear_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M33.0965 36.5C33.5023 36.1727 33.5809 35.5705 33.2667 35.1516C31.4209 32.6643 28.4754 30.4258 23.8543 30.4258C19.2332 30.4258 16.2878 32.6643 14.4419 35.1516C14.1278 35.5705 14.2063 36.1727 14.6121 36.5C15.0441 36.8534 15.6987 36.7749 16.0259 36.3167C17.6099 34.2221 20.0318 32.468 23.8412 32.468C27.6507 32.468 30.0856 34.2221 31.6565 36.3167C32.0099 36.7749 32.6514 36.8534 33.0965 36.5Z",
        fill: "url(#paint8_radial_441_61996)"
    }), /* @__PURE__ */ w("path", {
        d: "M33.4506 35.8454C33.4768 35.6098 33.4245 35.3611 33.2674 35.1516C31.4215 32.6643 28.4761 30.4258 23.855 30.4258C19.2339 30.4258 16.2884 32.6643 14.4426 35.1516C14.2855 35.3611 14.2332 35.6098 14.2594 35.8454C16.2623 33.4105 19.2994 31.3552 23.855 31.3552C28.4106 31.3552 31.4608 33.4105 33.4506 35.8454Z",
        fill: "url(#paint9_linear_441_61996)"
    }), /* @__PURE__ */ w("defs", null, /* @__PURE__ */ w("radialGradient", {
        id: "paint0_radial_441_61996",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(19.7336 15.973) scale(25.268)"
    }, /* @__PURE__ */ w("stop", {
        stopColor: "#FFE030"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#FFB92E"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint1_radial_441_61996",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(19.7336 15.973) scale(19.8794)"
    }, /* @__PURE__ */ w("stop", {
        stopColor: "#FFEA5F"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#FFBC47",
        stopOpacity: 0
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint2_linear_441_61996",
        x1: 15.0087,
        y1: 16.4109,
        x2: 14.8631,
        y2: 13.7671,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#7A4400"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint3_radial_441_61996",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(16.407 22.3879) rotate(73.8539) scale(2.95944 1.91471)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint4_linear_441_61996",
        x1: 17.0169,
        y1: 19.2402,
        x2: 17.0169,
        y2: 22.0828,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint5_radial_441_61996",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(30.0835 22.3884) rotate(73.854) scale(2.95944 1.9147)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint6_linear_441_61996",
        x1: 32.712,
        y1: 16.4834,
        x2: 32.8576,
        y2: 13.8396,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#7A4400"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint7_linear_441_61996",
        x1: 30.6929,
        y1: 19.3159,
        x2: 30.6929,
        y2: 22.1585,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })), /* @__PURE__ */ w("radialGradient", {
        id: "paint8_radial_441_61996",
        cx: 0,
        cy: 0,
        r: 1,
        gradientUnits: "userSpaceOnUse",
        gradientTransform: "translate(28.0496 30.8424) scale(8.13807 9.17896)"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#7A4400"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#643800"
    })), /* @__PURE__ */ w("linearGradient", {
        id: "paint9_linear_441_61996",
        x1: 14.2469,
        y1: 33.1353,
        x2: 33.4631,
        y2: 33.1353,
        gradientUnits: "userSpaceOnUse"
    }, /* @__PURE__ */ w("stop", {
        offset: 132565e-8,
        stopColor: "#3C2200"
    }), /* @__PURE__ */ w("stop", {
        offset: 1,
        stopColor: "#512D00"
    })))),
    ki = me(Lm),
    Rm = "NoFlightsModal-module__root___-ijMo",
    Pm = "NoFlightsModal-module__icon___BPlu1",
    Bm = "NoFlightsModal-module__title___CSI3d",
    $m = "NoFlightsModal-module__content___MrLoE",
    jm = "NoFlightsModal-module__description___8f5N0",
    Vm = "NoFlightsModal-module__list___w9UQA",
    xr = {
        root: Rm,
        icon: Pm,
        title: Bm,
        content: $m,
        description: jm,
        list: Vm
    },
    qm = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: xr.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: xr.icon,
                    children: /* @__PURE__ */ o(ki, {})
                }),
                /* @__PURE__ */
                o("h1", {
                    className: xr.title,
                    children: t("noflightsmodal.no_flights_found")
                }),
                /* @__PURE__ */
                o("div", {
                    className: xr.content,
                    children: [
                        /* @__PURE__ */
                        o("p", {
                            className: xr.description,
                            children: t("noflightsmodal.the_reasons_could_be")
                        }),
                        /* @__PURE__ */
                        o("ul", {
                            className: xr.list,
                            children: [
                                /* @__PURE__ */
                                o("li", {
                                    children: t("noflightsmodal.there_are_no_flights_this_airport")
                                }),
                                /* @__PURE__ */
                                o("li", {
                                    children: t("noflightsmodal.your_dates_are_too_distant_check_the_year")
                                })
                            ]
                        })
                    ]
                })
            ]
        });
    },
    Um = "NoTicketModal-module__root___fBpte",
    Qm = "NoTicketModal-module__close___4F5ZV",
    Wm = "NoTicketModal-module__icon___DDSzJ",
    zm = "NoTicketModal-module__title___b6yDj",
    Hm = "NoTicketModal-module__text___OXWcM",
    Gm = "NoTicketModal-module__button___rnRu-",
    Fr = {
        root: Um,
        close: Qm,
        icon: Wm,
        title: zm,
        text: Hm,
        button: Gm
    },
    Za = () => {
        const t = () => {
                _.modal.closeLastModal();
            },
            {
                t: e
            } = Z();
        return /* @__PURE__ */ o("div", {
            className: Fr.root,
            children: [
                /* @__PURE__ */
                o("button", {
                    className: Fr.close,
                    type: "button",
                    onClick: t,
                    children: /* @__PURE__ */ o(wt, {})
                }),
                /* @__PURE__ */
                o("div", {
                    className: Fr.icon,
                    children: /* @__PURE__ */ o(el, {})
                }),
                /* @__PURE__ */
                o("h3", {
                    className: Fr.title,
                    children: e("no_ticket_modal.ticket_was_sold_out")
                }),
                /* @__PURE__ */
                o("p", {
                    className: Fr.text,
                    children: e("no_ticket_modal.look_for_another_ticket")
                }),
                /* @__PURE__ */
                o(Ze, {
                    className: Fr.button,
                    onClick: t,
                    children: e("no_ticket_modal.find_another_ticket")
                })
            ]
        });
    },
    Zm = "StrictFiltersModal-module__root___pkiTk",
    Km = "StrictFiltersModal-module__icon___S6LlP",
    Ym = "StrictFiltersModal-module__title___qWkhf",
    Jm = "StrictFiltersModal-module__content___RcDMu",
    Xm = "StrictFiltersModal-module__description___81ciW",
    ev = "StrictFiltersModal-module__button___ekPAs",
    Ar = {
        root: Zm,
        icon: Km,
        title: Ym,
        content: Jm,
        description: Xm,
        button: ev
    },
    tv = ({
        totalTicketsCount: t,
        onWeakenFilters: e
    }) => {
        const {
            t: r,
            i18n: n
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Ar.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: Ar.icon,
                    children: /* @__PURE__ */ o(ki, {})
                }),
                /* @__PURE__ */
                o("h1", {
                    className: Ar.title,
                    children: r("strictfiltersmodal.filters_are_too_strict")
                }),
                /* @__PURE__ */
                o("div", {
                    className: Ar.content,
                    children: /* @__PURE__ */ o("p", {
                        className: Ar.description,
                        children: r("strictfiltersmodal.we_found_tickets_but_none_them_meet_the", {
                            totalTicketsCount: new Intl.NumberFormat(n.language).format(
                                t
                            )
                        })
                    })
                }),
                /* @__PURE__ */
                o(Ze, {
                    className: Ar.button,
                    onClick: e,
                    children: r("strictfiltersmodal.adjust_the_filters")
                })
            ]
        });
    },
    nl = (t, e, r) => ({
        ...t,
        marketing_carrier_designator: e,
        operating_carrier_designator: r
    }),
    il = (t, e) => {
        const r = {
            id: t.id,
            proposals: [],
            segments: [],
            badges: t.badges,
            signature: t.signature,
            position: t.position,
            isLast: e.isLast
        };
        return r.proposals = t.proposals.map(
            (n) => (n.agent = e.agents[n.agent_id], n)
        ), t.segments.forEach((n) => {
            const i = {
                flights: [],
                transfers: n.transfers,
                airports: {},
                cities: {},
                airlines: {}
            };
            n.flights.forEach((a) => {
                const s = e.flight_legs[a],
                    l = t.proposals[0].flight_terms[a].marketing_carrier_designator,
                    c = s.operating_carrier_designator,
                    u = nl(
                        s,
                        l,
                        c
                    );
                u.id = a, i.airlines[u.marketing_carrier_designator.carrier] = e.airlines[u.marketing_carrier_designator.carrier], i.airlines[u.operating_carrier_designator.carrier] = e.airlines[u.operating_carrier_designator.carrier], i.flights.push(u);
            }), i.flights.forEach((a) => {
                i.airports[a.origin] = e.places.airports[a.origin], i.airports[a.destination] = e.places.airports[a.destination], a.technical_stops.forEach(
                    (s) => i.airports[s.airport_code] = e.places.airports[s.airport_code]
                );
            }), Object.values(i.airports).forEach((a) => {
                a != null && a.city_code && (i.cities[a.city_code] = e.places.cities[a.city_code]);
            }), r.segments.push(i);
        }), r;
    },
    al = function(t, e) {
        if (!t || !e) return null;
        const r = e.tickets.find((n) => n.id === t);
        return r ? il(r, e) : null;
    },
    rv = function(t, e) {
        var r, n, i;
        if (t && e) {
            const a = {
                id: t.id,
                price: {
                    value: t.proposals[0].price.value,
                    code: t.proposals[0].price.currency_code
                },
                airlineList: [],
                airlineTickets: {
                    departure: [],
                    arrival: []
                },
                flights: {
                    departure: t.segments[0].flights,
                    arrival: ((r = t.segments[1]) == null ? void 0 : r.flights) || []
                },
                flight_legs: {
                    departure: [],
                    arrival: []
                },
                airports: {
                    departure: [],
                    arrival: []
                },
                cities: {
                    departure: [],
                    arrival: []
                },
                segments: [],
                seats_available: null,
                badges: null,
                transfers: {
                    departure: null,
                    arrival: null
                },
                proposals: t.proposals,
                tags: {}
            };
            return t.proposals && t.proposals.length > 0 && t.proposals[0].flight_terms && Object.entries(t.proposals[0].flight_terms).forEach((l) => {
                var c;
                (c = l == null ? void 0 : l[1]) != null && c.seats_available && (a.seats_available = l[1].seats_available), a.airlineList.push(
                    e == null ? void 0 : e.airlines[l == null ? void 0 : l[1].marketing_carrier_designator.carrier]
                );
            }), a.flights.departure.forEach(
                (s) => a.flight_legs.departure.push(e.flight_legs[s])
            ), a.flights.arrival.forEach(
                (s) => a.flight_legs.arrival.push(e.flight_legs[s])
            ), a.flight_legs.departure.forEach((s) => {
                a.airports.departure.push(e.places.airports[s.origin]), a.airports.departure.push(e.places.airports[s.destination]);
            }), a.flight_legs.arrival.forEach((s) => {
                a.airports.arrival.push(e.places.airports[s.origin]), a.airports.arrival.push(e.places.airports[s.destination]);
            }), a.flight_legs.departure.forEach((s) => {
                a.airlineTickets.departure.push(
                    e.airlines[s.operating_carrier_designator.carrier]
                );
            }), a.flight_legs.arrival.forEach((s) => {
                a.airlineTickets.arrival.push(
                    e.airlines[s.operating_carrier_designator.carrier]
                );
            }), a.airports.departure.forEach((s) => {
                s != null && s.city_code && a.cities.departure.push(e.places.cities[s.city_code]);
            }), a.airports.arrival.forEach((s) => {
                s != null && s.city_code && a.cities.arrival.push(e.places.cities[s.city_code]);
            }), t.segments.forEach((s) => {
                const l = {
                    flights: [],
                    transfers: s.transfers,
                    airports: {},
                    cities: {},
                    airlines: {}
                };
                s.flights.forEach((c) => {
                    const u = e.flight_legs[c],
                        h = t.proposals[0].flight_terms[c].marketing_carrier_designator,
                        d = u.operating_carrier_designator,
                        f = nl(
                            u,
                            h,
                            d
                        );
                    l.airlines[f.marketing_carrier_designator.carrier] = e.airlines[f.marketing_carrier_designator.carrier], l.airlines[f.operating_carrier_designator.carrier] = e.airlines[f.operating_carrier_designator.carrier], l.flights.push(f);
                }), l.flights.forEach((c) => {
                    l.airports[c.origin] = e.places.airports[c.origin], l.airports[c.destination] = e.places.airports[c.destination], c.technical_stops.forEach(
                        (u) => l.airports[u.airport_code] = e.places.airports[u.airport_code]
                    );
                }), Object.values(l.airports).forEach((c) => {
                    c != null && c.city_code && (l.cities[c.city_code] = e.places.cities[c.city_code]);
                }), a.segments.push(l);
            }), a.badges = t.badges ? t.badges[0] : null, a.transfers.departure = (n = t.segments[0]) == null ? void 0 : n.transfers, a.transfers.arrival = (i = t.segments[1]) == null ? void 0 : i.transfers, a.tags = Object.fromEntries(t.tags.map((s) => [s, !0])), a;
        }
    },
    Ka = () => Math.floor(Date.now() / 1e3),
    ol = () => {
        const t = Ka();
        To(In.FetchTime, t, sessionStorage);
        const e = t + 15 * 60;
        To(
            In.RefreshTime,
            e,
            sessionStorage
        );
    },
    jo = (t, e = In.RefreshTime) => {
        const r = Ka(),
            n = jc(e, sessionStorage),
            i = n && r >= parseInt(n);
        return t(!!i);
    },
    nv = (t) => {
        let e = 0,
            r;
        const n = () => {
            t(e), e += 0.5, e === 100 && clearTimeout(r), r = setTimeout(n, 500);
        };
        return n(), () => {
            clearTimeout(r);
        };
    },
    iv = 90,
    av = () => {
        const [t, e] = Be(!1), r = q(t), n = q(0), i = (l) => {
            n.value = Math.min(n.value + l, iv);
        }, a = () => {
            n.value = 0, nv(i);
        }, s = (l) => {
            e(l), r.value = l;
        };
        return ee(() => {
            jo(e, In.RefreshTime);
            const l = setInterval(() => {
                jo(e, In.RefreshTime);
            }, 3e4);
            return () => clearInterval(l);
        }, []), ee(() => {
            r.value = t;
        }, [t]), {
            progress: n.value,
            resetTimer: a,
            showRefreshButton: t,
            updateShowRefreshButton: s
        };
    },
    ov = (t) => t && typeof t == "object" ? Object.keys(t).length > 0 : !!t,
    tt = (t) => ov(t) ? t : void 0,
    Vo = (t) => (t == null ? void 0 : t.min) === "00:00" && (t == null ? void 0 : t.max) === "24:00",
    sv = (t) => {
        var n;
        const e = ((n = _.search.params) == null ? void 0 : n.directions.length) || 1;
        let r = Object.entries(t.segments).reduce(
            (i, [a, s]) => {
                var l, c, u, h;
                return {
                    [a]: {
                        departure_time: Vo((l = s == null ? void 0 : s.departureTime) == null ? void 0 : l[0]) ? void 0 : s.departureTime,
                        arrival_time: Vo((c = s == null ? void 0 : s.arrivalTime) == null ? void 0 : c[0]) ? void 0 : s.arrivalTime,
                        arrival_date: tt(s == null ? void 0 : s.arrivalDate),
                        trip_duration: t.travelTime == null ? void 0 : [{
                            min: 0,
                            max: t.travelTime
                        }],
                        airports_departure: ((u = s == null ? void 0 : s.directionAirports) == null ? void 0 : u.length) > 0 ? s.directionAirports : void 0,
                        airports_arrival: ((h = s == null ? void 0 : s.airportsArrival) == null ? void 0 : h.length) > 0 ? s.airportsArrival : void 0
                    },
                    ...i
                };
            }, {}
        );
        return e && Object.keys(r).length < e && t.travelTime && (r = Array.from({
            length: e
        }).reduce(
            (a, s, l) => ({
                ...typeof a == "object" && a !== null ? a : {},
                [l]: (r == null ? void 0 : r[l]) || {
                    trip_duration: [{
                        min: 0,
                        max: t.travelTime
                    }]
                }
            }), {}
        )), {
            transfers_without_airport_change: tt(t.isNoAirportChanges),
            without_night_transfers: tt(t.isNoOvernightLayovers),
            transfers_count: tt(t.layoversCounts),
            agents: tt(t.agents),
            airlines: tt(t.airlines),
            alliances: tt(t.alliances),
            transfers_airports: tt(t.connectingAirports),
            baggage: tt(t.baggage),
            transfers_without_visa: tt(t.isNoLayoversWithVisa),
            with_same_departure_arrival_airport: tt(
                t.sameAirportsDepartureAndArrival
            ),
            transfers_without_virtual_interline: tt(t.isNoRepeatCheckIn),
            without_lowcosts: tt(t.isNoLowcost),
            price: t.priceMin && t.priceMax ? [{
                min: t.priceMin,
                max: t.priceMax
            }] : void 0,
            transfers_duration: !(t.layoverDurationMin === 0 && t.layoverDurationMax === 24 * 60) && t.layoverDurationMin >= 0 && t.layoverDurationMax >= 0 ? [{
                min: t.layoverDurationMin,
                max: t.layoverDurationMax
            }] : void 0,
            segments: tt(r)
        };
    },
    lv = ({
        onTicketsRefetch: t
    }) => {
        var b, C, F, x, k, D, S, P;
        const e = q(!1),
            r = q(!1),
            n = q(0),
            {
                i18n: i
            } = Z(),
            a = [
                _.search.requestRes,
                i.language,
                _.currency.currentCurrency.code
            ];
        ee(() => {
            r.value = !1;
        }, [JSON.stringify(a)]);
        const s = q((b = _.search.requestRes) == null ? void 0 : b.search_id),
            l = sv(_.filters.values),
            {
                data: c,
                resetQuery: u
            } = Vc({
                enabled: !!((C = _.search.requestRes) != null && C.search_id) && (!r.value || s.value !== ((F = _.search.requestRes) == null ? void 0 : F.search_id)),
                key: [
                    n.value,
                    (x = _.search.requestRes) == null ? void 0 : x.search_id,
                    (k = _.search.requestRes) == null ? void 0 : k.results_url,
                    JSON.stringify(_.filters.values)
                ],
                queryFn: () => {
                    var L, N, E, O, U;
                    return za.getSearchResults({
                        resultUrl: ((L = _.search.requestRes) == null ? void 0 : L.results_url) || "",
                        searchId: ((N = _.search.requestRes) == null ? void 0 : N.search_id) || "",
                        filters: l,
                        order: _.filters.values.order,
                        ...((E = _.search.params) == null ? void 0 : E.ticketId) && {
                            highlighted_ticket: (O = _.search.params) == null ? void 0 : O.ticketId
                        },
                        marker: _.base.marker || "",
                        searchByAirport: (U = _.search.requestRes) == null ? void 0 : U.searchByAirport
                    });
                },
                onRefetch: t,
                onComplete: (L) => {
                    const N = qc(),
                        E = Ha();
                    if (!E) return;
                    const O = (E == null ? void 0 : E.flightSearch) || "";
                    if (!O) return;
                    const U = N.find((W) => W.key === O);
                    U && (U.price = L.cheapest_ticket.proposals[0].price, Uc(N));
                }
            });
        ee(() => {
            u(), Qc(() => {
                r.value = !1, n.value = 0;
            });
        }, [JSON.stringify(_.search.requestRes)]), ee(() => {
            !r.value && _.search.isLoadingRequestRes && (e.value = !0), r.value && (e.value = !1);
        }, [r.value, _.search.isLoadingRequestRes]), ee(() => {
            r.value = !1, n.value = 0;
        }, [(D = _.search.requestRes) == null ? void 0 : D.results_url]);
        const h = (L) => {
                let N = 1 / 0;
                return L.forEach((E) => {
                    const O = E.proposals.find(
                            (W) => {
                                var ie, $;
                                return !(($ = (ie = W.minimum_fare) == null ? void 0 : ie.baggage) != null && $.count);
                            }
                        ),
                        U = E.proposals.find(
                            (W) => {
                                var ie, $;
                                return ($ = (ie = W.minimum_fare) == null ? void 0 : ie.baggage) == null ? void 0 : $.count;
                            }
                        );
                    if (O && U) {
                        const W = U.price.value - O.price.value;
                        W > 0 && W < N && (N = W);
                    }
                }), N === 1 / 0 ? void 0 : Math.ceil(N);
            },
            [d, f] = Be([]);
        ee(() => {
            var L, N, E, O;
            if (!(!c || !c.searchId || d.includes(c.searchId)) && (r.value = !!(c != null && c.isLast), r.value)) {
                const U = h(c.tickets);
                Wc({
                    ticket_count: c.meta.total_tickets_count,
                    direct_ticket_count: c.meta.direct_tickets_count,
                    min_price: (N = (L = c == null ? void 0 : c.cheapest_ticket) == null ? void 0 : L.proposals[0]) == null ? void 0 : N.price.value,
                    currency: (O = (E = c == null ? void 0 : c.cheapest_ticket) == null ? void 0 : E.proposals[0]) == null ? void 0 : O.price.currency_code,
                    min_price_baggage: U
                }), f([...d, c.searchId]);
            }
        }, [c]);
        const p = zc(
            ua(() => {
                n.value++;
            }, 3e3), []
        );
        ee(() => {
            var L;
            s.value = c == null ? void 0 : c.searchId, !(!c || c != null && c.isLast && c.searchId === ((L = _.search.requestRes) == null ? void 0 : L.search_id)) && p();
        }, [c]);
        const m = ua(
            Hc,
            100
        );
        ee(() => {
            r.value = !1, _.filters.isUserInteraction && m();
        }, [JSON.stringify(_.filters.values)]);
        const y = () => {
                r.value = !1, n.value = 0;
            },
            v = (L, ...N) => {
                const E = L;
                return N.forEach((O) => O(E)), E;
            },
            g = (L) => {
                var E, O;
                const N = L;
                if (N != null && !(Array.isArray(N) && N.length <= 0))
                    try {
                        ((E = N.tickets) == null ? void 0 : E.length) <= 0 && N.soft_tickets && (N.tickets = (O = N.soft_tickets) == null ? void 0 : O.tickets);
                    } catch (U) {
                        console.log(U);
                    }
            };
        return {
            ticketsRes: _.search.isLoadingRequestRes ? void 0 : v(c, (L) => g(L)),
            isLoading: e.value,
            refetchTickets: y,
            appliedFilters: l,
            resultUrl: (S = _.search.requestRes) == null ? void 0 : S.results_url,
            searchId: (P = _.search.requestRes) == null ? void 0 : P.search_id,
            isDone: r.value
        };
    },
    yo = class yo {};
yo.getTicket = async ({
    datacenter: e,
    searchId: r,
    locale: n,
    directFlightGroupKey: i,
    signature: a,
    filters: s
}) => (await fetch(
    `https://tickets-api.${e}.aviasales.ru/blet/wl/query`, {
        method: "POST",
        body: JSON.stringify({
            operationName: null,
            query: "query GetTicket($searchId: String! $locale: Language! $market: String $filters: FiltersStateInput $signature: String! $directFlightGroupKey: String $withDirectSchedule: Boolean!) { search(searchId: $searchId, locale: $locale, market: $market, filters: $filters) { ticket(signature: $signature directFlightGroupKey: $directFlightGroupKey) { directFlightsSchedule @include(if: $withDirectSchedule) { departures { datetime priceDiff { currencyCode value } signature isAvailable isCurrent } returns { datetime priceDiff { currencyCode value } signature isAvailable isCurrent } } signature groupCarriers } } }",
            variables: {
                searchId: r,
                locale: n,
                market: "RU",
                signature: a,
                filters: s,
                directFlightGroupKey: i,
                withDirectSchedule: !0
            }
        }),
        headers: {
            "Content-Type": "application/json"
        }
    }
)).json();
let ma = yo;
const cv = (t) => t && typeof t == "object" ? Object.keys(t).length > 0 : !!t,
    rt = (t) => cv(t) ? t : void 0,
    uv = (t) => ({
        transfers_without_airport_change: rt(t.isNoAirportChanges),
        without_night_transfers: rt(t.isNoOvernightLayovers),
        transfers_count: rt(t.layoversCounts),
        agents: rt(t.agents),
        airlines: rt(t.airlines),
        alliances: rt(t.alliances),
        transfers_airports: rt(t.connectingAirports),
        baggage: rt(t.baggage),
        transfers_without_visa: rt(t.isNoLayoversWithVisa),
        with_same_departure_arrival_airport: rt(
            t.sameAirportsDepartureAndArrival
        ),
        transfers_without_virtual_interline: rt(t.isNoRepeatCheckIn),
        without_lowcosts: rt(t.isNoLowcost),
        price: t.priceMin && t.priceMax ? [{
            min: t.priceMin,
            max: t.priceMax
        }] : void 0,
        transfers_duration: !(t.layoverDurationMin === 0 && t.layoverDurationMax === 24 * 60) && t.layoverDurationMin >= 0 && t.layoverDurationMax >= 0 ? [{
            min: t.layoverDurationMin,
            max: t.layoverDurationMax
        }] : void 0,
        segments: rt(
            Object.entries(t.segments).reduce(
                (e, [r, n]) => {
                    var i, a, s, l, c, u, h, d;
                    return {
                        [r]: {
                            departure_time: ((a = (i = n == null ? void 0 : n.departureTime) == null ? void 0 : i[0]) == null ? void 0 : a.min) === "00:00" && ((l = (s = n == null ? void 0 : n.departureTime) == null ? void 0 : s[0]) == null ? void 0 : l.max) === "24:00" ? void 0 : n.departureTime,
                            arrival_time: ((u = (c = n == null ? void 0 : n.arrivalTime) == null ? void 0 : c[0]) == null ? void 0 : u.min) === "00:00" && ((d = (h = n == null ? void 0 : n.arrivalTime) == null ? void 0 : h[0]) == null ? void 0 : d.max) === "24:00" ? void 0 : n.arrivalTime,
                            arrival_date: rt(n == null ? void 0 : n.arrivalDate)
                        },
                        ...e
                    };
                }, {}
            )
        )
    }),
    dv = "DirectFlights-module__root___IuvBA",
    hv = "DirectFlights-module__allFlights___BU9w6",
    fv = "DirectFlights-module__title___ca12T",
    pv = "DirectFlights-module__list___ZM4aW",
    _v = "DirectFlights-module__moreBox___-FRtI",
    gv = "DirectFlights-module__more___A4Sad",
    _r = {
        root: dv,
        allFlights: hv,
        title: fv,
        list: pv,
        moreBox: _v,
        more: gv
    },
    mv = (t, e) => /* @__PURE__ */ w("svg", {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M5.92891 14C6.18768 14 6.39336 13.9068 6.57251 13.7338L11.6616 8.74875C11.8872 8.52246 11.9934 8.28952 12 8.00333C12 7.71714 11.8938 7.47754 11.6616 7.2579L6.57251 2.26622C6.39336 2.09318 6.18104 2 5.92891 2C5.41137 2 5 2.41265 5 2.92512C5 3.17804 5.10616 3.41764 5.29194 3.60399L9.80379 8.00333L5.29194 12.396C5.10616 12.5824 5 12.822 5 13.0749C5 13.5874 5.41137 14 5.92891 14Z",
        fill: "currentColor"
    })),
    vv = me(mv),
    yv = "DirectFlightsItem-module__root___v4-G-",
    bv = "DirectFlightsItem-module__head___NUv8Q",
    Cv = "DirectFlightsItem-module__logo___4V-KF",
    wv = "DirectFlightsItem-module__box___BZv8C",
    Tv = "DirectFlightsItem-module__airline___ns36G",
    kv = "DirectFlightsItem-module__price___U-UB-",
    Nv = "DirectFlightsItem-module__airlinePicture___myOs8",
    xv = "DirectFlightsItem-module__body___ce88u",
    Fv = "DirectFlightsItem-module__dates___had6v",
    Av = "DirectFlightsItem-module__date___qqZla",
    Ev = "DirectFlightsItem-module__times___GXhg3",
    Mv = "DirectFlightsItem-module__tableBox___SfXPr",
    Sv = "DirectFlightsItem-module__table___z9kbJ",
    Iv = "DirectFlightsItem-module__tableRow___Qihyx",
    Dv = "DirectFlightsItem-module__tableCell___Ir8bv",
    Ov = "DirectFlightsItem-module__scroller___7zKWm",
    Lv = "DirectFlightsItem-module__prev___xD1CU",
    Rv = "DirectFlightsItem-module__next___1jDOB",
    Pv = "DirectFlightsItem-module__show___q9vko",
    Bv = "DirectFlightsItem-module__message___kpiKs",
    $v = "DirectFlightsItem-module__airlineImage___4IPTX",
    jv = "DirectFlightsItem-module__more___pHNK4",
    we = {
        root: yv,
        head: bv,
        logo: Cv,
        box: wv,
        airline: Tv,
        price: kv,
        airlinePicture: Nv,
        body: xv,
        dates: Fv,
        date: Av,
        times: Ev,
        tableBox: Mv,
        table: Sv,
        tableRow: Iv,
        tableCell: Dv,
        scroller: Ov,
        prev: Lv,
        next: Rv,
        show: Pv,
        message: Bv,
        airlineImage: $v,
        more: jv
    },
    Vv = ({
        directFlight: t,
        onClick: e
    }) => {
        var N, E, O, U, W, ie, $, xe, z, ae, Te, ve, Ee, R, M, H, Y, X;
        const {
            i18n: r
        } = Z(), {
            priceFormatter: n
        } = Je(), {
            timeFormatter: i
        } = Ti(), a = Hr(r.language), {
            formatShortDate: s
        } = vi(), l = St(null), c = St(null), u = q(!1), h = q(!1), d = q(!1), f = r.dir(r.language) === "rtl", p = (O = (E = (N = t.flight) == null ? void 0 : N.schedule) == null ? void 0 : E.departure) != null && O.length ? (W = (U = t.flight) == null ? void 0 : U.schedule) == null ? void 0 : W.departure[0].datetime : null, m = (xe = ($ = (ie = t.flight) == null ? void 0 : ie.schedule) == null ? void 0 : $.returns) != null && xe.length ? (ae = (z = t.flight) == null ? void 0 : z.schedule) == null ? void 0 : ae.returns[0].datetime : null, y = t.flight.airlines.map(
            (A) => {
                var j;
                return t.airlinesList[A] == null ? `[not-found - ${A}]` : (j = t.airlinesList[A].name[_e()]) == null ? void 0 : j.default;
            }
        ).join(", "), v = () => {
            if (!l.current) return;
            const {
                scrollLeft: A,
                scrollWidth: j,
                clientWidth: te
            } = l.current;
            f ? (h.value = A < 0, d.value = A > -(j - te)) : (h.value = A > 0, d.value = A < j - te);
        }, g = () => {
            l.current && (u.value = l.current.scrollWidth > l.current.clientWidth, v());
        }, b = () => {
            l.current && (l.current.scrollLeft = f ? l.current.scrollWidth : 0, v());
        }, C = (A) => {
            if (l.current && c.current) {
                const j = c.current.getBoundingClientRect(),
                    te = A.clientX - j.left,
                    he = j.width,
                    ye = te / he,
                    Fe = l.current.scrollWidth - l.current.clientWidth;
                f ? l.current.scrollLeft = -(Fe * ye) : l.current.scrollLeft = Fe * ye, v();
            }
        }, F = q(null), x = q(0), k = (A) => {
            F.value = A.touches[0].clientX;
        }, D = (A) => {
            if (F.value !== null && l.current) {
                const j = A.touches[0].clientX - F.value;
                f ? l.current.scrollLeft += j : l.current.scrollLeft -= j, F.value = A.touches[0].clientX, v();
            }
        }, S = () => {
            F.value = null, x.value = 0;
        };
        ee(() => {
            g();
        }, [t]), ee(() => (g(), window.addEventListener("resize", g), () => {
            window.removeEventListener("resize", g);
        }), []);
        const P = t.flight.group_key,
            L = (A) => t.airlinesList[A] == null ? "[not-iata-img]" : t.airlinesList[A].iata;
        return /* @__PURE__ */ o("div", {
            className: we.root,
            onClick: e,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: we.head,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: B(we.logo),
                            children: [
                                t.flight.airlines.slice(0, t.flight.airlines.length > 3 ? 2 : void 0).map((A, j) => /* @__PURE__ */ o("picture", {
                                    className: we.airlinePicture,
                                    children: [
                                        /* @__PURE__ */
                                        o(
                                            "source", {
                                                src: `https://pics.avs.io/al_square/48/48/${L(A)}.webp`
                                            }
                                        ),
                                        /* @__PURE__ */
                                        o(
                                            "img", {
                                                className: we.airlineImage,
                                                src: `https://pics.avs.io/al_square/48/48/${L(A)}.png`,
                                                alt: ""
                                            }
                                        )
                                    ]
                                }, j)),
                                t.flight.airlines.length > 3 && /* @__PURE__ */ o("span", {
                                    className: we.more,
                                    children: [
                                        "+",
                                        t.flight.airlines.length - 2
                                    ]
                                })
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: we.box,
                            children: [
                                /* @__PURE__ */
                                o("div", {
                                    className: we.airline,
                                    children: y
                                }),
                                /* @__PURE__ */
                                o("span", {
                                    className: we.price,
                                    tabIndex: 0,
                                    children: [
                                        n.format(
                                            (Te = t.flight.cheapest_ticket) == null ? void 0 : Te.proposals[0].price.value
                                        ),
                                        /* @__PURE__ */
                                        o(vv, {})
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                P && /* @__PURE__ */ o("div", {
                    className: we.body,
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: we.dates,
                            children: p && m && /* @__PURE__ */ o(Ie, {
                                children: [
                                    /* @__PURE__ */
                                    o("span", {
                                        className: we.date,
                                        children: s(p, a)
                                    }),
                                    /* @__PURE__ */
                                    o("span", {
                                        className: we.date,
                                        children: s(m, a)
                                    })
                                ]
                            })
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: we.times,
                            children: [
                                /* @__PURE__ */
                                o(
                                    "div", {
                                        className: we.tableBox,
                                        ref: l,
                                        onTouchStart: k,
                                        onTouchMove: D,
                                        onTouchEnd: S,
                                        children: [
                                            /* @__PURE__ */
                                            o(
                                                "span", {
                                                    className: B(we.prev, {
                                                        [we.show]: h.value
                                                    })
                                                }
                                            ),
                                            /* @__PURE__ */
                                            o("table", {
                                                className: we.table,
                                                children: /* @__PURE__ */ o("tbody", {
                                                    className: we.tableBody,
                                                    children: [
                                                        ((R = (Ee = (ve = t.flight) == null ? void 0 : ve.schedule) == null ? void 0 : Ee.departure) == null ? void 0 : R.length) && /* @__PURE__ */ o("tr", {
                                                            className: we.tableRow,
                                                            children: t.flight.schedule.departure.map(
                                                                (A) => /* @__PURE__ */ o(
                                                                    "td", {
                                                                        className: we.tableCell,
                                                                        children: i.format(A.datetime)
                                                                    },
                                                                    A.datetime
                                                                )
                                                            )
                                                        }),
                                                        ((Y = (H = (M = t.flight) == null ? void 0 : M.schedule) == null ? void 0 : H.returns) == null ? void 0 : Y.length) && /* @__PURE__ */ o("tr", {
                                                            className: we.tableRow,
                                                            children: t.flight.schedule.returns.map((A) => /* @__PURE__ */ o(
                                                                "td", {
                                                                    className: we.tableCell,
                                                                    children: i.format(A.datetime)
                                                                },
                                                                A.datetime
                                                            ))
                                                        })
                                                    ]
                                                })
                                            }),
                                            /* @__PURE__ */
                                            o(
                                                "span", {
                                                    className: B(we.next, {
                                                        [we.show]: d.value
                                                    })
                                                }
                                            )
                                        ]
                                    }
                                ),
                                u.value && /* @__PURE__ */ o(
                                    "div", {
                                        className: we.scroller,
                                        ref: c,
                                        onMouseMove: C,
                                        onMouseLeave: b
                                    }
                                )
                            ]
                        })
                    ]
                }), !P && /* @__PURE__ */ o("span", {
                    className: we.message,
                    children: (X = t.flight) == null ? void 0 : X.exception_message
                })
            ]
        });
    },
    ei = 2,
    qv = ({
        flights: t,
        ticketsRes: e,
        updateTickets: r,
        isStale: n,
        openUpdateModal: i
    }) => {
        var ae, Te, ve, Ee, R;
        const {
            t: a,
            i18n: s
        } = Z(), l = q(a("hotel_page.advantages.unfold")), c = q(!1), u = c.value ? t : t.slice(0, ei), h = () => {
            c.value = !c.value, l.value = c.value ? a("hotel_page.advantages.fold") : a("hotel_page.advantages.unfold");
        }, d = q(""), f = q(""), p = q(!1);
        ee(() => {
            p.value = !!n;
        }, [n]);
        const m = q(null),
            y = q(null),
            v = q(!1),
            g = q([]),
            b = q(null),
            C = q([]),
            F = ((Te = (ae = _.search.requestRes) == null ? void 0 : ae.results_url.split("tickets-api.")[1]) == null ? void 0 : Te.split(".")[0]) || "",
            x = (M) => {
                y.value = M;
            },
            k = q(!1),
            D = q(!1),
            S = q(null),
            P = async (M, H = {}) => {
                var Y, X, A, j, te, he, ye, Fe;
                if (!(!d.value || !f.value || !F || !((Y = _.search.requestRes) != null && Y.search_id) || !s.language) && (M && (D.value = !0), !!((X = _.search.requestRes) != null && X.search_id)))
                    try {
                        const V = await ma.getTicket({
                            datacenter: F,
                            searchId: _.search.requestRes.search_id,
                            locale: s.language,
                            directFlightGroupKey: f.value,
                            signature: d.value,
                            filters: H
                        });
                        C.value = (te = (j = (A = V == null ? void 0 : V.data) == null ? void 0 : A.search) == null ? void 0 : j.ticket) == null ? void 0 : te.groupCarriers, D.value = !1, b.value = (Fe = (ye = (he = V == null ? void 0 : V.data) == null ? void 0 : he.search) == null ? void 0 : ye.ticket) == null ? void 0 : Fe.directFlightsSchedule;
                    } catch (V) {
                        console.error(V);
                    }
            },
            L = async () => {
                var H, Y, X;
                if (!((H = _.search.requestRes) != null && H.search_id) || !((Y = _.search.requestRes) != null && Y.results_url)) return;
                const M = uv(_.filters.values);
                (X = M == null ? void 0 : M.airlines) != null && X.length ? M.airlines.includes(f.value) || M.airlines.push(f.value) : M.airlines = C.value;
                try {
                    k.value = !0;
                    const A = await za.getSearchResults({
                        resultUrl: _.search.requestRes.results_url,
                        searchId: _.search.requestRes.search_id,
                        order: _.filters.values.order,
                        filters: M,
                        required_tickets: [d.value],
                        marker: _.base.marker || "",
                        searchByAirport: _.search.requestRes.searchByAirport
                    });
                    k.value = !1, m.value = al(
                        d.value,
                        A
                    ), E();
                } catch (A) {
                    console.error(A);
                }
            },
            N = () => {
                if (v.value) {
                    const M = g.value.find(
                        (H) => {
                            var Y, X;
                            return (X = (Y = H.options) == null ? void 0 : Y.baggage) == null ? void 0 : X.count;
                        }
                    );
                    y.value = M || g.value[0];
                } else {
                    const M = g.value.find(
                        (H) => {
                            var Y, X;
                            return !((X = (Y = H.options) == null ? void 0 : Y.baggage) != null && X.count);
                        }
                    );
                    y.value = M || g.value[0];
                }
            },
            E = () => {
                var M;
                g.value = _a(
                    a,
                    ((M = m.value) == null ? void 0 : M.proposals) || []
                ), N();
            },
            O = async (M) => {
                var Y, X, A;
                S.value = M, d.value = M.signature;
                const H = (A = (X = (Y = y.value) == null ? void 0 : Y.options) == null ? void 0 : X.baggage) != null && A.count ? {
                    baggage: ["full_baggage"]
                } : {};
                P(!1, H), L();
            },
            W = ua(async (M) => {
                v.value = M, ie.value ? (P(!1, M ? {
                    baggage: ["full_baggage"]
                } : {}), L()) : N();
            }, 300),
            ie = q(!1),
            $ = async (M) => {
                var H, Y, X, A, j, te, he, ye, Fe, V, ue, Ke, Pe, it;
                e && (m.value = il(
                    M.flight.cheapest_ticket,
                    e
                ), y.value = kn(
                    a,
                    M.flight.cheapest_ticket.proposals[0],
                    0,
                    (A = (X = (Y = (H = M.flight.cheapest_ticket) == null ? void 0 : H.proposals[0]) == null ? void 0 : Y.minimum_fare) == null ? void 0 : X.baggage) != null && A.count ? a("ticket.baggage.cheap_fare_included") : a("ticket.baggage.cheap_fare")
                ), g.value = _a(
                    a,
                    M.flight.cheapest_ticket.proposals
                ), v.value = !!((ye = (he = (te = (j = M.flight.cheapest_ticket) == null ? void 0 : j.proposals[0]) == null ? void 0 : te.minimum_fare) == null ? void 0 : he.baggage) != null && ye.count), ((ue = (V = (Fe = M.flight) == null ? void 0 : Fe.schedule) == null ? void 0 : V.departure) == null ? void 0 : ue.length) !== 1 && M.flight.group_key ? (d.value = (Pe = (Ke = M.flight) == null ? void 0 : Ke.cheapest_ticket) == null ? void 0 : Pe.signature, f.value = (it = M == null ? void 0 : M.flight) == null ? void 0 : it.group_key, P(!0), ie.value = !0) : (ie.value = !1, b.value = null), z());
            },
            xe = q(
                (R = (Ee = (ve = _.search) == null ? void 0 : ve.params) == null ? void 0 : Ee.ticketId) == null ? void 0 : R.includes("direct")
            );
        ee(() => {
            if (!xe.value) return;
            const M = t.find((H) => {
                var Y, X;
                return H.flight.cheapest_ticket.id === ((X = (Y = _.search) == null ? void 0 : Y.params) == null ? void 0 : X.ticketId);
            });
            M ? ($(M), xe.value = !1) : e != null && e.isLast && (_.modal.openModal({
                content: /* @__PURE__ */ o(Za, {})
            }), xe.value = !1);
        }, [t, e]);
        const z = async () => {
            _.modal.openModal({
                content: /* @__PURE__ */ o(
                    ga, {
                        ticket: m,
                        isLegacyResults: p,
                        onUpdateTickets: r,
                        currentFare: y,
                        onChangeFare: x,
                        fareOptions: g,
                        onToggleBaggage: W,
                        directFlightSchedule: b,
                        onClickScheduleItem: (M) => {
                            O(M);
                        },
                        isLoadingPrices: k,
                        isDirectFlight: ie,
                        isStartLoading: D
                    }
                ),
                variant: "fullHeight"
            });
        };
        return /* @__PURE__ */ o(
            "div", {
                className: B(_r.root, {
                    [_r.allFlights]: t.length > ei
                }),
                children: [
                    /* @__PURE__ */
                    o("h2", {
                        className: _r.title,
                        children: a("directflights.direct_flights")
                    }),
                    /* @__PURE__ */
                    o(
                        "div", {
                            className: B(_r.list, {
                                [_r.allList]: t.length > ei
                            }),
                            children: u.map((M, H) => {
                                var Y, X, A, j;
                                return /* @__PURE__ */ o(
                                    Vv, {
                                        directFlight: M,
                                        onClick: n ? i : () => $(M)
                                    },
                                    (X = (Y = M.flight) == null ? void 0 : Y.cheapest_ticket) != null && X.id ? `${(j = (A = M.flight) == null ? void 0 : A.cheapest_ticket) == null ? void 0 : j.id}-${H}` : H
                                );
                            })
                        }
                    ),
                    t.length > ei && /* @__PURE__ */ o("div", {
                        className: _r.moreBox,
                        children: /* @__PURE__ */ o(
                            "button", {
                                className: _r.more,
                                type: "button",
                                onClick: h,
                                children: l.value
                            }
                        )
                    })
                ]
            }
        );
    },
    Uv = (t, e) => /* @__PURE__ */ w("svg", {
        width: 44,
        height: 44,
        viewBox: "0 0 44 44",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M22 9.16667C19.5402 9.1673 17.1325 9.87482 15.0634 11.205C12.9943 12.5352 11.3511 14.4319 10.3294 16.6695C9.30769 18.907 8.95055 21.3911 9.3005 23.8258C9.65046 26.2605 10.6928 28.5434 12.3033 30.4026C13.9138 32.2618 16.0247 33.619 18.3847 34.3126C20.7447 35.0062 23.2542 35.0069 25.6146 34.3147C27.975 33.6226 30.0867 32.2666 31.6983 30.4084C33.31 28.5501 34.3536 26.2679 34.705 23.8333H38.3992C37.9257 28.0207 35.8682 31.8682 32.6486 34.5871C29.429 37.3059 25.2912 38.69 21.0837 38.4555C16.8762 38.2211 12.9178 36.3858 10.0202 33.3261C7.12255 30.2664 5.50529 26.214 5.5 22C5.50007 18.8148 6.42205 15.6978 8.15466 13.025C9.88726 10.3523 12.3564 8.23823 15.2641 6.93793C18.1717 5.63762 21.3936 5.2067 24.5408 5.69717C27.688 6.18765 30.6259 7.57855 33 9.702V5.5H36.6667V14.6667L34.8333 16.5H25.6667V12.8333H30.9815C28.5853 10.4792 25.3592 9.16213 22 9.16667Z",
        fill: "#9EA9B7"
    })),
    Qv = me(Uv),
    Wv = "UpdateModal-module__root___u2Uv9",
    zv = "UpdateModal-module__container___8J78m",
    Hv = "UpdateModal-module__content___O4le5",
    Gv = "UpdateModal-module__icon___fWtu1",
    Zv = "UpdateModal-module__title___GndfN",
    Kv = "UpdateModal-module__text___fE17O",
    Yv = "UpdateModal-module__buttons___mMeXs",
    Jv = "UpdateModal-module__later___rg31M",
    Xv = "UpdateModal-module__update___-9-pF",
    Ft = {
        root: Wv,
        container: zv,
        content: Hv,
        icon: Gv,
        title: Zv,
        text: Kv,
        buttons: Yv,
        later: Jv,
        update: Xv
    },
    e2 = ({
        onClose: t,
        onUpdate: e
    }) => {
        const {
            t: r
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: Ft.root,
            children: /* @__PURE__ */ o("div", {
                className: Ft.container,
                children: /* @__PURE__ */ o("div", {
                    className: Ft.content,
                    children: [
                        /* @__PURE__ */
                        o(Qv, {
                            className: Ft.icon
                        }),
                        /* @__PURE__ */
                        o("h3", {
                            className: Ft.title,
                            children: r("updatemodal.search_results_may_be_outdated")
                        }),
                        /* @__PURE__ */
                        o("p", {
                            className: Ft.text,
                            children: r("updatemodal.ticket_prices_change_several_times_a_day_update")
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: Ft.buttons,
                            children: [
                                /* @__PURE__ */
                                o(
                                    Ze, {
                                        className: Ft.later,
                                        onClick: t,
                                        variant: "secondary",
                                        children: r("updatemodal.later")
                                    }
                                ),
                                /* @__PURE__ */
                                o(Ze, {
                                    className: Ft.update,
                                    onClick: e,
                                    children: r("informer.update_results")
                                })
                            ]
                        })
                    ]
                })
            })
        });
    },
    t2 = "TicketsWidget-module__root___MFb2o",
    r2 = "TicketsWidget-module__filtersLoader___GGJDN",
    n2 = "TicketsWidget-module__progressBar___VBYDl",
    i2 = "TicketsWidget-module__filtersDesktop___kAruW",
    a2 = "TicketsWidget-module__filtersMobileMenu___DAKfO",
    o2 = "TicketsWidget-module__moreTickets___3NkVK",
    s2 = "TicketsWidget-module__wrapper___3tGSl",
    l2 = "TicketsWidget-module__hideCard___7U0ce",
    c2 = "TicketsWidget-module__header___-bi3p",
    u2 = "TicketsWidget-module__headerFixed___-Gfwz",
    d2 = "TicketsWidget-module__hidden___-5cIr",
    h2 = "TicketsWidget-module__visible___lwxct",
    ct = {
        root: t2,
        filtersLoader: r2,
        progressBar: n2,
        filtersDesktop: i2,
        filtersMobileMenu: a2,
        moreTickets: o2,
        wrapper: s2,
        hideCard: l2,
        header: c2,
        headerFixed: u2,
        hidden: d2,
        visible: h2
    },
    f2 = function(t, e) {
        var n;
        const r = {
            flight: { ...t
            },
            airlinesList: {}
        };
        return (n = t == null ? void 0 : t.airlines) == null || n.forEach((i) => {
            r.airlinesList[i] = e == null ? void 0 : e.airlines[i];
        }), r;
    },
    p2 = "NoConnectionModal-module__root___0KEKi",
    _2 = "NoConnectionModal-module__icon___AeLVE",
    g2 = "NoConnectionModal-module__title___ZzuWv",
    m2 = "NoConnectionModal-module__content___0Ytsw",
    v2 = "NoConnectionModal-module__description___-n2t6",
    fn = {
        root: p2,
        icon: _2,
        title: g2,
        content: m2,
        description: v2
    },
    y2 = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: fn.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: fn.icon,
                    children: /* @__PURE__ */ o(ki, {})
                }),
                /* @__PURE__ */
                o("h1", {
                    className: fn.title,
                    children: t(
                        "noconnectionmodal.the_connection_has_disappeared_were_sure_this_is"
                    )
                }),
                /* @__PURE__ */
                o("div", {
                    className: fn.content,
                    children: /* @__PURE__ */ o("p", {
                        className: fn.description,
                        children: t("noconnectionmodal.check_the_connection_and_try_if_you_have")
                    })
                })
            ]
        });
    },
    b2 = "BadSearchModal-module__root___gSFWr",
    C2 = "BadSearchModal-module__icon___pvZfT",
    w2 = "BadSearchModal-module__title___Ozv9Y",
    T2 = "BadSearchModal-module__content___NCKEU",
    k2 = "BadSearchModal-module__description___xj8fo",
    pn = {
        root: b2,
        icon: C2,
        title: w2,
        content: T2,
        description: k2
    },
    N2 = () => {
        const {
            t
        } = Z();
        return /* @__PURE__ */ o("div", {
            className: pn.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: pn.icon,
                    children: /* @__PURE__ */ o(ki, {})
                }),
                /* @__PURE__ */
                o("h1", {
                    className: pn.title,
                    children: t(
                        "errors.bad_search_params.message"
                    )
                }),
                /* @__PURE__ */
                o("div", {
                    className: pn.content,
                    children: /* @__PURE__ */ o("p", {
                        className: pn.description,
                        children: t("errors.bad_search_params.description")
                    })
                })
            ]
        });
    },
    x2 = (t) => typeof t == "object" && t !== null && "status" in t,
    F2 = () => {
        var h;
        const {
            i18n: t
        } = Z(), [e, r] = Be(t.language), [n, i] = Be(
            (h = _.currency.currentCurrency) == null ? void 0 : h.code
        ), a = async (d) => {
            var f;
            try {
                return _.search.setIsLoadingRequestRes(!0), (f = _.currency.currentCurrency) != null && f.code ? await za.createSearchRequest({
                    language: t.language,
                    currencyCode: _.currency.currentCurrency.code,
                    searchParams: {
                        directions: d,
                        passengers: {
                            adults: _.search.params.adults,
                            children: _.search.params.children,
                            infants: _.search.params.infants
                        },
                        tripClass: _.search.params.tripClass
                    },
                    marker: _.base.marker || ""
                }) || null : void 0;
            } catch (p) {
                x2(p) && ((p == null ? void 0 : p.status) === 400 ? _.modal.openModal({
                    content: /* @__PURE__ */ o(N2, {})
                }) : _.search.isParamsFromUrl || _.search.isUrlError ? (_.search.setUrlError(!0), _.modal.closeAllModals(), _.modal.openModal({
                    content: /* @__PURE__ */ o(Za, {})
                })) : (_.modal.closeAllModals(), _.modal.openModal({
                    content: /* @__PURE__ */ o(y2, {})
                })), _.resultsWidget.hide());
            } finally {
                _.search.setIsLoadingRequestRes(!1);
            }
        }, s = async () => {
            var p, m;
            const d = (m = (p = _.search.params) == null ? void 0 : p.directions) == null ? void 0 : m.filter(
                (y) => y.date && y.origin && y.destination
            );
            if (!(d != null && d.length)) return;
            _.search.setRequestRes(null);
            const f = await a(d);
            f && (_.search.setRequestRes(f), _.resultsWidget.show(), ol());
        }, l = () => {
            _.search.requestRes && _.filters.reset();
        }, c = async () => {
            _.filters.isChanged() ? _.filters.setIsSavedFromPrevSearch(!1) : _.filters.setIsSavedFromPrevSearch(null), l(), await s(), ko();
        }, u = async () => {
            _.filters.isChanged() ? _.filters.setIsSavedFromPrevSearch(!0) : _.filters.setIsSavedFromPrevSearch(null), await s(), ko();
        };
        return ee(() => {
            n !== _.currency.currentCurrency.code && (i(_.currency.currentCurrency.code), c());
        }, [_.currency.currentCurrency.code]), ee(() => {
            e !== t.language && (r(t.language), u());
        }, [t.language]), {
            searchTickets: c,
            startSearchTickets: s,
            searchTicketsWithoutResetFilters: u
        };
    },
    A2 = (t, e) => /* @__PURE__ */ w("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        xmlnsXlink: "http://www.w3.org/1999/xlink",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("mask", {
        id: "mask0_5629_9045",
        style: {
            maskType: "alpha"
        },
        maskUnits: "userSpaceOnUse",
        x: 1,
        y: 1,
        width: 18,
        height: 18
    }, /* @__PURE__ */ w("rect", {
        x: 19,
        y: 19,
        width: 18,
        height: 18,
        transform: "rotate(-180 19 19)",
        fill: "url(#pattern0_5629_9045)"
    })), /* @__PURE__ */ w("g", {
        mask: "url(#mask0_5629_9045)"
    }, /* @__PURE__ */ w("rect", {
        x: 20,
        y: 20,
        width: 20,
        height: 20,
        transform: "rotate(-180 20 20)"
    })), /* @__PURE__ */ w("defs", null, /* @__PURE__ */ w("pattern", {
        id: "pattern0_5629_9045",
        patternContentUnits: "objectBoundingBox",
        width: 1,
        height: 1
    }, /* @__PURE__ */ w("use", {
        xlinkHref: "#image0_5629_9045",
        transform: "scale(0.01)"
    })), /* @__PURE__ */ w("image", {
        id: "image0_5629_9045",
        width: 100,
        height: 100,
        xlinkHref: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAZKADAAQAAAABAAAAZAAAAAAvu95BAAAG8ElEQVR4Ae1dW4gXVRi3LS0z8sEMClsygnKNimy7Qm1vBvaiUr0VUhJCVkoP9dDNMPRJAuslKIzCh0CqFbquEtHFBMusTINdzLxE2UUrRct+P9gjZ+c/Z+bMnPPN/GfnO/AxM98557v8vjlzrv/dCRM0KQKKgCKgCCgCioAioAjER+C0+CJPSZyIu1WgBaAzQQdBe0EHRq/f47oJtB+kqQIE1kLHyRw6hvwVoB6QJmEE+ObnBcTkrxa2RcUDgd0FAvIfyt6pqMkisKZAQNhSDoP6ZE1qt/RZcJ9vvvks+Vx3ofzUdsMm6/1miPcJhF3mTdSRHP3Jehwo/fTA+nnVj6LAwrxCifzL8Mx6Hyf4+hgBgUmQwXmH3QJ87v9FnbkR9KuIFARWgucThGSZX1FvZoo8ZQUi0Iv6J0BJwH2et6He5ED9Wj0FgUHwfAKQVmZdijxlBSIwLyAgDNJ9gfq1egIBrlUNg9JagA+Po67+hEx9DETgcdT3Ad9VZg/qTw+0QatbCBBMvukuwH34H6L+GZbMcXcrPTG0AfsbD1eMks0vcs9hMOc2DIymCAgMQIZPS8gqw/WxorP/CKaPXxE7IgRFV4Yjvh9LIwSELWgn6NyIdrVWFJfXj4CyPku+eRsgZ1ytDFfZqZs3kPvol4CuMYyA6+Woy+B+EiCj66peDIs+AP0D4pvJoemXoGUgnhaRSHMg1LcV5JU7DlkDEkbWJZPBcDm9EXlSn4QtGXpd9rj4PGI0AzQuEkcsLkfJlzp8sChHb5ZNaXmfQh7nKI1P38CDNAcNjwfaJGbHXFbnnofRE+P6IuQ1OrFTvxF0ZYYX05A3DGK/EjNxj+RC0A0RhV4LWT+CuI/S2PQILM97O0dQRqKD5yip6MmUPFs5OOGgobHpFlie5yTzlwh5OOSp38dGU2YEMs8Tsldc7DnQwEMFxhnXdR/KnC1gDQcNLp0h/Pcht455VhSI2HH7OP9oFG1jhfCU/E+e+n1stMusGKuqOU+vewLyC8pJrB8966nfBtvnnv3TfFDj0nJY7OMgyzwl4F0vZHLU5WtDkXK/Qe6lAjaLiry1ABicSJ4vYM1bBWwoEhCW3Q6aImBzdJFmWYQd+++gxnaC0ZGJJ/APiPoZxAn4JtAbIA6QctPXKFH0zdPyxTHjp/kVECfFHanH4nxh3eutHAL8Ct0D4sh2cVKN/Ym6AJnzkgX0WQyBSZB8B4hzu1OHNuyA8PPTETHwNMkicDPEc2L+EdWYTp33nKD9CTqLD5oqRYDzpdtB79l9CHfeYq/oVupVg5UxDs+DJtqfLPpzFeh63miqHAEuhv6QDMg0MOdXbooqNAhMsfsQMvn7Pp530lQPAofsPqQeE1SrjcDJZEDm2Ll6XzkCW5MB4Z60pvoQeC0ZkOvqs6X1mrmUst4OCEdcV7celnoA4MTwQdBxOyB9YDRiz6AezES1PgHpPAMw5g+HaYcuirlT+CrkrDS59onEfsPUayUIHIaWZaCXXNo+R4ZuOMljcAw4vwzidkdHMjN1rs1zpVfidGKH0pYxuDV+ELQdNAh6G8SDF5mJ8w/f1sGmpoccMuEMz3ygQECeDFfXIeEicKSOAbHl8wxxoxI7Fp8WogflKgrrV54BadpR0mcqwi+qGm6yc7cwr4XsQxmWjZ30sHUC0ZvwnBcM5i9J1Iv1OOSp38dGU2YEMrkD18j0EKw2jriuIygjMSTWH+ykvDKvegTk3pR6MVhrPHS7XhIXf1EMw+qU8W0OKN8hP7n3HsNe9keHcnS7QHfxG/+jTwKb90tYdroSiW+yC9gy/M8gT+KzKuF7psx3MoB5F3lmeSVTSInMLRl6iwaESxMzStjQlVXoyEbQXyACwcWvPaAXQFNBEolL/UVBd5XnkP02CSPbJNN3ZcAVBJu/vE3ASfjKVncEZINa9n4D5Eh9UiV870qZSyMFgwf6JH6A2pWgSRq1I0JAuAXQJ2lkW2QPwNGynydTjyc0FrYFMGk/10cIyHPSRrZF/nQ4ejQwIPzpl30woy3Yifipf2pcBNZyQntQbRhk+oGiV7as/nKqtVYaAvx1b9Eg2OXvTxOqvPIIDAYEZF15tVozDYFeME+A7Dfe934b6k1OE6q88gjw3KpvAOxy3BaYWV6t1kxDgCciD4BsoH3u+UP6uWkClReGwN2o7hOAZJnHwtRqbRcCm5GRBDvvudX/etUFZAz+LAjhulNeAOz8XSgvtSkWw6dGyyh6ooQruLMb7XGXG78b9vHtZyvxaSl3dbk/jTdvPzywP0dZ96sb720DHFjrERCuUT0N0m3Y0YBKLmU/DB08wbIAxPNSPKqzF8R5Ca87QUMg8jUpAoqAIqAIKAKKgCKgCCgCggj8D5a+B+MSft8CAAAAAElFTkSuQmCC"
    }))),
    qo = me(A2),
    E2 = "FlightMatrix-module__flightMatrixModal___6q6KO",
    M2 = "FlightMatrix-module__flightMatrix___fnPuY",
    S2 = "FlightMatrix-module__flightMatrixHeader___mt1zm",
    I2 = "FlightMatrix-module__flightMatrixAction___dh0BA",
    D2 = "FlightMatrix-module__flightMatrixCalendar___OaqAi",
    O2 = "FlightMatrix-module__flightMatrixCalendarHeader___ktZH8",
    L2 = "FlightMatrix-module__toggleWrap___HnVpK",
    R2 = "FlightMatrix-module__toggleLabel___RVuib",
    P2 = "FlightMatrix-module__labelText___SquBY",
    B2 = "FlightMatrix-module__departControls___oyFMB",
    $2 = "FlightMatrix-module__controlWrapCol___u4lVs",
    j2 = "FlightMatrix-module__controlLabel___3zCzP",
    V2 = "FlightMatrix-module__rotate___Q-dTv",
    q2 = "FlightMatrix-module__calendarArrowIcon___8LzUO",
    U2 = "FlightMatrix-module__calendarArrowButton___yv0Hi",
    Q2 = "FlightMatrix-module__flightMatrixCalendarWrap___TPY74",
    W2 = "FlightMatrix-module__flightMatrixCalendarNav___ulfkG",
    z2 = "FlightMatrix-module__row___YYfwW",
    H2 = "FlightMatrix-module__dateCell___fMaq2",
    G2 = "FlightMatrix-module__dateCellDayWeek___pk03q",
    Z2 = "FlightMatrix-module__dateCellDayOff___Ukkmk",
    K2 = "FlightMatrix-module__dateCellDay___39l46",
    Y2 = "FlightMatrix-module__itemCell___sOQeB",
    J2 = "FlightMatrix-module__isSelected___YR5Mp",
    X2 = "FlightMatrix-module__isTarget___COrkv",
    e3 = "FlightMatrix-module__flightMatrixTop20___xnDIv",
    t3 = "FlightMatrix-module__buttonDisabled___rg7xL",
    r3 = "FlightMatrix-module__flightMatrixFooter___CeF0P",
    n3 = "FlightMatrix-module__flightMatrixInfo___Gzl0Z",
    i3 = "FlightMatrix-module__subtitle___aZqdf",
    a3 = "FlightMatrix-module__iconLeft___rJp39",
    o3 = "FlightMatrix-module__iconRight___1-IGj",
    s3 = "FlightMatrix-module__iconTop___ZK7ZN",
    l3 = "FlightMatrix-module__iconButton___dgxPY",
    oe = {
        flightMatrixModal: E2,
        flightMatrix: M2,
        flightMatrixHeader: S2,
        flightMatrixAction: I2,
        flightMatrixCalendar: D2,
        flightMatrixCalendarHeader: O2,
        toggleWrap: L2,
        toggleLabel: R2,
        labelText: P2,
        departControls: B2,
        controlWrapCol: $2,
        controlLabel: j2,
        rotate: V2,
        calendarArrowIcon: q2,
        calendarArrowButton: U2,
        flightMatrixCalendarWrap: Q2,
        flightMatrixCalendarNav: W2,
        row: z2,
        dateCell: H2,
        dateCellDayWeek: G2,
        dateCellDayOff: Z2,
        dateCellDay: K2,
        itemCell: Y2,
        isSelected: J2,
        isTarget: X2,
        flightMatrixTop20: e3,
        buttonDisabled: t3,
        flightMatrixFooter: r3,
        flightMatrixInfo: n3,
        subtitle: i3,
        iconLeft: a3,
        iconRight: o3,
        iconTop: s3,
        iconButton: l3
    },
    c3 = ({
        load: t,
        prices: e,
        initialDepartureStartDate: r,
        initialReturnStartDate: n,
        daysRange: i = 3,
        direct: a,
        withBaggage: s,
        onDatesChange: l,
        onClose: c,
        onSelectDate: u
    }) => {
        const h = ["Sat", "Sun"],
            {
                t: d,
                i18n: f
            } = Z(),
            p = Hr(f.language),
            m = Gc(f.language),
            {
                priceFormatter: y
            } = Je(),
            [v, g] = Be(null),
            [b, C] = Be(null),
            [F, x] = Be(
                r
            ),
            [k, D] = Be(
                n
            ),
            [S, P] = Be(
                r
            ),
            [L, N] = Be(
                null
            ),
            [E, O] = Be(null),
            U = Uo(F, i);
        let W = null;
        k && (W = Uo(k, i));
        const ie = q(a),
            $ = q(s),
            xe = (V) => {
                g(V);
            },
            z = () => {
                g(null);
            },
            ae = (V, ue) => {
                C(V), g(ue);
            },
            Te = () => {
                C(null);
            },
            ve = (V, ue) => b === null || v === null ? !1 : ue === v && V <= b || V === b && ue >= v,
            Ee = (V, ue) => S == null ? !1 : ue == null ? At(V, S) === 0 : Dr(
                () => At(V, S) === 0 && At(ue, L) === 0, [S, L, V, ue]
            );
        ee(() => {
            n && N(n);
        }, []);
        const R = (V, ue, Ke, Pe, it, Q) => {
                const G = V instanceof Date ? V : new Date(V),
                    se = Ke === "prev" ? da(G, 1) : qr(G, 1);
                ue(se), Q && Q(ue === x ? {
                    departureDate: se,
                    returnDate: it,
                    direct: ie.value,
                    withBaggage: $.value
                } : {
                    departureDate: Pe,
                    returnDate: se,
                    direct: ie.value,
                    withBaggage: $.value
                });
            },
            M = Dr(
                () => u3(e, U, W), [e, U, W]
            ),
            H = M3(M),
            Y = (V) => V !== null && V !== -1 && H.has(V),
            X = (V) => {
                V.price !== -1 && (P(V.departure), V.return && N(V.return), V.price !== null ? O(V.price) : O(-1));
            };
        ee(() => {}, [JSON.stringify(_.search.params)]);
        const A = Dr(() => W == null ? !1 : At(W[0], U[0]) <= 0, [U, W]),
            j = Dr(() => F == null ? !1 : At(F, /* @__PURE__ */ new Date()) <= i, [F]),
            te = (V) => V == null ? "-" : y.format(V, !1, !0);
        ee(() => {
            l && l({
                departureDate: F,
                returnDate: k,
                direct: ie.value,
                withBaggage: $.value
            });
        }, [ie.value, $.value]);
        const he = () => {
                c != null && c();
            },
            ye = (V) => {
                V.stopPropagation();
            },
            Fe = () => {
                E != null && S != null && (he(), u(S, L));
            };
        return /* @__PURE__ */ o("div", {
            className: oe.flightMatrixModal,
            onClick: he,
            children: /* @__PURE__ */ o("div", {
                className: oe.flightMatrix,
                onClick: ye,
                children: [
                    /* @__PURE__ */
                    o("div", {
                        className: oe.flightMatrixHeader,
                        children: [
                            /* @__PURE__ */
                            o("h3", {
                                children: d("flightmatrix.price_grid")
                            }),
                            /* @__PURE__ */
                            o("button", {
                                className: oe.closeButton,
                                onClick: c,
                                children: /* @__PURE__ */ o(Gs, {})
                            })
                        ]
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: oe.flightMatrixCalendar,
                        children: [
                            /* @__PURE__ */
                            o("div", {
                                className: oe.flightMatrixCalendarHeader,
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: oe.toggleWrap,
                                        children: [
                                            /* @__PURE__ */
                                            o("label", {
                                                className: oe.toggleLabel,
                                                children: [
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        className: oe.labelText,
                                                        children: d("flightmatrix.only_direct_flights")
                                                    }),
                                                    /* @__PURE__ */
                                                    o(gt, {
                                                        value: ie,
                                                        size: "large"
                                                    })
                                                ]
                                            }),
                                            /* @__PURE__ */
                                            o("label", {
                                                className: oe.toggleLabel,
                                                children: [
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        className: oe.labelText,
                                                        children: d("flightmatrix.baggage_included")
                                                    }),
                                                    /* @__PURE__ */
                                                    o(gt, {
                                                        value: $,
                                                        size: "large"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */
                                    o("div", {
                                        className: oe.departControls,
                                        children: [
                                            /* @__PURE__ */
                                            o("span", {
                                                className: oe.controlLabel,
                                                children: [
                                                    d("flights.depart"),
                                                    /* @__PURE__ */
                                                    o(qo, {
                                                        className: oe.rotate
                                                    })
                                                ]
                                            }),
                                            /* @__PURE__ */
                                            o(
                                                "button", {
                                                    className: B(
                                                        oe.calendarArrowButton,
                                                        j ? oe.buttonDisabled : ""
                                                    ),
                                                    disabled: j,
                                                    onClick: () => R(
                                                        F,
                                                        x,
                                                        "prev",
                                                        F,
                                                        k,
                                                        l
                                                    ),
                                                    children: /* @__PURE__ */ o(
                                                        Cn, {
                                                            className: B(oe.calendarArrowIcon, oe.iconLeft)
                                                        }
                                                    )
                                                }
                                            ),
                                            /* @__PURE__ */
                                            o(
                                                "button", {
                                                    className: B(
                                                        oe.calendarArrowButton,
                                                        A ? oe.buttonDisabled : ""
                                                    ),
                                                    onClick: () => R(
                                                        F,
                                                        x,
                                                        "next",
                                                        F,
                                                        k,
                                                        l
                                                    ),
                                                    disabled: A,
                                                    children: /* @__PURE__ */ o(
                                                        Cn, {
                                                            className: B(oe.calendarArrowIcon, oe.iconRight)
                                                        }
                                                    )
                                                }
                                            )
                                        ]
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o("div", {
                                className: oe.flightMatrixCalendarWrap,
                                children: [
                                    /* @__PURE__ */
                                    o("div", {
                                        className: oe.row,
                                        children: U.map((V, ue) => /* @__PURE__ */ o(
                                            "div", {
                                                className: `${oe.dateCell} ${ue === v ? oe.isSelected : ""}`,
                                                onMouseEnter: () => xe(ue),
                                                onMouseLeave: z,
                                                children: [
                                                    /* @__PURE__ */
                                                    o(
                                                        "div", {
                                                            className: B(
                                                                oe.dateCellDayWeek,
                                                                h.includes(
                                                                    We(
                                                                        V instanceof Date ? V : new Date(V),
                                                                        "EE"
                                                                    )
                                                                ) ? oe.dateCellDayOff : ""
                                                            ),
                                                            children: We(
                                                                V instanceof Date ? V : new Date(V),
                                                                m(), {
                                                                    locale: p
                                                                }
                                                            )
                                                        }
                                                    ),
                                                    /* @__PURE__ */
                                                    o("div", {
                                                        className: oe.dateCellDay,
                                                        children: We(
                                                            V instanceof Date ? V : new Date(V),
                                                            "dd MMM", {
                                                                locale: p
                                                            }
                                                        )
                                                    })
                                                ]
                                            },
                                            ue
                                        ))
                                    }),
                                    /* @__PURE__ */
                                    o("div", {
                                        className: oe.flightMatrixCalendarNav,
                                        children: [
                                            /* @__PURE__ */
                                            o("div", {
                                                className: "",
                                                children: (W ? ? [null]).map(
                                                    (V, ue) => /* @__PURE__ */ o("div", {
                                                        className: oe.row,
                                                        children: [
                                                            U.map((Ke, Pe) => {
                                                                const it = ve(ue, Pe),
                                                                    Q = Ee(
                                                                        Ke,
                                                                        V
                                                                    );
                                                                return /* @__PURE__ */ o(
                                                                    "div", {
                                                                        className: B(
                                                                            oe.itemCell,
                                                                            it ? oe.isSelected : "",
                                                                            Q ? oe.isTarget : "",
                                                                            S ? "" : oe.isTarget,
                                                                            Y(M[ue][Pe]) ? oe.flightMatrixTop20 : ""
                                                                        ),
                                                                        onClick: () => X({
                                                                            departure: Ke,
                                                                            return: V,
                                                                            price: M[ue][Pe]
                                                                        }),
                                                                        onMouseEnter: () => ae(ue, Pe),
                                                                        onMouseLeave: Te,
                                                                        children: M[ue][Pe] === -1 ? "—" : M[ue][Pe] !== null ? te(M[ue][Pe]) : t ? /* @__PURE__ */ o(Se, {
                                                                            height: "1.2rem",
                                                                            margin: "10px"
                                                                        }) : /* @__PURE__ */ o(Ys, {})
                                                                    },
                                                                    ue + "-" + Pe
                                                                );
                                                            }),
                                                            V ? /* @__PURE__ */ o(
                                                                "div", {
                                                                    className: `${oe.dateCell} ${ue === b ? oe.isSelected : ""}`,
                                                                    children: [
                                                                        /* @__PURE__ */
                                                                        o(
                                                                            "div", {
                                                                                className: B(
                                                                                    oe.dateCellDayWeek,
                                                                                    h.includes(
                                                                                        We(
                                                                                            V instanceof Date ? V : new Date(V),
                                                                                            "EE"
                                                                                        )
                                                                                    ) ? oe.dateCellDayOff : ""
                                                                                ),
                                                                                children: We(
                                                                                    V instanceof Date ? V : new Date(V),
                                                                                    m(), {
                                                                                        locale: p
                                                                                    }
                                                                                )
                                                                            }
                                                                        ),
                                                                        /* @__PURE__ */
                                                                        o("div", {
                                                                            className: oe.dateCellDay,
                                                                            children: We(
                                                                                V instanceof Date ? V : new Date(V),
                                                                                "dd MMM", {
                                                                                    locale: p
                                                                                }
                                                                            )
                                                                        })
                                                                    ]
                                                                }
                                                            ) : null
                                                        ]
                                                    }, ue)
                                                )
                                            }),
                                            W ? /* @__PURE__ */ o("div", {
                                                className: oe.controlWrapCol,
                                                children: [
                                                    /* @__PURE__ */
                                                    o(
                                                        "button", {
                                                            className: B(
                                                                oe.calendarArrowButton,
                                                                A ? oe.buttonDisabled : ""
                                                            ),
                                                            onClick: () => R(
                                                                k,
                                                                D,
                                                                "prev",
                                                                F,
                                                                k,
                                                                l
                                                            ),
                                                            disabled: A,
                                                            children: /* @__PURE__ */ o(
                                                                Cn, {
                                                                    className: B(oe.calendarArrowIcon, oe.iconTop)
                                                                }
                                                            )
                                                        }
                                                    ),
                                                    /* @__PURE__ */
                                                    o(
                                                        "button", {
                                                            className: oe.calendarArrowButton,
                                                            onClick: () => R(
                                                                k,
                                                                D,
                                                                "next",
                                                                F,
                                                                k,
                                                                l
                                                            ),
                                                            children: /* @__PURE__ */ o(
                                                                Cn, {
                                                                    className: B(
                                                                        oe.calendarArrowIcon,
                                                                        oe.iconButton
                                                                    )
                                                                }
                                                            )
                                                        }
                                                    ),
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        className: oe.controlLabel,
                                                        children: [
                                                            d("flights.return"),
                                                            /* @__PURE__ */
                                                            o(qo, {})
                                                        ]
                                                    })
                                                ]
                                            }) : null
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /* @__PURE__ */
                    o("div", {
                        className: oe.flightMatrixFooter,
                        children: [
                            /* @__PURE__ */
                            o(Ze, {
                                onClick: Fe,
                                children: d("defaultsearch.search_flights")
                            }),
                            /* @__PURE__ */
                            o("div", {
                                className: oe.flightMatrixInfo,
                                children: E ? /* @__PURE__ */ o(Ie, {
                                    children: [
                                        /* @__PURE__ */
                                        o("span", {
                                            children: [
                                                We(
                                                    S instanceof Date ? S : new Date(S),
                                                    "EEE, MMM dd", {
                                                        locale: p
                                                    }
                                                ),
                                                " ",
                                                L ? " - " + We(
                                                    L instanceof Date ? L : new Date(L),
                                                    "EEE, MMM dd", {
                                                        locale: p
                                                    }
                                                ) : null
                                            ]
                                        }),
                                        E != -1 ? /* @__PURE__ */ o("span", {
                                            className: oe.subtitle,
                                            children: te(E)
                                        }) : null
                                    ]
                                }) : /* @__PURE__ */ o("span", {
                                    children: d("flightmatrix.select_a_flight")
                                })
                            })
                        ]
                    })
                ]
            })
        });
    },
    u3 = (t, e, r) => {
        const n = Array.from({
                length: r == null ? 1 : r.length
            },
            () => Array(e.length).fill(null)
        );
        if (r) {
            for (let i = 0; i < e.length; i++) {
                const a = e[i];
                for (let s = 0; s < r.length; s++) {
                    const l = r[s];
                    At(a, l) > 0 && (n[s][i] = -1);
                }
            }
            t.forEach((i) => {
                const a = new Date(i.depart_date),
                    s = new Date(i.return_date),
                    l = At(
                        a,
                        e[0]
                    ),
                    c = At(s, r[0]);
                l >= 0 && c >= 0 && l < e.length && c < r.length && (n[c][l] = i.value);
            });
        } else
            t.forEach((i) => {
                const a = new Date(i.depart_date),
                    s = At(
                        a,
                        e[0]
                    );
                s >= 0 && s < e.length && (n[0][s] = i.value);
            });
        return n;
    },
    sl = (t, e, r, n, i, a) => {
        const {
            i18n: s,
            t: l
        } = Z(), c = Hr(a), u = [];
        for (let h = -n; h <= i; h++) {
            const d = qr(
                    _t(t),
                    h
                ),
                f = e == null ? null : qr(_t(e), h),
                p = We(
                    _t(d),
                    "yyyy-MM-dd"
                ),
                m = f == null ? null : We(
                    _t(f),
                    "yyyy-MM-dd"
                );
            let y = null;
            e != null ? y = r.find(
                (g) => g.depart_date === p && g.return_date === m
            ) : y = r.find(
                (g) => g.depart_date === p
            );
            const v = (g, b) => {
                if (!g) return "";
                const C = s.language === "en" ? "MMM" : "M",
                    F = g ? We(_t(g), C, {
                        locale: b
                    }) : "";
                return s.language != "en" ? l(`datepicker.short_months.${F}`) : F;
            };
            u.push({
                dateStart: d,
                dateEnd: f,
                start: d.getDate(),
                monthStart: v(d, c),
                end: f == null ? null : f.getDate(),
                monthEnd: f == null ? null : v(f, c),
                price: y ? y.value : null
            });
        }
        return u;
    },
    d3 = "FlightMatrixMobile-module__flightMatrixMobile___lRgkf",
    h3 = "FlightMatrixMobile-module__dateCell___9iO2K",
    f3 = "FlightMatrixMobile-module__dateCellDay___OvUUg",
    p3 = "FlightMatrixMobile-module__dateCellPrice___6nmqi",
    ti = {
        flightMatrixMobile: d3,
        dateCell: h3,
        dateCellDay: f3,
        dateCellPrice: p3
    },
    _3 = ({
        prices: t,
        start: e,
        end: r,
        onSelectDate: n
    }) => {
        const {
            i18n: i
        } = Z(), a = sl(
            e,
            r,
            t,
            1,
            1,
            i.language
        ), {
            priceFormatter: s
        } = Je(), l = (c) => c == null ? "-" : s.format(c);
        return /* @__PURE__ */ o("div", {
            className: ti.flightMatrixMobile,
            children: a.map((c, u) => /* @__PURE__ */ o(
                "div", {
                    className: ti.dateCell,
                    onClick: () => n(c.dateStart, c.dateEnd),
                    children: [
                        /* @__PURE__ */
                        o("div", {
                            className: ti.dateCellDay,
                            children: [
                                c.monthStart,
                                ", ",
                                c.start,
                                " ",
                                c.monthEnd != null ? "-" : "",
                                c.monthEnd != null ? c.monthStart == c.monthEnd ? "" : `${c.monthEnd},` : "",
                                " ",
                                c.end
                            ]
                        }),
                        /* @__PURE__ */
                        o("div", {
                            className: ti.dateCellPrice,
                            children: l(c.price)
                        })
                    ]
                },
                u
            ))
        });
    },
    g3 = "FlightMatrixDesktop-module__root___JW4SL",
    m3 = "FlightMatrixDesktop-module__flightMatrixButton___hopnG",
    v3 = "FlightMatrixDesktop-module__dateCellList___ekB31",
    y3 = "FlightMatrixDesktop-module__dateCell___57Rjb",
    b3 = "FlightMatrixDesktop-module__dateCellCurrent___ryXRC",
    C3 = "FlightMatrixDesktop-module__dateCellPrice___64gXk",
    w3 = "FlightMatrixDesktop-module__dateCellDay___d7tMF",
    T3 = "FlightMatrixDesktop-module__flightMatrixShowIcon___QvJ57",
    k3 = "FlightMatrixDesktop-module__noPriceIcon___kTy7n",
    N3 = "FlightMatrixDesktop-module__buttonBox___UhtII",
    x3 = "FlightMatrixDesktop-module__showButton___fwthE",
    ht = {
        root: g3,
        flightMatrixButton: m3,
        dateCellList: v3,
        dateCell: y3,
        dateCellCurrent: b3,
        dateCellPrice: C3,
        dateCellDay: w3,
        flightMatrixShowIcon: T3,
        noPriceIcon: k3,
        buttonBox: N3,
        showButton: x3
    },
    F3 = (t, e) => /* @__PURE__ */ w("svg", {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ref: e,
        ...t
    }, /* @__PURE__ */ w("path", {
        d: "M6 3C4.34315 3 3 4.34315 3 6V7H21V6C21 4.34315 19.6569 3 18 3H6Z"
    }), /* @__PURE__ */ w("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M21 8.5H3V18C3 19.6569 4.34315 21 6 21H18C19.6569 21 21 19.6569 21 18V8.5ZM13 14C13 13.4477 13.4477 13 14 13H16C16.5523 13 17 13.4477 17 14V16C17 16.5523 16.5523 17 16 17H14C13.4477 17 13 16.5523 13 16V14Z"
    })),
    A3 = me(F3),
    E3 = ({
        prices: t,
        start: e,
        end: r,
        onSelectDate: n,
        onClickButton: i
    }) => {
        const {
            i18n: a
        } = Z(), {
            t: s
        } = Z(), l = sl(
            e,
            r,
            t,
            2,
            4,
            a.language
        ), {
            priceFormatter: c
        } = Je(), u = (h) => h == null ? /* @__PURE__ */ o(Ys, {
            className: ht.noPriceIcon
        }) : c.format(h);
        return /* @__PURE__ */ o("div", {
            className: ht.root,
            children: [
                /* @__PURE__ */
                o("div", {
                    className: ht.flightMatrixButton,
                    children: [
                        /* @__PURE__ */
                        o(A3, {
                            className: ht.flightMatrixShowIcon
                        }),
                        s("flightfilters.prices_for_nearby_dates")
                    ]
                }),
                /* @__PURE__ */
                o("div", {
                    className: ht.dateCellList,
                    children: l.map((h, d) => /* @__PURE__ */ o(
                        "div", {
                            className: `${ht.dateCell} ${d === 2 ? ht.dateCellCurrent : ""}`,
                            onClick: () => n(h.dateStart, h.dateEnd),
                            children: [
                                /* @__PURE__ */
                                o("div", {
                                    className: ht.dateCellPrice,
                                    children: u(h.price)
                                }),
                                /* @__PURE__ */
                                o("div", {
                                    className: ht.dateCellDay,
                                    children: [
                                        h.monthStart,
                                        ", ",
                                        h.start,
                                        " ",
                                        h.monthEnd != null ? "-" : "",
                                        h.monthEnd != null ? h.monthStart == h.monthEnd ? "" : `${h.monthEnd},` : "",
                                        " ",
                                        h.end
                                    ]
                                })
                            ]
                        },
                        d
                    ))
                }),
                /* @__PURE__ */
                o("div", {
                    className: ht.buttonBox,
                    children: /* @__PURE__ */ o(
                        Ze, {
                            className: ht.showButton,
                            variant: "secondary",
                            onClick: i,
                            children: s("flightmatrix.show")
                        }
                    )
                })
            ]
        });
    },
    Uo = (t, e) => {
        const r = e * 2 + 1;
        return Array.from({
                length: r
            },
            (n, i) => qr(t instanceof Date ? t : new Date(t), i - e)
        );
    },
    M3 = (t) => {
        const r = t.flat().filter((a) => a !== null && a !== -1).sort((a, s) => a - s),
            n = Math.ceil(r.length * 0.2),
            i = r[n - 1];
        return new Set(r.filter((a) => a <= i));
    };
var Gi = "Invariant Violation",
    Qo = Object.setPrototypeOf,
    S3 = Qo === void 0 ? function(t, e) {
        return t.__proto__ = e, t;
    } : Qo,
    ll = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r) {
                r === void 0 && (r = Gi);
                var n = t.call(this, typeof r == "number" ? Gi + ": " + r + " (see https://github.com/apollographql/invariant-packages)" : r) || this;
                return n.framesToPop = 1, n.name = Gi, S3(n, e.prototype), n;
            }
            return e;
        }(Error)
    );

function vr(t, e) {
    if (!t)
        throw new ll(e);
}
var cl = ["debug", "log", "warn", "error", "silent"],
    I3 = cl.indexOf("log");

function ri(t) {
    return function() {
        if (cl.indexOf(t) >= I3) {
            var e = console[t] || console.log;
            return e.apply(console, arguments);
        }
    };
}
(function(t) {
    t.debug = ri("debug"), t.log = ri("log"), t.warn = ri("warn"), t.error = ri("error");
})(vr || (vr = {}));
var Ya = "3.11.9";

function pt(t) {
    try {
        return t();
    } catch {}
}
const va = pt(function() {
        return globalThis;
    }) || pt(function() {
        return window;
    }) || pt(function() {
        return self;
    }) || pt(function() {
        return global;
    }) || // We don't expect the Function constructor ever to be invoked at runtime, as
    // long as at least one of globalThis, window, self, or global is defined, so
    // we are under no obligation to make it easy for static analysis tools to
    // detect syntactic usage of the Function constructor. If you think you can
    // improve your static analysis to detect this obfuscation, think again. This
    // is an arms race you cannot win, at least not in JavaScript.
    pt(function() {
        return pt.constructor("return this")();
    });
var Wo = /* @__PURE__ */ new Map();

function ya(t) {
    var e = Wo.get(t) || 1;
    return Wo.set(t, e + 1), "".concat(t, ":").concat(e, ":").concat(Math.random().toString(36).slice(2));
}

function ul(t, e) {
    e === void 0 && (e = 0);
    var r = ya("stringifyForDisplay");
    return JSON.stringify(t, function(n, i) {
        return i === void 0 ? r : i;
    }, e).split(JSON.stringify(r)).join("<undefined>");
}

function ni(t) {
    return function(e) {
        for (var r = [], n = 1; n < arguments.length; n++)
            r[n - 1] = arguments[n];
        if (typeof e == "number") {
            var i = e;
            e = Ja(i), e || (e = Xa(i, r), r = []);
        }
        t.apply(void 0, [e].concat(r));
    };
}
var le = Object.assign(function(e, r) {
    for (var n = [], i = 2; i < arguments.length; i++)
        n[i - 2] = arguments[i];
    e || vr(e, Ja(r, n) || Xa(r, n));
}, {
    debug: ni(vr.debug),
    log: ni(vr.log),
    warn: ni(vr.warn),
    error: ni(vr.error)
});

function Ye(t) {
    for (var e = [], r = 1; r < arguments.length; r++)
        e[r - 1] = arguments[r];
    return new ll(Ja(t, e) || Xa(t, e));
}
var zo = Symbol.for("ApolloErrorMessageHandler_" + Ya);

function dl(t) {
    if (typeof t == "string")
        return t;
    try {
        return ul(t, 2).slice(0, 1e3);
    } catch {
        return "<non-serializable>";
    }
}

function Ja(t, e) {
    if (e === void 0 && (e = []), !!t)
        return va[zo] && va[zo](t, e.map(dl));
}

function Xa(t, e) {
    if (e === void 0 && (e = []), !!t)
        return "An error occurred! For more details, see the full error text at https://go.apollo.dev/c/err#".concat(encodeURIComponent(JSON.stringify({
            version: Ya,
            message: t,
            args: e.map(dl)
        })));
}

function oi(t, e) {
    if (!!!t)
        throw new Error(e);
}

function D3(t) {
    return typeof t == "object" && t !== null;
}

function O3(t, e) {
    if (!!!t)
        throw new Error(
            "Unexpected invariant triggered."
        );
}
const L3 = /\r\n|[\n\r]/g;

function ba(t, e) {
    let r = 0,
        n = 1;
    for (const i of t.body.matchAll(L3)) {
        if (typeof i.index == "number" || O3(!1), i.index >= e)
            break;
        r = i.index + i[0].length, n += 1;
    }
    return {
        line: n,
        column: e + 1 - r
    };
}

function R3(t) {
    return hl(
        t.source,
        ba(t.source, t.start)
    );
}

function hl(t, e) {
    const r = t.locationOffset.column - 1,
        n = "".padStart(r) + t.body,
        i = e.line - 1,
        a = t.locationOffset.line - 1,
        s = e.line + a,
        l = e.line === 1 ? r : 0,
        c = e.column + l,
        u = `${t.name}:${s}:${c}
`,
        h = n.split(/\r\n|[\n\r]/g),
        d = h[i];
    if (d.length > 120) {
        const f = Math.floor(c / 80),
            p = c % 80,
            m = [];
        for (let y = 0; y < d.length; y += 80)
            m.push(d.slice(y, y + 80));
        return u + Ho([
            [`${s} |`, m[0]],
            ...m.slice(1, f + 1).map((y) => ["|", y]), ["|", "^".padStart(p)],
            ["|", m[f + 1]]
        ]);
    }
    return u + Ho([
        // Lines specified like this: ["prefix", "string"],
        [`${s - 1} |`, h[i - 1]],
        [`${s} |`, d],
        ["|", "^".padStart(c)],
        [`${s + 1} |`, h[i + 1]]
    ]);
}

function Ho(t) {
    const e = t.filter(([n, i]) => i !== void 0),
        r = Math.max(...e.map(([n]) => n.length));
    return e.map(([n, i]) => n.padStart(r) + (i ? " " + i : "")).join(`
`);
}

function P3(t) {
    const e = t[0];
    return e == null || "kind" in e || "length" in e ? {
        nodes: e,
        source: t[1],
        positions: t[2],
        path: t[3],
        originalError: t[4],
        extensions: t[5]
    } : e;
}
class eo extends Error {
    /**
     * An array of `{ line, column }` locations within the source GraphQL document
     * which correspond to this error.
     *
     * Errors during validation often contain multiple locations, for example to
     * point out two things with the same name. Errors during execution include a
     * single location, the field which produced the error.
     *
     * Enumerable, and appears in the result of JSON.stringify().
     */
    /**
     * An array describing the JSON-path into the execution response which
     * corresponds to this error. Only included for errors during execution.
     *
     * Enumerable, and appears in the result of JSON.stringify().
     */
    /**
     * An array of GraphQL AST Nodes corresponding to this error.
     */
    /**
     * The source GraphQL document for the first location of this error.
     *
     * Note that if this Error represents more than one node, the source may not
     * represent nodes after the first node.
     */
    /**
     * An array of character offsets within the source GraphQL document
     * which correspond to this error.
     */
    /**
     * The original error thrown from a field resolver during execution.
     */
    /**
     * Extension fields to add to the formatted error.
     */
    /**
     * @deprecated Please use the `GraphQLErrorOptions` constructor overload instead.
     */
    constructor(e, ...r) {
        var n, i, a;
        const {
            nodes: s,
            source: l,
            positions: c,
            path: u,
            originalError: h,
            extensions: d
        } = P3(r);
        super(e), this.name = "GraphQLError", this.path = u ? ? void 0, this.originalError = h ? ? void 0, this.nodes = Go(
            Array.isArray(s) ? s : s ? [s] : void 0
        );
        const f = Go(
            (n = this.nodes) === null || n === void 0 ? void 0 : n.map((m) => m.loc).filter((m) => m != null)
        );
        this.source = l ? ? (f == null || (i = f[0]) === null || i === void 0 ? void 0 : i.source), this.positions = c ? ? (f == null ? void 0 : f.map((m) => m.start)), this.locations = c && l ? c.map((m) => ba(l, m)) : f == null ? void 0 : f.map((m) => ba(m.source, m.start));
        const p = D3(
            h == null ? void 0 : h.extensions
        ) ? h == null ? void 0 : h.extensions : void 0;
        this.extensions = (a = d ? ? p) !== null && a !== void 0 ? a : /* @__PURE__ */ Object.create(null), Object.defineProperties(this, {
            message: {
                writable: !0,
                enumerable: !0
            },
            name: {
                enumerable: !1
            },
            nodes: {
                enumerable: !1
            },
            source: {
                enumerable: !1
            },
            positions: {
                enumerable: !1
            },
            originalError: {
                enumerable: !1
            }
        }), h != null && h.stack ? Object.defineProperty(this, "stack", {
            value: h.stack,
            writable: !0,
            configurable: !0
        }) : Error.captureStackTrace ? Error.captureStackTrace(this, eo) : Object.defineProperty(this, "stack", {
            value: Error().stack,
            writable: !0,
            configurable: !0
        });
    }
    get[Symbol.toStringTag]() {
        return "GraphQLError";
    }
    toString() {
        let e = this.message;
        if (this.nodes)
            for (const r of this.nodes)
                r.loc && (e += `

` + R3(r.loc));
        else if (this.source && this.locations)
            for (const r of this.locations)
                e += `

` + hl(this.source, r);
        return e;
    }
    toJSON() {
        const e = {
            message: this.message
        };
        return this.locations != null && (e.locations = this.locations), this.path != null && (e.path = this.path), this.extensions != null && Object.keys(this.extensions).length > 0 && (e.extensions = this.extensions), e;
    }
}

function Go(t) {
    return t === void 0 || t.length === 0 ? void 0 : t;
}

function je(t, e, r) {
    return new eo(`Syntax Error: ${r}`, {
        source: t,
        positions: [e]
    });
}
class B3 {
    /**
     * The character offset at which this Node begins.
     */
    /**
     * The character offset at which this Node ends.
     */
    /**
     * The Token at which this Node begins.
     */
    /**
     * The Token at which this Node ends.
     */
    /**
     * The Source document the AST represents.
     */
    constructor(e, r, n) {
        this.start = e.start, this.end = r.end, this.startToken = e, this.endToken = r, this.source = n;
    }
    get[Symbol.toStringTag]() {
        return "Location";
    }
    toJSON() {
        return {
            start: this.start,
            end: this.end
        };
    }
}
class fl {
    /**
     * The kind of Token.
     */
    /**
     * The character offset at which this Node begins.
     */
    /**
     * The character offset at which this Node ends.
     */
    /**
     * The 1-indexed line number on which this Token appears.
     */
    /**
     * The 1-indexed column number at which this Token begins.
     */
    /**
     * For non-punctuation tokens, represents the interpreted value of the token.
     *
     * Note: is undefined for punctuation tokens, but typed as string for
     * convenience in the parser.
     */
    /**
     * Tokens exist as nodes in a double-linked-list amongst all tokens
     * including ignored tokens. <SOF> is always the first node and <EOF>
     * the last.
     */
    constructor(e, r, n, i, a, s) {
        this.kind = e, this.start = r, this.end = n, this.line = i, this.column = a, this.value = s, this.prev = null, this.next = null;
    }
    get[Symbol.toStringTag]() {
        return "Token";
    }
    toJSON() {
        return {
            kind: this.kind,
            value: this.value,
            line: this.line,
            column: this.column
        };
    }
}
const pl = {
        Name: [],
        Document: ["definitions"],
        OperationDefinition: [
            "name",
            "variableDefinitions",
            "directives",
            "selectionSet"
        ],
        VariableDefinition: ["variable", "type", "defaultValue", "directives"],
        Variable: ["name"],
        SelectionSet: ["selections"],
        Field: ["alias", "name", "arguments", "directives", "selectionSet"],
        Argument: ["name", "value"],
        FragmentSpread: ["name", "directives"],
        InlineFragment: ["typeCondition", "directives", "selectionSet"],
        FragmentDefinition: [
            "name",
            // Note: fragment variable definitions are deprecated and will removed in v17.0.0
            "variableDefinitions",
            "typeCondition",
            "directives",
            "selectionSet"
        ],
        IntValue: [],
        FloatValue: [],
        StringValue: [],
        BooleanValue: [],
        NullValue: [],
        EnumValue: [],
        ListValue: ["values"],
        ObjectValue: ["fields"],
        ObjectField: ["name", "value"],
        Directive: ["name", "arguments"],
        NamedType: ["name"],
        ListType: ["type"],
        NonNullType: ["type"],
        SchemaDefinition: ["description", "directives", "operationTypes"],
        OperationTypeDefinition: ["type"],
        ScalarTypeDefinition: ["description", "name", "directives"],
        ObjectTypeDefinition: [
            "description",
            "name",
            "interfaces",
            "directives",
            "fields"
        ],
        FieldDefinition: ["description", "name", "arguments", "type", "directives"],
        InputValueDefinition: [
            "description",
            "name",
            "type",
            "defaultValue",
            "directives"
        ],
        InterfaceTypeDefinition: [
            "description",
            "name",
            "interfaces",
            "directives",
            "fields"
        ],
        UnionTypeDefinition: ["description", "name", "directives", "types"],
        EnumTypeDefinition: ["description", "name", "directives", "values"],
        EnumValueDefinition: ["description", "name", "directives"],
        InputObjectTypeDefinition: ["description", "name", "directives", "fields"],
        DirectiveDefinition: ["description", "name", "arguments", "locations"],
        SchemaExtension: ["directives", "operationTypes"],
        ScalarTypeExtension: ["name", "directives"],
        ObjectTypeExtension: ["name", "interfaces", "directives", "fields"],
        InterfaceTypeExtension: ["name", "interfaces", "directives", "fields"],
        UnionTypeExtension: ["name", "directives", "types"],
        EnumTypeExtension: ["name", "directives", "values"],
        InputObjectTypeExtension: ["name", "directives", "fields"]
    },
    $3 = new Set(Object.keys(pl));

function Zo(t) {
    const e = t == null ? void 0 : t.kind;
    return typeof e == "string" && $3.has(e);
}
var Lr;
(function(t) {
    t.QUERY = "query", t.MUTATION = "mutation", t.SUBSCRIPTION = "subscription";
})(Lr || (Lr = {}));
var Ca;
(function(t) {
    t.QUERY = "QUERY", t.MUTATION = "MUTATION", t.SUBSCRIPTION = "SUBSCRIPTION", t.FIELD = "FIELD", t.FRAGMENT_DEFINITION = "FRAGMENT_DEFINITION", t.FRAGMENT_SPREAD = "FRAGMENT_SPREAD", t.INLINE_FRAGMENT = "INLINE_FRAGMENT", t.VARIABLE_DEFINITION = "VARIABLE_DEFINITION", t.SCHEMA = "SCHEMA", t.SCALAR = "SCALAR", t.OBJECT = "OBJECT", t.FIELD_DEFINITION = "FIELD_DEFINITION", t.ARGUMENT_DEFINITION = "ARGUMENT_DEFINITION", t.INTERFACE = "INTERFACE", t.UNION = "UNION", t.ENUM = "ENUM", t.ENUM_VALUE = "ENUM_VALUE", t.INPUT_OBJECT = "INPUT_OBJECT", t.INPUT_FIELD_DEFINITION = "INPUT_FIELD_DEFINITION";
})(Ca || (Ca = {}));
var K;
(function(t) {
    t.NAME = "Name", t.DOCUMENT = "Document", t.OPERATION_DEFINITION = "OperationDefinition", t.VARIABLE_DEFINITION = "VariableDefinition", t.SELECTION_SET = "SelectionSet", t.FIELD = "Field", t.ARGUMENT = "Argument", t.FRAGMENT_SPREAD = "FragmentSpread", t.INLINE_FRAGMENT = "InlineFragment", t.FRAGMENT_DEFINITION = "FragmentDefinition", t.VARIABLE = "Variable", t.INT = "IntValue", t.FLOAT = "FloatValue", t.STRING = "StringValue", t.BOOLEAN = "BooleanValue", t.NULL = "NullValue", t.ENUM = "EnumValue", t.LIST = "ListValue", t.OBJECT = "ObjectValue", t.OBJECT_FIELD = "ObjectField", t.DIRECTIVE = "Directive", t.NAMED_TYPE = "NamedType", t.LIST_TYPE = "ListType", t.NON_NULL_TYPE = "NonNullType", t.SCHEMA_DEFINITION = "SchemaDefinition", t.OPERATION_TYPE_DEFINITION = "OperationTypeDefinition", t.SCALAR_TYPE_DEFINITION = "ScalarTypeDefinition", t.OBJECT_TYPE_DEFINITION = "ObjectTypeDefinition", t.FIELD_DEFINITION = "FieldDefinition", t.INPUT_VALUE_DEFINITION = "InputValueDefinition", t.INTERFACE_TYPE_DEFINITION = "InterfaceTypeDefinition", t.UNION_TYPE_DEFINITION = "UnionTypeDefinition", t.ENUM_TYPE_DEFINITION = "EnumTypeDefinition", t.ENUM_VALUE_DEFINITION = "EnumValueDefinition", t.INPUT_OBJECT_TYPE_DEFINITION = "InputObjectTypeDefinition", t.DIRECTIVE_DEFINITION = "DirectiveDefinition", t.SCHEMA_EXTENSION = "SchemaExtension", t.SCALAR_TYPE_EXTENSION = "ScalarTypeExtension", t.OBJECT_TYPE_EXTENSION = "ObjectTypeExtension", t.INTERFACE_TYPE_EXTENSION = "InterfaceTypeExtension", t.UNION_TYPE_EXTENSION = "UnionTypeExtension", t.ENUM_TYPE_EXTENSION = "EnumTypeExtension", t.INPUT_OBJECT_TYPE_EXTENSION = "InputObjectTypeExtension";
})(K || (K = {}));

function wa(t) {
    return t === 9 || t === 32;
}

function On(t) {
    return t >= 48 && t <= 57;
}

function _l(t) {
    return t >= 97 && t <= 122 || // A-Z
        t >= 65 && t <= 90;
}

function gl(t) {
    return _l(t) || t === 95;
}

function j3(t) {
    return _l(t) || On(t) || t === 95;
}

function V3(t) {
    var e;
    let r = Number.MAX_SAFE_INTEGER,
        n = null,
        i = -1;
    for (let s = 0; s < t.length; ++s) {
        var a;
        const l = t[s],
            c = q3(l);
        c !== l.length && (n = (a = n) !== null && a !== void 0 ? a : s, i = s, s !== 0 && c < r && (r = c));
    }
    return t.map((s, l) => l === 0 ? s : s.slice(r)).slice(
        (e = n) !== null && e !== void 0 ? e : 0,
        i + 1
    );
}

function q3(t) {
    let e = 0;
    for (; e < t.length && wa(t.charCodeAt(e));)
        ++e;
    return e;
}

function U3(t, e) {
    const r = t.replace(/"""/g, '\\"""'),
        n = r.split(/\r\n|[\n\r]/g),
        i = n.length === 1,
        a = n.length > 1 && n.slice(1).every((p) => p.length === 0 || wa(p.charCodeAt(0))),
        s = r.endsWith('\\"""'),
        l = t.endsWith('"') && !s,
        c = t.endsWith("\\"),
        u = l || c,
        h = (
            // add leading and trailing new lines only if it improves readability
            !i || t.length > 70 || u || a || s
        );
    let d = "";
    const f = i && wa(t.charCodeAt(0));
    return (h && !f || a) && (d += `
`), d += r, (h || u) && (d += `
`), '"""' + d + '"""';
}
var I;
(function(t) {
    t.SOF = "<SOF>", t.EOF = "<EOF>", t.BANG = "!", t.DOLLAR = "$", t.AMP = "&", t.PAREN_L = "(", t.PAREN_R = ")", t.SPREAD = "...", t.COLON = ":", t.EQUALS = "=", t.AT = "@", t.BRACKET_L = "[", t.BRACKET_R = "]", t.BRACE_L = "{", t.PIPE = "|", t.BRACE_R = "}", t.NAME = "Name", t.INT = "Int", t.FLOAT = "Float", t.STRING = "String", t.BLOCK_STRING = "BlockString", t.COMMENT = "Comment";
})(I || (I = {}));
class Q3 {
    /**
     * The previously focused non-ignored token.
     */
    /**
     * The currently focused non-ignored token.
     */
    /**
     * The (1-indexed) line containing the current token.
     */
    /**
     * The character offset at which the current line begins.
     */
    constructor(e) {
        const r = new fl(I.SOF, 0, 0, 0, 0);
        this.source = e, this.lastToken = r, this.token = r, this.line = 1, this.lineStart = 0;
    }
    get[Symbol.toStringTag]() {
        return "Lexer";
    }
    /**
     * Advances the token stream to the next non-ignored token.
     */
    advance() {
        return this.lastToken = this.token, this.token = this.lookahead();
    }
    /**
     * Looks ahead and returns the next non-ignored token, but does not change
     * the state of Lexer.
     */
    lookahead() {
        let e = this.token;
        if (e.kind !== I.EOF)
            do
                if (e.next)
                    e = e.next;
                else {
                    const r = z3(this, e.end);
                    e.next = r, r.prev = e, e = r;
                }
            while (e.kind === I.COMMENT);
        return e;
    }
}

function W3(t) {
    return t === I.BANG || t === I.DOLLAR || t === I.AMP || t === I.PAREN_L || t === I.PAREN_R || t === I.SPREAD || t === I.COLON || t === I.EQUALS || t === I.AT || t === I.BRACKET_L || t === I.BRACKET_R || t === I.BRACE_L || t === I.PIPE || t === I.BRACE_R;
}

function Gr(t) {
    return t >= 0 && t <= 55295 || t >= 57344 && t <= 1114111;
}

function Ni(t, e) {
    return ml(t.charCodeAt(e)) && vl(t.charCodeAt(e + 1));
}

function ml(t) {
    return t >= 55296 && t <= 56319;
}

function vl(t) {
    return t >= 56320 && t <= 57343;
}

function br(t, e) {
    const r = t.source.body.codePointAt(e);
    if (r === void 0)
        return I.EOF;
    if (r >= 32 && r <= 126) {
        const n = String.fromCodePoint(r);
        return n === '"' ? `'"'` : `"${n}"`;
    }
    return "U+" + r.toString(16).toUpperCase().padStart(4, "0");
}

function Re(t, e, r, n, i) {
    const a = t.line,
        s = 1 + r - t.lineStart;
    return new fl(e, r, n, a, s, i);
}

function z3(t, e) {
    const r = t.source.body,
        n = r.length;
    let i = e;
    for (; i < n;) {
        const a = r.charCodeAt(i);
        switch (a) {
            case 65279:
            case 9:
            case 32:
            case 44:
                ++i;
                continue;
            case 10:
                ++i, ++t.line, t.lineStart = i;
                continue;
            case 13:
                r.charCodeAt(i + 1) === 10 ? i += 2 : ++i, ++t.line, t.lineStart = i;
                continue;
            case 35:
                return H3(t, i);
            case 33:
                return Re(t, I.BANG, i, i + 1);
            case 36:
                return Re(t, I.DOLLAR, i, i + 1);
            case 38:
                return Re(t, I.AMP, i, i + 1);
            case 40:
                return Re(t, I.PAREN_L, i, i + 1);
            case 41:
                return Re(t, I.PAREN_R, i, i + 1);
            case 46:
                if (r.charCodeAt(i + 1) === 46 && r.charCodeAt(i + 2) === 46)
                    return Re(t, I.SPREAD, i, i + 3);
                break;
            case 58:
                return Re(t, I.COLON, i, i + 1);
            case 61:
                return Re(t, I.EQUALS, i, i + 1);
            case 64:
                return Re(t, I.AT, i, i + 1);
            case 91:
                return Re(t, I.BRACKET_L, i, i + 1);
            case 93:
                return Re(t, I.BRACKET_R, i, i + 1);
            case 123:
                return Re(t, I.BRACE_L, i, i + 1);
            case 124:
                return Re(t, I.PIPE, i, i + 1);
            case 125:
                return Re(t, I.BRACE_R, i, i + 1);
            case 34:
                return r.charCodeAt(i + 1) === 34 && r.charCodeAt(i + 2) === 34 ? X3(t, i) : Z3(t, i);
        }
        if (On(a) || a === 45)
            return G3(t, i, a);
        if (gl(a))
            return ey(t, i);
        throw je(
            t.source,
            i,
            a === 39 ? `Unexpected single quote character ('), did you mean to use a double quote (")?` : Gr(a) || Ni(r, i) ? `Unexpected character: ${br(t, i)}.` : `Invalid character: ${br(t, i)}.`
        );
    }
    return Re(t, I.EOF, n, n);
}

function H3(t, e) {
    const r = t.source.body,
        n = r.length;
    let i = e + 1;
    for (; i < n;) {
        const a = r.charCodeAt(i);
        if (a === 10 || a === 13)
            break;
        if (Gr(a))
            ++i;
        else if (Ni(r, i))
            i += 2;
        else
            break;
    }
    return Re(
        t,
        I.COMMENT,
        e,
        i,
        r.slice(e + 1, i)
    );
}

function G3(t, e, r) {
    const n = t.source.body;
    let i = e,
        a = r,
        s = !1;
    if (a === 45 && (a = n.charCodeAt(++i)), a === 48) {
        if (a = n.charCodeAt(++i), On(a))
            throw je(
                t.source,
                i,
                `Invalid number, unexpected digit after 0: ${br(
          t,
          i
        )}.`
            );
    } else
        i = Zi(t, i, a), a = n.charCodeAt(i);
    if (a === 46 && (s = !0, a = n.charCodeAt(++i), i = Zi(t, i, a), a = n.charCodeAt(i)), (a === 69 || a === 101) && (s = !0, a = n.charCodeAt(++i), (a === 43 || a === 45) && (a = n.charCodeAt(++i)), i = Zi(t, i, a), a = n.charCodeAt(i)), a === 46 || gl(a))
        throw je(
            t.source,
            i,
            `Invalid number, expected digit but got: ${br(
        t,
        i
      )}.`
        );
    return Re(
        t,
        s ? I.FLOAT : I.INT,
        e,
        i,
        n.slice(e, i)
    );
}

function Zi(t, e, r) {
    if (!On(r))
        throw je(
            t.source,
            e,
            `Invalid number, expected digit but got: ${br(
        t,
        e
      )}.`
        );
    const n = t.source.body;
    let i = e + 1;
    for (; On(n.charCodeAt(i));)
        ++i;
    return i;
}

function Z3(t, e) {
    const r = t.source.body,
        n = r.length;
    let i = e + 1,
        a = i,
        s = "";
    for (; i < n;) {
        const l = r.charCodeAt(i);
        if (l === 34)
            return s += r.slice(a, i), Re(t, I.STRING, e, i + 1, s);
        if (l === 92) {
            s += r.slice(a, i);
            const c = r.charCodeAt(i + 1) === 117 ? r.charCodeAt(i + 2) === 123 ? K3(t, i) : Y3(t, i) : J3(t, i);
            s += c.value, i += c.size, a = i;
            continue;
        }
        if (l === 10 || l === 13)
            break;
        if (Gr(l))
            ++i;
        else if (Ni(r, i))
            i += 2;
        else
            throw je(
                t.source,
                i,
                `Invalid character within String: ${br(
          t,
          i
        )}.`
            );
    }
    throw je(t.source, i, "Unterminated string.");
}

function K3(t, e) {
    const r = t.source.body;
    let n = 0,
        i = 3;
    for (; i < 12;) {
        const a = r.charCodeAt(e + i++);
        if (a === 125) {
            if (i < 5 || !Gr(n))
                break;
            return {
                value: String.fromCodePoint(n),
                size: i
            };
        }
        if (n = n << 4 | Tn(a), n < 0)
            break;
    }
    throw je(
        t.source,
        e,
        `Invalid Unicode escape sequence: "${r.slice(
      e,
      e + i
    )}".`
    );
}

function Y3(t, e) {
    const r = t.source.body,
        n = Ko(r, e + 2);
    if (Gr(n))
        return {
            value: String.fromCodePoint(n),
            size: 6
        };
    if (ml(n) && r.charCodeAt(e + 6) === 92 && r.charCodeAt(e + 7) === 117) {
        const i = Ko(r, e + 8);
        if (vl(i))
            return {
                value: String.fromCodePoint(n, i),
                size: 12
            };
    }
    throw je(
        t.source,
        e,
        `Invalid Unicode escape sequence: "${r.slice(e, e + 6)}".`
    );
}

function Ko(t, e) {
    return Tn(t.charCodeAt(e)) << 12 | Tn(t.charCodeAt(e + 1)) << 8 | Tn(t.charCodeAt(e + 2)) << 4 | Tn(t.charCodeAt(e + 3));
}

function Tn(t) {
    return t >= 48 && t <= 57 ? t - 48 : t >= 65 && t <= 70 ? t - 55 : t >= 97 && t <= 102 ? t - 87 : -1;
}

function J3(t, e) {
    const r = t.source.body;
    switch (r.charCodeAt(e + 1)) {
        case 34:
            return {
                value: '"',
                size: 2
            };
        case 92:
            return {
                value: "\\",
                size: 2
            };
        case 47:
            return {
                value: "/",
                size: 2
            };
        case 98:
            return {
                value: "\b",
                size: 2
            };
        case 102:
            return {
                value: "\f",
                size: 2
            };
        case 110:
            return {
                value: `
`,
                size: 2
            };
        case 114:
            return {
                value: "\r",
                size: 2
            };
        case 116:
            return {
                value: "	",
                size: 2
            };
    }
    throw je(
        t.source,
        e,
        `Invalid character escape sequence: "${r.slice(
      e,
      e + 2
    )}".`
    );
}

function X3(t, e) {
    const r = t.source.body,
        n = r.length;
    let i = t.lineStart,
        a = e + 3,
        s = a,
        l = "";
    const c = [];
    for (; a < n;) {
        const u = r.charCodeAt(a);
        if (u === 34 && r.charCodeAt(a + 1) === 34 && r.charCodeAt(a + 2) === 34) {
            l += r.slice(s, a), c.push(l);
            const h = Re(
                t,
                I.BLOCK_STRING,
                e,
                a + 3,
                // Return a string of the lines joined with U+000A.
                V3(c).join(`
`)
            );
            return t.line += c.length - 1, t.lineStart = i, h;
        }
        if (u === 92 && r.charCodeAt(a + 1) === 34 && r.charCodeAt(a + 2) === 34 && r.charCodeAt(a + 3) === 34) {
            l += r.slice(s, a), s = a + 1, a += 4;
            continue;
        }
        if (u === 10 || u === 13) {
            l += r.slice(s, a), c.push(l), u === 13 && r.charCodeAt(a + 1) === 10 ? a += 2 : ++a, l = "", s = a, i = a;
            continue;
        }
        if (Gr(u))
            ++a;
        else if (Ni(r, a))
            a += 2;
        else
            throw je(
                t.source,
                a,
                `Invalid character within String: ${br(
          t,
          a
        )}.`
            );
    }
    throw je(t.source, a, "Unterminated string.");
}

function ey(t, e) {
    const r = t.source.body,
        n = r.length;
    let i = e + 1;
    for (; i < n;) {
        const a = r.charCodeAt(i);
        if (j3(a))
            ++i;
        else
            break;
    }
    return Re(
        t,
        I.NAME,
        e,
        i,
        r.slice(e, i)
    );
}
const ty = 10,
    yl = 2;

function to(t) {
    return xi(t, []);
}

function xi(t, e) {
    switch (typeof t) {
        case "string":
            return JSON.stringify(t);
        case "function":
            return t.name ? `[function ${t.name}]` : "[function]";
        case "object":
            return ry(t, e);
        default:
            return String(t);
    }
}

function ry(t, e) {
    if (t === null)
        return "null";
    if (e.includes(t))
        return "[Circular]";
    const r = [...e, t];
    if (ny(t)) {
        const n = t.toJSON();
        if (n !== t)
            return typeof n == "string" ? n : xi(n, r);
    } else if (Array.isArray(t))
        return ay(t, r);
    return iy(t, r);
}

function ny(t) {
    return typeof t.toJSON == "function";
}

function iy(t, e) {
    const r = Object.entries(t);
    return r.length === 0 ? "{}" : e.length > yl ? "[" + oy(t) + "]" : "{ " + r.map(
        ([i, a]) => i + ": " + xi(a, e)
    ).join(", ") + " }";
}

function ay(t, e) {
    if (t.length === 0)
        return "[]";
    if (e.length > yl)
        return "[Array]";
    const r = Math.min(ty, t.length),
        n = t.length - r,
        i = [];
    for (let a = 0; a < r; ++a)
        i.push(xi(t[a], e));
    return n === 1 ? i.push("... 1 more item") : n > 1 && i.push(`... ${n} more items`), "[" + i.join(", ") + "]";
}

function oy(t) {
    const e = Object.prototype.toString.call(t).replace(/^\[object /, "").replace(/]$/, "");
    if (e === "Object" && typeof t.constructor == "function") {
        const r = t.constructor.name;
        if (typeof r == "string" && r !== "")
            return r;
    }
    return e;
}
const sy = globalThis.process && // eslint-disable-next-line no-undef
    process.env.NODE_ENV === "production",
    ly = (
        /* c8 ignore next 6 */
        // FIXME: https://github.com/graphql/graphql-js/issues/2317
        sy ? function(e, r) {
            return e instanceof r;
        } : function(e, r) {
            if (e instanceof r)
                return !0;
            if (typeof e == "object" && e !== null) {
                var n;
                const i = r.prototype[Symbol.toStringTag],
                    a = (
                        // We still need to support constructor's name to detect conflicts with older versions of this library.
                        Symbol.toStringTag in e ? e[Symbol.toStringTag] : (n = e.constructor) === null || n === void 0 ? void 0 : n.name
                    );
                if (i === a) {
                    const s = to(e);
                    throw new Error(`Cannot use ${i} "${s}" from another module or realm.

Ensure that there is only one instance of "graphql" in the node_modules
directory. If different versions of "graphql" are the dependencies of other
relied on modules, use "resolutions" to ensure only one version is installed.

https://yarnpkg.com/en/docs/selective-version-resolutions

Duplicate "graphql" modules cannot be used at the same time since different
versions may have different capabilities and behavior. The data from one
version used in the function from another could produce confusing and
spurious results.`);
                }
            }
            return !1;
        }
    );
class bl {
    constructor(e, r = "GraphQL request", n = {
        line: 1,
        column: 1
    }) {
        typeof e == "string" || oi(!1, `Body must be a string. Received: ${to(e)}.`), this.body = e, this.name = r, this.locationOffset = n, this.locationOffset.line > 0 || oi(!1,
            "line in locationOffset is 1-indexed and must be positive."
        ), this.locationOffset.column > 0 || oi(!1,
            "column in locationOffset is 1-indexed and must be positive."
        );
    }
    get[Symbol.toStringTag]() {
        return "Source";
    }
}

function cy(t) {
    return ly(t, bl);
}

function uy(t, e) {
    return new dy(t, e).parseDocument();
}
class dy {
    constructor(e, r = {}) {
        const n = cy(e) ? e : new bl(e);
        this._lexer = new Q3(n), this._options = r, this._tokenCounter = 0;
    }
    /**
     * Converts a name lex token into a name parse node.
     */
    parseName() {
        const e = this.expectToken(I.NAME);
        return this.node(e, {
            kind: K.NAME,
            value: e.value
        });
    }
    // Implements the parsing rules in the Document section.
    /**
     * Document : Definition+
     */
    parseDocument() {
        return this.node(this._lexer.token, {
            kind: K.DOCUMENT,
            definitions: this.many(
                I.SOF,
                this.parseDefinition,
                I.EOF
            )
        });
    }
    /**
     * Definition :
     *   - ExecutableDefinition
     *   - TypeSystemDefinition
     *   - TypeSystemExtension
     *
     * ExecutableDefinition :
     *   - OperationDefinition
     *   - FragmentDefinition
     *
     * TypeSystemDefinition :
     *   - SchemaDefinition
     *   - TypeDefinition
     *   - DirectiveDefinition
     *
     * TypeDefinition :
     *   - ScalarTypeDefinition
     *   - ObjectTypeDefinition
     *   - InterfaceTypeDefinition
     *   - UnionTypeDefinition
     *   - EnumTypeDefinition
     *   - InputObjectTypeDefinition
     */
    parseDefinition() {
        if (this.peek(I.BRACE_L))
            return this.parseOperationDefinition();
        const e = this.peekDescription(),
            r = e ? this._lexer.lookahead() : this._lexer.token;
        if (r.kind === I.NAME) {
            switch (r.value) {
                case "schema":
                    return this.parseSchemaDefinition();
                case "scalar":
                    return this.parseScalarTypeDefinition();
                case "type":
                    return this.parseObjectTypeDefinition();
                case "interface":
                    return this.parseInterfaceTypeDefinition();
                case "union":
                    return this.parseUnionTypeDefinition();
                case "enum":
                    return this.parseEnumTypeDefinition();
                case "input":
                    return this.parseInputObjectTypeDefinition();
                case "directive":
                    return this.parseDirectiveDefinition();
            }
            if (e)
                throw je(
                    this._lexer.source,
                    this._lexer.token.start,
                    "Unexpected description, descriptions are supported only on type definitions."
                );
            switch (r.value) {
                case "query":
                case "mutation":
                case "subscription":
                    return this.parseOperationDefinition();
                case "fragment":
                    return this.parseFragmentDefinition();
                case "extend":
                    return this.parseTypeSystemExtension();
            }
        }
        throw this.unexpected(r);
    }
    // Implements the parsing rules in the Operations section.
    /**
     * OperationDefinition :
     *  - SelectionSet
     *  - OperationType Name? VariableDefinitions? Directives? SelectionSet
     */
    parseOperationDefinition() {
        const e = this._lexer.token;
        if (this.peek(I.BRACE_L))
            return this.node(e, {
                kind: K.OPERATION_DEFINITION,
                operation: Lr.QUERY,
                name: void 0,
                variableDefinitions: [],
                directives: [],
                selectionSet: this.parseSelectionSet()
            });
        const r = this.parseOperationType();
        let n;
        return this.peek(I.NAME) && (n = this.parseName()), this.node(e, {
            kind: K.OPERATION_DEFINITION,
            operation: r,
            name: n,
            variableDefinitions: this.parseVariableDefinitions(),
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
        });
    }
    /**
     * OperationType : one of query mutation subscription
     */
    parseOperationType() {
        const e = this.expectToken(I.NAME);
        switch (e.value) {
            case "query":
                return Lr.QUERY;
            case "mutation":
                return Lr.MUTATION;
            case "subscription":
                return Lr.SUBSCRIPTION;
        }
        throw this.unexpected(e);
    }
    /**
     * VariableDefinitions : ( VariableDefinition+ )
     */
    parseVariableDefinitions() {
        return this.optionalMany(
            I.PAREN_L,
            this.parseVariableDefinition,
            I.PAREN_R
        );
    }
    /**
     * VariableDefinition : Variable : Type DefaultValue? Directives[Const]?
     */
    parseVariableDefinition() {
        return this.node(this._lexer.token, {
            kind: K.VARIABLE_DEFINITION,
            variable: this.parseVariable(),
            type: (this.expectToken(I.COLON), this.parseTypeReference()),
            defaultValue: this.expectOptionalToken(I.EQUALS) ? this.parseConstValueLiteral() : void 0,
            directives: this.parseConstDirectives()
        });
    }
    /**
     * Variable : $ Name
     */
    parseVariable() {
        const e = this._lexer.token;
        return this.expectToken(I.DOLLAR), this.node(e, {
            kind: K.VARIABLE,
            name: this.parseName()
        });
    }
    /**
     * ```
     * SelectionSet : { Selection+ }
     * ```
     */
    parseSelectionSet() {
        return this.node(this._lexer.token, {
            kind: K.SELECTION_SET,
            selections: this.many(
                I.BRACE_L,
                this.parseSelection,
                I.BRACE_R
            )
        });
    }
    /**
     * Selection :
     *   - Field
     *   - FragmentSpread
     *   - InlineFragment
     */
    parseSelection() {
        return this.peek(I.SPREAD) ? this.parseFragment() : this.parseField();
    }
    /**
     * Field : Alias? Name Arguments? Directives? SelectionSet?
     *
     * Alias : Name :
     */
    parseField() {
        const e = this._lexer.token,
            r = this.parseName();
        let n, i;
        return this.expectOptionalToken(I.COLON) ? (n = r, i = this.parseName()) : i = r, this.node(e, {
            kind: K.FIELD,
            alias: n,
            name: i,
            arguments: this.parseArguments(!1),
            directives: this.parseDirectives(!1),
            selectionSet: this.peek(I.BRACE_L) ? this.parseSelectionSet() : void 0
        });
    }
    /**
     * Arguments[Const] : ( Argument[?Const]+ )
     */
    parseArguments(e) {
        const r = e ? this.parseConstArgument : this.parseArgument;
        return this.optionalMany(I.PAREN_L, r, I.PAREN_R);
    }
    /**
     * Argument[Const] : Name : Value[?Const]
     */
    parseArgument(e = !1) {
        const r = this._lexer.token,
            n = this.parseName();
        return this.expectToken(I.COLON), this.node(r, {
            kind: K.ARGUMENT,
            name: n,
            value: this.parseValueLiteral(e)
        });
    }
    parseConstArgument() {
        return this.parseArgument(!0);
    }
    // Implements the parsing rules in the Fragments section.
    /**
     * Corresponds to both FragmentSpread and InlineFragment in the spec.
     *
     * FragmentSpread : ... FragmentName Directives?
     *
     * InlineFragment : ... TypeCondition? Directives? SelectionSet
     */
    parseFragment() {
        const e = this._lexer.token;
        this.expectToken(I.SPREAD);
        const r = this.expectOptionalKeyword("on");
        return !r && this.peek(I.NAME) ? this.node(e, {
            kind: K.FRAGMENT_SPREAD,
            name: this.parseFragmentName(),
            directives: this.parseDirectives(!1)
        }) : this.node(e, {
            kind: K.INLINE_FRAGMENT,
            typeCondition: r ? this.parseNamedType() : void 0,
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
        });
    }
    /**
     * FragmentDefinition :
     *   - fragment FragmentName on TypeCondition Directives? SelectionSet
     *
     * TypeCondition : NamedType
     */
    parseFragmentDefinition() {
        const e = this._lexer.token;
        return this.expectKeyword("fragment"), this._options.allowLegacyFragmentVariables === !0 ? this.node(e, {
            kind: K.FRAGMENT_DEFINITION,
            name: this.parseFragmentName(),
            variableDefinitions: this.parseVariableDefinitions(),
            typeCondition: (this.expectKeyword("on"), this.parseNamedType()),
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
        }) : this.node(e, {
            kind: K.FRAGMENT_DEFINITION,
            name: this.parseFragmentName(),
            typeCondition: (this.expectKeyword("on"), this.parseNamedType()),
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
        });
    }
    /**
     * FragmentName : Name but not `on`
     */
    parseFragmentName() {
        if (this._lexer.token.value === "on")
            throw this.unexpected();
        return this.parseName();
    }
    // Implements the parsing rules in the Values section.
    /**
     * Value[Const] :
     *   - [~Const] Variable
     *   - IntValue
     *   - FloatValue
     *   - StringValue
     *   - BooleanValue
     *   - NullValue
     *   - EnumValue
     *   - ListValue[?Const]
     *   - ObjectValue[?Const]
     *
     * BooleanValue : one of `true` `false`
     *
     * NullValue : `null`
     *
     * EnumValue : Name but not `true`, `false` or `null`
     */
    parseValueLiteral(e) {
        const r = this._lexer.token;
        switch (r.kind) {
            case I.BRACKET_L:
                return this.parseList(e);
            case I.BRACE_L:
                return this.parseObject(e);
            case I.INT:
                return this.advanceLexer(), this.node(r, {
                    kind: K.INT,
                    value: r.value
                });
            case I.FLOAT:
                return this.advanceLexer(), this.node(r, {
                    kind: K.FLOAT,
                    value: r.value
                });
            case I.STRING:
            case I.BLOCK_STRING:
                return this.parseStringLiteral();
            case I.NAME:
                switch (this.advanceLexer(), r.value) {
                    case "true":
                        return this.node(r, {
                            kind: K.BOOLEAN,
                            value: !0
                        });
                    case "false":
                        return this.node(r, {
                            kind: K.BOOLEAN,
                            value: !1
                        });
                    case "null":
                        return this.node(r, {
                            kind: K.NULL
                        });
                    default:
                        return this.node(r, {
                            kind: K.ENUM,
                            value: r.value
                        });
                }
            case I.DOLLAR:
                if (e)
                    if (this.expectToken(I.DOLLAR), this._lexer.token.kind === I.NAME) {
                        const n = this._lexer.token.value;
                        throw je(
                            this._lexer.source,
                            r.start,
                            `Unexpected variable "$${n}" in constant value.`
                        );
                    } else
                        throw this.unexpected(r);
                return this.parseVariable();
            default:
                throw this.unexpected();
        }
    }
    parseConstValueLiteral() {
        return this.parseValueLiteral(!0);
    }
    parseStringLiteral() {
        const e = this._lexer.token;
        return this.advanceLexer(), this.node(e, {
            kind: K.STRING,
            value: e.value,
            block: e.kind === I.BLOCK_STRING
        });
    }
    /**
     * ListValue[Const] :
     *   - [ ]
     *   - [ Value[?Const]+ ]
     */
    parseList(e) {
        const r = () => this.parseValueLiteral(e);
        return this.node(this._lexer.token, {
            kind: K.LIST,
            values: this.any(I.BRACKET_L, r, I.BRACKET_R)
        });
    }
    /**
     * ```
     * ObjectValue[Const] :
     *   - { }
     *   - { ObjectField[?Const]+ }
     * ```
     */
    parseObject(e) {
        const r = () => this.parseObjectField(e);
        return this.node(this._lexer.token, {
            kind: K.OBJECT,
            fields: this.any(I.BRACE_L, r, I.BRACE_R)
        });
    }
    /**
     * ObjectField[Const] : Name : Value[?Const]
     */
    parseObjectField(e) {
        const r = this._lexer.token,
            n = this.parseName();
        return this.expectToken(I.COLON), this.node(r, {
            kind: K.OBJECT_FIELD,
            name: n,
            value: this.parseValueLiteral(e)
        });
    }
    // Implements the parsing rules in the Directives section.
    /**
     * Directives[Const] : Directive[?Const]+
     */
    parseDirectives(e) {
        const r = [];
        for (; this.peek(I.AT);)
            r.push(this.parseDirective(e));
        return r;
    }
    parseConstDirectives() {
        return this.parseDirectives(!0);
    }
    /**
     * ```
     * Directive[Const] : @ Name Arguments[?Const]?
     * ```
     */
    parseDirective(e) {
        const r = this._lexer.token;
        return this.expectToken(I.AT), this.node(r, {
            kind: K.DIRECTIVE,
            name: this.parseName(),
            arguments: this.parseArguments(e)
        });
    }
    // Implements the parsing rules in the Types section.
    /**
     * Type :
     *   - NamedType
     *   - ListType
     *   - NonNullType
     */
    parseTypeReference() {
        const e = this._lexer.token;
        let r;
        if (this.expectOptionalToken(I.BRACKET_L)) {
            const n = this.parseTypeReference();
            this.expectToken(I.BRACKET_R), r = this.node(e, {
                kind: K.LIST_TYPE,
                type: n
            });
        } else
            r = this.parseNamedType();
        return this.expectOptionalToken(I.BANG) ? this.node(e, {
            kind: K.NON_NULL_TYPE,
            type: r
        }) : r;
    }
    /**
     * NamedType : Name
     */
    parseNamedType() {
        return this.node(this._lexer.token, {
            kind: K.NAMED_TYPE,
            name: this.parseName()
        });
    }
    // Implements the parsing rules in the Type Definition section.
    peekDescription() {
        return this.peek(I.STRING) || this.peek(I.BLOCK_STRING);
    }
    /**
     * Description : StringValue
     */
    parseDescription() {
        if (this.peekDescription())
            return this.parseStringLiteral();
    }
    /**
     * ```
     * SchemaDefinition : Description? schema Directives[Const]? { OperationTypeDefinition+ }
     * ```
     */
    parseSchemaDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("schema");
        const n = this.parseConstDirectives(),
            i = this.many(
                I.BRACE_L,
                this.parseOperationTypeDefinition,
                I.BRACE_R
            );
        return this.node(e, {
            kind: K.SCHEMA_DEFINITION,
            description: r,
            directives: n,
            operationTypes: i
        });
    }
    /**
     * OperationTypeDefinition : OperationType : NamedType
     */
    parseOperationTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseOperationType();
        this.expectToken(I.COLON);
        const n = this.parseNamedType();
        return this.node(e, {
            kind: K.OPERATION_TYPE_DEFINITION,
            operation: r,
            type: n
        });
    }
    /**
     * ScalarTypeDefinition : Description? scalar Name Directives[Const]?
     */
    parseScalarTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("scalar");
        const n = this.parseName(),
            i = this.parseConstDirectives();
        return this.node(e, {
            kind: K.SCALAR_TYPE_DEFINITION,
            description: r,
            name: n,
            directives: i
        });
    }
    /**
     * ObjectTypeDefinition :
     *   Description?
     *   type Name ImplementsInterfaces? Directives[Const]? FieldsDefinition?
     */
    parseObjectTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("type");
        const n = this.parseName(),
            i = this.parseImplementsInterfaces(),
            a = this.parseConstDirectives(),
            s = this.parseFieldsDefinition();
        return this.node(e, {
            kind: K.OBJECT_TYPE_DEFINITION,
            description: r,
            name: n,
            interfaces: i,
            directives: a,
            fields: s
        });
    }
    /**
     * ImplementsInterfaces :
     *   - implements `&`? NamedType
     *   - ImplementsInterfaces & NamedType
     */
    parseImplementsInterfaces() {
        return this.expectOptionalKeyword("implements") ? this.delimitedMany(I.AMP, this.parseNamedType) : [];
    }
    /**
     * ```
     * FieldsDefinition : { FieldDefinition+ }
     * ```
     */
    parseFieldsDefinition() {
        return this.optionalMany(
            I.BRACE_L,
            this.parseFieldDefinition,
            I.BRACE_R
        );
    }
    /**
     * FieldDefinition :
     *   - Description? Name ArgumentsDefinition? : Type Directives[Const]?
     */
    parseFieldDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription(),
            n = this.parseName(),
            i = this.parseArgumentDefs();
        this.expectToken(I.COLON);
        const a = this.parseTypeReference(),
            s = this.parseConstDirectives();
        return this.node(e, {
            kind: K.FIELD_DEFINITION,
            description: r,
            name: n,
            arguments: i,
            type: a,
            directives: s
        });
    }
    /**
     * ArgumentsDefinition : ( InputValueDefinition+ )
     */
    parseArgumentDefs() {
        return this.optionalMany(
            I.PAREN_L,
            this.parseInputValueDef,
            I.PAREN_R
        );
    }
    /**
     * InputValueDefinition :
     *   - Description? Name : Type DefaultValue? Directives[Const]?
     */
    parseInputValueDef() {
        const e = this._lexer.token,
            r = this.parseDescription(),
            n = this.parseName();
        this.expectToken(I.COLON);
        const i = this.parseTypeReference();
        let a;
        this.expectOptionalToken(I.EQUALS) && (a = this.parseConstValueLiteral());
        const s = this.parseConstDirectives();
        return this.node(e, {
            kind: K.INPUT_VALUE_DEFINITION,
            description: r,
            name: n,
            type: i,
            defaultValue: a,
            directives: s
        });
    }
    /**
     * InterfaceTypeDefinition :
     *   - Description? interface Name Directives[Const]? FieldsDefinition?
     */
    parseInterfaceTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("interface");
        const n = this.parseName(),
            i = this.parseImplementsInterfaces(),
            a = this.parseConstDirectives(),
            s = this.parseFieldsDefinition();
        return this.node(e, {
            kind: K.INTERFACE_TYPE_DEFINITION,
            description: r,
            name: n,
            interfaces: i,
            directives: a,
            fields: s
        });
    }
    /**
     * UnionTypeDefinition :
     *   - Description? union Name Directives[Const]? UnionMemberTypes?
     */
    parseUnionTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("union");
        const n = this.parseName(),
            i = this.parseConstDirectives(),
            a = this.parseUnionMemberTypes();
        return this.node(e, {
            kind: K.UNION_TYPE_DEFINITION,
            description: r,
            name: n,
            directives: i,
            types: a
        });
    }
    /**
     * UnionMemberTypes :
     *   - = `|`? NamedType
     *   - UnionMemberTypes | NamedType
     */
    parseUnionMemberTypes() {
        return this.expectOptionalToken(I.EQUALS) ? this.delimitedMany(I.PIPE, this.parseNamedType) : [];
    }
    /**
     * EnumTypeDefinition :
     *   - Description? enum Name Directives[Const]? EnumValuesDefinition?
     */
    parseEnumTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("enum");
        const n = this.parseName(),
            i = this.parseConstDirectives(),
            a = this.parseEnumValuesDefinition();
        return this.node(e, {
            kind: K.ENUM_TYPE_DEFINITION,
            description: r,
            name: n,
            directives: i,
            values: a
        });
    }
    /**
     * ```
     * EnumValuesDefinition : { EnumValueDefinition+ }
     * ```
     */
    parseEnumValuesDefinition() {
        return this.optionalMany(
            I.BRACE_L,
            this.parseEnumValueDefinition,
            I.BRACE_R
        );
    }
    /**
     * EnumValueDefinition : Description? EnumValue Directives[Const]?
     */
    parseEnumValueDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription(),
            n = this.parseEnumValueName(),
            i = this.parseConstDirectives();
        return this.node(e, {
            kind: K.ENUM_VALUE_DEFINITION,
            description: r,
            name: n,
            directives: i
        });
    }
    /**
     * EnumValue : Name but not `true`, `false` or `null`
     */
    parseEnumValueName() {
        if (this._lexer.token.value === "true" || this._lexer.token.value === "false" || this._lexer.token.value === "null")
            throw je(
                this._lexer.source,
                this._lexer.token.start,
                `${ii(
          this._lexer.token
        )} is reserved and cannot be used for an enum value.`
            );
        return this.parseName();
    }
    /**
     * InputObjectTypeDefinition :
     *   - Description? input Name Directives[Const]? InputFieldsDefinition?
     */
    parseInputObjectTypeDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("input");
        const n = this.parseName(),
            i = this.parseConstDirectives(),
            a = this.parseInputFieldsDefinition();
        return this.node(e, {
            kind: K.INPUT_OBJECT_TYPE_DEFINITION,
            description: r,
            name: n,
            directives: i,
            fields: a
        });
    }
    /**
     * ```
     * InputFieldsDefinition : { InputValueDefinition+ }
     * ```
     */
    parseInputFieldsDefinition() {
        return this.optionalMany(
            I.BRACE_L,
            this.parseInputValueDef,
            I.BRACE_R
        );
    }
    /**
     * TypeSystemExtension :
     *   - SchemaExtension
     *   - TypeExtension
     *
     * TypeExtension :
     *   - ScalarTypeExtension
     *   - ObjectTypeExtension
     *   - InterfaceTypeExtension
     *   - UnionTypeExtension
     *   - EnumTypeExtension
     *   - InputObjectTypeDefinition
     */
    parseTypeSystemExtension() {
        const e = this._lexer.lookahead();
        if (e.kind === I.NAME)
            switch (e.value) {
                case "schema":
                    return this.parseSchemaExtension();
                case "scalar":
                    return this.parseScalarTypeExtension();
                case "type":
                    return this.parseObjectTypeExtension();
                case "interface":
                    return this.parseInterfaceTypeExtension();
                case "union":
                    return this.parseUnionTypeExtension();
                case "enum":
                    return this.parseEnumTypeExtension();
                case "input":
                    return this.parseInputObjectTypeExtension();
            }
        throw this.unexpected(e);
    }
    /**
     * ```
     * SchemaExtension :
     *  - extend schema Directives[Const]? { OperationTypeDefinition+ }
     *  - extend schema Directives[Const]
     * ```
     */
    parseSchemaExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("schema");
        const r = this.parseConstDirectives(),
            n = this.optionalMany(
                I.BRACE_L,
                this.parseOperationTypeDefinition,
                I.BRACE_R
            );
        if (r.length === 0 && n.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.SCHEMA_EXTENSION,
            directives: r,
            operationTypes: n
        });
    }
    /**
     * ScalarTypeExtension :
     *   - extend scalar Name Directives[Const]
     */
    parseScalarTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("scalar");
        const r = this.parseName(),
            n = this.parseConstDirectives();
        if (n.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.SCALAR_TYPE_EXTENSION,
            name: r,
            directives: n
        });
    }
    /**
     * ObjectTypeExtension :
     *  - extend type Name ImplementsInterfaces? Directives[Const]? FieldsDefinition
     *  - extend type Name ImplementsInterfaces? Directives[Const]
     *  - extend type Name ImplementsInterfaces
     */
    parseObjectTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("type");
        const r = this.parseName(),
            n = this.parseImplementsInterfaces(),
            i = this.parseConstDirectives(),
            a = this.parseFieldsDefinition();
        if (n.length === 0 && i.length === 0 && a.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.OBJECT_TYPE_EXTENSION,
            name: r,
            interfaces: n,
            directives: i,
            fields: a
        });
    }
    /**
     * InterfaceTypeExtension :
     *  - extend interface Name ImplementsInterfaces? Directives[Const]? FieldsDefinition
     *  - extend interface Name ImplementsInterfaces? Directives[Const]
     *  - extend interface Name ImplementsInterfaces
     */
    parseInterfaceTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("interface");
        const r = this.parseName(),
            n = this.parseImplementsInterfaces(),
            i = this.parseConstDirectives(),
            a = this.parseFieldsDefinition();
        if (n.length === 0 && i.length === 0 && a.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.INTERFACE_TYPE_EXTENSION,
            name: r,
            interfaces: n,
            directives: i,
            fields: a
        });
    }
    /**
     * UnionTypeExtension :
     *   - extend union Name Directives[Const]? UnionMemberTypes
     *   - extend union Name Directives[Const]
     */
    parseUnionTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("union");
        const r = this.parseName(),
            n = this.parseConstDirectives(),
            i = this.parseUnionMemberTypes();
        if (n.length === 0 && i.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.UNION_TYPE_EXTENSION,
            name: r,
            directives: n,
            types: i
        });
    }
    /**
     * EnumTypeExtension :
     *   - extend enum Name Directives[Const]? EnumValuesDefinition
     *   - extend enum Name Directives[Const]
     */
    parseEnumTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("enum");
        const r = this.parseName(),
            n = this.parseConstDirectives(),
            i = this.parseEnumValuesDefinition();
        if (n.length === 0 && i.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.ENUM_TYPE_EXTENSION,
            name: r,
            directives: n,
            values: i
        });
    }
    /**
     * InputObjectTypeExtension :
     *   - extend input Name Directives[Const]? InputFieldsDefinition
     *   - extend input Name Directives[Const]
     */
    parseInputObjectTypeExtension() {
        const e = this._lexer.token;
        this.expectKeyword("extend"), this.expectKeyword("input");
        const r = this.parseName(),
            n = this.parseConstDirectives(),
            i = this.parseInputFieldsDefinition();
        if (n.length === 0 && i.length === 0)
            throw this.unexpected();
        return this.node(e, {
            kind: K.INPUT_OBJECT_TYPE_EXTENSION,
            name: r,
            directives: n,
            fields: i
        });
    }
    /**
     * ```
     * DirectiveDefinition :
     *   - Description? directive @ Name ArgumentsDefinition? `repeatable`? on DirectiveLocations
     * ```
     */
    parseDirectiveDefinition() {
        const e = this._lexer.token,
            r = this.parseDescription();
        this.expectKeyword("directive"), this.expectToken(I.AT);
        const n = this.parseName(),
            i = this.parseArgumentDefs(),
            a = this.expectOptionalKeyword("repeatable");
        this.expectKeyword("on");
        const s = this.parseDirectiveLocations();
        return this.node(e, {
            kind: K.DIRECTIVE_DEFINITION,
            description: r,
            name: n,
            arguments: i,
            repeatable: a,
            locations: s
        });
    }
    /**
     * DirectiveLocations :
     *   - `|`? DirectiveLocation
     *   - DirectiveLocations | DirectiveLocation
     */
    parseDirectiveLocations() {
        return this.delimitedMany(I.PIPE, this.parseDirectiveLocation);
    }
    /*
     * DirectiveLocation :
     *   - ExecutableDirectiveLocation
     *   - TypeSystemDirectiveLocation
     *
     * ExecutableDirectiveLocation : one of
     *   `QUERY`
     *   `MUTATION`
     *   `SUBSCRIPTION`
     *   `FIELD`
     *   `FRAGMENT_DEFINITION`
     *   `FRAGMENT_SPREAD`
     *   `INLINE_FRAGMENT`
     *
     * TypeSystemDirectiveLocation : one of
     *   `SCHEMA`
     *   `SCALAR`
     *   `OBJECT`
     *   `FIELD_DEFINITION`
     *   `ARGUMENT_DEFINITION`
     *   `INTERFACE`
     *   `UNION`
     *   `ENUM`
     *   `ENUM_VALUE`
     *   `INPUT_OBJECT`
     *   `INPUT_FIELD_DEFINITION`
     */
    parseDirectiveLocation() {
        const e = this._lexer.token,
            r = this.parseName();
        if (Object.prototype.hasOwnProperty.call(Ca, r.value))
            return r;
        throw this.unexpected(e);
    }
    // Core parsing utility functions
    /**
     * Returns a node that, if configured to do so, sets a "loc" field as a
     * location object, used to identify the place in the source that created a
     * given parsed object.
     */
    node(e, r) {
        return this._options.noLocation !== !0 && (r.loc = new B3(
            e,
            this._lexer.lastToken,
            this._lexer.source
        )), r;
    }
    /**
     * Determines if the next token is of a given kind
     */
    peek(e) {
        return this._lexer.token.kind === e;
    }
    /**
     * If the next token is of the given kind, return that token after advancing the lexer.
     * Otherwise, do not change the parser state and throw an error.
     */
    expectToken(e) {
        const r = this._lexer.token;
        if (r.kind === e)
            return this.advanceLexer(), r;
        throw je(
            this._lexer.source,
            r.start,
            `Expected ${Cl(e)}, found ${ii(r)}.`
        );
    }
    /**
     * If the next token is of the given kind, return "true" after advancing the lexer.
     * Otherwise, do not change the parser state and return "false".
     */
    expectOptionalToken(e) {
        return this._lexer.token.kind === e ? (this.advanceLexer(), !0) : !1;
    }
    /**
     * If the next token is a given keyword, advance the lexer.
     * Otherwise, do not change the parser state and throw an error.
     */
    expectKeyword(e) {
        const r = this._lexer.token;
        if (r.kind === I.NAME && r.value === e)
            this.advanceLexer();
        else
            throw je(
                this._lexer.source,
                r.start,
                `Expected "${e}", found ${ii(r)}.`
            );
    }
    /**
     * If the next token is a given keyword, return "true" after advancing the lexer.
     * Otherwise, do not change the parser state and return "false".
     */
    expectOptionalKeyword(e) {
        const r = this._lexer.token;
        return r.kind === I.NAME && r.value === e ? (this.advanceLexer(), !0) : !1;
    }
    /**
     * Helper function for creating an error when an unexpected lexed token is encountered.
     */
    unexpected(e) {
        const r = e ? ? this._lexer.token;
        return je(
            this._lexer.source,
            r.start,
            `Unexpected ${ii(r)}.`
        );
    }
    /**
     * Returns a possibly empty list of parse nodes, determined by the parseFn.
     * This list begins with a lex token of openKind and ends with a lex token of closeKind.
     * Advances the parser to the next lex token after the closing token.
     */
    any(e, r, n) {
        this.expectToken(e);
        const i = [];
        for (; !this.expectOptionalToken(n);)
            i.push(r.call(this));
        return i;
    }
    /**
     * Returns a list of parse nodes, determined by the parseFn.
     * It can be empty only if open token is missing otherwise it will always return non-empty list
     * that begins with a lex token of openKind and ends with a lex token of closeKind.
     * Advances the parser to the next lex token after the closing token.
     */
    optionalMany(e, r, n) {
        if (this.expectOptionalToken(e)) {
            const i = [];
            do
                i.push(r.call(this));
            while (!this.expectOptionalToken(n));
            return i;
        }
        return [];
    }
    /**
     * Returns a non-empty list of parse nodes, determined by the parseFn.
     * This list begins with a lex token of openKind and ends with a lex token of closeKind.
     * Advances the parser to the next lex token after the closing token.
     */
    many(e, r, n) {
        this.expectToken(e);
        const i = [];
        do
            i.push(r.call(this));
        while (!this.expectOptionalToken(n));
        return i;
    }
    /**
     * Returns a non-empty list of parse nodes, determined by the parseFn.
     * This list may begin with a lex token of delimiterKind followed by items separated by lex tokens of tokenKind.
     * Advances the parser to the next lex token after last item in the list.
     */
    delimitedMany(e, r) {
        this.expectOptionalToken(e);
        const n = [];
        do
            n.push(r.call(this));
        while (this.expectOptionalToken(e));
        return n;
    }
    advanceLexer() {
        const {
            maxTokens: e
        } = this._options, r = this._lexer.advance();
        if (e !== void 0 && r.kind !== I.EOF && (++this._tokenCounter, this._tokenCounter > e))
            throw je(
                this._lexer.source,
                r.start,
                `Document contains more that ${e} tokens. Parsing aborted.`
            );
    }
}

function ii(t) {
    const e = t.value;
    return Cl(t.kind) + (e != null ? ` "${e}"` : "");
}

function Cl(t) {
    return W3(t) ? `"${t}"` : t;
}

function hy(t) {
    return `"${t.replace(fy, py)}"`;
}
const fy = /[\x00-\x1f\x22\x5c\x7f-\x9f]/g;

function py(t) {
    return _y[t.charCodeAt(0)];
}
const _y = [
        "\\u0000",
        "\\u0001",
        "\\u0002",
        "\\u0003",
        "\\u0004",
        "\\u0005",
        "\\u0006",
        "\\u0007",
        "\\b",
        "\\t",
        "\\n",
        "\\u000B",
        "\\f",
        "\\r",
        "\\u000E",
        "\\u000F",
        "\\u0010",
        "\\u0011",
        "\\u0012",
        "\\u0013",
        "\\u0014",
        "\\u0015",
        "\\u0016",
        "\\u0017",
        "\\u0018",
        "\\u0019",
        "\\u001A",
        "\\u001B",
        "\\u001C",
        "\\u001D",
        "\\u001E",
        "\\u001F",
        "",
        "",
        '\\"',
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        // 2F
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        // 3F
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        // 4F
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "\\\\",
        "",
        "",
        "",
        // 5F
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        // 6F
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "\\u007F",
        "\\u0080",
        "\\u0081",
        "\\u0082",
        "\\u0083",
        "\\u0084",
        "\\u0085",
        "\\u0086",
        "\\u0087",
        "\\u0088",
        "\\u0089",
        "\\u008A",
        "\\u008B",
        "\\u008C",
        "\\u008D",
        "\\u008E",
        "\\u008F",
        "\\u0090",
        "\\u0091",
        "\\u0092",
        "\\u0093",
        "\\u0094",
        "\\u0095",
        "\\u0096",
        "\\u0097",
        "\\u0098",
        "\\u0099",
        "\\u009A",
        "\\u009B",
        "\\u009C",
        "\\u009D",
        "\\u009E",
        "\\u009F"
    ],
    ro = Object.freeze({});

function It(t, e, r = pl) {
    const n = /* @__PURE__ */ new Map();
    for (const g of Object.values(K))
        n.set(g, gy(e, g));
    let i, a = Array.isArray(t),
        s = [t],
        l = -1,
        c = [],
        u = t,
        h, d;
    const f = [],
        p = [];
    do {
        l++;
        const g = l === s.length,
            b = g && c.length !== 0;
        if (g) {
            if (h = p.length === 0 ? void 0 : f[f.length - 1], u = d, d = p.pop(), b)
                if (a) {
                    u = u.slice();
                    let F = 0;
                    for (const [x, k] of c) {
                        const D = x - F;
                        k === null ? (u.splice(D, 1), F++) : u[D] = k;
                    }
                } else {
                    u = Object.defineProperties({},
                        Object.getOwnPropertyDescriptors(u)
                    );
                    for (const [F, x] of c)
                        u[F] = x;
                }
            l = i.index, s = i.keys, c = i.edits, a = i.inArray, i = i.prev;
        } else if (d) {
            if (h = a ? l : s[l], u = d[h], u == null)
                continue;
            f.push(h);
        }
        let C;
        if (!Array.isArray(u)) {
            var m, y;
            Zo(u) || oi(!1, `Invalid AST Node: ${to(u)}.`);
            const F = g ? (m = n.get(u.kind)) === null || m === void 0 ? void 0 : m.leave : (y = n.get(u.kind)) === null || y === void 0 ? void 0 : y.enter;
            if (C = F == null ? void 0 : F.call(e, u, h, d, f, p), C === ro)
                break;
            if (C === !1) {
                if (!g) {
                    f.pop();
                    continue;
                }
            } else if (C !== void 0 && (c.push([h, C]), !g))
                if (Zo(C))
                    u = C;
                else {
                    f.pop();
                    continue;
                }
        }
        if (C === void 0 && b && c.push([h, u]), g)
            f.pop();
        else {
            var v;
            i = {
                inArray: a,
                index: l,
                keys: s,
                edits: c,
                prev: i
            }, a = Array.isArray(u), s = a ? u : (v = r[u.kind]) !== null && v !== void 0 ? v : [], l = -1, c = [], d && p.push(d), d = u;
        }
    } while (i !== void 0);
    return c.length !== 0 ? c[c.length - 1][1] : t;
}

function gy(t, e) {
    const r = t[e];
    return typeof r == "object" ? r : typeof r == "function" ? {
        enter: r,
        leave: void 0
    } : {
        enter: t.enter,
        leave: t.leave
    };
}

function my(t) {
    return It(t, yy);
}
const vy = 80,
    yy = {
        Name: {
            leave: (t) => t.value
        },
        Variable: {
            leave: (t) => "$" + t.name
        },
        // Document
        Document: {
            leave: (t) => J(t.definitions, `

`)
        },
        OperationDefinition: {
            leave(t) {
                const e = de("(", J(t.variableDefinitions, ", "), ")"),
                    r = J(
                        [
                            t.operation,
                            J([t.name, e]),
                            J(t.directives, " ")
                        ],
                        " "
                    );
                return (r === "query" ? "" : r + " ") + t.selectionSet;
            }
        },
        VariableDefinition: {
            leave: ({
                variable: t,
                type: e,
                defaultValue: r,
                directives: n
            }) => t + ": " + e + de(" = ", r) + de(" ", J(n, " "))
        },
        SelectionSet: {
            leave: ({
                selections: t
            }) => ft(t)
        },
        Field: {
            leave({
                alias: t,
                name: e,
                arguments: r,
                directives: n,
                selectionSet: i
            }) {
                const a = de("", t, ": ") + e;
                let s = a + de("(", J(r, ", "), ")");
                return s.length > vy && (s = a + de(`(
`, si(J(r, `
`)), `
)`)), J([s, J(n, " "), i], " ");
            }
        },
        Argument: {
            leave: ({
                name: t,
                value: e
            }) => t + ": " + e
        },
        // Fragments
        FragmentSpread: {
            leave: ({
                name: t,
                directives: e
            }) => "..." + t + de(" ", J(e, " "))
        },
        InlineFragment: {
            leave: ({
                typeCondition: t,
                directives: e,
                selectionSet: r
            }) => J(
                [
                    "...",
                    de("on ", t),
                    J(e, " "),
                    r
                ],
                " "
            )
        },
        FragmentDefinition: {
            leave: ({
                name: t,
                typeCondition: e,
                variableDefinitions: r,
                directives: n,
                selectionSet: i
            }) => (
                // or removed in the future.
                `fragment ${t}${de("(", J(r, ", "), ")")} on ${e} ${de("", J(n, " "), " ")}` + i
            )
        },
        // Value
        IntValue: {
            leave: ({
                value: t
            }) => t
        },
        FloatValue: {
            leave: ({
                value: t
            }) => t
        },
        StringValue: {
            leave: ({
                value: t,
                block: e
            }) => e ? U3(t) : hy(t)
        },
        BooleanValue: {
            leave: ({
                value: t
            }) => t ? "true" : "false"
        },
        NullValue: {
            leave: () => "null"
        },
        EnumValue: {
            leave: ({
                value: t
            }) => t
        },
        ListValue: {
            leave: ({
                values: t
            }) => "[" + J(t, ", ") + "]"
        },
        ObjectValue: {
            leave: ({
                fields: t
            }) => "{" + J(t, ", ") + "}"
        },
        ObjectField: {
            leave: ({
                name: t,
                value: e
            }) => t + ": " + e
        },
        // Directive
        Directive: {
            leave: ({
                name: t,
                arguments: e
            }) => "@" + t + de("(", J(e, ", "), ")")
        },
        // Type
        NamedType: {
            leave: ({
                name: t
            }) => t
        },
        ListType: {
            leave: ({
                type: t
            }) => "[" + t + "]"
        },
        NonNullType: {
            leave: ({
                type: t
            }) => t + "!"
        },
        // Type System Definitions
        SchemaDefinition: {
            leave: ({
                description: t,
                directives: e,
                operationTypes: r
            }) => de("", t, `
`) + J(["schema", J(e, " "), ft(r)], " ")
        },
        OperationTypeDefinition: {
            leave: ({
                operation: t,
                type: e
            }) => t + ": " + e
        },
        ScalarTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                directives: r
            }) => de("", t, `
`) + J(["scalar", e, J(r, " ")], " ")
        },
        ObjectTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                interfaces: r,
                directives: n,
                fields: i
            }) => de("", t, `
`) + J(
                [
                    "type",
                    e,
                    de("implements ", J(r, " & ")),
                    J(n, " "),
                    ft(i)
                ],
                " "
            )
        },
        FieldDefinition: {
            leave: ({
                description: t,
                name: e,
                arguments: r,
                type: n,
                directives: i
            }) => de("", t, `
`) + e + (Yo(r) ? de(`(
`, si(J(r, `
`)), `
)`) : de("(", J(r, ", "), ")")) + ": " + n + de(" ", J(i, " "))
        },
        InputValueDefinition: {
            leave: ({
                description: t,
                name: e,
                type: r,
                defaultValue: n,
                directives: i
            }) => de("", t, `
`) + J(
                [e + ": " + r, de("= ", n), J(i, " ")],
                " "
            )
        },
        InterfaceTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                interfaces: r,
                directives: n,
                fields: i
            }) => de("", t, `
`) + J(
                [
                    "interface",
                    e,
                    de("implements ", J(r, " & ")),
                    J(n, " "),
                    ft(i)
                ],
                " "
            )
        },
        UnionTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                directives: r,
                types: n
            }) => de("", t, `
`) + J(
                ["union", e, J(r, " "), de("= ", J(n, " | "))],
                " "
            )
        },
        EnumTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                directives: r,
                values: n
            }) => de("", t, `
`) + J(["enum", e, J(r, " "), ft(n)], " ")
        },
        EnumValueDefinition: {
            leave: ({
                description: t,
                name: e,
                directives: r
            }) => de("", t, `
`) + J([e, J(r, " ")], " ")
        },
        InputObjectTypeDefinition: {
            leave: ({
                description: t,
                name: e,
                directives: r,
                fields: n
            }) => de("", t, `
`) + J(["input", e, J(r, " "), ft(n)], " ")
        },
        DirectiveDefinition: {
            leave: ({
                description: t,
                name: e,
                arguments: r,
                repeatable: n,
                locations: i
            }) => de("", t, `
`) + "directive @" + e + (Yo(r) ? de(`(
`, si(J(r, `
`)), `
)`) : de("(", J(r, ", "), ")")) + (n ? " repeatable" : "") + " on " + J(i, " | ")
        },
        SchemaExtension: {
            leave: ({
                directives: t,
                operationTypes: e
            }) => J(
                ["extend schema", J(t, " "), ft(e)],
                " "
            )
        },
        ScalarTypeExtension: {
            leave: ({
                name: t,
                directives: e
            }) => J(["extend scalar", t, J(e, " ")], " ")
        },
        ObjectTypeExtension: {
            leave: ({
                name: t,
                interfaces: e,
                directives: r,
                fields: n
            }) => J(
                [
                    "extend type",
                    t,
                    de("implements ", J(e, " & ")),
                    J(r, " "),
                    ft(n)
                ],
                " "
            )
        },
        InterfaceTypeExtension: {
            leave: ({
                name: t,
                interfaces: e,
                directives: r,
                fields: n
            }) => J(
                [
                    "extend interface",
                    t,
                    de("implements ", J(e, " & ")),
                    J(r, " "),
                    ft(n)
                ],
                " "
            )
        },
        UnionTypeExtension: {
            leave: ({
                name: t,
                directives: e,
                types: r
            }) => J(
                [
                    "extend union",
                    t,
                    J(e, " "),
                    de("= ", J(r, " | "))
                ],
                " "
            )
        },
        EnumTypeExtension: {
            leave: ({
                name: t,
                directives: e,
                values: r
            }) => J(["extend enum", t, J(e, " "), ft(r)], " ")
        },
        InputObjectTypeExtension: {
            leave: ({
                name: t,
                directives: e,
                fields: r
            }) => J(["extend input", t, J(e, " "), ft(r)], " ")
        }
    };

function J(t, e = "") {
    var r;
    return (r = t == null ? void 0 : t.filter((n) => n).join(e)) !== null && r !== void 0 ? r : "";
}

function ft(t) {
    return de(`{
`, si(J(t, `
`)), `
}`);
}

function de(t, e, r = "") {
    return e != null && e !== "" ? t + e + r : "";
}

function si(t) {
    return de("  ", t.replace(/\n/g, `
  `));
}

function Yo(t) {
    var e;
    return (e = t == null ? void 0 : t.some((r) => r.includes(`
`))) !== null && e !== void 0 ? e : !1;
}

function Jo(t) {
    return t.kind === K.FIELD || t.kind === K.FRAGMENT_SPREAD || t.kind === K.INLINE_FRAGMENT;
}

function jn(t, e) {
    var r = t.directives;
    return !r || !r.length ? !0 : wy(r).every(function(n) {
        var i = n.directive,
            a = n.ifArgument,
            s = !1;
        return a.value.kind === "Variable" ? (s = e && e[a.value.name.value], le(s !== void 0, 70, i.name.value)) : s = a.value.value, i.name.value === "skip" ? !s : s;
    });
}

function Ln(t, e, r) {
    var n = new Set(t),
        i = n.size;
    return It(e, {
        Directive: function(a) {
            if (n.delete(a.name.value) && (!r || !n.size))
                return ro;
        }
    }), r ? !n.size : n.size < i;
}

function by(t) {
    return t && Ln(["client", "export"], t, !0);
}

function Cy(t) {
    var e = t.name.value;
    return e === "skip" || e === "include";
}

function wy(t) {
    var e = [];
    return t && t.length && t.forEach(function(r) {
        if (Cy(r)) {
            var n = r.arguments,
                i = r.name.value;
            le(n && n.length === 1, 71, i);
            var a = n[0];
            le(a.name && a.name.value === "if", 72, i);
            var s = a.value;
            le(s && (s.kind === "Variable" || s.kind === "BooleanValue"), 73, i), e.push({
                directive: r,
                ifArgument: a
            });
        }
    }), e;
}
const Ty = () => /* @__PURE__ */ Object.create(null),
    {
        forEach: ky,
        slice: Xo
    } = Array.prototype,
    {
        hasOwnProperty: Ny
    } = Object.prototype;
let Zr = class wl {
    constructor(e = !0, r = Ty) {
        this.weakness = e, this.makeData = r;
    }
    lookup() {
        return this.lookupArray(arguments);
    }
    lookupArray(e) {
        let r = this;
        return ky.call(e, (n) => r = r.getChildTrie(n)), Ny.call(r, "data") ? r.data : r.data = this.makeData(Xo.call(e));
    }
    peek() {
        return this.peekArray(arguments);
    }
    peekArray(e) {
        let r = this;
        for (let n = 0, i = e.length; r && n < i; ++n) {
            const a = r.mapFor(e[n], !1);
            r = a && a.get(e[n]);
        }
        return r && r.data;
    }
    remove() {
        return this.removeArray(arguments);
    }
    removeArray(e) {
        let r;
        if (e.length) {
            const n = e[0],
                i = this.mapFor(n, !1),
                a = i && i.get(n);
            a && (r = a.removeArray(Xo.call(e, 1)), !a.data && !a.weak && !(a.strong && a.strong.size) && i.delete(n));
        } else
            r = this.data, delete this.data;
        return r;
    }
    getChildTrie(e) {
        const r = this.mapFor(e, !0);
        let n = r.get(e);
        return n || r.set(e, n = new wl(this.weakness, this.makeData)), n;
    }
    mapFor(e, r) {
        return this.weakness && xy(e) ? this.weak || (r ? this.weak = /* @__PURE__ */ new WeakMap() : void 0) : this.strong || (r ? this.strong = /* @__PURE__ */ new Map() : void 0);
    }
};

function xy(t) {
    switch (typeof t) {
        case "object":
            if (t === null)
                break;
        case "function":
            return !0;
    }
    return !1;
}
var Fy = pt(function() {
        return navigator.product;
    }) == "ReactNative",
    Kr = typeof WeakMap == "function" && !(Fy && !global.HermesInternal),
    Tl = typeof WeakSet == "function",
    kl = typeof Symbol == "function" && typeof Symbol.for == "function",
    Fi = kl && Symbol.asyncIterator;
pt(function() {
    return window.document.createElement;
});
pt(function() {
    return navigator.userAgent.indexOf("jsdom") >= 0;
});

function De(t) {
    return t !== null && typeof t == "object";
}

function Ay(t, e) {
    var r = e,
        n = [];
    t.definitions.forEach(function(a) {
        if (a.kind === "OperationDefinition")
            throw Ye(
                74,
                a.operation,
                a.name ? " named '".concat(a.name.value, "'") : ""
            );
        a.kind === "FragmentDefinition" && n.push(a);
    }), typeof r > "u" && (le(n.length === 1, 75, n.length), r = n[0].name.value);
    var i = T(T({}, t), {
        definitions: nt([{
            kind: "OperationDefinition",
            // OperationTypeNode is an enum
            operation: "query",
            selectionSet: {
                kind: "SelectionSet",
                selections: [{
                    kind: "FragmentSpread",
                    name: {
                        kind: "Name",
                        value: r
                    }
                }]
            }
        }], t.definitions, !0)
    });
    return i;
}

function Ai(t) {
    t === void 0 && (t = []);
    var e = {};
    return t.forEach(function(r) {
        e[r.name.value] = r;
    }), e;
}

function Ei(t, e) {
    switch (t.kind) {
        case "InlineFragment":
            return t;
        case "FragmentSpread":
            {
                var r = t.name.value;
                if (typeof e == "function")
                    return e(r);
                var n = e && e[r];
                return le(n, 76, r),
                n || null;
            }
        default:
            return null;
    }
}

function Ey() {}
class Ta {
    constructor(e = 1 / 0, r = Ey) {
        this.max = e, this.dispose = r, this.map = /* @__PURE__ */ new Map(), this.newest = null, this.oldest = null;
    }
    has(e) {
        return this.map.has(e);
    }
    get(e) {
        const r = this.getNode(e);
        return r && r.value;
    }
    get size() {
        return this.map.size;
    }
    getNode(e) {
        const r = this.map.get(e);
        if (r && r !== this.newest) {
            const {
                older: n,
                newer: i
            } = r;
            i && (i.older = n), n && (n.newer = i), r.older = this.newest, r.older.newer = r, r.newer = null, this.newest = r, r === this.oldest && (this.oldest = i);
        }
        return r;
    }
    set(e, r) {
        let n = this.getNode(e);
        return n ? n.value = r : (n = {
            key: e,
            value: r,
            newer: null,
            older: this.newest
        }, this.newest && (this.newest.newer = n), this.newest = n, this.oldest = this.oldest || n, this.map.set(e, n), n.value);
    }
    clean() {
        for (; this.oldest && this.map.size > this.max;)
            this.delete(this.oldest.key);
    }
    delete(e) {
        const r = this.map.get(e);
        return r ? (r === this.newest && (this.newest = r.older), r === this.oldest && (this.oldest = r.newer), r.newer && (r.newer.older = r.older), r.older && (r.older.newer = r.newer), this.map.delete(e), this.dispose(r.value, e), !0) : !1;
    }
}

function ka() {}
const My = ka,
    Sy = typeof WeakRef < "u" ? WeakRef : function(t) {
        return {
            deref: () => t
        };
    },
    Iy = typeof WeakMap < "u" ? WeakMap : Map,
    Dy = typeof FinalizationRegistry < "u" ? FinalizationRegistry : function() {
        return {
            register: ka,
            unregister: ka
        };
    },
    Oy = 10024;
class pi {
    constructor(e = 1 / 0, r = My) {
        this.max = e, this.dispose = r, this.map = new Iy(), this.newest = null, this.oldest = null, this.unfinalizedNodes = /* @__PURE__ */ new Set(), this.finalizationScheduled = !1, this.size = 0, this.finalize = () => {
            const n = this.unfinalizedNodes.values();
            for (let i = 0; i < Oy; i++) {
                const a = n.next().value;
                if (!a)
                    break;
                this.unfinalizedNodes.delete(a);
                const s = a.key;
                delete a.key, a.keyRef = new Sy(s), this.registry.register(s, a, a);
            }
            this.unfinalizedNodes.size > 0 ? queueMicrotask(this.finalize) : this.finalizationScheduled = !1;
        }, this.registry = new Dy(this.deleteNode.bind(this));
    }
    has(e) {
        return this.map.has(e);
    }
    get(e) {
        const r = this.getNode(e);
        return r && r.value;
    }
    getNode(e) {
        const r = this.map.get(e);
        if (r && r !== this.newest) {
            const {
                older: n,
                newer: i
            } = r;
            i && (i.older = n), n && (n.newer = i), r.older = this.newest, r.older.newer = r, r.newer = null, this.newest = r, r === this.oldest && (this.oldest = i);
        }
        return r;
    }
    set(e, r) {
        let n = this.getNode(e);
        return n ? n.value = r : (n = {
            key: e,
            value: r,
            newer: null,
            older: this.newest
        }, this.newest && (this.newest.newer = n), this.newest = n, this.oldest = this.oldest || n, this.scheduleFinalization(n), this.map.set(e, n), this.size++, n.value);
    }
    clean() {
        for (; this.oldest && this.size > this.max;)
            this.deleteNode(this.oldest);
    }
    deleteNode(e) {
        e === this.newest && (this.newest = e.older), e === this.oldest && (this.oldest = e.newer), e.newer && (e.newer.older = e.older), e.older && (e.older.newer = e.newer), this.size--;
        const r = e.key || e.keyRef && e.keyRef.deref();
        this.dispose(e.value, r), e.keyRef ? this.registry.unregister(e) : this.unfinalizedNodes.delete(e), r && this.map.delete(r);
    }
    delete(e) {
        const r = this.map.get(e);
        return r ? (this.deleteNode(r), !0) : !1;
    }
    scheduleFinalization(e) {
        this.unfinalizedNodes.add(e), this.finalizationScheduled || (this.finalizationScheduled = !0, queueMicrotask(this.finalize));
    }
}
var Ki = /* @__PURE__ */ new WeakSet();

function Nl(t) {
    t.size <= (t.max || -1) || Ki.has(t) || (Ki.add(t), setTimeout(function() {
        t.clean(), Ki.delete(t);
    }, 100));
}
var xl = function(t, e) {
        var r = new pi(t, e);
        return r.set = function(n, i) {
            var a = pi.prototype.set.call(this, n, i);
            return Nl(this), a;
        }, r;
    },
    Ly = function(t, e) {
        var r = new Ta(t, e);
        return r.set = function(n, i) {
            var a = Ta.prototype.set.call(this, n, i);
            return Nl(this), a;
        }, r;
    },
    Ry = Symbol.for("apollo.cacheSize"),
    Dt = T({}, va[Ry]),
    gr = {};

function Fl(t, e) {
    gr[t] = e;
}
var Py = globalThis.__DEV__ !== !1 ? Vy : void 0,
    By = globalThis.__DEV__ !== !1 ? qy : void 0,
    $y = globalThis.__DEV__ !== !1 ? Al : void 0;

function jy() {
    var t = {
        parser: 1e3,
        canonicalStringify: 1e3,
        print: 2e3,
        "documentTransform.cache": 2e3,
        "queryManager.getDocumentInfo": 2e3,
        "PersistedQueryLink.persistedQueryHashes": 2e3,
        "fragmentRegistry.transform": 2e3,
        "fragmentRegistry.lookup": 1e3,
        "fragmentRegistry.findFragmentSpreads": 4e3,
        "cache.fragmentQueryDocuments": 1e3,
        "removeTypenameFromVariables.getVariableDefinitions": 2e3,
        "inMemoryCache.maybeBroadcastWatch": 5e3,
        "inMemoryCache.executeSelectionSet": 5e4,
        "inMemoryCache.executeSubSelectedArray": 1e4
    };
    return Object.fromEntries(Object.entries(t).map(function(e) {
        var r = e[0],
            n = e[1];
        return [
            r,
            Dt[r] || n
        ];
    }));
}

function Vy() {
    var t, e, r, n, i;
    if (globalThis.__DEV__ === !1)
        throw new Error("only supported in development mode");
    return {
        limits: jy(),
        sizes: T({
            print: (t = gr.print) === null || t === void 0 ? void 0 : t.call(gr),
            parser: (e = gr.parser) === null || e === void 0 ? void 0 : e.call(gr),
            canonicalStringify: (r = gr.canonicalStringify) === null || r === void 0 ? void 0 : r.call(gr),
            links: xa(this.link),
            queryManager: {
                getDocumentInfo: this.queryManager.transformCache.size,
                documentTransforms: Ml(this.queryManager.documentTransform)
            }
        }, (i = (n = this.cache).getMemoryInternals) === null || i === void 0 ? void 0 : i.call(n))
    };
}

function Al() {
    return {
        cache: {
            fragmentQueryDocuments: Jt(this.getFragmentDoc)
        }
    };
}

function qy() {
    var t = this.config.fragments;
    return T(T({}, Al.apply(this)), {
        addTypenameDocumentTransform: Ml(this.addTypenameTransform),
        inMemoryCache: {
            executeSelectionSet: Jt(this.storeReader.executeSelectionSet),
            executeSubSelectedArray: Jt(this.storeReader.executeSubSelectedArray),
            maybeBroadcastWatch: Jt(this.maybeBroadcastWatch)
        },
        fragmentRegistry: {
            findFragmentSpreads: Jt(t == null ? void 0 : t.findFragmentSpreads),
            lookup: Jt(t == null ? void 0 : t.lookup),
            transform: Jt(t == null ? void 0 : t.transform)
        }
    });
}

function Uy(t) {
    return !!t && "dirtyKey" in t;
}

function Jt(t) {
    return Uy(t) ? t.size : void 0;
}

function El(t) {
    return t != null;
}

function Ml(t) {
    return Na(t).map(function(e) {
        return {
            cache: e
        };
    });
}

function Na(t) {
    return t ? nt(nt([
        Jt(t == null ? void 0 : t.performWork)
    ], Na(t == null ? void 0 : t.left), !0), Na(t == null ? void 0 : t.right), !0).filter(El) : [];
}

function xa(t) {
    var e;
    return t ? nt(nt([
        (e = t == null ? void 0 : t.getMemoryInternals) === null || e === void 0 ? void 0 : e.call(t)
    ], xa(t == null ? void 0 : t.left), !0), xa(t == null ? void 0 : t.right), !0).filter(El) : [];
}
var er = Object.assign(function(e) {
    return JSON.stringify(e, Qy);
}, {
    reset: function() {
        Rr = new Ly(
            Dt.canonicalStringify || 1e3
            /* defaultCacheSizes.canonicalStringify */
        );
    }
});
globalThis.__DEV__ !== !1 && Fl("canonicalStringify", function() {
    return Rr.size;
});
var Rr;
er.reset();

function Qy(t, e) {
    if (e && typeof e == "object") {
        var r = Object.getPrototypeOf(e);
        if (r === Object.prototype || r === null) {
            var n = Object.keys(e);
            if (n.every(Wy))
                return e;
            var i = JSON.stringify(n),
                a = Rr.get(i);
            if (!a) {
                n.sort();
                var s = JSON.stringify(n);
                a = Rr.get(s) || n, Rr.set(i, a), Rr.set(s, a);
            }
            var l = Object.create(r);
            return a.forEach(function(c) {
                l[c] = e[c];
            }), l;
        }
    }
    return e;
}

function Wy(t, e, r) {
    return e === 0 || r[e - 1] <= t;
}

function $r(t) {
    return {
        __ref: String(t)
    };
}

function ge(t) {
    return !!(t && typeof t == "object" && typeof t.__ref == "string");
}

function zy(t) {
    return De(t) && t.kind === "Document" && Array.isArray(t.definitions);
}

function Hy(t) {
    return t.kind === "StringValue";
}

function Gy(t) {
    return t.kind === "BooleanValue";
}

function Zy(t) {
    return t.kind === "IntValue";
}

function Ky(t) {
    return t.kind === "FloatValue";
}

function Yy(t) {
    return t.kind === "Variable";
}

function Jy(t) {
    return t.kind === "ObjectValue";
}

function Xy(t) {
    return t.kind === "ListValue";
}

function e4(t) {
    return t.kind === "EnumValue";
}

function t4(t) {
    return t.kind === "NullValue";
}

function Ur(t, e, r, n) {
    if (Zy(r) || Ky(r))
        t[e.value] = Number(r.value);
    else if (Gy(r) || Hy(r))
        t[e.value] = r.value;
    else if (Jy(r)) {
        var i = {};
        r.fields.map(function(s) {
            return Ur(i, s.name, s.value, n);
        }), t[e.value] = i;
    } else if (Yy(r)) {
        var a = (n || {})[r.name.value];
        t[e.value] = a;
    } else if (Xy(r))
        t[e.value] = r.values.map(function(s) {
            var l = {};
            return Ur(l, e, s, n), l[e.value];
        });
    else if (e4(r))
        t[e.value] = r.value;
    else if (t4(r))
        t[e.value] = null;
    else
        throw Ye(85, e.value, r.kind);
}

function r4(t, e) {
    var r = null;
    t.directives && (r = {}, t.directives.forEach(function(i) {
        r[i.name.value] = {}, i.arguments && i.arguments.forEach(function(a) {
            var s = a.name,
                l = a.value;
            return Ur(r[i.name.value], s, l, e);
        });
    }));
    var n = null;
    return t.arguments && t.arguments.length && (n = {}, t.arguments.forEach(function(i) {
        var a = i.name,
            s = i.value;
        return Ur(n, a, s, e);
    })), Sl(t.name.value, n, r);
}
var n4 = [
        "connection",
        "include",
        "skip",
        "client",
        "rest",
        "export",
        "nonreactive"
    ],
    _n = er,
    Sl = Object.assign(function(t, e, r) {
        if (e && r && r.connection && r.connection.key)
            if (r.connection.filter && r.connection.filter.length > 0) {
                var n = r.connection.filter ? r.connection.filter : [];
                n.sort();
                var i = {};
                return n.forEach(function(l) {
                    i[l] = e[l];
                }), "".concat(r.connection.key, "(").concat(_n(i), ")");
            } else
                return r.connection.key;
        var a = t;
        if (e) {
            var s = _n(e);
            a += "(".concat(s, ")");
        }
        return r && Object.keys(r).forEach(function(l) {
            n4.indexOf(l) === -1 && (r[l] && Object.keys(r[l]).length ? a += "@".concat(l, "(").concat(_n(r[l]), ")") : a += "@".concat(l));
        }), a;
    }, {
        setStringify: function(t) {
            var e = _n;
            return _n = t, e;
        }
    });

function Mi(t, e) {
    if (t.arguments && t.arguments.length) {
        var r = {};
        return t.arguments.forEach(function(n) {
            var i = n.name,
                a = n.value;
            return Ur(r, i, a, e);
        }), r;
    }
    return null;
}

function nr(t) {
    return t.alias ? t.alias.value : t.name.value;
}

function Fa(t, e, r) {
    for (var n, i = 0, a = e.selections; i < a.length; i++) {
        var s = a[i];
        if (ir(s)) {
            if (s.name.value === "__typename")
                return t[nr(s)];
        } else n ? n.push(s) : n = [s];
    }
    if (typeof t.__typename == "string")
        return t.__typename;
    if (n)
        for (var l = 0, c = n; l < c.length; l++) {
            var s = c[l],
                u = Fa(t, Ei(s, r).selectionSet, r);
            if (typeof u == "string")
                return u;
        }
}

function ir(t) {
    return t.kind === "Field";
}

function i4(t) {
    return t.kind === "InlineFragment";
}

function Vn(t) {
    le(t && t.kind === "Document", 77);
    var e = t.definitions.filter(function(r) {
        return r.kind !== "FragmentDefinition";
    }).map(function(r) {
        if (r.kind !== "OperationDefinition")
            throw Ye(78, r.kind);
        return r;
    });
    return le(e.length <= 1, 79, e.length), t;
}

function qn(t) {
    return Vn(t), t.definitions.filter(function(e) {
        return e.kind === "OperationDefinition";
    })[0];
}

function Aa(t) {
    return t.definitions.filter(function(e) {
        return e.kind === "OperationDefinition" && !!e.name;
    }).map(function(e) {
        return e.name.value;
    })[0] || null;
}

function Si(t) {
    return t.definitions.filter(function(e) {
        return e.kind === "FragmentDefinition";
    });
}

function Il(t) {
    var e = qn(t);
    return le(e && e.operation === "query", 80), e;
}

function a4(t) {
    le(t.kind === "Document", 81), le(t.definitions.length <= 1, 82);
    var e = t.definitions[0];
    return le(e.kind === "FragmentDefinition", 83), e;
}

function Un(t) {
    Vn(t);
    for (var e, r = 0, n = t.definitions; r < n.length; r++) {
        var i = n[r];
        if (i.kind === "OperationDefinition") {
            var a = i.operation;
            if (a === "query" || a === "mutation" || a === "subscription")
                return i;
        }
        i.kind === "FragmentDefinition" && !e && (e = i);
    }
    if (e)
        return e;
    throw Ye(84);
}

function no(t) {
    var e = /* @__PURE__ */ Object.create(null),
        r = t && t.variableDefinitions;
    return r && r.length && r.forEach(function(n) {
        n.defaultValue && Ur(e, n.variable.name, n.defaultValue);
    }), e;
}
const o4 = () => /* @__PURE__ */ Object.create(null),
    {
        forEach: s4,
        slice: l4
    } = Array.prototype,
    {
        hasOwnProperty: c4
    } = Object.prototype;
class io {
    constructor(e = !0, r = o4) {
        this.weakness = e, this.makeData = r;
    }
    lookup(...e) {
        return this.lookupArray(e);
    }
    lookupArray(e) {
        let r = this;
        return s4.call(e, (n) => r = r.getChildTrie(n)), c4.call(r, "data") ? r.data : r.data = this.makeData(l4.call(e));
    }
    peek(...e) {
        return this.peekArray(e);
    }
    peekArray(e) {
        let r = this;
        for (let n = 0, i = e.length; r && n < i; ++n) {
            const a = this.weakness && es(e[n]) ? r.weak : r.strong;
            r = a && a.get(e[n]);
        }
        return r && r.data;
    }
    getChildTrie(e) {
        const r = this.weakness && es(e) ? this.weak || (this.weak = /* @__PURE__ */ new WeakMap()) : this.strong || (this.strong = /* @__PURE__ */ new Map());
        let n = r.get(e);
        return n || r.set(e, n = new io(this.weakness, this.makeData)), n;
    }
}

function es(t) {
    switch (typeof t) {
        case "object":
            if (t === null)
                break;
        case "function":
            return !0;
    }
    return !1;
}
let Ue = null;
const ts = {};
let u4 = 1;
const d4 = () => class {
    constructor() {
        this.id = [
            "slot",
            u4++,
            Date.now(),
            Math.random().toString(36).slice(2)
        ].join(":");
    }
    hasValue() {
        for (let e = Ue; e; e = e.parent)
            if (this.id in e.slots) {
                const r = e.slots[this.id];
                if (r === ts)
                    break;
                return e !== Ue && (Ue.slots[this.id] = r), !0;
            }
        return Ue && (Ue.slots[this.id] = ts), !1;
    }
    getValue() {
        if (this.hasValue())
            return Ue.slots[this.id];
    }
    withValue(e, r, n, i) {
        const a = {
                __proto__: null,
                [this.id]: e
            },
            s = Ue;
        Ue = {
            parent: s,
            slots: a
        };
        try {
            return r.apply(i, n);
        } finally {
            Ue = s;
        }
    }
    // Capture the current context and wrap a callback function so that it
    // reestablishes the captured context when called.
    static bind(e) {
        const r = Ue;
        return function() {
            const n = Ue;
            try {
                return Ue = r, e.apply(this, arguments);
            } finally {
                Ue = n;
            }
        };
    }
    // Immediately run a callback function without any captured context.
    static noContext(e, r, n) {
        if (Ue) {
            const i = Ue;
            try {
                return Ue = null, e.apply(n, r);
            } finally {
                Ue = i;
            }
        } else
            return e.apply(n, r);
    }
};

function rs(t) {
    try {
        return t();
    } catch {}
}
const Yi = "@wry/context:Slot",
    h4 = (
        // Prefer globalThis when available.
        // https://github.com/benjamn/wryware/issues/347
        rs(() => globalThis) || // Fall back to global, which works in Node.js and may be converted by some
        // bundlers to the appropriate identifier (window, self, ...) depending on the
        // bundling target. https://github.com/endojs/endo/issues/576#issuecomment-1178515224
        rs(() => global) || // Otherwise, use a dummy host that's local to this module. We used to fall
        // back to using the Array constructor as a namespace, but that was flagged in
        // https://github.com/benjamn/wryware/issues/347, and can be avoided.
        /* @__PURE__ */
        Object.create(null)
    ),
    ns = h4,
    Dl = ns[Yi] || // Earlier versions of this package stored the globalKey property on the Array
    // constructor, so we check there as well, to prevent Slot class duplication.
    Array[Yi] || function(t) {
        try {
            Object.defineProperty(ns, Yi, {
                value: t,
                enumerable: !1,
                writable: !1,
                // When it was possible for globalHost to be the Array constructor (a
                // legacy Slot dedup strategy), it was important for the property to be
                // configurable:true so it could be deleted. That does not seem to be as
                // important when globalHost is the global object, but I don't want to
                // cause similar problems again, and configurable:true seems safest.
                // https://github.com/endojs/endo/issues/576#issuecomment-1178274008
                configurable: !0
            });
        } finally {
            return t;
        }
    }(d4()),
    Ii = new Dl(),
    {
        hasOwnProperty: f4
    } = Object.prototype,
    ao = Array.from || function(t) {
        const e = [];
        return t.forEach((r) => e.push(r)), e;
    };

function oo(t) {
    const {
        unsubscribe: e
    } = t;
    typeof e == "function" && (t.unsubscribe = void 0, e());
}
const Rn = [],
    p4 = 100;

function Qr(t, e) {
    if (!t)
        throw new Error(e || "assertion failure");
}

function Ol(t, e) {
    const r = t.length;
    return (
        // Unknown values are not equal to each other.
        r > 0 && // Both values must be ordinary (or both exceptional) to be equal.
        r === e.length && // The underlying value or exception must be the same.
        t[r - 1] === e[r - 1]
    );
}

function Ll(t) {
    switch (t.length) {
        case 0:
            throw new Error("unknown value");
        case 1:
            return t[0];
        case 2:
            throw t[1];
    }
}

function Rl(t) {
    return t.slice(0);
}
class Di {
    constructor(e) {
        this.fn = e, this.parents = /* @__PURE__ */ new Set(), this.childValues = /* @__PURE__ */ new Map(), this.dirtyChildren = null, this.dirty = !0, this.recomputing = !1, this.value = [], this.deps = null, ++Di.count;
    }
    peek() {
        if (this.value.length === 1 && !ar(this))
            return is(this), this.value[0];
    }
    // This is the most important method of the Entry API, because it
    // determines whether the cached this.value can be returned immediately,
    // or must be recomputed. The overall performance of the caching system
    // depends on the truth of the following observations: (1) this.dirty is
    // usually false, (2) this.dirtyChildren is usually null/empty, and thus
    // (3) valueGet(this.value) is usually returned without recomputation.
    recompute(e) {
        return Qr(!this.recomputing, "already recomputing"), is(this), ar(this) ? _4(this, e) : Ll(this.value);
    }
    setDirty() {
        this.dirty || (this.dirty = !0, Pl(this), oo(this));
    }
    dispose() {
        this.setDirty(), ql(this), so(this, (e, r) => {
            e.setDirty(), Ul(e, this);
        });
    }
    forget() {
        this.dispose();
    }
    dependOn(e) {
        e.add(this), this.deps || (this.deps = Rn.pop() || /* @__PURE__ */ new Set()), this.deps.add(e);
    }
    forgetDeps() {
        this.deps && (ao(this.deps).forEach((e) => e.delete(this)), this.deps.clear(), Rn.push(this.deps), this.deps = null);
    }
}
Di.count = 0;

function is(t) {
    const e = Ii.getValue();
    if (e)
        return t.parents.add(e), e.childValues.has(t) || e.childValues.set(t, []), ar(t) ? $l(e, t) : jl(e, t), e;
}

function _4(t, e) {
    return ql(t), Ii.withValue(t, g4, [t, e]), v4(t, e) && m4(t), Ll(t.value);
}

function g4(t, e) {
    t.recomputing = !0;
    const {
        normalizeResult: r
    } = t;
    let n;
    r && t.value.length === 1 && (n = Rl(t.value)), t.value.length = 0;
    try {
        if (t.value[0] = t.fn.apply(null, e), r && n && !Ol(n, t.value))
            try {
                t.value[0] = r(t.value[0], n[0]);
            } catch {}
    } catch (i) {
        t.value[1] = i;
    }
    t.recomputing = !1;
}

function ar(t) {
    return t.dirty || !!(t.dirtyChildren && t.dirtyChildren.size);
}

function m4(t) {
    t.dirty = !1, !ar(t) && Bl(t);
}

function Pl(t) {
    so(t, $l);
}

function Bl(t) {
    so(t, jl);
}

function so(t, e) {
    const r = t.parents.size;
    if (r) {
        const n = ao(t.parents);
        for (let i = 0; i < r; ++i)
            e(n[i], t);
    }
}

function $l(t, e) {
    Qr(t.childValues.has(e)), Qr(ar(e));
    const r = !ar(t);
    if (!t.dirtyChildren)
        t.dirtyChildren = Rn.pop() || /* @__PURE__ */ new Set();
    else if (t.dirtyChildren.has(e))
        return;
    t.dirtyChildren.add(e), r && Pl(t);
}

function jl(t, e) {
    Qr(t.childValues.has(e)), Qr(!ar(e));
    const r = t.childValues.get(e);
    r.length === 0 ? t.childValues.set(e, Rl(e.value)) : Ol(r, e.value) || t.setDirty(), Vl(t, e), !ar(t) && Bl(t);
}

function Vl(t, e) {
    const r = t.dirtyChildren;
    r && (r.delete(e), r.size === 0 && (Rn.length < p4 && Rn.push(r), t.dirtyChildren = null));
}

function ql(t) {
    t.childValues.size > 0 && t.childValues.forEach((e, r) => {
        Ul(t, r);
    }), t.forgetDeps(), Qr(t.dirtyChildren === null);
}

function Ul(t, e) {
    e.parents.delete(t), t.childValues.delete(e), Vl(t, e);
}

function v4(t, e) {
    if (typeof t.subscribe == "function")
        try {
            oo(t), t.unsubscribe = t.subscribe.apply(null, e);
        } catch {
            return t.setDirty(), !1;
        }
    return !0;
}
const y4 = {
    setDirty: !0,
    dispose: !0,
    forget: !0
    // Fully remove parent Entry from LRU cache and computation graph
};

function Ql(t) {
    const e = /* @__PURE__ */ new Map();

    function r(n) {
        const i = Ii.getValue();
        if (i) {
            let a = e.get(n);
            a || e.set(n, a = /* @__PURE__ */ new Set()), i.dependOn(a);
        }
    }
    return r.dirty = function(i, a) {
        const s = e.get(i);
        if (s) {
            const l = a && f4.call(y4, a) ? a : "setDirty";
            ao(s).forEach((c) => c[l]()), e.delete(i), oo(s);
        }
    }, r;
}
let as;

function b4(...t) {
    return (as || (as = new io(typeof WeakMap == "function"))).lookupArray(t);
}
const Ji = /* @__PURE__ */ new Set();

function Pn(t, {
    max: e = Math.pow(2, 16),
    keyArgs: r,
    makeCacheKey: n = b4,
    normalizeResult: i,
    subscribe: a,
    cache: s = Ta
} = /* @__PURE__ */ Object.create(null)) {
    const l = typeof s == "function" ? new s(e, (f) => f.dispose()) : s,
        c = function() {
            const f = n.apply(null, r ? r.apply(null, arguments) : arguments);
            if (f === void 0)
                return t.apply(null, arguments);
            let p = l.get(f);
            p || (l.set(f, p = new Di(t)), p.normalizeResult = i, p.subscribe = a, p.forget = () => l.delete(f));
            const m = p.recompute(Array.prototype.slice.call(arguments));
            return l.set(f, p), Ji.add(l), Ii.hasValue() || (Ji.forEach((y) => y.clean()), Ji.clear()), m;
        };
    Object.defineProperty(c, "size", {
        get: () => l.size,
        configurable: !1,
        enumerable: !1
    }), Object.freeze(c.options = {
        max: e,
        keyArgs: r,
        makeCacheKey: n,
        normalizeResult: i,
        subscribe: a,
        cache: l
    });

    function u(f) {
        const p = f && l.get(f);
        p && p.setDirty();
    }
    c.dirtyKey = u, c.dirty = function() {
        u(n.apply(null, arguments));
    };

    function h(f) {
        const p = f && l.get(f);
        if (p)
            return p.peek();
    }
    c.peekKey = h, c.peek = function() {
        return h(n.apply(null, arguments));
    };

    function d(f) {
        return f ? l.delete(f) : !1;
    }
    return c.forgetKey = d, c.forget = function() {
        return d(n.apply(null, arguments));
    }, c.makeCacheKey = n, c.getKey = r ? function() {
        return n.apply(null, r.apply(null, arguments));
    } : n, Object.freeze(c);
}

function C4(t) {
    return t;
}
var Wl = (
        /** @class */
        function() {
            function t(e, r) {
                r === void 0 && (r = /* @__PURE__ */ Object.create(null)), this.resultCache = Tl ? /* @__PURE__ */ new WeakSet() : /* @__PURE__ */ new Set(), this.transform = e, r.getCacheKey && (this.getCacheKey = r.getCacheKey), this.cached = r.cache !== !1, this.resetCache();
            }
            return t.prototype.getCacheKey = function(e) {
                return [e];
            }, t.identity = function() {
                return new t(C4, {
                    cache: !1
                });
            }, t.split = function(e, r, n) {
                return n === void 0 && (n = t.identity()), Object.assign(new t(
                    function(i) {
                        var a = e(i) ? r : n;
                        return a.transformDocument(i);
                    },
                    // Reasonably assume both `left` and `right` transforms handle their own caching
                    {
                        cache: !1
                    }
                ), {
                    left: r,
                    right: n
                });
            }, t.prototype.resetCache = function() {
                var e = this;
                if (this.cached) {
                    var r = new Zr(Kr);
                    this.performWork = Pn(t.prototype.performWork.bind(this), {
                        makeCacheKey: function(n) {
                            var i = e.getCacheKey(n);
                            if (i)
                                return le(Array.isArray(i), 69), r.lookupArray(i);
                        },
                        max: Dt["documentTransform.cache"],
                        cache: pi
                    });
                }
            }, t.prototype.performWork = function(e) {
                return Vn(e), this.transform(e);
            }, t.prototype.transformDocument = function(e) {
                if (this.resultCache.has(e))
                    return e;
                var r = this.performWork(e);
                return this.resultCache.add(r), r;
            }, t.prototype.concat = function(e) {
                var r = this;
                return Object.assign(new t(
                    function(n) {
                        return e.transformDocument(r.transformDocument(n));
                    },
                    // Reasonably assume both transforms handle their own caching
                    {
                        cache: !1
                    }
                ), {
                    left: this,
                    right: e
                });
            }, t;
        }()
    ),
    xn, Oi = Object.assign(function(t) {
        var e = xn.get(t);
        return e || (e = my(t), xn.set(t, e)), e;
    }, {
        reset: function() {
            xn = new xl(
                Dt.print || 2e3
                /* defaultCacheSizes.print */
            );
        }
    });
Oi.reset();
globalThis.__DEV__ !== !1 && Fl("print", function() {
    return xn ? xn.size : 0;
});
var Oe = Array.isArray;

function bt(t) {
    return Array.isArray(t) && t.length > 0;
}
var os = {
    kind: K.FIELD,
    name: {
        kind: K.NAME,
        value: "__typename"
    }
};

function zl(t, e) {
    return !t || t.selectionSet.selections.every(function(r) {
        return r.kind === K.FRAGMENT_SPREAD && zl(e[r.name.value], e);
    });
}

function w4(t) {
    return zl(qn(t) || a4(t), Ai(Si(t))) ? null : t;
}

function T4(t) {
    var e = /* @__PURE__ */ new Map(),
        r = /* @__PURE__ */ new Map();
    return t.forEach(function(n) {
            n && (n.name ? e.set(n.name, n) : n.test && r.set(n.test, n));
        }),
        function(n) {
            var i = e.get(n.name.value);
            return !i && r.size && r.forEach(function(a, s) {
                s(n) && (i = a);
            }), i;
        };
}

function ss(t) {
    var e = /* @__PURE__ */ new Map();
    return function(n) {
        n === void 0 && (n = t);
        var i = e.get(n);
        return i || e.set(n, i = {
            // Variable and fragment spread names used directly within this
            // operation or fragment definition, as identified by key. These sets
            // will be populated during the first traversal of the document in
            // removeDirectivesFromDocument below.
            variables: /* @__PURE__ */ new Set(),
            fragmentSpreads: /* @__PURE__ */ new Set()
        }), i;
    };
}

function Hl(t, e) {
    Vn(e);
    for (var r = ss(""), n = ss(""), i = function(g) {
            for (var b = 0, C = void 0; b < g.length && (C = g[b]); ++b)
                if (!Oe(C)) {
                    if (C.kind === K.OPERATION_DEFINITION)
                        return r(C.name && C.name.value);
                    if (C.kind === K.FRAGMENT_DEFINITION)
                        return n(C.name.value);
                }
            return globalThis.__DEV__ !== !1 && le.error(86), null;
        }, a = 0, s = e.definitions.length - 1; s >= 0; --s)
        e.definitions[s].kind === K.OPERATION_DEFINITION && ++a;
    var l = T4(t),
        c = function(g) {
            return bt(g) && g.map(l).some(function(b) {
                return b && b.remove;
            });
        },
        u = /* @__PURE__ */ new Map(),
        h = !1,
        d = {
            enter: function(g) {
                if (c(g.directives))
                    return h = !0, null;
            }
        },
        f = It(e, {
            // These two AST node types share the same implementation, defined above.
            Field: d,
            InlineFragment: d,
            VariableDefinition: {
                enter: function() {
                    return !1;
                }
            },
            Variable: {
                enter: function(g, b, C, F, x) {
                    var k = i(x);
                    k && k.variables.add(g.name.value);
                }
            },
            FragmentSpread: {
                enter: function(g, b, C, F, x) {
                    if (c(g.directives))
                        return h = !0, null;
                    var k = i(x);
                    k && k.fragmentSpreads.add(g.name.value);
                }
            },
            FragmentDefinition: {
                enter: function(g, b, C, F) {
                    u.set(JSON.stringify(F), g);
                },
                leave: function(g, b, C, F) {
                    var x = u.get(JSON.stringify(F));
                    if (g === x)
                        return g;
                    if (
                        // This logic applies only if the document contains one or more
                        // operations, since removing all fragments from a document containing
                        // only fragments makes the document useless.
                        a > 0 && g.selectionSet.selections.every(function(k) {
                            return k.kind === K.FIELD && k.name.value === "__typename";
                        })
                    )
                        return n(g.name.value).removed = !0, h = !0, null;
                }
            },
            Directive: {
                leave: function(g) {
                    if (l(g))
                        return h = !0, null;
                }
            }
        });
    if (!h)
        return e;
    var p = function(g) {
            return g.transitiveVars || (g.transitiveVars = new Set(g.variables), g.removed || g.fragmentSpreads.forEach(function(b) {
                p(n(b)).transitiveVars.forEach(function(C) {
                    g.transitiveVars.add(C);
                });
            })), g;
        },
        m = /* @__PURE__ */ new Set();
    f.definitions.forEach(function(g) {
        g.kind === K.OPERATION_DEFINITION ? p(r(g.name && g.name.value)).fragmentSpreads.forEach(function(b) {
                m.add(b);
            }) : g.kind === K.FRAGMENT_DEFINITION && // If there are no operations in the document, then all fragment
            // definitions count as usages of their own fragment names. This heuristic
            // prevents accidentally removing all fragment definitions from the
            // document just because it contains no operations that use the fragments.
            a === 0 && !n(g.name.value).removed && m.add(g.name.value);
    }), m.forEach(function(g) {
        p(n(g)).fragmentSpreads.forEach(function(b) {
            m.add(b);
        });
    });
    var y = function(g) {
            return !! // A fragment definition will be removed if there are no spreads that refer
                // to it, or the fragment was explicitly removed because it had no fields
                // other than __typename.
                (!m.has(g) || n(g).removed);
        },
        v = {
            enter: function(g) {
                if (y(g.name.value))
                    return null;
            }
        };
    return w4(It(f, {
        // If the fragment is going to be removed, then leaving any dangling
        // FragmentSpread nodes with the same name would be a mistake.
        FragmentSpread: v,
        // This is where the fragment definition is actually removed.
        FragmentDefinition: v,
        OperationDefinition: {
            leave: function(g) {
                if (g.variableDefinitions) {
                    var b = p(
                        // If an operation is anonymous, we use the empty string as its key.
                        r(g.name && g.name.value)
                    ).transitiveVars;
                    if (b.size < g.variableDefinitions.length)
                        return T(T({}, g), {
                            variableDefinitions: g.variableDefinitions.filter(function(C) {
                                return b.has(C.variable.name.value);
                            })
                        });
                }
            }
        }
    }));
}
var lo = Object.assign(function(t) {
    return It(t, {
        SelectionSet: {
            enter: function(e, r, n) {
                if (!(n && n.kind === K.OPERATION_DEFINITION)) {
                    var i = e.selections;
                    if (i) {
                        var a = i.some(function(l) {
                            return ir(l) && (l.name.value === "__typename" || l.name.value.lastIndexOf("__", 0) === 0);
                        });
                        if (!a) {
                            var s = n;
                            if (!(ir(s) && s.directives && s.directives.some(function(l) {
                                    return l.name.value === "export";
                                })))
                                return T(T({}, e), {
                                    selections: nt(nt([], i, !0), [os], !1)
                                });
                        }
                    }
                }
            }
        }
    });
}, {
    added: function(t) {
        return t === os;
    }
});

function k4(t) {
    var e = Un(t),
        r = e.operation;
    if (r === "query")
        return t;
    var n = It(t, {
        OperationDefinition: {
            enter: function(i) {
                return T(T({}, i), {
                    operation: "query"
                });
            }
        }
    });
    return n;
}

function Gl(t) {
    Vn(t);
    var e = Hl([{
        test: function(r) {
            return r.name.value === "client";
        },
        remove: !0
    }], t);
    return e;
}
var N4 = Object.prototype.hasOwnProperty;

function ls() {
    for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
    return Li(t);
}

function Li(t) {
    var e = t[0] || {},
        r = t.length;
    if (r > 1)
        for (var n = new or(), i = 1; i < r; ++i)
            e = n.merge(e, t[i]);
    return e;
}
var x4 = function(t, e, r) {
        return this.merge(t[r], e[r]);
    },
    or = (
        /** @class */
        function() {
            function t(e) {
                e === void 0 && (e = x4), this.reconciler = e, this.isObject = De, this.pastCopies = /* @__PURE__ */ new Set();
            }
            return t.prototype.merge = function(e, r) {
                for (var n = this, i = [], a = 2; a < arguments.length; a++)
                    i[a - 2] = arguments[a];
                return De(r) && De(e) ? (Object.keys(r).forEach(function(s) {
                    if (N4.call(e, s)) {
                        var l = e[s];
                        if (r[s] !== l) {
                            var c = n.reconciler.apply(n, nt([
                                e,
                                r,
                                s
                            ], i, !1));
                            c !== l && (e = n.shallowCopyForMerge(e), e[s] = c);
                        }
                    } else
                        e = n.shallowCopyForMerge(e), e[s] = r[s];
                }), e) : r;
            }, t.prototype.shallowCopyForMerge = function(e) {
                return De(e) && (this.pastCopies.has(e) || (Array.isArray(e) ? e = e.slice(0) : e = T({
                    __proto__: Object.getPrototypeOf(e)
                }, e), this.pastCopies.add(e))), e;
            }, t;
        }()
    );

function F4(t, e) {
    var r = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
    if (r) return (r = r.call(t)).next.bind(r);
    if (Array.isArray(t) || (r = A4(t)) || e) {
        r && (t = r);
        var n = 0;
        return function() {
            return n >= t.length ? {
                done: !0
            } : {
                done: !1,
                value: t[n++]
            };
        };
    }
    throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}

function A4(t, e) {
    if (t) {
        if (typeof t == "string") return cs(t, e);
        var r = Object.prototype.toString.call(t).slice(8, -1);
        if (r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set") return Array.from(t);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return cs(t, e);
    }
}

function cs(t, e) {
    (e == null || e > t.length) && (e = t.length);
    for (var r = 0, n = new Array(e); r < e; r++)
        n[r] = t[r];
    return n;
}

function us(t, e) {
    for (var r = 0; r < e.length; r++) {
        var n = e[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n);
    }
}

function co(t, e, r) {
    return e && us(t.prototype, e), r && us(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
    }), t;
}
var uo = function() {
        return typeof Symbol == "function";
    },
    ho = function(t) {
        return uo() && !!Symbol[t];
    },
    fo = function(t) {
        return ho(t) ? Symbol[t] : "@@" + t;
    };
uo() && !ho("observable") && (Symbol.observable = Symbol("observable"));
var E4 = fo("iterator"),
    Ea = fo("observable"),
    Zl = fo("species");

function _i(t, e) {
    var r = t[e];
    if (r != null) {
        if (typeof r != "function") throw new TypeError(r + " is not a function");
        return r;
    }
}

function gn(t) {
    var e = t.constructor;
    return e !== void 0 && (e = e[Zl], e === null && (e = void 0)), e !== void 0 ? e : Ne;
}

function M4(t) {
    return t instanceof Ne;
}

function Wr(t) {
    Wr.log ? Wr.log(t) : setTimeout(function() {
        throw t;
    });
}

function li(t) {
    Promise.resolve().then(function() {
        try {
            t();
        } catch (e) {
            Wr(e);
        }
    });
}

function Kl(t) {
    var e = t._cleanup;
    if (e !== void 0 && (t._cleanup = void 0, !!e))
        try {
            if (typeof e == "function")
                e();
            else {
                var r = _i(e, "unsubscribe");
                r && r.call(e);
            }
        } catch (n) {
            Wr(n);
        }
}

function Ma(t) {
    t._observer = void 0, t._queue = void 0, t._state = "closed";
}

function S4(t) {
    var e = t._queue;
    if (e) {
        t._queue = void 0, t._state = "ready";
        for (var r = 0; r < e.length && (Yl(t, e[r].type, e[r].value), t._state !== "closed"); ++r)
        ;
    }
}

function Yl(t, e, r) {
    t._state = "running";
    var n = t._observer;
    try {
        var i = _i(n, e);
        switch (e) {
            case "next":
                i && i.call(n, r);
                break;
            case "error":
                if (Ma(t), i) i.call(n, r);
                else throw r;
                break;
            case "complete":
                Ma(t), i && i.call(n);
                break;
        }
    } catch (a) {
        Wr(a);
    }
    t._state === "closed" ? Kl(t) : t._state === "running" && (t._state = "ready");
}

function Xi(t, e, r) {
    if (t._state !== "closed") {
        if (t._state === "buffering") {
            t._queue.push({
                type: e,
                value: r
            });
            return;
        }
        if (t._state !== "ready") {
            t._state = "buffering", t._queue = [{
                type: e,
                value: r
            }], li(function() {
                return S4(t);
            });
            return;
        }
        Yl(t, e, r);
    }
}
var I4 = /* @__PURE__ */ function() {
        function t(r, n) {
            this._cleanup = void 0, this._observer = r, this._queue = void 0, this._state = "initializing";
            var i = new D4(this);
            try {
                this._cleanup = n.call(void 0, i);
            } catch (a) {
                i.error(a);
            }
            this._state === "initializing" && (this._state = "ready");
        }
        var e = t.prototype;
        return e.unsubscribe = function() {
            this._state !== "closed" && (Ma(this), Kl(this));
        }, co(t, [{
            key: "closed",
            get: function() {
                return this._state === "closed";
            }
        }]), t;
    }(),
    D4 = /* @__PURE__ */ function() {
        function t(r) {
            this._subscription = r;
        }
        var e = t.prototype;
        return e.next = function(n) {
            Xi(this._subscription, "next", n);
        }, e.error = function(n) {
            Xi(this._subscription, "error", n);
        }, e.complete = function() {
            Xi(this._subscription, "complete");
        }, co(t, [{
            key: "closed",
            get: function() {
                return this._subscription._state === "closed";
            }
        }]), t;
    }(),
    Ne = /* @__PURE__ */ function() {
        function t(r) {
            if (!(this instanceof t)) throw new TypeError("Observable cannot be called as a function");
            if (typeof r != "function") throw new TypeError("Observable initializer must be a function");
            this._subscriber = r;
        }
        var e = t.prototype;
        return e.subscribe = function(n) {
            return (typeof n != "object" || n === null) && (n = {
                next: n,
                error: arguments[1],
                complete: arguments[2]
            }), new I4(n, this._subscriber);
        }, e.forEach = function(n) {
            var i = this;
            return new Promise(function(a, s) {
                if (typeof n != "function") {
                    s(new TypeError(n + " is not a function"));
                    return;
                }

                function l() {
                    c.unsubscribe(), a();
                }
                var c = i.subscribe({
                    next: function(u) {
                        try {
                            n(u, l);
                        } catch (h) {
                            s(h), c.unsubscribe();
                        }
                    },
                    error: s,
                    complete: a
                });
            });
        }, e.map = function(n) {
            var i = this;
            if (typeof n != "function") throw new TypeError(n + " is not a function");
            var a = gn(this);
            return new a(function(s) {
                return i.subscribe({
                    next: function(l) {
                        try {
                            l = n(l);
                        } catch (c) {
                            return s.error(c);
                        }
                        s.next(l);
                    },
                    error: function(l) {
                        s.error(l);
                    },
                    complete: function() {
                        s.complete();
                    }
                });
            });
        }, e.filter = function(n) {
            var i = this;
            if (typeof n != "function") throw new TypeError(n + " is not a function");
            var a = gn(this);
            return new a(function(s) {
                return i.subscribe({
                    next: function(l) {
                        try {
                            if (!n(l)) return;
                        } catch (c) {
                            return s.error(c);
                        }
                        s.next(l);
                    },
                    error: function(l) {
                        s.error(l);
                    },
                    complete: function() {
                        s.complete();
                    }
                });
            });
        }, e.reduce = function(n) {
            var i = this;
            if (typeof n != "function") throw new TypeError(n + " is not a function");
            var a = gn(this),
                s = arguments.length > 1,
                l = !1,
                c = arguments[1],
                u = c;
            return new a(function(h) {
                return i.subscribe({
                    next: function(d) {
                        var f = !l;
                        if (l = !0, !f || s)
                            try {
                                u = n(u, d);
                            } catch (p) {
                                return h.error(p);
                            }
                        else
                            u = d;
                    },
                    error: function(d) {
                        h.error(d);
                    },
                    complete: function() {
                        if (!l && !s) return h.error(new TypeError("Cannot reduce an empty sequence"));
                        h.next(u), h.complete();
                    }
                });
            });
        }, e.concat = function() {
            for (var n = this, i = arguments.length, a = new Array(i), s = 0; s < i; s++)
                a[s] = arguments[s];
            var l = gn(this);
            return new l(function(c) {
                var u, h = 0;

                function d(f) {
                    u = f.subscribe({
                        next: function(p) {
                            c.next(p);
                        },
                        error: function(p) {
                            c.error(p);
                        },
                        complete: function() {
                            h === a.length ? (u = void 0, c.complete()) : d(l.from(a[h++]));
                        }
                    });
                }
                return d(n),
                    function() {
                        u && (u.unsubscribe(), u = void 0);
                    };
            });
        }, e.flatMap = function(n) {
            var i = this;
            if (typeof n != "function") throw new TypeError(n + " is not a function");
            var a = gn(this);
            return new a(function(s) {
                var l = [],
                    c = i.subscribe({
                        next: function(h) {
                            if (n)
                                try {
                                    h = n(h);
                                } catch (f) {
                                    return s.error(f);
                                }
                            var d = a.from(h).subscribe({
                                next: function(f) {
                                    s.next(f);
                                },
                                error: function(f) {
                                    s.error(f);
                                },
                                complete: function() {
                                    var f = l.indexOf(d);
                                    f >= 0 && l.splice(f, 1), u();
                                }
                            });
                            l.push(d);
                        },
                        error: function(h) {
                            s.error(h);
                        },
                        complete: function() {
                            u();
                        }
                    });

                function u() {
                    c.closed && l.length === 0 && s.complete();
                }
                return function() {
                    l.forEach(function(h) {
                        return h.unsubscribe();
                    }), c.unsubscribe();
                };
            });
        }, e[Ea] = function() {
            return this;
        }, t.from = function(n) {
            var i = typeof this == "function" ? this : t;
            if (n == null) throw new TypeError(n + " is not an object");
            var a = _i(n, Ea);
            if (a) {
                var s = a.call(n);
                if (Object(s) !== s) throw new TypeError(s + " is not an object");
                return M4(s) && s.constructor === i ? s : new i(function(l) {
                    return s.subscribe(l);
                });
            }
            if (ho("iterator") && (a = _i(n, E4), a))
                return new i(function(l) {
                    li(function() {
                        if (!l.closed) {
                            for (var c = F4(a.call(n)), u; !(u = c()).done;) {
                                var h = u.value;
                                if (l.next(h), l.closed) return;
                            }
                            l.complete();
                        }
                    });
                });
            if (Array.isArray(n))
                return new i(function(l) {
                    li(function() {
                        if (!l.closed) {
                            for (var c = 0; c < n.length; ++c)
                                if (l.next(n[c]), l.closed) return;
                            l.complete();
                        }
                    });
                });
            throw new TypeError(n + " is not observable");
        }, t.of = function() {
            for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
                i[a] = arguments[a];
            var s = typeof this == "function" ? this : t;
            return new s(function(l) {
                li(function() {
                    if (!l.closed) {
                        for (var c = 0; c < i.length; ++c)
                            if (l.next(i[c]), l.closed) return;
                        l.complete();
                    }
                });
            });
        }, co(t, null, [{
            key: Zl,
            get: function() {
                return this;
            }
        }]), t;
    }();
uo() && Object.defineProperty(Ne, Symbol("extensions"), {
    value: {
        symbol: Ea,
        hostReportError: Wr
    },
    configurable: !0
});

function O4(t) {
    var e, r = t.Symbol;
    if (typeof r == "function")
        if (r.observable)
            e = r.observable;
        else {
            typeof r.for == "function" ? e = r.for("https://github.com/benlesh/symbol-observable") : e = r("https://github.com/benlesh/symbol-observable");
            try {
                r.observable = e;
            } catch {}
        }
    else
        e = "@@observable";
    return e;
}
var Sr;
typeof self < "u" ? Sr = self : typeof window < "u" ? Sr = window : typeof global < "u" ? Sr = global : typeof module < "u" ? Sr = module : Sr = Function("return this")();
O4(Sr);
var ds = Ne.prototype,
    hs = "@@observable";
ds[hs] || (ds[hs] = function() {
    return this;
});
var L4 = Object.prototype.toString;

function Jl(t) {
    return Sa(t);
}

function Sa(t, e) {
    switch (L4.call(t)) {
        case "[object Array]":
            {
                if (e = e || /* @__PURE__ */ new Map(), e.has(t))
                    return e.get(t);
                var r = t.slice(0);
                return e.set(t, r),
                r.forEach(function(i, a) {
                    r[a] = Sa(i, e);
                }),
                r;
            }
        case "[object Object]":
            {
                if (e = e || /* @__PURE__ */ new Map(), e.has(t))
                    return e.get(t);
                var n = Object.create(Object.getPrototypeOf(t));
                return e.set(t, n),
                Object.keys(t).forEach(function(i) {
                    n[i] = Sa(t[i], e);
                }),
                n;
            }
        default:
            return t;
    }
}

function R4(t) {
    var e = /* @__PURE__ */ new Set([t]);
    return e.forEach(function(r) {
        De(r) && P4(r) === r && Object.getOwnPropertyNames(r).forEach(function(n) {
            De(r[n]) && e.add(r[n]);
        });
    }), t;
}

function P4(t) {
    if (globalThis.__DEV__ !== !1 && !Object.isFrozen(t))
        try {
            Object.freeze(t);
        } catch (e) {
            if (e instanceof TypeError)
                return null;
            throw e;
        }
    return t;
}

function Ia(t) {
    return globalThis.__DEV__ !== !1 && R4(t), t;
}

function Fn(t, e, r) {
    var n = [];
    t.forEach(function(i) {
        return i[e] && n.push(i);
    }), n.forEach(function(i) {
        return i[e](r);
    });
}

function ea(t, e, r) {
    return new Ne(function(n) {
        var i = {
            // Normally we would initialize promiseQueue to Promise.resolve(), but
            // in this case, for backwards compatibility, we need to be careful to
            // invoke the first callback synchronously.
            then: function(c) {
                return new Promise(function(u) {
                    return u(c());
                });
            }
        };

        function a(c, u) {
            return function(h) {
                if (c) {
                    var d = function() {
                        return n.closed ? (
                            /* will be swallowed */
                            0
                        ) : c(h);
                    };
                    i = i.then(d, d).then(function(f) {
                        return n.next(f);
                    }, function(f) {
                        return n.error(f);
                    });
                } else
                    n[u](h);
            };
        }
        var s = {
                next: a(e, "next"),
                error: a(r, "error"),
                complete: function() {
                    i.then(function() {
                        return n.complete();
                    });
                }
            },
            l = t.subscribe(s);
        return function() {
            return l.unsubscribe();
        };
    });
}

function Xl(t) {
    function e(r) {
        Object.defineProperty(t, r, {
            value: Ne
        });
    }
    return kl && Symbol.species && e(Symbol.species), e("@@species"), t;
}

function fs(t) {
    return t && typeof t.then == "function";
}
var Ir = (
    /** @class */
    function(t) {
        Ct(e, t);

        function e(r) {
            var n = t.call(this, function(i) {
                return n.addObserver(i),
                    function() {
                        return n.removeObserver(i);
                    };
            }) || this;
            return n.observers = /* @__PURE__ */ new Set(), n.promise = new Promise(function(i, a) {
                n.resolve = i, n.reject = a;
            }), n.handlers = {
                next: function(i) {
                    n.sub !== null && (n.latest = ["next", i], n.notify("next", i), Fn(n.observers, "next", i));
                },
                error: function(i) {
                    var a = n.sub;
                    a !== null && (a && setTimeout(function() {
                        return a.unsubscribe();
                    }), n.sub = null, n.latest = ["error", i], n.reject(i), n.notify("error", i), Fn(n.observers, "error", i));
                },
                complete: function() {
                    var i = n,
                        a = i.sub,
                        s = i.sources,
                        l = s === void 0 ? [] : s;
                    if (a !== null) {
                        var c = l.shift();
                        c ? fs(c) ? c.then(function(u) {
                            return n.sub = u.subscribe(n.handlers);
                        }, n.handlers.error) : n.sub = c.subscribe(n.handlers) : (a && setTimeout(function() {
                            return a.unsubscribe();
                        }), n.sub = null, n.latest && n.latest[0] === "next" ? n.resolve(n.latest[1]) : n.resolve(), n.notify("complete"), Fn(n.observers, "complete"));
                    }
                }
            }, n.nextResultListeners = /* @__PURE__ */ new Set(), n.cancel = function(i) {
                n.reject(i), n.sources = [], n.handlers.error(i);
            }, n.promise.catch(function(i) {}), typeof r == "function" && (r = [new Ne(r)]), fs(r) ? r.then(function(i) {
                return n.start(i);
            }, n.handlers.error) : n.start(r), n;
        }
        return e.prototype.start = function(r) {
            this.sub === void 0 && (this.sources = Array.from(r), this.handlers.complete());
        }, e.prototype.deliverLastMessage = function(r) {
            if (this.latest) {
                var n = this.latest[0],
                    i = r[n];
                i && i.call(r, this.latest[1]), this.sub === null && n === "next" && r.complete && r.complete();
            }
        }, e.prototype.addObserver = function(r) {
            this.observers.has(r) || (this.deliverLastMessage(r), this.observers.add(r));
        }, e.prototype.removeObserver = function(r) {
            this.observers.delete(r) && this.observers.size < 1 && this.handlers.complete();
        }, e.prototype.notify = function(r, n) {
            var i = this.nextResultListeners;
            i.size && (this.nextResultListeners = /* @__PURE__ */ new Set(), i.forEach(function(a) {
                return a(r, n);
            }));
        }, e.prototype.beforeNext = function(r) {
            var n = !1;
            this.nextResultListeners.add(function(i, a) {
                n || (n = !0, r(i, a));
            });
        }, e;
    }(Ne)
);
Xl(Ir);

function jr(t) {
    return "incremental" in t;
}

function B4(t) {
    return "hasNext" in t && "data" in t;
}

function $4(t) {
    return jr(t) || B4(t);
}

function j4(t) {
    return De(t) && "payload" in t;
}

function ec(t, e) {
    var r = t,
        n = new or();
    return jr(e) && bt(e.incremental) && e.incremental.forEach(function(i) {
        for (var a = i.data, s = i.path, l = s.length - 1; l >= 0; --l) {
            var c = s[l],
                u = !isNaN(+c),
                h = u ? [] : {};
            h[c] = a, a = h;
        }
        r = n.merge(r, a);
    }), r;
}

function ci(t) {
    var e = Da(t);
    return bt(e);
}

function Da(t) {
    var e = bt(t.errors) ? t.errors.slice(0) : [];
    return jr(t) && bt(t.incremental) && t.incremental.forEach(function(r) {
        r.errors && e.push.apply(e, r.errors);
    }), e;
}

function zr() {
    for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
    var r = /* @__PURE__ */ Object.create(null);
    return t.forEach(function(n) {
        n && Object.keys(n).forEach(function(i) {
            var a = n[i];
            a !== void 0 && (r[i] = a);
        });
    }), r;
}

function ta(t, e) {
    return zr(t, e, e.variables && {
        variables: zr(T(T({}, t && t.variables), e.variables))
    });
}

function ra(t) {
    return new Ne(function(e) {
        e.error(t);
    });
}
var tc = function(t, e, r) {
    var n = new Error(r);
    throw n.name = "ServerError", n.response = t, n.statusCode = t.status, n.result = e, n;
};

function V4(t) {
    for (var e = [
            "query",
            "operationName",
            "variables",
            "extensions",
            "context"
        ], r = 0, n = Object.keys(t); r < n.length; r++) {
        var i = n[r];
        if (e.indexOf(i) < 0)
            throw Ye(44, i);
    }
    return t;
}

function q4(t, e) {
    var r = T({}, t),
        n = function(a) {
            typeof a == "function" ? r = T(T({}, r), a(r)) : r = T(T({}, r), a);
        },
        i = function() {
            return T({}, r);
        };
    return Object.defineProperty(e, "setContext", {
        enumerable: !1,
        value: n
    }), Object.defineProperty(e, "getContext", {
        enumerable: !1,
        value: i
    }), e;
}

function U4(t) {
    var e = {
        variables: t.variables || {},
        extensions: t.extensions || {},
        operationName: t.operationName,
        query: t.query
    };
    return e.operationName || (e.operationName = typeof e.query != "string" ? Aa(e.query) || void 0 : ""), e;
}

function Q4(t, e) {
    var r = T({}, t),
        n = new Set(Object.keys(t));
    return It(e, {
        Variable: function(i, a, s) {
            s && s.kind !== "VariableDefinition" && n.delete(i.name.value);
        }
    }), n.forEach(function(i) {
        delete r[i];
    }), r;
}

function ps(t, e) {
    return e ? e(t) : Ne.of();
}

function mn(t) {
    return typeof t == "function" ? new Qn(t) : t;
}

function ai(t) {
    return t.request.length <= 1;
}
var Qn = (
        /** @class */
        function() {
            function t(e) {
                e && (this.request = e);
            }
            return t.empty = function() {
                return new t(function() {
                    return Ne.of();
                });
            }, t.from = function(e) {
                return e.length === 0 ? t.empty() : e.map(mn).reduce(function(r, n) {
                    return r.concat(n);
                });
            }, t.split = function(e, r, n) {
                var i = mn(r),
                    a = mn(n || new t(ps)),
                    s;
                return ai(i) && ai(a) ? s = new t(function(l) {
                    return e(l) ? i.request(l) || Ne.of() : a.request(l) || Ne.of();
                }) : s = new t(function(l, c) {
                    return e(l) ? i.request(l, c) || Ne.of() : a.request(l, c) || Ne.of();
                }), Object.assign(s, {
                    left: i,
                    right: a
                });
            }, t.execute = function(e, r) {
                return e.request(q4(r.context, U4(V4(r)))) || Ne.of();
            }, t.concat = function(e, r) {
                var n = mn(e);
                if (ai(n))
                    return globalThis.__DEV__ !== !1 && le.warn(36, n), n;
                var i = mn(r),
                    a;
                return ai(i) ? a = new t(function(s) {
                    return n.request(s, function(l) {
                        return i.request(l) || Ne.of();
                    }) || Ne.of();
                }) : a = new t(function(s, l) {
                    return n.request(s, function(c) {
                        return i.request(c, l) || Ne.of();
                    }) || Ne.of();
                }), Object.assign(a, {
                    left: n,
                    right: i
                });
            }, t.prototype.split = function(e, r, n) {
                return this.concat(t.split(e, r, n || new t(ps)));
            }, t.prototype.concat = function(e) {
                return t.concat(this, e);
            }, t.prototype.request = function(e, r) {
                throw Ye(37);
            }, t.prototype.onError = function(e, r) {
                if (r && r.error)
                    return r.error(e), !1;
                throw e;
            }, t.prototype.setOnError = function(e) {
                return this.onError = e, this;
            }, t;
        }()
    ),
    Oa = Qn.execute;

function W4(t) {
    var e, r = t[Symbol.asyncIterator]();
    return e = {
        next: function() {
            return r.next();
        }
    }, e[Symbol.asyncIterator] = function() {
        return this;
    }, e;
}

function z4(t) {
    var e = null,
        r = null,
        n = !1,
        i = [],
        a = [];

    function s(d) {
        if (!r) {
            if (a.length) {
                var f = a.shift();
                if (Array.isArray(f) && f[0])
                    return f[0]({
                        value: d,
                        done: !1
                    });
            }
            i.push(d);
        }
    }

    function l(d) {
        r = d;
        var f = a.slice();
        f.forEach(function(p) {
            p[1](d);
        }), !e || e();
    }

    function c() {
        n = !0;
        var d = a.slice();
        d.forEach(function(f) {
            f[0]({
                value: void 0,
                done: !0
            });
        }), !e || e();
    }
    e = function() {
        e = null, t.removeListener("data", s), t.removeListener("error", l), t.removeListener("end", c), t.removeListener("finish", c), t.removeListener("close", c);
    }, t.on("data", s), t.on("error", l), t.on("end", c), t.on("finish", c), t.on("close", c);

    function u() {
        return new Promise(function(d, f) {
            if (r)
                return f(r);
            if (i.length)
                return d({
                    value: i.shift(),
                    done: !1
                });
            if (n)
                return d({
                    value: void 0,
                    done: !0
                });
            a.push([d, f]);
        });
    }
    var h = {
        next: function() {
            return u();
        }
    };
    return Fi && (h[Symbol.asyncIterator] = function() {
        return this;
    }), h;
}

function H4(t) {
    var e = !1,
        r = {
            next: function() {
                return e ? Promise.resolve({
                    value: void 0,
                    done: !0
                }) : (e = !0, new Promise(function(n, i) {
                    t.then(function(a) {
                        n({
                            value: a,
                            done: !1
                        });
                    }).catch(i);
                }));
            }
        };
    return Fi && (r[Symbol.asyncIterator] = function() {
        return this;
    }), r;
}

function _s(t) {
    var e = {
        next: function() {
            return t.read();
        }
    };
    return Fi && (e[Symbol.asyncIterator] = function() {
        return this;
    }), e;
}

function G4(t) {
    return !!t.body;
}

function Z4(t) {
    return !!t.getReader;
}

function K4(t) {
    return !!(Fi && t[Symbol.asyncIterator]);
}

function Y4(t) {
    return !!t.stream;
}

function J4(t) {
    return !!t.arrayBuffer;
}

function X4(t) {
    return !!t.pipe;
}

function e6(t) {
    var e = t;
    if (G4(t) && (e = t.body), K4(e))
        return W4(e);
    if (Z4(e))
        return _s(e.getReader());
    if (Y4(e))
        return _s(e.stream().getReader());
    if (J4(e))
        return H4(e.arrayBuffer());
    if (X4(e))
        return z4(e);
    throw new Error("Unknown body type for responseIterator. Please pass a streamable response.");
}
var po = Symbol();

function t6(t) {
    return t.extensions ? Array.isArray(t.extensions[po]) : !1;
}

function rc(t) {
    return t.hasOwnProperty("graphQLErrors");
}
var r6 = function(t) {
        var e = nt(nt(nt([], t.graphQLErrors, !0), t.clientErrors, !0), t.protocolErrors, !0);
        return t.networkError && e.push(t.networkError), e.map(function(r) {
            return De(r) && r.message || "Error message not found.";
        }).join(`
`);
    },
    mr = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r) {
                var n = r.graphQLErrors,
                    i = r.protocolErrors,
                    a = r.clientErrors,
                    s = r.networkError,
                    l = r.errorMessage,
                    c = r.extraInfo,
                    u = t.call(this, l) || this;
                return u.name = "ApolloError", u.graphQLErrors = n || [], u.protocolErrors = i || [], u.clientErrors = a || [], u.networkError = s || null, u.message = l || r6(u), u.extraInfo = c, u.cause = nt(nt(nt([
                    s
                ], n || [], !0), i || [], !0), a || [], !0).find(function(h) {
                    return !!h;
                }) || null, u.__proto__ = e.prototype, u;
            }
            return e;
        }(Error)
    ),
    gs = Object.prototype.hasOwnProperty;

function n6(t, e) {
    return Kt(this, void 0, void 0, function() {
        var r, n, i, a, s, l, c, u, h, d, f, p, m, y, v, g, b, C, F, x, k, D, S, P;
        return Yt(this, function(L) {
            switch (L.label) {
                case 0:
                    if (TextDecoder === void 0)
                        throw new Error("TextDecoder must be defined in the environment: please import a polyfill.");
                    r = new TextDecoder("utf-8"), n = (P = t.headers) === null || P === void 0 ? void 0 : P.get("content-type"), i = "boundary=", a = n != null && n.includes(i) ? n == null ? void 0 : n.substring((n == null ? void 0 : n.indexOf(i)) + i.length).replace(/['"]/g, "").replace(/\;(.*)/gm, "").trim() : "-", s = `\r
--`.concat(a), l = "", c = e6(t), u = !0, L.label = 1;
                case 1:
                    return u ? [4, c.next()] : [3, 3];
                case 2:
                    for (h = L.sent(), d = h.value, f = h.done, p = typeof d == "string" ? d : r.decode(d), m = l.length - s.length + 1, u = !f, l += p, y = l.indexOf(s, m); y > -1;) {
                        if (v = void 0, D = [
                                l.slice(0, y),
                                l.slice(y + s.length)
                            ], v = D[0], l = D[1], g = v.indexOf(`\r
\r
`), b = i6(v.slice(0, g)), C = b["content-type"], C && C.toLowerCase().indexOf("application/json") === -1)
                            throw new Error("Unsupported patch content type: application/json is required.");
                        if (F = v.slice(g), F) {
                            if (x = nc(t, F), Object.keys(x).length > 1 || "data" in x || "incremental" in x || "errors" in x || "payload" in x)
                                if (j4(x)) {
                                    if (k = {}, "payload" in x) {
                                        if (Object.keys(x).length === 1 && x.payload === null)
                                            return [
                                                2
                                                /*return*/
                                            ];
                                        k = T({}, x.payload);
                                    }
                                    "errors" in x && (k = T(T({}, k), {
                                        extensions: T(T({}, "extensions" in k ? k.extensions : null), (S = {}, S[po] = x.errors, S))
                                    })), e(k);
                                } else
                                    e(x);
                            else if (
                                // If the chunk contains only a "hasNext: false", we can call
                                // observer.complete() immediately.
                                Object.keys(x).length === 1 && "hasNext" in x && !x.hasNext
                            )
                                return [
                                    2
                                    /*return*/
                                ];
                        }
                        y = l.indexOf(s);
                    }
                    return [3, 1];
                case 3:
                    return [
                        2
                        /*return*/
                    ];
            }
        });
    });
}

function i6(t) {
    var e = {};
    return t.split(`
`).forEach(function(r) {
        var n = r.indexOf(":");
        if (n > -1) {
            var i = r.slice(0, n).trim().toLowerCase(),
                a = r.slice(n + 1).trim();
            e[i] = a;
        }
    }), e;
}

function nc(t, e) {
    if (t.status >= 300) {
        var r = function() {
            try {
                return JSON.parse(e);
            } catch {
                return e;
            }
        };
        tc(t, r(), "Response not successful: Received status code ".concat(t.status));
    }
    try {
        return JSON.parse(e);
    } catch (i) {
        var n = i;
        throw n.name = "ServerParseError", n.response = t, n.statusCode = t.status, n.bodyText = e, n;
    }
}

function a6(t, e) {
    t.result && t.result.errors && t.result.data && e.next(t.result), e.error(t);
}

function o6(t) {
    return function(e) {
        return e.text().then(function(r) {
            return nc(e, r);
        }).then(function(r) {
            return !Array.isArray(r) && !gs.call(r, "data") && !gs.call(r, "errors") && tc(e, r, "Server response was missing for query '".concat(Array.isArray(t) ? t.map(function(n) {
                return n.operationName;
            }) : t.operationName, "'.")), r;
        });
    };
}
var La = function(t, e) {
        var r;
        try {
            r = JSON.stringify(t);
        } catch (i) {
            var n = Ye(40, e, i.message);
            throw n.parseError = i, n;
        }
        return r;
    },
    s6 = {
        includeQuery: !0,
        includeExtensions: !1,
        preserveHeaderCase: !1
    },
    l6 = {
        // headers are case insensitive (https://stackoverflow.com/a/5259004)
        accept: "*/*",
        // The content-type header describes the type of the body of the request, and
        // so it typically only is sent with requests that actually have bodies. One
        // could imagine that Apollo Client would remove this header when constructing
        // a GET request (which has no body), but we historically have not done that.
        // This means that browsers will preflight all Apollo Client requests (even
        // GET requests). Apollo Server's CSRF prevention feature (introduced in
        // AS3.7) takes advantage of this fact and does not block requests with this
        // header. If you want to drop this header from GET requests, then you should
        // probably replace it with a `apollo-require-preflight` header, or servers
        // with CSRF prevention enabled might block your GET request. See
        // https://www.apollographql.com/docs/apollo-server/security/cors/#preventing-cross-site-request-forgery-csrf
        // for more details.
        "content-type": "application/json"
    },
    c6 = {
        method: "POST"
    },
    u6 = {
        http: s6,
        headers: l6,
        options: c6
    },
    d6 = function(t, e) {
        return e(t);
    };

function h6(t, e) {
    for (var r = [], n = 2; n < arguments.length; n++)
        r[n - 2] = arguments[n];
    var i = {},
        a = {};
    r.forEach(function(d) {
        i = T(T(T({}, i), d.options), {
            headers: T(T({}, i.headers), d.headers)
        }), d.credentials && (i.credentials = d.credentials), a = T(T({}, a), d.http);
    }), i.headers && (i.headers = f6(i.headers, a.preserveHeaderCase));
    var s = t.operationName,
        l = t.extensions,
        c = t.variables,
        u = t.query,
        h = {
            operationName: s,
            variables: c
        };
    return a.includeExtensions && (h.extensions = l), a.includeQuery && (h.query = e(u, Oi)), {
        options: i,
        body: h
    };
}

function f6(t, e) {
    if (!e) {
        var r = {};
        return Object.keys(Object(t)).forEach(function(a) {
            r[a.toLowerCase()] = t[a];
        }), r;
    }
    var n = {};
    Object.keys(Object(t)).forEach(function(a) {
        n[a.toLowerCase()] = {
            originalName: a,
            value: t[a]
        };
    });
    var i = {};
    return Object.keys(n).forEach(function(a) {
        i[n[a].originalName] = n[a].value;
    }), i;
}
var p6 = function(t) {
        if (!t && typeof fetch > "u")
            throw Ye(38);
    },
    _6 = function(t, e) {
        var r = t.getContext(),
            n = r.uri;
        return n || (typeof e == "function" ? e(t) : e || "/graphql");
    };

function g6(t, e) {
    var r = [],
        n = function(d, f) {
            r.push("".concat(d, "=").concat(encodeURIComponent(f)));
        };
    if ("query" in e && n("query", e.query), e.operationName && n("operationName", e.operationName), e.variables) {
        var i = void 0;
        try {
            i = La(e.variables, "Variables map");
        } catch (d) {
            return {
                parseError: d
            };
        }
        n("variables", i);
    }
    if (e.extensions) {
        var a = void 0;
        try {
            a = La(e.extensions, "Extensions map");
        } catch (d) {
            return {
                parseError: d
            };
        }
        n("extensions", a);
    }
    var s = "",
        l = t,
        c = t.indexOf("#");
    c !== -1 && (s = t.substr(c), l = t.substr(0, c));
    var u = l.indexOf("?") === -1 ? "?" : "&",
        h = l + u + r.join("&") + s;
    return {
        newURI: h
    };
}
var ms = pt(function() {
        return fetch;
    }),
    m6 = function(t) {
        t === void 0 && (t = {});
        var e = t.uri,
            r = e === void 0 ? "/graphql" : e,
            n = t.fetch,
            i = t.print,
            a = i === void 0 ? d6 : i,
            s = t.includeExtensions,
            l = t.preserveHeaderCase,
            c = t.useGETForQueries,
            u = t.includeUnusedVariables,
            h = u === void 0 ? !1 : u,
            d = Mt(t, ["uri", "fetch", "print", "includeExtensions", "preserveHeaderCase", "useGETForQueries", "includeUnusedVariables"]);
        globalThis.__DEV__ !== !1 && p6(n || ms);
        var f = {
            http: {
                includeExtensions: s,
                preserveHeaderCase: l
            },
            options: d.fetchOptions,
            credentials: d.credentials,
            headers: d.headers
        };
        return new Qn(function(p) {
            var m = _6(p, r),
                y = p.getContext(),
                v = {};
            if (y.clientAwareness) {
                var g = y.clientAwareness,
                    b = g.name,
                    C = g.version;
                b && (v["apollographql-client-name"] = b), C && (v["apollographql-client-version"] = C);
            }
            var F = T(T({}, v), y.headers),
                x = {
                    http: y.http,
                    options: y.fetchOptions,
                    credentials: y.credentials,
                    headers: F
                };
            if (Ln(["client"], p.query)) {
                var k = Gl(p.query);
                if (!k)
                    return ra(new Error("HttpLink: Trying to send a client-only query to the server. To send to the server, ensure a non-client field is added to the query or set the `transformOptions.removeClientFields` option to `true`."));
                p.query = k;
            }
            var D = h6(p, a, u6, f, x),
                S = D.options,
                P = D.body;
            P.variables && !h && (P.variables = Q4(P.variables, p.query));
            var L;
            !S.signal && typeof AbortController < "u" && (L = new AbortController(), S.signal = L.signal);
            var N = function(z) {
                    return z.kind === "OperationDefinition" && z.operation === "mutation";
                },
                E = function(z) {
                    return z.kind === "OperationDefinition" && z.operation === "subscription";
                },
                O = E(Un(p.query)),
                U = Ln(["defer"], p.query);
            if (c && !p.query.definitions.some(N) && (S.method = "GET"), U || O) {
                S.headers = S.headers || {};
                var W = "multipart/mixed;";
                O && U && globalThis.__DEV__ !== !1 && le.warn(39), O ? W += "boundary=graphql;subscriptionSpec=1.0,application/json" : U && (W += "deferSpec=20220824,application/json"), S.headers.accept = W;
            }
            if (S.method === "GET") {
                var ie = g6(m, P),
                    $ = ie.newURI,
                    xe = ie.parseError;
                if (xe)
                    return ra(xe);
                m = $;
            } else
                try {
                    S.body = La(P, "Payload");
                } catch (z) {
                    return ra(z);
                }
            return new Ne(function(z) {
                var ae = n || pt(function() {
                        return fetch;
                    }) || ms,
                    Te = z.next.bind(z);
                return ae(m, S).then(function(ve) {
                        var Ee;
                        p.setContext({
                            response: ve
                        });
                        var R = (Ee = ve.headers) === null || Ee === void 0 ? void 0 : Ee.get("content-type");
                        return R !== null && /^multipart\/mixed/i.test(R) ? n6(ve, Te) : o6(p)(ve).then(Te);
                    }).then(function() {
                        L = void 0, z.complete();
                    }).catch(function(ve) {
                        L = void 0, a6(ve, z);
                    }),
                    function() {
                        L && L.abort();
                    };
            });
        });
    },
    v6 = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r) {
                r === void 0 && (r = {});
                var n = t.call(this, m6(r).request) || this;
                return n.options = r, n;
            }
            return e;
        }(Qn)
    );
const {
    toString: vs,
    hasOwnProperty: y6
} = Object.prototype, ys = Function.prototype.toString, Ra = /* @__PURE__ */ new Map();

function Ae(t, e) {
    try {
        return Pa(t, e);
    } finally {
        Ra.clear();
    }
}

function Pa(t, e) {
    if (t === e)
        return !0;
    const r = vs.call(t),
        n = vs.call(e);
    if (r !== n)
        return !1;
    switch (r) {
        case "[object Array]":
            if (t.length !== e.length)
                return !1;
        case "[object Object]":
            {
                if (Cs(t, e))
                    return !0;
                const i = bs(t),
                    a = bs(e),
                    s = i.length;
                if (s !== a.length)
                    return !1;
                for (let l = 0; l < s; ++l)
                    if (!y6.call(e, i[l]))
                        return !1;
                for (let l = 0; l < s; ++l) {
                    const c = i[l];
                    if (!Pa(t[c], e[c]))
                        return !1;
                }
                return !0;
            }
        case "[object Error]":
            return t.name === e.name && t.message === e.message;
        case "[object Number]":
            if (t !== t)
                return e !== e;
        case "[object Boolean]":
        case "[object Date]":
            return +t == +e;
        case "[object RegExp]":
        case "[object String]":
            return t == `${e}`;
        case "[object Map]":
        case "[object Set]":
            {
                if (t.size !== e.size)
                    return !1;
                if (Cs(t, e))
                    return !0;
                const i = t.entries(),
                    a = r === "[object Map]";
                for (;;) {
                    const s = i.next();
                    if (s.done)
                        break;
                    const [l, c] = s.value;
                    if (!e.has(l) || a && !Pa(c, e.get(l)))
                        return !1;
                }
                return !0;
            }
        case "[object Uint16Array]":
        case "[object Uint8Array]":
        case "[object Uint32Array]":
        case "[object Int32Array]":
        case "[object Int8Array]":
        case "[object Int16Array]":
        case "[object ArrayBuffer]":
            t = new Uint8Array(t), e = new Uint8Array(e);
        case "[object DataView]":
            {
                let i = t.byteLength;
                if (i === e.byteLength)
                    for (; i-- && t[i] === e[i];)
                ;
                return i === -1;
            }
        case "[object AsyncFunction]":
        case "[object GeneratorFunction]":
        case "[object AsyncGeneratorFunction]":
        case "[object Function]":
            {
                const i = ys.call(t);
                return i !== ys.call(e) ? !1 : !w6(i, C6);
            }
    }
    return !1;
}

function bs(t) {
    return Object.keys(t).filter(b6, t);
}

function b6(t) {
    return this[t] !== void 0;
}
const C6 = "{ [native code] }";

function w6(t, e) {
    const r = t.length - e.length;
    return r >= 0 && t.indexOf(e, r) === r;
}

function Cs(t, e) {
    let r = Ra.get(t);
    if (r) {
        if (r.has(e))
            return !0;
    } else
        Ra.set(t, r = /* @__PURE__ */ new Set());
    return r.add(e), !1;
}

function ic(t, e, r, n) {
    var i = e.data,
        a = Mt(e, ["data"]),
        s = r.data,
        l = Mt(r, ["data"]);
    return Ae(a, l) && ui(Un(t).selectionSet, i, s, {
        fragmentMap: Ai(Si(t)),
        variables: n
    });
}

function ui(t, e, r, n) {
    if (e === r)
        return !0;
    var i = /* @__PURE__ */ new Set();
    return t.selections.every(function(a) {
        if (i.has(a) || (i.add(a), !jn(a, n.variables)) || ws(a))
            return !0;
        if (ir(a)) {
            var s = nr(a),
                l = e && e[s],
                c = r && r[s],
                u = a.selectionSet;
            if (!u)
                return Ae(l, c);
            var h = Array.isArray(l),
                d = Array.isArray(c);
            if (h !== d)
                return !1;
            if (h && d) {
                var f = l.length;
                if (c.length !== f)
                    return !1;
                for (var p = 0; p < f; ++p)
                    if (!ui(u, l[p], c[p], n))
                        return !1;
                return !0;
            }
            return ui(u, l, c, n);
        } else {
            var m = Ei(a, n.fragmentMap);
            if (m)
                return ws(m) ? !0 : ui(
                    m.selectionSet,
                    // Notice that we reuse the same aResult and bResult values here,
                    // since the fragment ...spread does not specify a field name, but
                    // consists of multiple fields (within the fragment's selection set)
                    // that should be applied to the current result value(s).
                    e,
                    r,
                    n
                );
        }
    });
}

function ws(t) {
    return !!t.directives && t.directives.some(T6);
}

function T6(t) {
    return t.name.value === "nonreactive";
}
var ac = (
    /** @class */
    function() {
        function t() {
            this.assumeImmutableResults = !1, this.getFragmentDoc = Pn(Ay, {
                max: Dt["cache.fragmentQueryDocuments"] || 1e3,
                cache: pi
            });
        }
        return t.prototype.batch = function(e) {
            var r = this,
                n = typeof e.optimistic == "string" ? e.optimistic : e.optimistic === !1 ? null : void 0,
                i;
            return this.performTransaction(function() {
                return i = e.update(r);
            }, n), i;
        }, t.prototype.recordOptimisticTransaction = function(e, r) {
            this.performTransaction(e, r);
        }, t.prototype.transformDocument = function(e) {
            return e;
        }, t.prototype.transformForLink = function(e) {
            return e;
        }, t.prototype.identify = function(e) {}, t.prototype.gc = function() {
            return [];
        }, t.prototype.modify = function(e) {
            return !1;
        }, t.prototype.readQuery = function(e, r) {
            return r === void 0 && (r = !!e.optimistic), this.read(T(T({}, e), {
                rootId: e.id || "ROOT_QUERY",
                optimistic: r
            }));
        }, t.prototype.watchFragment = function(e) {
            var r = this,
                n = e.fragment,
                i = e.fragmentName,
                a = e.from,
                s = e.optimistic,
                l = s === void 0 ? !0 : s,
                c = Mt(e, ["fragment", "fragmentName", "from", "optimistic"]),
                u = this.getFragmentDoc(n, i),
                h = T(T({}, c), {
                    returnPartialData: !0,
                    id: (
                        // While our TypeScript types do not allow for `undefined` as a valid
                        // `from`, its possible `useFragment` gives us an `undefined` since it
                        // calls` cache.identify` and provides that value to `from`. We are
                        // adding this fix here however to ensure those using plain JavaScript
                        // and using `cache.identify` themselves will avoid seeing the obscure
                        // warning.
                        typeof a > "u" || typeof a == "string" ? a : this.identify(a)
                    ),
                    query: u,
                    optimistic: l
                }),
                d;
            return new Ne(function(f) {
                return r.watch(T(T({}, h), {
                    immediate: !0,
                    callback: function(p) {
                        if (
                            // Always ensure we deliver the first result
                            !(d && ic(u, {
                                data: d == null ? void 0 : d.result
                            }, {
                                data: p.result
                            }))
                        ) {
                            var m = {
                                data: p.result,
                                complete: !!p.complete
                            };
                            p.missing && (m.missing = Li(p.missing.map(function(y) {
                                return y.missing;
                            }))), d = p, f.next(m);
                        }
                    }
                }));
            });
        }, t.prototype.readFragment = function(e, r) {
            return r === void 0 && (r = !!e.optimistic), this.read(T(T({}, e), {
                query: this.getFragmentDoc(e.fragment, e.fragmentName),
                rootId: e.id,
                optimistic: r
            }));
        }, t.prototype.writeQuery = function(e) {
            var r = e.id,
                n = e.data,
                i = Mt(e, ["id", "data"]);
            return this.write(Object.assign(i, {
                dataId: r || "ROOT_QUERY",
                result: n
            }));
        }, t.prototype.writeFragment = function(e) {
            var r = e.id,
                n = e.data,
                i = e.fragment,
                a = e.fragmentName,
                s = Mt(e, ["id", "data", "fragment", "fragmentName"]);
            return this.write(Object.assign(s, {
                query: this.getFragmentDoc(i, a),
                dataId: r,
                result: n
            }));
        }, t.prototype.updateQuery = function(e, r) {
            return this.batch({
                update: function(n) {
                    var i = n.readQuery(e),
                        a = r(i);
                    return a == null ? i : (n.writeQuery(T(T({}, e), {
                        data: a
                    })), a);
                }
            });
        }, t.prototype.updateFragment = function(e, r) {
            return this.batch({
                update: function(n) {
                    var i = n.readFragment(e),
                        a = r(i);
                    return a == null ? i : (n.writeFragment(T(T({}, e), {
                        data: a
                    })), a);
                }
            });
        }, t;
    }()
);
globalThis.__DEV__ !== !1 && (ac.prototype.getMemoryInternals = $y);
var oc = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r, n, i, a) {
                var s, l = t.call(this, r) || this;
                if (l.message = r, l.path = n, l.query = i, l.variables = a, Array.isArray(l.path)) {
                    l.missing = l.message;
                    for (var c = l.path.length - 1; c >= 0; --c)
                        l.missing = (s = {}, s[l.path[c]] = l.missing, s);
                } else
                    l.missing = l.path;
                return l.__proto__ = e.prototype, l;
            }
            return e;
        }(Error)
    ),
    $e = Object.prototype.hasOwnProperty;

function vn(t) {
    return t == null;
}

function sc(t, e) {
    var r = t.__typename,
        n = t.id,
        i = t._id;
    if (typeof r == "string" && (e && (e.keyObject = vn(n) ? vn(i) ? void 0 : {
            _id: i
        } : {
            id: n
        }), vn(n) && !vn(i) && (n = i), !vn(n)))
        return "".concat(r, ":").concat(typeof n == "number" || typeof n == "string" ? n : JSON.stringify(n));
}
var lc = {
    dataIdFromObject: sc,
    addTypename: !0,
    resultCaching: !0,
    // Thanks to the shouldCanonizeResults helper, this should be the only line
    // you have to change to reenable canonization by default in the future.
    canonizeResults: !1
};

function k6(t) {
    return zr(lc, t);
}

function cc(t) {
    var e = t.canonizeResults;
    return e === void 0 ? lc.canonizeResults : e;
}

function N6(t, e) {
    return ge(e) ? t.get(e.__ref, "__typename") : e && e.__typename;
}
var uc = /^[_a-z][_0-9a-z]*/i;

function sr(t) {
    var e = t.match(uc);
    return e ? e[0] : t;
}

function Ba(t, e, r) {
    return De(e) ? Oe(e) ? e.every(function(n) {
        return Ba(t, n, r);
    }) : t.selections.every(function(n) {
        if (ir(n) && jn(n, r)) {
            var i = nr(n);
            return $e.call(e, i) && (!n.selectionSet || Ba(n.selectionSet, e[i], r));
        }
        return !0;
    }) : !1;
}

function Pr(t) {
    return De(t) && !ge(t) && !Oe(t);
}

function x6() {
    return new or();
}

function dc(t, e) {
    var r = Ai(Si(t));
    return {
        fragmentMap: r,
        lookupFragment: function(n) {
            var i = r[n];
            return !i && e && (i = e.lookup(n)), i || null;
        }
    };
}
var di = /* @__PURE__ */ Object.create(null),
    na = function() {
        return di;
    },
    Ts = /* @__PURE__ */ Object.create(null),
    Bn = (
        /** @class */
        function() {
            function t(e, r) {
                var n = this;
                this.policies = e, this.group = r, this.data = /* @__PURE__ */ Object.create(null), this.rootIds = /* @__PURE__ */ Object.create(null), this.refs = /* @__PURE__ */ Object.create(null), this.getFieldValue = function(i, a) {
                    return Ia(ge(i) ? n.get(i.__ref, a) : i && i[a]);
                }, this.canRead = function(i) {
                    return ge(i) ? n.has(i.__ref) : typeof i == "object";
                }, this.toReference = function(i, a) {
                    if (typeof i == "string")
                        return $r(i);
                    if (ge(i))
                        return i;
                    var s = n.policies.identify(i)[0];
                    if (s) {
                        var l = $r(s);
                        return a && n.merge(s, i), l;
                    }
                };
            }
            return t.prototype.toObject = function() {
                return T({}, this.data);
            }, t.prototype.has = function(e) {
                return this.lookup(e, !0) !== void 0;
            }, t.prototype.get = function(e, r) {
                if (this.group.depend(e, r), $e.call(this.data, e)) {
                    var n = this.data[e];
                    if (n && $e.call(n, r))
                        return n[r];
                }
                if (r === "__typename" && $e.call(this.policies.rootTypenamesById, e))
                    return this.policies.rootTypenamesById[e];
                if (this instanceof Zt)
                    return this.parent.get(e, r);
            }, t.prototype.lookup = function(e, r) {
                if (r && this.group.depend(e, "__exists"), $e.call(this.data, e))
                    return this.data[e];
                if (this instanceof Zt)
                    return this.parent.lookup(e, r);
                if (this.policies.rootTypenamesById[e])
                    return /* @__PURE__ */ Object.create(null);
            }, t.prototype.merge = function(e, r) {
                var n = this,
                    i;
                ge(e) && (e = e.__ref), ge(r) && (r = r.__ref);
                var a = typeof e == "string" ? this.lookup(i = e) : e,
                    s = typeof r == "string" ? this.lookup(i = r) : r;
                if (s) {
                    le(typeof i == "string", 1);
                    var l = new or(A6).merge(a, s);
                    if (this.data[i] = l, l !== a && (delete this.refs[i], this.group.caching)) {
                        var c = /* @__PURE__ */ Object.create(null);
                        a || (c.__exists = 1), Object.keys(s).forEach(function(u) {
                                if (!a || a[u] !== l[u]) {
                                    c[u] = 1;
                                    var h = sr(u);
                                    h !== u && !n.policies.hasKeyArgs(l.__typename, h) && (c[h] = 1), l[u] === void 0 && !(n instanceof Zt) && delete l[u];
                                }
                            }), c.__typename && !(a && a.__typename) && // Since we return default root __typename strings
                            // automatically from store.get, we don't need to dirty the
                            // ROOT_QUERY.__typename field if merged.__typename is equal
                            // to the default string (usually "Query").
                            this.policies.rootTypenamesById[i] === l.__typename && delete c.__typename, Object.keys(c).forEach(function(u) {
                                return n.group.dirty(i, u);
                            });
                    }
                }
            }, t.prototype.modify = function(e, r) {
                var n = this,
                    i = this.lookup(e);
                if (i) {
                    var a = /* @__PURE__ */ Object.create(null),
                        s = !1,
                        l = !0,
                        c = {
                            DELETE: di,
                            INVALIDATE: Ts,
                            isReference: ge,
                            toReference: this.toReference,
                            canRead: this.canRead,
                            readField: function(u, h) {
                                return n.policies.readField(typeof u == "string" ? {
                                    fieldName: u,
                                    from: h || $r(e)
                                } : u, {
                                    store: n
                                });
                            }
                        };
                    if (Object.keys(i).forEach(function(u) {
                            var h = sr(u),
                                d = i[u];
                            if (d !== void 0) {
                                var f = typeof r == "function" ? r : r[u] || r[h];
                                if (f) {
                                    var p = f === na ? di : f(Ia(d), T(T({}, c), {
                                        fieldName: h,
                                        storeFieldName: u,
                                        storage: n.getStorage(e, u)
                                    }));
                                    if (p === Ts)
                                        n.group.dirty(e, u);
                                    else if (p === di && (p = void 0), p !== d && (a[u] = p, s = !0, d = p, globalThis.__DEV__ !== !1)) {
                                        var m = function(x) {
                                            if (n.lookup(x.__ref) === void 0)
                                                return globalThis.__DEV__ !== !1 && le.warn(2, x), !0;
                                        };
                                        if (ge(p))
                                            m(p);
                                        else if (Array.isArray(p))
                                            for (var y = !1, v = void 0, g = 0, b = p; g < b.length; g++) {
                                                var C = b[g];
                                                if (ge(C)) {
                                                    if (y = !0, m(C))
                                                        break;
                                                } else if (typeof C == "object" && C) {
                                                    var F = n.policies.identify(C)[0];
                                                    F && (v = C);
                                                }
                                                if (y && v !== void 0) {
                                                    globalThis.__DEV__ !== !1 && le.warn(3, v);
                                                    break;
                                                }
                                            }
                                    }
                                }
                                d !== void 0 && (l = !1);
                            }
                        }), s)
                        return this.merge(e, a), l && (this instanceof Zt ? this.data[e] = void 0 : delete this.data[e], this.group.dirty(e, "__exists")), !0;
                }
                return !1;
            }, t.prototype.delete = function(e, r, n) {
                var i, a = this.lookup(e);
                if (a) {
                    var s = this.getFieldValue(a, "__typename"),
                        l = r && n ? this.policies.getStoreFieldName({
                            typename: s,
                            fieldName: r,
                            args: n
                        }) : r;
                    return this.modify(e, l ? (i = {}, i[l] = na, i) : na);
                }
                return !1;
            }, t.prototype.evict = function(e, r) {
                var n = !1;
                return e.id && ($e.call(this.data, e.id) && (n = this.delete(e.id, e.fieldName, e.args)), this instanceof Zt && this !== r && (n = this.parent.evict(e, r) || n), (e.fieldName || n) && this.group.dirty(e.id, e.fieldName || "__exists")), n;
            }, t.prototype.clear = function() {
                this.replace(null);
            }, t.prototype.extract = function() {
                var e = this,
                    r = this.toObject(),
                    n = [];
                return this.getRootIdSet().forEach(function(i) {
                    $e.call(e.policies.rootTypenamesById, i) || n.push(i);
                }), n.length && (r.__META = {
                    extraRootIds: n.sort()
                }), r;
            }, t.prototype.replace = function(e) {
                var r = this;
                if (Object.keys(this.data).forEach(function(a) {
                        e && $e.call(e, a) || r.delete(a);
                    }), e) {
                    var n = e.__META,
                        i = Mt(e, ["__META"]);
                    Object.keys(i).forEach(function(a) {
                        r.merge(a, i[a]);
                    }), n && n.extraRootIds.forEach(this.retain, this);
                }
            }, t.prototype.retain = function(e) {
                return this.rootIds[e] = (this.rootIds[e] || 0) + 1;
            }, t.prototype.release = function(e) {
                if (this.rootIds[e] > 0) {
                    var r = --this.rootIds[e];
                    return r || delete this.rootIds[e], r;
                }
                return 0;
            }, t.prototype.getRootIdSet = function(e) {
                return e === void 0 && (e = /* @__PURE__ */ new Set()), Object.keys(this.rootIds).forEach(e.add, e), this instanceof Zt ? this.parent.getRootIdSet(e) : Object.keys(this.policies.rootTypenamesById).forEach(e.add, e), e;
            }, t.prototype.gc = function() {
                var e = this,
                    r = this.getRootIdSet(),
                    n = this.toObject();
                r.forEach(function(s) {
                    $e.call(n, s) && (Object.keys(e.findChildRefIds(s)).forEach(r.add, r), delete n[s]);
                });
                var i = Object.keys(n);
                if (i.length) {
                    for (var a = this; a instanceof Zt;)
                        a = a.parent;
                    i.forEach(function(s) {
                        return a.delete(s);
                    });
                }
                return i;
            }, t.prototype.findChildRefIds = function(e) {
                if (!$e.call(this.refs, e)) {
                    var r = this.refs[e] = /* @__PURE__ */ Object.create(null),
                        n = this.data[e];
                    if (!n)
                        return r;
                    var i = /* @__PURE__ */ new Set([n]);
                    i.forEach(function(a) {
                        ge(a) && (r[a.__ref] = !0), De(a) && Object.keys(a).forEach(function(s) {
                            var l = a[s];
                            De(l) && i.add(l);
                        });
                    });
                }
                return this.refs[e];
            }, t.prototype.makeCacheKey = function() {
                return this.group.keyMaker.lookupArray(arguments);
            }, t;
        }()
    ),
    hc = (
        /** @class */
        function() {
            function t(e, r) {
                r === void 0 && (r = null), this.caching = e, this.parent = r, this.d = null, this.resetCaching();
            }
            return t.prototype.resetCaching = function() {
                this.d = this.caching ? Ql() : null, this.keyMaker = new Zr(Kr);
            }, t.prototype.depend = function(e, r) {
                if (this.d) {
                    this.d(ia(e, r));
                    var n = sr(r);
                    n !== r && this.d(ia(e, n)), this.parent && this.parent.depend(e, r);
                }
            }, t.prototype.dirty = function(e, r) {
                this.d && this.d.dirty(
                    ia(e, r),
                    // When storeFieldName === "__exists", that means the entity identified
                    // by dataId has either disappeared from the cache or was newly added,
                    // so the result caching system would do well to "forget everything it
                    // knows" about that object. To achieve that kind of invalidation, we
                    // not only dirty the associated result cache entry, but also remove it
                    // completely from the dependency graph. For the optimism implementation
                    // details, see https://github.com/benjamn/optimism/pull/195.
                    r === "__exists" ? "forget" : "setDirty"
                );
            }, t;
        }()
    );

function ia(t, e) {
    return e + "#" + t;
}

function ks(t, e) {
    An(t) && t.group.depend(e, "__exists");
}
(function(t) {
    var e = (
        /** @class */
        function(r) {
            Ct(n, r);

            function n(i) {
                var a = i.policies,
                    s = i.resultCaching,
                    l = s === void 0 ? !0 : s,
                    c = i.seed,
                    u = r.call(this, a, new hc(l)) || this;
                return u.stump = new F6(u), u.storageTrie = new Zr(Kr), c && u.replace(c), u;
            }
            return n.prototype.addLayer = function(i, a) {
                return this.stump.addLayer(i, a);
            }, n.prototype.removeLayer = function() {
                return this;
            }, n.prototype.getStorage = function() {
                return this.storageTrie.lookupArray(arguments);
            }, n;
        }(t)
    );
    t.Root = e;
})(Bn || (Bn = {}));
var Zt = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r, n, i, a) {
                var s = t.call(this, n.policies, a) || this;
                return s.id = r, s.parent = n, s.replay = i, s.group = a, i(s), s;
            }
            return e.prototype.addLayer = function(r, n) {
                return new e(r, this, n, this.group);
            }, e.prototype.removeLayer = function(r) {
                var n = this,
                    i = this.parent.removeLayer(r);
                return r === this.id ? (this.group.caching && Object.keys(this.data).forEach(function(a) {
                    var s = n.data[a],
                        l = i.lookup(a);
                    l ? s ? s !== l && Object.keys(s).forEach(function(c) {
                        Ae(s[c], l[c]) || n.group.dirty(a, c);
                    }) : (n.group.dirty(a, "__exists"), Object.keys(l).forEach(function(c) {
                        n.group.dirty(a, c);
                    })) : n.delete(a);
                }), i) : i === this.parent ? this : i.addLayer(this.id, this.replay);
            }, e.prototype.toObject = function() {
                return T(T({}, this.parent.toObject()), this.data);
            }, e.prototype.findChildRefIds = function(r) {
                var n = this.parent.findChildRefIds(r);
                return $e.call(this.data, r) ? T(T({}, n), t.prototype.findChildRefIds.call(this, r)) : n;
            }, e.prototype.getStorage = function() {
                for (var r = this.parent; r.parent;)
                    r = r.parent;
                return r.getStorage.apply(
                    r,
                    // @ts-expect-error
                    arguments
                );
            }, e;
        }(Bn)
    ),
    F6 = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r) {
                return t.call(this, "EntityStore.Stump", r, function() {}, new hc(r.group.caching, r.group)) || this;
            }
            return e.prototype.removeLayer = function() {
                return this;
            }, e.prototype.merge = function(r, n) {
                return this.parent.merge(r, n);
            }, e;
        }(Zt)
    );

function A6(t, e, r) {
    var n = t[r],
        i = e[r];
    return Ae(n, i) ? n : i;
}

function An(t) {
    return !!(t instanceof Bn && t.group.caching);
}

function E6(t) {
    return De(t) ? Oe(t) ? t.slice(0) : T({
        __proto__: Object.getPrototypeOf(t)
    }, t) : t;
}
var Ns = (
    /** @class */
    function() {
        function t() {
            this.known = new(Tl ? WeakSet : Set)(), this.pool = new Zr(Kr), this.passes = /* @__PURE__ */ new WeakMap(), this.keysByJSON = /* @__PURE__ */ new Map(), this.empty = this.admit({});
        }
        return t.prototype.isKnown = function(e) {
            return De(e) && this.known.has(e);
        }, t.prototype.pass = function(e) {
            if (De(e)) {
                var r = E6(e);
                return this.passes.set(r, e), r;
            }
            return e;
        }, t.prototype.admit = function(e) {
            var r = this;
            if (De(e)) {
                var n = this.passes.get(e);
                if (n)
                    return n;
                var i = Object.getPrototypeOf(e);
                switch (i) {
                    case Array.prototype:
                        {
                            if (this.known.has(e))
                                return e;
                            var a = e.map(this.admit, this),
                                s = this.pool.lookupArray(a);
                            return s.array || (this.known.add(s.array = a), globalThis.__DEV__ !== !1 && Object.freeze(a)),
                            s.array;
                        }
                    case null:
                    case Object.prototype:
                        {
                            if (this.known.has(e))
                                return e;
                            var l = Object.getPrototypeOf(e),
                                c = [l],
                                u = this.sortedKeys(e);
                            c.push(u.json);
                            var h = c.length;
                            u.sorted.forEach(function(p) {
                                c.push(r.admit(e[p]));
                            });
                            var s = this.pool.lookupArray(c);
                            if (!s.object) {
                                var d = s.object = Object.create(l);
                                this.known.add(d), u.sorted.forEach(function(p, m) {
                                    d[p] = c[h + m];
                                }), globalThis.__DEV__ !== !1 && Object.freeze(d);
                            }
                            return s.object;
                        }
                }
            }
            return e;
        }, t.prototype.sortedKeys = function(e) {
            var r = Object.keys(e),
                n = this.pool.lookupArray(r);
            if (!n.keys) {
                r.sort();
                var i = JSON.stringify(r);
                (n.keys = this.keysByJSON.get(i)) || this.keysByJSON.set(i, n.keys = {
                    sorted: r,
                    json: i
                });
            }
            return n.keys;
        }, t;
    }()
);

function xs(t) {
    return [
        t.selectionSet,
        t.objectOrReference,
        t.context,
        // We split out this property so we can pass different values
        // independently without modifying options.context itself.
        t.context.canonizeResults
    ];
}
var M6 = (
    /** @class */
    function() {
        function t(e) {
            var r = this;
            this.knownResults = new(Kr ? WeakMap : Map)(), this.config = zr(e, {
                addTypename: e.addTypename !== !1,
                canonizeResults: cc(e)
            }), this.canon = e.canon || new Ns(), this.executeSelectionSet = Pn(function(n) {
                var i, a = n.context.canonizeResults,
                    s = xs(n);
                s[3] = !a;
                var l = (i = r.executeSelectionSet).peek.apply(i, s);
                return l ? a ? T(T({}, l), {
                    // If we previously read this result without canonizing it, we can
                    // reuse that result simply by canonizing it now.
                    result: r.canon.admit(l.result)
                }) : l : (ks(n.context.store, n.enclosingRef.__ref), r.execSelectionSetImpl(n));
            }, {
                max: this.config.resultCacheMaxSize || Dt["inMemoryCache.executeSelectionSet"] || 5e4,
                keyArgs: xs,
                // Note that the parameters of makeCacheKey are determined by the
                // array returned by keyArgs.
                makeCacheKey: function(n, i, a, s) {
                    if (An(a.store))
                        return a.store.makeCacheKey(n, ge(i) ? i.__ref : i, a.varString, s);
                }
            }), this.executeSubSelectedArray = Pn(function(n) {
                return ks(n.context.store, n.enclosingRef.__ref), r.execSubSelectedArrayImpl(n);
            }, {
                max: this.config.resultCacheMaxSize || Dt["inMemoryCache.executeSubSelectedArray"] || 1e4,
                makeCacheKey: function(n) {
                    var i = n.field,
                        a = n.array,
                        s = n.context;
                    if (An(s.store))
                        return s.store.makeCacheKey(i, a, s.varString);
                }
            });
        }
        return t.prototype.resetCanon = function() {
            this.canon = new Ns();
        }, t.prototype.diffQueryAgainstStore = function(e) {
            var r = e.store,
                n = e.query,
                i = e.rootId,
                a = i === void 0 ? "ROOT_QUERY" : i,
                s = e.variables,
                l = e.returnPartialData,
                c = l === void 0 ? !0 : l,
                u = e.canonizeResults,
                h = u === void 0 ? this.config.canonizeResults : u,
                d = this.config.cache.policies;
            s = T(T({}, no(Il(n))), s);
            var f = $r(a),
                p = this.executeSelectionSet({
                    selectionSet: Un(n).selectionSet,
                    objectOrReference: f,
                    enclosingRef: f,
                    context: T({
                        store: r,
                        query: n,
                        policies: d,
                        variables: s,
                        varString: er(s),
                        canonizeResults: h
                    }, dc(n, this.config.fragments))
                }),
                m;
            if (p.missing && (m = [
                    new oc(S6(p.missing), p.missing, n, s)
                ], !c))
                throw m[0];
            return {
                result: p.result,
                complete: !m,
                missing: m
            };
        }, t.prototype.isFresh = function(e, r, n, i) {
            if (An(i.store) && this.knownResults.get(e) === n) {
                var a = this.executeSelectionSet.peek(
                    n,
                    r,
                    i,
                    // If result is canonical, then it could only have been previously
                    // cached by the canonizing version of executeSelectionSet, so we can
                    // avoid checking both possibilities here.
                    this.canon.isKnown(e)
                );
                if (a && e === a.result)
                    return !0;
            }
            return !1;
        }, t.prototype.execSelectionSetImpl = function(e) {
            var r = this,
                n = e.selectionSet,
                i = e.objectOrReference,
                a = e.enclosingRef,
                s = e.context;
            if (ge(i) && !s.policies.rootTypenamesById[i.__ref] && !s.store.has(i.__ref))
                return {
                    result: this.canon.empty,
                    missing: "Dangling reference to missing ".concat(i.__ref, " object")
                };
            var l = s.variables,
                c = s.policies,
                u = s.store,
                h = u.getFieldValue(i, "__typename"),
                d = [],
                f, p = new or();
            this.config.addTypename && typeof h == "string" && !c.rootIdsByTypename[h] && d.push({
                __typename: h
            });

            function m(C, F) {
                var x;
                return C.missing && (f = p.merge(f, (x = {}, x[F] = C.missing, x))), C.result;
            }
            var y = new Set(n.selections);
            y.forEach(function(C) {
                var F, x;
                if (jn(C, l))
                    if (ir(C)) {
                        var k = c.readField({
                                fieldName: C.name.value,
                                field: C,
                                variables: s.variables,
                                from: i
                            }, s),
                            D = nr(C);
                        k === void 0 ? lo.added(C) || (f = p.merge(f, (F = {}, F[D] = "Can't find field '".concat(C.name.value, "' on ").concat(ge(i) ? i.__ref + " object" : "object " + JSON.stringify(i, null, 2)), F))) : Oe(k) ? k.length > 0 && (k = m(r.executeSubSelectedArray({
                            field: C,
                            array: k,
                            enclosingRef: a,
                            context: s
                        }), D)) : C.selectionSet ? k != null && (k = m(r.executeSelectionSet({
                            selectionSet: C.selectionSet,
                            objectOrReference: k,
                            enclosingRef: ge(k) ? k : a,
                            context: s
                        }), D)) : s.canonizeResults && (k = r.canon.pass(k)), k !== void 0 && d.push((x = {}, x[D] = k, x));
                    } else {
                        var S = Ei(C, s.lookupFragment);
                        if (!S && C.kind === K.FRAGMENT_SPREAD)
                            throw Ye(9, C.name.value);
                        S && c.fragmentMatches(S, h) && S.selectionSet.selections.forEach(y.add, y);
                    }
            });
            var v = Li(d),
                g = {
                    result: v,
                    missing: f
                },
                b = s.canonizeResults ? this.canon.admit(g) : Ia(g);
            return b.result && this.knownResults.set(b.result, n), b;
        }, t.prototype.execSubSelectedArrayImpl = function(e) {
            var r = this,
                n = e.field,
                i = e.array,
                a = e.enclosingRef,
                s = e.context,
                l, c = new or();

            function u(h, d) {
                var f;
                return h.missing && (l = c.merge(l, (f = {}, f[d] = h.missing, f))), h.result;
            }
            return n.selectionSet && (i = i.filter(s.store.canRead)), i = i.map(function(h, d) {
                return h === null ? null : Oe(h) ? u(r.executeSubSelectedArray({
                    field: n,
                    array: h,
                    enclosingRef: a,
                    context: s
                }), d) : n.selectionSet ? u(r.executeSelectionSet({
                    selectionSet: n.selectionSet,
                    objectOrReference: h,
                    enclosingRef: ge(h) ? h : a,
                    context: s
                }), d) : (globalThis.__DEV__ !== !1 && I6(s.store, n, h), h);
            }), {
                result: s.canonizeResults ? this.canon.admit(i) : i,
                missing: l
            };
        }, t;
    }()
);

function S6(t) {
    try {
        JSON.stringify(t, function(e, r) {
            if (typeof r == "string")
                throw r;
            return r;
        });
    } catch (e) {
        return e;
    }
}

function I6(t, e, r) {
    if (!e.selectionSet) {
        var n = /* @__PURE__ */ new Set([r]);
        n.forEach(function(i) {
            De(i) && (le(!ge(i),
                10,
                N6(t, i),
                e.name.value
            ), Object.values(i).forEach(n.add, n));
        });
    }
}
var _o = new Dl(),
    Fs = /* @__PURE__ */ new WeakMap();

function En(t) {
    var e = Fs.get(t);
    return e || Fs.set(t, e = {
        vars: /* @__PURE__ */ new Set(),
        dep: Ql()
    }), e;
}

function As(t) {
    En(t).vars.forEach(function(e) {
        return e.forgetCache(t);
    });
}

function D6(t) {
    En(t).vars.forEach(function(e) {
        return e.attachCache(t);
    });
}

function O6(t) {
    var e = /* @__PURE__ */ new Set(),
        r = /* @__PURE__ */ new Set(),
        n = function(a) {
            if (arguments.length > 0) {
                if (t !== a) {
                    t = a, e.forEach(function(c) {
                        En(c).dep.dirty(n), L6(c);
                    });
                    var s = Array.from(r);
                    r.clear(), s.forEach(function(c) {
                        return c(t);
                    });
                }
            } else {
                var l = _o.getValue();
                l && (i(l), En(l).dep(n));
            }
            return t;
        };
    n.onNextChange = function(a) {
        return r.add(a),
            function() {
                r.delete(a);
            };
    };
    var i = n.attachCache = function(a) {
        return e.add(a), En(a).vars.add(n), n;
    };
    return n.forgetCache = function(a) {
        return e.delete(a);
    }, n;
}

function L6(t) {
    t.broadcastWatches && t.broadcastWatches();
}
var Es = /* @__PURE__ */ Object.create(null);

function go(t) {
    var e = JSON.stringify(t);
    return Es[e] || (Es[e] = /* @__PURE__ */ Object.create(null));
}

function Ms(t) {
    var e = go(t);
    return e.keyFieldsFn || (e.keyFieldsFn = function(r, n) {
        var i = function(s, l) {
                return n.readField(l, s);
            },
            a = n.keyObject = mo(t, function(s) {
                var l = Vr(
                    n.storeObject,
                    s,
                    // Using context.readField to extract paths from context.storeObject
                    // allows the extraction to see through Reference objects and respect
                    // custom read functions.
                    i
                );
                return l === void 0 && r !== n.storeObject && $e.call(r, s[0]) && (l = Vr(r, s, pc)), le(l !== void 0, 4, s.join("."), r), l;
            });
        return "".concat(n.typename, ":").concat(JSON.stringify(a));
    });
}

function Ss(t) {
    var e = go(t);
    return e.keyArgsFn || (e.keyArgsFn = function(r, n) {
        var i = n.field,
            a = n.variables,
            s = n.fieldName,
            l = mo(t, function(u) {
                var h = u[0],
                    d = h.charAt(0);
                if (d === "@") {
                    if (i && bt(i.directives)) {
                        var f = h.slice(1),
                            p = i.directives.find(function(g) {
                                return g.name.value === f;
                            }),
                            m = p && Mi(p, a);
                        return m && Vr(
                            m,
                            // If keyPath.length === 1, this code calls extractKeyPath with an
                            // empty path, which works because it uses directiveArgs as the
                            // extracted value.
                            u.slice(1)
                        );
                    }
                    return;
                }
                if (d === "$") {
                    var y = h.slice(1);
                    if (a && $e.call(a, y)) {
                        var v = u.slice(0);
                        return v[0] = y, Vr(a, v);
                    }
                    return;
                }
                if (r)
                    return Vr(r, u);
            }),
            c = JSON.stringify(l);
        return (r || c !== "{}") && (s += ":" + c), s;
    });
}

function mo(t, e) {
    var r = new or();
    return fc(t).reduce(function(n, i) {
        var a, s = e(i);
        if (s !== void 0) {
            for (var l = i.length - 1; l >= 0; --l)
                s = (a = {}, a[i[l]] = s, a);
            n = r.merge(n, s);
        }
        return n;
    }, /* @__PURE__ */ Object.create(null));
}

function fc(t) {
    var e = go(t);
    if (!e.paths) {
        var r = e.paths = [],
            n = [];
        t.forEach(function(i, a) {
            Oe(i) ? (fc(i).forEach(function(s) {
                return r.push(n.concat(s));
            }), n.length = 0) : (n.push(i), Oe(t[a + 1]) || (r.push(n.slice(0)), n.length = 0));
        });
    }
    return e.paths;
}

function pc(t, e) {
    return t[e];
}

function Vr(t, e, r) {
    return r = r || pc, _c(e.reduce(function n(i, a) {
        return Oe(i) ? i.map(function(s) {
            return n(s, a);
        }) : i && r(i, a);
    }, t));
}

function _c(t) {
    return De(t) ? Oe(t) ? t.map(_c) : mo(Object.keys(t).sort(), function(e) {
        return Vr(t, e);
    }) : t;
}

function $a(t) {
    return t.args !== void 0 ? t.args : t.field ? Mi(t.field, t.variables) : null;
}
var R6 = function() {},
    Is = function(t, e) {
        return e.fieldName;
    },
    Ds = function(t, e, r) {
        var n = r.mergeObjects;
        return n(t, e);
    },
    Os = function(t, e) {
        return e;
    },
    P6 = (
        /** @class */
        function() {
            function t(e) {
                this.config = e, this.typePolicies = /* @__PURE__ */ Object.create(null), this.toBeAdded = /* @__PURE__ */ Object.create(null), this.supertypeMap = /* @__PURE__ */ new Map(), this.fuzzySubtypes = /* @__PURE__ */ new Map(), this.rootIdsByTypename = /* @__PURE__ */ Object.create(null), this.rootTypenamesById = /* @__PURE__ */ Object.create(null), this.usingPossibleTypes = !1, this.config = T({
                    dataIdFromObject: sc
                }, e), this.cache = this.config.cache, this.setRootTypename("Query"), this.setRootTypename("Mutation"), this.setRootTypename("Subscription"), e.possibleTypes && this.addPossibleTypes(e.possibleTypes), e.typePolicies && this.addTypePolicies(e.typePolicies);
            }
            return t.prototype.identify = function(e, r) {
                var n, i = this,
                    a = r && (r.typename || ((n = r.storeObject) === null || n === void 0 ? void 0 : n.__typename)) || e.__typename;
                if (a === this.rootTypenamesById.ROOT_QUERY)
                    return ["ROOT_QUERY"];
                for (var s = r && r.storeObject || e, l = T(T({}, r), {
                        typename: a,
                        storeObject: s,
                        readField: r && r.readField || function() {
                            var f = vo(arguments, s);
                            return i.readField(f, {
                                store: i.cache.data,
                                variables: f.variables
                            });
                        }
                    }), c, u = a && this.getTypePolicy(a), h = u && u.keyFn || this.config.dataIdFromObject; h;) {
                    var d = h(T(T({}, e), s), l);
                    if (Oe(d))
                        h = Ms(d);
                    else {
                        c = d;
                        break;
                    }
                }
                return c = c ? String(c) : void 0, l.keyObject ? [c, l.keyObject] : [c];
            }, t.prototype.addTypePolicies = function(e) {
                var r = this;
                Object.keys(e).forEach(function(n) {
                    var i = e[n],
                        a = i.queryType,
                        s = i.mutationType,
                        l = i.subscriptionType,
                        c = Mt(i, ["queryType", "mutationType", "subscriptionType"]);
                    a && r.setRootTypename("Query", n), s && r.setRootTypename("Mutation", n), l && r.setRootTypename("Subscription", n), $e.call(r.toBeAdded, n) ? r.toBeAdded[n].push(c) : r.toBeAdded[n] = [c];
                });
            }, t.prototype.updateTypePolicy = function(e, r) {
                var n = this,
                    i = this.getTypePolicy(e),
                    a = r.keyFields,
                    s = r.fields;

                function l(c, u) {
                    c.merge = typeof u == "function" ? u : u === !0 ? Ds : u === !1 ? Os : c.merge;
                }
                l(i, r.merge), i.keyFn = // Pass false to disable normalization for this typename.
                    a === !1 ? R6 : Oe(a) ? Ms(a) : typeof a == "function" ? a : i.keyFn, s && Object.keys(s).forEach(function(c) {
                        var u = n.getFieldPolicy(e, c, !0),
                            h = s[c];
                        if (typeof h == "function")
                            u.read = h;
                        else {
                            var d = h.keyArgs,
                                f = h.read,
                                p = h.merge;
                            u.keyFn = // Pass false to disable argument-based differentiation of
                                // field identities.
                                d === !1 ? Is : Oe(d) ? Ss(d) : typeof d == "function" ? d : u.keyFn, typeof f == "function" && (u.read = f), l(u, p);
                        }
                        u.read && u.merge && (u.keyFn = u.keyFn || Is);
                    });
            }, t.prototype.setRootTypename = function(e, r) {
                r === void 0 && (r = e);
                var n = "ROOT_" + e.toUpperCase(),
                    i = this.rootTypenamesById[n];
                r !== i && (le(!i || i === e, 5, e), i && delete this.rootIdsByTypename[i], this.rootIdsByTypename[r] = n, this.rootTypenamesById[n] = r);
            }, t.prototype.addPossibleTypes = function(e) {
                var r = this;
                this.usingPossibleTypes = !0, Object.keys(e).forEach(function(n) {
                    r.getSupertypeSet(n, !0), e[n].forEach(function(i) {
                        r.getSupertypeSet(i, !0).add(n);
                        var a = i.match(uc);
                        (!a || a[0] !== i) && r.fuzzySubtypes.set(i, new RegExp(i));
                    });
                });
            }, t.prototype.getTypePolicy = function(e) {
                var r = this;
                if (!$e.call(this.typePolicies, e)) {
                    var n = this.typePolicies[e] = /* @__PURE__ */ Object.create(null);
                    n.fields = /* @__PURE__ */ Object.create(null);
                    var i = this.supertypeMap.get(e);
                    !i && this.fuzzySubtypes.size && (i = this.getSupertypeSet(e, !0), this.fuzzySubtypes.forEach(function(s, l) {
                        if (s.test(e)) {
                            var c = r.supertypeMap.get(l);
                            c && c.forEach(function(u) {
                                return i.add(u);
                            });
                        }
                    })), i && i.size && i.forEach(function(s) {
                        var l = r.getTypePolicy(s),
                            c = l.fields,
                            u = Mt(l, ["fields"]);
                        Object.assign(n, u), Object.assign(n.fields, c);
                    });
                }
                var a = this.toBeAdded[e];
                return a && a.length && a.splice(0).forEach(function(s) {
                    r.updateTypePolicy(e, s);
                }), this.typePolicies[e];
            }, t.prototype.getFieldPolicy = function(e, r, n) {
                if (e) {
                    var i = this.getTypePolicy(e).fields;
                    return i[r] || n && (i[r] = /* @__PURE__ */ Object.create(null));
                }
            }, t.prototype.getSupertypeSet = function(e, r) {
                var n = this.supertypeMap.get(e);
                return !n && r && this.supertypeMap.set(e, n = /* @__PURE__ */ new Set()), n;
            }, t.prototype.fragmentMatches = function(e, r, n, i) {
                var a = this;
                if (!e.typeCondition)
                    return !0;
                if (!r)
                    return !1;
                var s = e.typeCondition.name.value;
                if (r === s)
                    return !0;
                if (this.usingPossibleTypes && this.supertypeMap.has(s))
                    for (var l = this.getSupertypeSet(r, !0), c = [l], u = function(m) {
                            var y = a.getSupertypeSet(m, !1);
                            y && y.size && c.indexOf(y) < 0 && c.push(y);
                        }, h = !!(n && this.fuzzySubtypes.size), d = !1, f = 0; f < c.length; ++f) {
                        var p = c[f];
                        if (p.has(s))
                            return l.has(s) || (d && globalThis.__DEV__ !== !1 && le.warn(6, r, s), l.add(s)), !0;
                        p.forEach(u), h && // Start checking fuzzy subtypes only after exhausting all
                            // non-fuzzy subtypes (after the final iteration of the loop).
                            f === c.length - 1 && // We could wait to compare fragment.selectionSet to result
                            // after we verify the supertype, but this check is often less
                            // expensive than that search, and we will have to do the
                            // comparison anyway whenever we find a potential match.
                            Ba(e.selectionSet, n, i) && (h = !1, d = !0, this.fuzzySubtypes.forEach(function(m, y) {
                                var v = r.match(m);
                                v && v[0] === r && u(y);
                            }));
                    }
                return !1;
            }, t.prototype.hasKeyArgs = function(e, r) {
                var n = this.getFieldPolicy(e, r, !1);
                return !!(n && n.keyFn);
            }, t.prototype.getStoreFieldName = function(e) {
                var r = e.typename,
                    n = e.fieldName,
                    i = this.getFieldPolicy(r, n, !1),
                    a, s = i && i.keyFn;
                if (s && r)
                    for (var l = {
                            typename: r,
                            fieldName: n,
                            field: e.field || null,
                            variables: e.variables
                        }, c = $a(e); s;) {
                        var u = s(c, l);
                        if (Oe(u))
                            s = Ss(u);
                        else {
                            a = u || n;
                            break;
                        }
                    }
                return a === void 0 && (a = e.field ? r4(e.field, e.variables) : Sl(n, $a(e))), a === !1 ? n : n === sr(a) ? a : n + ":" + a;
            }, t.prototype.readField = function(e, r) {
                var n = e.from;
                if (n) {
                    var i = e.field || e.fieldName;
                    if (i) {
                        if (e.typename === void 0) {
                            var a = r.store.getFieldValue(n, "__typename");
                            a && (e.typename = a);
                        }
                        var s = this.getStoreFieldName(e),
                            l = sr(s),
                            c = r.store.getFieldValue(n, s),
                            u = this.getFieldPolicy(e.typename, l, !1),
                            h = u && u.read;
                        if (h) {
                            var d = Ls(this, n, e, r, r.store.getStorage(ge(n) ? n.__ref : n, s));
                            return _o.withValue(this.cache, h, [
                                c,
                                d
                            ]);
                        }
                        return c;
                    }
                }
            }, t.prototype.getReadFunction = function(e, r) {
                var n = this.getFieldPolicy(e, r, !1);
                return n && n.read;
            }, t.prototype.getMergeFunction = function(e, r, n) {
                var i = this.getFieldPolicy(e, r, !1),
                    a = i && i.merge;
                return !a && n && (i = this.getTypePolicy(n), a = i && i.merge), a;
            }, t.prototype.runMergeFunction = function(e, r, n, i, a) {
                var s = n.field,
                    l = n.typename,
                    c = n.merge;
                return c === Ds ? gc(i.store)(e, r) : c === Os ? r : (i.overwrite && (e = void 0), c(e, r, Ls(
                    this,
                    // Unlike options.readField for read functions, we do not fall
                    // back to the current object if no foreignObjOrRef is provided,
                    // because it's not clear what the current object should be for
                    // merge functions: the (possibly undefined) existing object, or
                    // the incoming object? If you think your merge function needs
                    // to read sibling fields in order to produce a new value for
                    // the current field, you might want to rethink your strategy,
                    // because that's a recipe for making merge behavior sensitive
                    // to the order in which fields are written into the cache.
                    // However, readField(name, ref) is useful for merge functions
                    // that need to deduplicate child objects and references.
                    void 0, {
                        typename: l,
                        fieldName: s.name.value,
                        field: s,
                        variables: i.variables
                    },
                    i,
                    a || /* @__PURE__ */ Object.create(null)
                )));
            }, t;
        }()
    );

function Ls(t, e, r, n, i) {
    var a = t.getStoreFieldName(r),
        s = sr(a),
        l = r.variables || n.variables,
        c = n.store,
        u = c.toReference,
        h = c.canRead;
    return {
        args: $a(r),
        field: r.field || null,
        fieldName: s,
        storeFieldName: a,
        variables: l,
        isReference: ge,
        toReference: u,
        storage: i,
        cache: t.cache,
        canRead: h,
        readField: function() {
            return t.readField(vo(arguments, e, l), n);
        },
        mergeObjects: gc(n.store)
    };
}

function vo(t, e, r) {
    var n = t[0],
        i = t[1],
        a = t.length,
        s;
    return typeof n == "string" ? s = {
        fieldName: n,
        // Default to objectOrReference only when no second argument was
        // passed for the from parameter, not when undefined is explicitly
        // passed as the second argument.
        from: a > 1 ? i : e
    } : (s = T({}, n), $e.call(s, "from") || (s.from = e)), globalThis.__DEV__ !== !1 && s.from === void 0 && globalThis.__DEV__ !== !1 && le.warn(7, ul(Array.from(t))), s.variables === void 0 && (s.variables = r), s;
}

function gc(t) {
    return function(r, n) {
        if (Oe(r) || Oe(n))
            throw Ye(8);
        if (De(r) && De(n)) {
            var i = t.getFieldValue(r, "__typename"),
                a = t.getFieldValue(n, "__typename"),
                s = i && a && i !== a;
            if (s)
                return n;
            if (ge(r) && Pr(n))
                return t.merge(r.__ref, n), r;
            if (Pr(r) && ge(n))
                return t.merge(r, n.__ref), n;
            if (Pr(r) && Pr(n))
                return T(T({}, r), n);
        }
        return n;
    };
}

function aa(t, e, r) {
    var n = "".concat(e).concat(r),
        i = t.flavors.get(n);
    return i || t.flavors.set(n, i = t.clientOnly === e && t.deferred === r ? t : T(T({}, t), {
        clientOnly: e,
        deferred: r
    })), i;
}
var B6 = (
        /** @class */
        function() {
            function t(e, r, n) {
                this.cache = e, this.reader = r, this.fragments = n;
            }
            return t.prototype.writeToStore = function(e, r) {
                var n = this,
                    i = r.query,
                    a = r.result,
                    s = r.dataId,
                    l = r.variables,
                    c = r.overwrite,
                    u = qn(i),
                    h = x6();
                l = T(T({}, no(u)), l);
                var d = T(T({
                        store: e,
                        written: /* @__PURE__ */ Object.create(null),
                        merge: function(p, m) {
                            return h.merge(p, m);
                        },
                        variables: l,
                        varString: er(l)
                    }, dc(i, this.fragments)), {
                        overwrite: !!c,
                        incomingById: /* @__PURE__ */ new Map(),
                        clientOnly: !1,
                        deferred: !1,
                        flavors: /* @__PURE__ */ new Map()
                    }),
                    f = this.processSelectionSet({
                        result: a || /* @__PURE__ */ Object.create(null),
                        dataId: s,
                        selectionSet: u.selectionSet,
                        mergeTree: {
                            map: /* @__PURE__ */ new Map()
                        },
                        context: d
                    });
                if (!ge(f))
                    throw Ye(11, a);
                return d.incomingById.forEach(function(p, m) {
                    var y = p.storeObject,
                        v = p.mergeTree,
                        g = p.fieldNodeSet,
                        b = $r(m);
                    if (v && v.map.size) {
                        var C = n.applyMerges(v, b, y, d);
                        if (ge(C))
                            return;
                        y = C;
                    }
                    if (globalThis.__DEV__ !== !1 && !d.overwrite) {
                        var F = /* @__PURE__ */ Object.create(null);
                        g.forEach(function(D) {
                            D.selectionSet && (F[D.name.value] = !0);
                        });
                        var x = function(D) {
                                return F[sr(D)] === !0;
                            },
                            k = function(D) {
                                var S = v && v.map.get(D);
                                return !!(S && S.info && S.info.merge);
                            };
                        Object.keys(y).forEach(function(D) {
                            x(D) && !k(D) && $6(b, y, D, d.store);
                        });
                    }
                    e.merge(m, y);
                }), e.retain(f.__ref), f;
            }, t.prototype.processSelectionSet = function(e) {
                var r = this,
                    n = e.dataId,
                    i = e.result,
                    a = e.selectionSet,
                    s = e.context,
                    l = e.mergeTree,
                    c = this.cache.policies,
                    u = /* @__PURE__ */ Object.create(null),
                    h = n && c.rootTypenamesById[n] || Fa(i, a, s.fragmentMap) || n && s.store.get(n, "__typename");
                typeof h == "string" && (u.__typename = h);
                var d = function() {
                        var C = vo(arguments, u, s.variables);
                        if (ge(C.from)) {
                            var F = s.incomingById.get(C.from.__ref);
                            if (F) {
                                var x = c.readField(T(T({}, C), {
                                    from: F.storeObject
                                }), s);
                                if (x !== void 0)
                                    return x;
                            }
                        }
                        return c.readField(C, s);
                    },
                    f = /* @__PURE__ */ new Set();
                this.flattenFields(
                    a,
                    i,
                    // This WriteContext will be the default context value for fields returned
                    // by the flattenFields method, but some fields may be assigned a modified
                    // context, depending on the presence of @client and other directives.
                    s,
                    h
                ).forEach(function(C, F) {
                    var x, k = nr(F),
                        D = i[k];
                    if (f.add(F), D !== void 0) {
                        var S = c.getStoreFieldName({
                                typename: h,
                                fieldName: F.name.value,
                                field: F,
                                variables: C.variables
                            }),
                            P = Rs(l, S),
                            L = r.processFieldValue(
                                D,
                                F,
                                // Reset context.clientOnly and context.deferred to their default
                                // values before processing nested selection sets.
                                F.selectionSet ? aa(C, !1, !1) : C,
                                P
                            ),
                            N = void 0;
                        F.selectionSet && (ge(L) || Pr(L)) && (N = d("__typename", L));
                        var E = c.getMergeFunction(h, F.name.value, N);
                        E ? P.info = {
                            // TODO Check compatibility against any existing childTree.field?
                            field: F,
                            typename: h,
                            merge: E
                        } : Ps(l, S), u = C.merge(u, (x = {}, x[S] = L, x));
                    } else globalThis.__DEV__ !== !1 && !C.clientOnly && !C.deferred && !lo.added(F) && // If the field has a read function, it may be a synthetic field or
                        // provide a default value, so its absence from the written data should
                        // not be cause for alarm.
                        !c.getReadFunction(h, F.name.value) && globalThis.__DEV__ !== !1 && le.error(12, nr(F), i);
                });
                try {
                    var p = c.identify(i, {
                            typename: h,
                            selectionSet: a,
                            fragmentMap: s.fragmentMap,
                            storeObject: u,
                            readField: d
                        }),
                        m = p[0],
                        y = p[1];
                    n = n || m, y && (u = s.merge(u, y));
                } catch (C) {
                    if (!n)
                        throw C;
                }
                if (typeof n == "string") {
                    var v = $r(n),
                        g = s.written[n] || (s.written[n] = []);
                    if (g.indexOf(a) >= 0 || (g.push(a), this.reader && this.reader.isFresh(i, v, a, s)))
                        return v;
                    var b = s.incomingById.get(n);
                    return b ? (b.storeObject = s.merge(b.storeObject, u), b.mergeTree = ja(b.mergeTree, l), f.forEach(function(C) {
                        return b.fieldNodeSet.add(C);
                    })) : s.incomingById.set(n, {
                        storeObject: u,
                        // Save a reference to mergeTree only if it is not empty, because
                        // empty MergeTrees may be recycled by maybeRecycleChildMergeTree and
                        // reused for entirely different parts of the result tree.
                        mergeTree: gi(l) ? void 0 : l,
                        fieldNodeSet: f
                    }), v;
                }
                return u;
            }, t.prototype.processFieldValue = function(e, r, n, i) {
                var a = this;
                return !r.selectionSet || e === null ? globalThis.__DEV__ !== !1 ? Jl(e) : e : Oe(e) ? e.map(function(s, l) {
                    var c = a.processFieldValue(s, r, n, Rs(i, l));
                    return Ps(i, l), c;
                }) : this.processSelectionSet({
                    result: e,
                    selectionSet: r.selectionSet,
                    context: n,
                    mergeTree: i
                });
            }, t.prototype.flattenFields = function(e, r, n, i) {
                i === void 0 && (i = Fa(r, e, n.fragmentMap));
                var a = /* @__PURE__ */ new Map(),
                    s = this.cache.policies,
                    l = new Zr(!1);
                return function c(u, h) {
                    var d = l.lookup(
                        u,
                        // Because we take inheritedClientOnly and inheritedDeferred into
                        // consideration here (in addition to selectionSet), it's possible for
                        // the same selection set to be flattened more than once, if it appears
                        // in the query with different @client and/or @directive configurations.
                        h.clientOnly,
                        h.deferred
                    );
                    d.visited || (d.visited = !0, u.selections.forEach(function(f) {
                        if (jn(f, n.variables)) {
                            var p = h.clientOnly,
                                m = h.deferred;
                            if (
                                // Since the presence of @client or @defer on this field can only
                                // cause clientOnly or deferred to become true, we can skip the
                                // forEach loop if both clientOnly and deferred are already true.
                                !(p && m) && bt(f.directives) && f.directives.forEach(function(g) {
                                    var b = g.name.value;
                                    if (b === "client" && (p = !0), b === "defer") {
                                        var C = Mi(g, n.variables);
                                        (!C || C.if !== !1) && (m = !0);
                                    }
                                }), ir(f)
                            ) {
                                var y = a.get(f);
                                y && (p = p && y.clientOnly, m = m && y.deferred), a.set(f, aa(n, p, m));
                            } else {
                                var v = Ei(f, n.lookupFragment);
                                if (!v && f.kind === K.FRAGMENT_SPREAD)
                                    throw Ye(13, f.name.value);
                                v && s.fragmentMatches(v, i, r, n.variables) && c(v.selectionSet, aa(n, p, m));
                            }
                        }
                    }));
                }(e, n), a;
            }, t.prototype.applyMerges = function(e, r, n, i, a) {
                var s, l = this;
                if (e.map.size && !ge(n)) {
                    var c = (
                            // Items in the same position in different arrays are not
                            // necessarily related to each other, so when incoming is an array
                            // we process its elements as if there was no existing data.
                            !Oe(n) && // Likewise, existing must be either a Reference or a StoreObject
                            // in order for its fields to be safe to merge with the fields of
                            // the incoming object.
                            (ge(r) || Pr(r)) ? r : void 0
                        ),
                        u = n;
                    c && !a && (a = [ge(c) ? c.__ref : c]);
                    var h, d = function(f, p) {
                        return Oe(f) ? typeof p == "number" ? f[p] : void 0 : i.store.getFieldValue(f, String(p));
                    };
                    e.map.forEach(function(f, p) {
                        var m = d(c, p),
                            y = d(u, p);
                        if (y !== void 0) {
                            a && a.push(p);
                            var v = l.applyMerges(f, m, y, i, a);
                            v !== y && (h = h || /* @__PURE__ */ new Map(), h.set(p, v)), a && le(a.pop() === p);
                        }
                    }), h && (n = Oe(u) ? u.slice(0) : T({}, u), h.forEach(function(f, p) {
                        n[p] = f;
                    }));
                }
                return e.info ? this.cache.policies.runMergeFunction(r, n, e.info, i, a && (s = i.store).getStorage.apply(s, a)) : n;
            }, t;
        }()
    ),
    mc = [];

function Rs(t, e) {
    var r = t.map;
    return r.has(e) || r.set(e, mc.pop() || {
        map: /* @__PURE__ */ new Map()
    }), r.get(e);
}

function ja(t, e) {
    if (t === e || !e || gi(e))
        return t;
    if (!t || gi(t))
        return e;
    var r = t.info && e.info ? T(T({}, t.info), e.info) : t.info || e.info,
        n = t.map.size && e.map.size,
        i = n ? /* @__PURE__ */ new Map() : t.map.size ? t.map : e.map,
        a = {
            info: r,
            map: i
        };
    if (n) {
        var s = new Set(e.map.keys());
        t.map.forEach(function(l, c) {
            a.map.set(c, ja(l, e.map.get(c))), s.delete(c);
        }), s.forEach(function(l) {
            a.map.set(l, ja(e.map.get(l), t.map.get(l)));
        });
    }
    return a;
}

function gi(t) {
    return !t || !(t.info || t.map.size);
}

function Ps(t, e) {
    var r = t.map,
        n = r.get(e);
    n && gi(n) && (mc.push(n), r.delete(e));
}
var Bs = /* @__PURE__ */ new Set();

function $6(t, e, r, n) {
    var i = function(d) {
            var f = n.getFieldValue(d, r);
            return typeof f == "object" && f;
        },
        a = i(t);
    if (a) {
        var s = i(e);
        if (s && !ge(a) && !Ae(a, s) && !Object.keys(a).every(function(d) {
                return n.getFieldValue(s, d) !== void 0;
            })) {
            var l = n.getFieldValue(t, "__typename") || n.getFieldValue(e, "__typename"),
                c = sr(r),
                u = "".concat(l, ".").concat(c);
            if (!Bs.has(u)) {
                Bs.add(u);
                var h = [];
                !Oe(a) && !Oe(s) && [a, s].forEach(function(d) {
                    var f = n.getFieldValue(d, "__typename");
                    typeof f == "string" && !h.includes(f) && h.push(f);
                }), globalThis.__DEV__ !== !1 && le.warn(14, c, l, h.length ? "either ensure all objects of type " + h.join(" and ") + " have an ID or a custom merge function, or " : "", u, T({}, a), T({}, s));
            }
        }
    }
}
var vc = (
    /** @class */
    function(t) {
        Ct(e, t);

        function e(r) {
            r === void 0 && (r = {});
            var n = t.call(this) || this;
            return n.watches = /* @__PURE__ */ new Set(), n.addTypenameTransform = new Wl(lo), n.assumeImmutableResults = !0, n.makeVar = O6, n.txCount = 0, n.config = k6(r), n.addTypename = !!n.config.addTypename, n.policies = new P6({
                cache: n,
                dataIdFromObject: n.config.dataIdFromObject,
                possibleTypes: n.config.possibleTypes,
                typePolicies: n.config.typePolicies
            }), n.init(), n;
        }
        return e.prototype.init = function() {
            var r = this.data = new Bn.Root({
                policies: this.policies,
                resultCaching: this.config.resultCaching
            });
            this.optimisticData = r.stump, this.resetResultCache();
        }, e.prototype.resetResultCache = function(r) {
            var n = this,
                i = this.storeReader,
                a = this.config.fragments;
            this.storeWriter = new B6(this, this.storeReader = new M6({
                cache: this,
                addTypename: this.addTypename,
                resultCacheMaxSize: this.config.resultCacheMaxSize,
                canonizeResults: cc(this.config),
                canon: r ? void 0 : i && i.canon,
                fragments: a
            }), a), this.maybeBroadcastWatch = Pn(function(s, l) {
                return n.broadcastWatch(s, l);
            }, {
                max: this.config.resultCacheMaxSize || Dt["inMemoryCache.maybeBroadcastWatch"] || 5e3,
                makeCacheKey: function(s) {
                    var l = s.optimistic ? n.optimisticData : n.data;
                    if (An(l)) {
                        var c = s.optimistic,
                            u = s.id,
                            h = s.variables;
                        return l.makeCacheKey(
                            s.query,
                            // Different watches can have the same query, optimistic
                            // status, rootId, and variables, but if their callbacks are
                            // different, the (identical) result needs to be delivered to
                            // each distinct callback. The easiest way to achieve that
                            // separation is to include c.callback in the cache key for
                            // maybeBroadcastWatch calls. See issue #5733.
                            s.callback,
                            er({
                                optimistic: c,
                                id: u,
                                variables: h
                            })
                        );
                    }
                }
            }), ( /* @__PURE__ */ new Set([this.data.group, this.optimisticData.group])).forEach(function(s) {
                return s.resetCaching();
            });
        }, e.prototype.restore = function(r) {
            return this.init(), r && this.data.replace(r), this;
        }, e.prototype.extract = function(r) {
            return r === void 0 && (r = !1), (r ? this.optimisticData : this.data).extract();
        }, e.prototype.read = function(r) {
            var n = r.returnPartialData,
                i = n === void 0 ? !1 : n;
            try {
                return this.storeReader.diffQueryAgainstStore(T(T({}, r), {
                    store: r.optimistic ? this.optimisticData : this.data,
                    config: this.config,
                    returnPartialData: i
                })).result || null;
            } catch (a) {
                if (a instanceof oc)
                    return null;
                throw a;
            }
        }, e.prototype.write = function(r) {
            try {
                return ++this.txCount, this.storeWriter.writeToStore(this.data, r);
            } finally {
                !--this.txCount && r.broadcast !== !1 && this.broadcastWatches();
            }
        }, e.prototype.modify = function(r) {
            if ($e.call(r, "id") && !r.id)
                return !1;
            var n = r.optimistic ? this.optimisticData : this.data;
            try {
                return ++this.txCount, n.modify(r.id || "ROOT_QUERY", r.fields);
            } finally {
                !--this.txCount && r.broadcast !== !1 && this.broadcastWatches();
            }
        }, e.prototype.diff = function(r) {
            return this.storeReader.diffQueryAgainstStore(T(T({}, r), {
                store: r.optimistic ? this.optimisticData : this.data,
                rootId: r.id || "ROOT_QUERY",
                config: this.config
            }));
        }, e.prototype.watch = function(r) {
            var n = this;
            return this.watches.size || D6(this), this.watches.add(r), r.immediate && this.maybeBroadcastWatch(r),
                function() {
                    n.watches.delete(r) && !n.watches.size && As(n), n.maybeBroadcastWatch.forget(r);
                };
        }, e.prototype.gc = function(r) {
            var n;
            er.reset(), Oi.reset(), this.addTypenameTransform.resetCache(), (n = this.config.fragments) === null || n === void 0 || n.resetCaches();
            var i = this.optimisticData.gc();
            return r && !this.txCount && (r.resetResultCache ? this.resetResultCache(r.resetResultIdentities) : r.resetResultIdentities && this.storeReader.resetCanon()), i;
        }, e.prototype.retain = function(r, n) {
            return (n ? this.optimisticData : this.data).retain(r);
        }, e.prototype.release = function(r, n) {
            return (n ? this.optimisticData : this.data).release(r);
        }, e.prototype.identify = function(r) {
            if (ge(r))
                return r.__ref;
            try {
                return this.policies.identify(r)[0];
            } catch (n) {
                globalThis.__DEV__ !== !1 && le.warn(n);
            }
        }, e.prototype.evict = function(r) {
            if (!r.id) {
                if ($e.call(r, "id"))
                    return !1;
                r = T(T({}, r), {
                    id: "ROOT_QUERY"
                });
            }
            try {
                return ++this.txCount, this.optimisticData.evict(r, this.data);
            } finally {
                !--this.txCount && r.broadcast !== !1 && this.broadcastWatches();
            }
        }, e.prototype.reset = function(r) {
            var n = this;
            return this.init(), er.reset(), r && r.discardWatches ? (this.watches.forEach(function(i) {
                return n.maybeBroadcastWatch.forget(i);
            }), this.watches.clear(), As(this)) : this.broadcastWatches(), Promise.resolve();
        }, e.prototype.removeOptimistic = function(r) {
            var n = this.optimisticData.removeLayer(r);
            n !== this.optimisticData && (this.optimisticData = n, this.broadcastWatches());
        }, e.prototype.batch = function(r) {
            var n = this,
                i = r.update,
                a = r.optimistic,
                s = a === void 0 ? !0 : a,
                l = r.removeOptimistic,
                c = r.onWatchUpdated,
                u, h = function(f) {
                    var p = n,
                        m = p.data,
                        y = p.optimisticData;
                    ++n.txCount, f && (n.data = n.optimisticData = f);
                    try {
                        return u = i(n);
                    } finally {
                        --n.txCount, n.data = m, n.optimisticData = y;
                    }
                },
                d = /* @__PURE__ */ new Set();
            return c && !this.txCount && this.broadcastWatches(T(T({}, r), {
                onWatchUpdated: function(f) {
                    return d.add(f), !1;
                }
            })), typeof s == "string" ? this.optimisticData = this.optimisticData.addLayer(s, h) : s === !1 ? h(this.data) : h(), typeof l == "string" && (this.optimisticData = this.optimisticData.removeLayer(l)), c && d.size ? (this.broadcastWatches(T(T({}, r), {
                onWatchUpdated: function(f, p) {
                    var m = c.call(this, f, p);
                    return m !== !1 && d.delete(f), m;
                }
            })), d.size && d.forEach(function(f) {
                return n.maybeBroadcastWatch.dirty(f);
            })) : this.broadcastWatches(r), u;
        }, e.prototype.performTransaction = function(r, n) {
            return this.batch({
                update: r,
                optimistic: n || n !== null
            });
        }, e.prototype.transformDocument = function(r) {
            return this.addTypenameToDocument(this.addFragmentsToDocument(r));
        }, e.prototype.broadcastWatches = function(r) {
            var n = this;
            this.txCount || this.watches.forEach(function(i) {
                return n.maybeBroadcastWatch(i, r);
            });
        }, e.prototype.addFragmentsToDocument = function(r) {
            var n = this.config.fragments;
            return n ? n.transform(r) : r;
        }, e.prototype.addTypenameToDocument = function(r) {
            return this.addTypename ? this.addTypenameTransform.transformDocument(r) : r;
        }, e.prototype.broadcastWatch = function(r, n) {
            var i = r.lastDiff,
                a = this.diff(r);
            n && (r.optimistic && typeof n.optimistic == "string" && (a.fromOptimisticTransaction = !0), n.onWatchUpdated && n.onWatchUpdated.call(this, r, a, i) === !1) || (!i || !Ae(i.result, a.result)) && r.callback(r.lastDiff = a, i);
        }, e;
    }(ac)
);
globalThis.__DEV__ !== !1 && (vc.prototype.getMemoryInternals = By);
var be;
(function(t) {
    t[t.loading = 1] = "loading", t[t.setVariables = 2] = "setVariables", t[t.fetchMore = 3] = "fetchMore", t[t.refetch = 4] = "refetch", t[t.poll = 6] = "poll", t[t.ready = 7] = "ready", t[t.error = 8] = "error";
})(be || (be = {}));

function $n(t) {
    return t ? t < 7 : !1;
}
var $s = Object.assign,
    j6 = Object.hasOwnProperty,
    Va = (
        /** @class */
        function(t) {
            Ct(e, t);

            function e(r) {
                var n = r.queryManager,
                    i = r.queryInfo,
                    a = r.options,
                    s = t.call(this, function(v) {
                        try {
                            var g = v._subscription._observer;
                            g && !g.error && (g.error = V6);
                        } catch {}
                        var b = !s.observers.size;
                        s.observers.add(v);
                        var C = s.last;
                        return C && C.error ? v.error && v.error(C.error) : C && C.result && v.next && v.next(C.result), b && s.reobserve().catch(function() {}),
                            function() {
                                s.observers.delete(v) && !s.observers.size && s.tearDownQuery();
                            };
                    }) || this;
                s.observers = /* @__PURE__ */ new Set(), s.subscriptions = /* @__PURE__ */ new Set(), s.queryInfo = i, s.queryManager = n, s.waitForOwnResult = oa(a.fetchPolicy), s.isTornDown = !1, s.subscribeToMore = s.subscribeToMore.bind(s);
                var l = n.defaultOptions.watchQuery,
                    c = l === void 0 ? {} : l,
                    u = c.fetchPolicy,
                    h = u === void 0 ? "cache-first" : u,
                    d = a.fetchPolicy,
                    f = d === void 0 ? h : d,
                    p = a.initialFetchPolicy,
                    m = p === void 0 ? f === "standby" ? h : f : p;
                s.options = T(T({}, a), {
                    // Remember the initial options.fetchPolicy so we can revert back to this
                    // policy when variables change. This information can also be specified
                    // (or overridden) by providing options.initialFetchPolicy explicitly.
                    initialFetchPolicy: m,
                    // This ensures this.options.fetchPolicy always has a string value, in
                    // case options.fetchPolicy was not provided.
                    fetchPolicy: f
                }), s.queryId = i.queryId || n.generateQueryId();
                var y = qn(s.query);
                return s.queryName = y && y.name && y.name.value, s;
            }
            return Object.defineProperty(e.prototype, "query", {
                // The `query` computed property will always reflect the document transformed
                // by the last run query. `this.options.query` will always reflect the raw
                // untransformed query to ensure document transforms with runtime conditionals
                // are run on the original document.
                get: function() {
                    return this.lastQuery || this.options.query;
                },
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(e.prototype, "variables", {
                // Computed shorthand for this.options.variables, preserved for
                // backwards compatibility.
                /**
                 * An object containing the variables that were provided for the query.
                 */
                get: function() {
                    return this.options.variables;
                },
                enumerable: !1,
                configurable: !0
            }), e.prototype.result = function() {
                var r = this;
                return new Promise(function(n, i) {
                    var a = {
                            next: function(l) {
                                n(l), r.observers.delete(a), r.observers.size || r.queryManager.removeQuery(r.queryId), setTimeout(function() {
                                    s.unsubscribe();
                                }, 0);
                            },
                            error: i
                        },
                        s = r.subscribe(a);
                });
            }, e.prototype.resetDiff = function() {
                this.queryInfo.resetDiff();
            }, e.prototype.getCurrentResult = function(r) {
                r === void 0 && (r = !0);
                var n = this.getLastResult(!0),
                    i = this.queryInfo.networkStatus || n && n.networkStatus || be.ready,
                    a = T(T({}, n), {
                        loading: $n(i),
                        networkStatus: i
                    }),
                    s = this.options.fetchPolicy,
                    l = s === void 0 ? "cache-first" : s;
                if (
                    // These fetch policies should never deliver data from the cache, unless
                    // redelivering a previously delivered result.
                    !(oa(l) || // If this.options.query has @client(always: true) fields, we cannot
                        // trust diff.result, since it was read from the cache without running
                        // local resolvers (and it's too late to run resolvers now, since we must
                        // return a result synchronously).
                        this.queryManager.getDocumentInfo(this.query).hasForcedResolvers)
                )
                    if (this.waitForOwnResult)
                        this.queryInfo.updateWatch();
                    else {
                        var c = this.queryInfo.getDiff();
                        (c.complete || this.options.returnPartialData) && (a.data = c.result), Ae(a.data, {}) && (a.data = void 0), c.complete ? (delete a.partial, c.complete && a.networkStatus === be.loading && (l === "cache-first" || l === "cache-only") && (a.networkStatus = be.ready, a.loading = !1)) : a.partial = !0, globalThis.__DEV__ !== !1 && !c.complete && !this.options.partialRefetch && !a.loading && !a.data && !a.error && bc(c.missing);
                    }
                return r && this.updateLastResult(a), a;
            }, e.prototype.isDifferentFromLastResult = function(r, n) {
                if (!this.last)
                    return !0;
                var i = this.queryManager.getDocumentInfo(this.query).hasNonreactiveDirective ? !ic(this.query, this.last.result, r, this.variables) : !Ae(this.last.result, r);
                return i || n && !Ae(this.last.variables, n);
            }, e.prototype.getLast = function(r, n) {
                var i = this.last;
                if (i && i[r] && (!n || Ae(i.variables, this.variables)))
                    return i[r];
            }, e.prototype.getLastResult = function(r) {
                return this.getLast("result", r);
            }, e.prototype.getLastError = function(r) {
                return this.getLast("error", r);
            }, e.prototype.resetLastResults = function() {
                delete this.last, this.isTornDown = !1;
            }, e.prototype.resetQueryStoreErrors = function() {
                this.queryManager.resetErrors(this.queryId);
            }, e.prototype.refetch = function(r) {
                var n, i = {
                        // Always disable polling for refetches.
                        pollInterval: 0
                    },
                    a = this.options.fetchPolicy;
                if (a === "cache-and-network" ? i.fetchPolicy = a : a === "no-cache" ? i.fetchPolicy = "no-cache" : i.fetchPolicy = "network-only", globalThis.__DEV__ !== !1 && r && j6.call(r, "variables")) {
                    var s = Il(this.query),
                        l = s.variableDefinitions;
                    (!l || !l.some(function(c) {
                        return c.variable.name.value === "variables";
                    })) && globalThis.__DEV__ !== !1 && le.warn(
                        20,
                        r,
                        ((n = s.name) === null || n === void 0 ? void 0 : n.value) || s
                    );
                }
                return r && !Ae(this.options.variables, r) && (i.variables = this.options.variables = T(T({}, this.options.variables), r)), this.queryInfo.resetLastWrite(), this.reobserve(i, be.refetch);
            }, e.prototype.fetchMore = function(r) {
                var n = this,
                    i = T(T({}, r.query ? r : T(T(T(T({}, this.options), {
                        query: this.options.query
                    }), r), {
                        variables: T(T({}, this.options.variables), r.variables)
                    })), {
                        // The fetchMore request goes immediately to the network and does
                        // not automatically write its result to the cache (hence no-cache
                        // instead of network-only), because we allow the caller of
                        // fetchMore to provide an updateQuery callback that determines how
                        // the data gets written to the cache.
                        fetchPolicy: "no-cache"
                    });
                i.query = this.transformDocument(i.query);
                var a = this.queryManager.generateQueryId();
                this.lastQuery = r.query ? this.transformDocument(this.options.query) : i.query;
                var s = this.queryInfo,
                    l = s.networkStatus;
                s.networkStatus = be.fetchMore, i.notifyOnNetworkStatusChange && this.observe();
                var c = /* @__PURE__ */ new Set(),
                    u = r == null ? void 0 : r.updateQuery,
                    h = this.options.fetchPolicy !== "no-cache";
                return h || le(u, 21), this.queryManager.fetchQuery(a, i, be.fetchMore).then(function(d) {
                    if (n.queryManager.removeQuery(a), s.networkStatus === be.fetchMore && (s.networkStatus = l), h)
                        n.queryManager.cache.batch({
                            update: function(m) {
                                var y = r.updateQuery;
                                y ? m.updateQuery({
                                    query: n.query,
                                    variables: n.variables,
                                    returnPartialData: !0,
                                    optimistic: !1
                                }, function(v) {
                                    return y(v, {
                                        fetchMoreResult: d.data,
                                        variables: i.variables
                                    });
                                }) : m.writeQuery({
                                    query: i.query,
                                    variables: i.variables,
                                    data: d.data
                                });
                            },
                            onWatchUpdated: function(m) {
                                c.add(m.query);
                            }
                        });
                    else {
                        var f = n.getLast("result"),
                            p = u(f.data, {
                                fetchMoreResult: d.data,
                                variables: i.variables
                            });
                        n.reportResult(T(T({}, f), {
                            data: p
                        }), n.variables);
                    }
                    return d;
                }).finally(function() {
                    h && !c.has(n.query) && yc(n);
                });
            }, e.prototype.subscribeToMore = function(r) {
                var n = this,
                    i = this.queryManager.startGraphQLSubscription({
                        query: r.document,
                        variables: r.variables,
                        context: r.context
                    }).subscribe({
                        next: function(a) {
                            var s = r.updateQuery;
                            s && n.updateQuery(function(l, c) {
                                var u = c.variables;
                                return s(l, {
                                    subscriptionData: a,
                                    variables: u
                                });
                            });
                        },
                        error: function(a) {
                            if (r.onError) {
                                r.onError(a);
                                return;
                            }
                            globalThis.__DEV__ !== !1 && le.error(22, a);
                        }
                    });
                return this.subscriptions.add(i),
                    function() {
                        n.subscriptions.delete(i) && i.unsubscribe();
                    };
            }, e.prototype.setOptions = function(r) {
                return this.reobserve(r);
            }, e.prototype.silentSetOptions = function(r) {
                var n = zr(this.options, r || {});
                $s(this.options, n);
            }, e.prototype.setVariables = function(r) {
                return Ae(this.variables, r) ? this.observers.size ? this.result() : Promise.resolve() : (this.options.variables = r, this.observers.size ? this.reobserve({
                    // Reset options.fetchPolicy to its original value.
                    fetchPolicy: this.options.initialFetchPolicy,
                    variables: r
                }, be.setVariables) : Promise.resolve());
            }, e.prototype.updateQuery = function(r) {
                var n = this.queryManager,
                    i = n.cache.diff({
                        query: this.options.query,
                        variables: this.variables,
                        returnPartialData: !0,
                        optimistic: !1
                    }).result,
                    a = r(i, {
                        variables: this.variables
                    });
                a && (n.cache.writeQuery({
                    query: this.options.query,
                    data: a,
                    variables: this.variables
                }), n.broadcastQueries());
            }, e.prototype.startPolling = function(r) {
                this.options.pollInterval = r, this.updatePolling();
            }, e.prototype.stopPolling = function() {
                this.options.pollInterval = 0, this.updatePolling();
            }, e.prototype.applyNextFetchPolicy = function(r, n) {
                if (n.nextFetchPolicy) {
                    var i = n.fetchPolicy,
                        a = i === void 0 ? "cache-first" : i,
                        s = n.initialFetchPolicy,
                        l = s === void 0 ? a : s;
                    a === "standby" || (typeof n.nextFetchPolicy == "function" ? n.fetchPolicy = n.nextFetchPolicy(a, {
                        reason: r,
                        options: n,
                        observable: this,
                        initialFetchPolicy: l
                    }) : r === "variables-changed" ? n.fetchPolicy = l : n.fetchPolicy = n.nextFetchPolicy);
                }
                return n.fetchPolicy;
            }, e.prototype.fetch = function(r, n, i) {
                return this.queryManager.setObservableQuery(this), this.queryManager.fetchConcastWithInfo(this.queryId, r, n, i);
            }, e.prototype.updatePolling = function() {
                var r = this;
                if (!this.queryManager.ssrMode) {
                    var n = this,
                        i = n.pollingInfo,
                        a = n.options.pollInterval;
                    if (!a || !this.hasObservers()) {
                        i && (clearTimeout(i.timeout), delete this.pollingInfo);
                        return;
                    }
                    if (!(i && i.interval === a)) {
                        le(a, 23);
                        var s = i || (this.pollingInfo = {});
                        s.interval = a;
                        var l = function() {
                                var u, h;
                                r.pollingInfo && (!$n(r.queryInfo.networkStatus) && !(!((h = (u = r.options).skipPollAttempt) === null || h === void 0) && h.call(u)) ? r.reobserve({
                                    // Most fetchPolicy options don't make sense to use in a polling context, as
                                    // users wouldn't want to be polling the cache directly. However, network-only and
                                    // no-cache are both useful for when the user wants to control whether or not the
                                    // polled results are written to the cache.
                                    fetchPolicy: r.options.initialFetchPolicy === "no-cache" ? "no-cache" : "network-only"
                                }, be.poll).then(c, c) : c());
                            },
                            c = function() {
                                var u = r.pollingInfo;
                                u && (clearTimeout(u.timeout), u.timeout = setTimeout(l, u.interval));
                            };
                        c();
                    }
                }
            }, e.prototype.updateLastResult = function(r, n) {
                n === void 0 && (n = this.variables);
                var i = this.getLastError();
                return i && this.last && !Ae(n, this.last.variables) && (i = void 0), this.last = T({
                    result: this.queryManager.assumeImmutableResults ? r : Jl(r),
                    variables: n
                }, i ? {
                    error: i
                } : null);
            }, e.prototype.reobserveAsConcast = function(r, n) {
                var i = this;
                this.isTornDown = !1;
                var a = (
                        // Refetching uses a disposable Concast to allow refetches using different
                        // options/variables, without permanently altering the options of the
                        // original ObservableQuery.
                        n === be.refetch || // The fetchMore method does not actually call the reobserve method, but,
                        // if it did, it would definitely use a disposable Concast.
                        n === be.fetchMore || // Polling uses a disposable Concast so the polling options (which force
                        // fetchPolicy to be "network-only" or "no-cache") won't override the original options.
                        n === be.poll
                    ),
                    s = this.options.variables,
                    l = this.options.fetchPolicy,
                    c = zr(this.options, r || {}),
                    u = a ? (
                        // Disposable Concast fetches receive a shallow copy of this.options
                        // (merged with newOptions), leaving this.options unmodified.
                        c
                    ) : $s(this.options, c),
                    h = this.transformDocument(u.query);
                this.lastQuery = h, a || (this.updatePolling(), r && r.variables && !Ae(r.variables, s) && // Don't mess with the fetchPolicy if it's currently "standby".
                    u.fetchPolicy !== "standby" && // If we're changing the fetchPolicy anyway, don't try to change it here
                    // using applyNextFetchPolicy. The explicit options.fetchPolicy wins.
                    (u.fetchPolicy === l || // A `nextFetchPolicy` function has even higher priority, though,
                        // so in that case `applyNextFetchPolicy` must be called.
                        typeof u.nextFetchPolicy == "function") && (this.applyNextFetchPolicy("variables-changed", u), n === void 0 && (n = be.setVariables))), this.waitForOwnResult && (this.waitForOwnResult = oa(u.fetchPolicy));
                var d = function() {
                        i.concast === m && (i.waitForOwnResult = !1);
                    },
                    f = u.variables && T({}, u.variables),
                    p = this.fetch(u, n, h),
                    m = p.concast,
                    y = p.fromLink,
                    v = {
                        next: function(g) {
                            Ae(i.variables, f) && (d(), i.reportResult(g, f));
                        },
                        error: function(g) {
                            Ae(i.variables, f) && (rc(g) || (g = new mr({
                                networkError: g
                            })), d(), i.reportError(g, f));
                        }
                    };
                return !a && (y || !this.concast) && (this.concast && this.observer && this.concast.removeObserver(this.observer), this.concast = m, this.observer = v), m.addObserver(v), m;
            }, e.prototype.reobserve = function(r, n) {
                return this.reobserveAsConcast(r, n).promise;
            }, e.prototype.resubscribeAfterError = function() {
                for (var r = [], n = 0; n < arguments.length; n++)
                    r[n] = arguments[n];
                var i = this.last;
                this.resetLastResults();
                var a = this.subscribe.apply(this, r);
                return this.last = i, a;
            }, e.prototype.observe = function() {
                this.reportResult(
                    // Passing false is important so that this.getCurrentResult doesn't
                    // save the fetchMore result as this.lastResult, causing it to be
                    // ignored due to the this.isDifferentFromLastResult check in
                    // this.reportResult.
                    this.getCurrentResult(!1),
                    this.variables
                );
            }, e.prototype.reportResult = function(r, n) {
                var i = this.getLastError(),
                    a = this.isDifferentFromLastResult(r, n);
                (i || !r.partial || this.options.returnPartialData) && this.updateLastResult(r, n), (i || a) && Fn(this.observers, "next", r);
            }, e.prototype.reportError = function(r, n) {
                var i = T(T({}, this.getLastResult()), {
                    error: r,
                    errors: r.graphQLErrors,
                    networkStatus: be.error,
                    loading: !1
                });
                this.updateLastResult(i, n), Fn(this.observers, "error", this.last.error = r);
            }, e.prototype.hasObservers = function() {
                return this.observers.size > 0;
            }, e.prototype.tearDownQuery = function() {
                this.isTornDown || (this.concast && this.observer && (this.concast.removeObserver(this.observer), delete this.concast, delete this.observer), this.stopPolling(), this.subscriptions.forEach(function(r) {
                    return r.unsubscribe();
                }), this.subscriptions.clear(), this.queryManager.stopQuery(this.queryId), this.observers.clear(), this.isTornDown = !0);
            }, e.prototype.transformDocument = function(r) {
                return this.queryManager.transform(r);
            }, e;
        }(Ne)
    );
Xl(Va);

function yc(t) {
    var e = t.options,
        r = e.fetchPolicy,
        n = e.nextFetchPolicy;
    return r === "cache-and-network" || r === "network-only" ? t.reobserve({
        fetchPolicy: "cache-first",
        // Use a temporary nextFetchPolicy function that replaces itself with the
        // previous nextFetchPolicy value and returns the original fetchPolicy.
        nextFetchPolicy: function(i, a) {
            return this.nextFetchPolicy = n, typeof this.nextFetchPolicy == "function" ? this.nextFetchPolicy(i, a) : r;
        }
    }) : t.reobserve();
}

function V6(t) {
    globalThis.__DEV__ !== !1 && le.error(24, t.message, t.stack);
}

function bc(t) {
    globalThis.__DEV__ !== !1 && t && globalThis.__DEV__ !== !1 && le.debug(25, t);
}

function oa(t) {
    return t === "network-only" || t === "no-cache" || t === "standby";
}
var Br = new(Kr ? WeakMap : Map)();

function sa(t, e) {
    var r = t[e];
    typeof r == "function" && (t[e] = function() {
        return Br.set(
            t,
            // The %1e15 allows the count to wrap around to 0 safely every
            // quadrillion evictions, so there's no risk of overflow. To be
            // clear, this is more of a pedantic principle than something
            // that matters in any conceivable practical scenario.
            (Br.get(t) + 1) % 1e15
        ), r.apply(this, arguments);
    });
}

function js(t) {
    t.notifyTimeout && (clearTimeout(t.notifyTimeout), t.notifyTimeout = void 0);
}
var la = (
    /** @class */
    function() {
        function t(e, r) {
            r === void 0 && (r = e.generateQueryId()), this.queryId = r, this.listeners = /* @__PURE__ */ new Set(), this.document = null, this.lastRequestId = 1, this.stopped = !1, this.dirty = !1, this.observableQuery = null;
            var n = this.cache = e.cache;
            Br.has(n) || (Br.set(n, 0), sa(n, "evict"), sa(n, "modify"), sa(n, "reset"));
        }
        return t.prototype.init = function(e) {
            var r = e.networkStatus || be.loading;
            return this.variables && this.networkStatus !== be.loading && !Ae(this.variables, e.variables) && (r = be.setVariables), Ae(e.variables, this.variables) || (this.lastDiff = void 0), Object.assign(this, {
                document: e.document,
                variables: e.variables,
                networkError: null,
                graphQLErrors: this.graphQLErrors || [],
                networkStatus: r
            }), e.observableQuery && this.setObservableQuery(e.observableQuery), e.lastRequestId && (this.lastRequestId = e.lastRequestId), this;
        }, t.prototype.reset = function() {
            js(this), this.dirty = !1;
        }, t.prototype.resetDiff = function() {
            this.lastDiff = void 0;
        }, t.prototype.getDiff = function() {
            var e = this.getDiffOptions();
            if (this.lastDiff && Ae(e, this.lastDiff.options))
                return this.lastDiff.diff;
            this.updateWatch(this.variables);
            var r = this.observableQuery;
            if (r && r.options.fetchPolicy === "no-cache")
                return {
                    complete: !1
                };
            var n = this.cache.diff(e);
            return this.updateLastDiff(n, e), n;
        }, t.prototype.updateLastDiff = function(e, r) {
            this.lastDiff = e ? {
                diff: e,
                options: r || this.getDiffOptions()
            } : void 0;
        }, t.prototype.getDiffOptions = function(e) {
            var r;
            return e === void 0 && (e = this.variables), {
                query: this.document,
                variables: e,
                returnPartialData: !0,
                optimistic: !0,
                canonizeResults: (r = this.observableQuery) === null || r === void 0 ? void 0 : r.options.canonizeResults
            };
        }, t.prototype.setDiff = function(e) {
            var r = this,
                n, i = this.lastDiff && this.lastDiff.diff;
            e && !e.complete && (!((n = this.observableQuery) === null || n === void 0) && n.getLastError()) || (this.updateLastDiff(e), !this.dirty && !Ae(i && i.result, e && e.result) && (this.dirty = !0, this.notifyTimeout || (this.notifyTimeout = setTimeout(function() {
                return r.notify();
            }, 0))));
        }, t.prototype.setObservableQuery = function(e) {
            var r = this;
            e !== this.observableQuery && (this.oqListener && this.listeners.delete(this.oqListener), this.observableQuery = e, e ? (e.queryInfo = this, this.listeners.add(this.oqListener = function() {
                var n = r.getDiff();
                n.fromOptimisticTransaction ? e.observe() : yc(e);
            })) : delete this.oqListener);
        }, t.prototype.notify = function() {
            var e = this;
            js(this), this.shouldNotify() && this.listeners.forEach(function(r) {
                return r(e);
            }), this.dirty = !1;
        }, t.prototype.shouldNotify = function() {
            if (!this.dirty || !this.listeners.size)
                return !1;
            if ($n(this.networkStatus) && this.observableQuery) {
                var e = this.observableQuery.options.fetchPolicy;
                if (e !== "cache-only" && e !== "cache-and-network")
                    return !1;
            }
            return !0;
        }, t.prototype.stop = function() {
            if (!this.stopped) {
                this.stopped = !0, this.reset(), this.cancel(), this.cancel = t.prototype.cancel;
                var e = this.observableQuery;
                e && e.stopPolling();
            }
        }, t.prototype.cancel = function() {}, t.prototype.updateWatch = function(e) {
            var r = this;
            e === void 0 && (e = this.variables);
            var n = this.observableQuery;
            if (!(n && n.options.fetchPolicy === "no-cache")) {
                var i = T(T({}, this.getDiffOptions(e)), {
                    watcher: this,
                    callback: function(a) {
                        return r.setDiff(a);
                    }
                });
                (!this.lastWatch || !Ae(i, this.lastWatch)) && (this.cancel(), this.cancel = this.cache.watch(this.lastWatch = i));
            }
        }, t.prototype.resetLastWrite = function() {
            this.lastWrite = void 0;
        }, t.prototype.shouldWrite = function(e, r) {
            var n = this.lastWrite;
            return !(n && // If cache.evict has been called since the last time we wrote this
                // data into the cache, there's a chance writing this result into
                // the cache will repair what was evicted.
                n.dmCount === Br.get(this.cache) && Ae(r, n.variables) && Ae(e.data, n.result.data));
        }, t.prototype.markResult = function(e, r, n, i) {
            var a = this,
                s = new or(),
                l = bt(e.errors) ? e.errors.slice(0) : [];
            if (this.reset(), "incremental" in e && bt(e.incremental)) {
                var c = ec(this.getDiff().result, e);
                e.data = c;
            } else if ("hasNext" in e && e.hasNext) {
                var u = this.getDiff();
                e.data = s.merge(u.result, e.data);
            }
            this.graphQLErrors = l, n.fetchPolicy === "no-cache" ? this.updateLastDiff({
                result: e.data,
                complete: !0
            }, this.getDiffOptions(n.variables)) : i !== 0 && (qa(e, n.errorPolicy) ? this.cache.performTransaction(function(h) {
                if (a.shouldWrite(e, n.variables))
                    h.writeQuery({
                        query: r,
                        data: e.data,
                        variables: n.variables,
                        overwrite: i === 1
                    }), a.lastWrite = {
                        result: e,
                        variables: n.variables,
                        dmCount: Br.get(a.cache)
                    };
                else if (a.lastDiff && a.lastDiff.diff.complete) {
                    e.data = a.lastDiff.diff.result;
                    return;
                }
                var d = a.getDiffOptions(n.variables),
                    f = h.diff(d);
                !a.stopped && Ae(a.variables, n.variables) && a.updateWatch(n.variables), a.updateLastDiff(f, d), f.complete && (e.data = f.result);
            }) : this.lastWrite = void 0);
        }, t.prototype.markReady = function() {
            return this.networkError = null, this.networkStatus = be.ready;
        }, t.prototype.markError = function(e) {
            return this.networkStatus = be.error, this.lastWrite = void 0, this.reset(), e.graphQLErrors && (this.graphQLErrors = e.graphQLErrors), e.networkError && (this.networkError = e.networkError), e;
        }, t;
    }()
);

function qa(t, e) {
    e === void 0 && (e = "none");
    var r = e === "ignore" || e === "all",
        n = !ci(t);
    return !n && r && t.data && (n = !0), n;
}
var q6 = Object.prototype.hasOwnProperty,
    Vs = /* @__PURE__ */ Object.create(null),
    U6 = (
        /** @class */
        function() {
            function t(e) {
                var r = this;
                this.clientAwareness = {}, this.queries = /* @__PURE__ */ new Map(), this.fetchCancelFns = /* @__PURE__ */ new Map(), this.transformCache = new xl(
                    Dt["queryManager.getDocumentInfo"] || 2e3
                    /* defaultCacheSizes["queryManager.getDocumentInfo"] */
                ), this.queryIdCounter = 1, this.requestIdCounter = 1, this.mutationIdCounter = 1, this.inFlightLinkObservables = new Zr(!1);
                var n = new Wl(
                    function(a) {
                        return r.cache.transformDocument(a);
                    },
                    // Allow the apollo cache to manage its own transform caches
                    {
                        cache: !1
                    }
                );
                this.cache = e.cache, this.link = e.link, this.defaultOptions = e.defaultOptions, this.queryDeduplication = e.queryDeduplication, this.clientAwareness = e.clientAwareness, this.localState = e.localState, this.ssrMode = e.ssrMode, this.assumeImmutableResults = e.assumeImmutableResults;
                var i = e.documentTransform;
                this.documentTransform = i ? n.concat(i).concat(n) : n, this.defaultContext = e.defaultContext || /* @__PURE__ */ Object.create(null), (this.onBroadcast = e.onBroadcast) && (this.mutationStore = /* @__PURE__ */ Object.create(null));
            }
            return t.prototype.stop = function() {
                var e = this;
                this.queries.forEach(function(r, n) {
                    e.stopQueryNoBroadcast(n);
                }), this.cancelPendingFetches(Ye(26));
            }, t.prototype.cancelPendingFetches = function(e) {
                this.fetchCancelFns.forEach(function(r) {
                    return r(e);
                }), this.fetchCancelFns.clear();
            }, t.prototype.mutate = function(e) {
                return Kt(this, arguments, void 0, function(r) {
                    var n, i, a, s, l, c, u, h = r.mutation,
                        d = r.variables,
                        f = r.optimisticResponse,
                        p = r.updateQueries,
                        m = r.refetchQueries,
                        y = m === void 0 ? [] : m,
                        v = r.awaitRefetchQueries,
                        g = v === void 0 ? !1 : v,
                        b = r.update,
                        C = r.onQueryUpdated,
                        F = r.fetchPolicy,
                        x = F === void 0 ? ((c = this.defaultOptions.mutate) === null || c === void 0 ? void 0 : c.fetchPolicy) || "network-only" : F,
                        k = r.errorPolicy,
                        D = k === void 0 ? ((u = this.defaultOptions.mutate) === null || u === void 0 ? void 0 : u.errorPolicy) || "none" : k,
                        S = r.keepRootFields,
                        P = r.context;
                    return Yt(this, function(L) {
                        switch (L.label) {
                            case 0:
                                return le(h, 27), le(x === "network-only" || x === "no-cache", 28), n = this.generateMutationId(), h = this.cache.transformForLink(this.transform(h)), i = this.getDocumentInfo(h).hasClientExports, d = this.getVariables(h, d), i ? [4, this.localState.addExportedVariables(h, d, P)] : [3, 2];
                            case 1:
                                d = L.sent(), L.label = 2;
                            case 2:
                                return a = this.mutationStore && (this.mutationStore[n] = {
                                    mutation: h,
                                    variables: d,
                                    loading: !0,
                                    error: null
                                }), s = f && this.markMutationOptimistic(f, {
                                    mutationId: n,
                                    document: h,
                                    variables: d,
                                    fetchPolicy: x,
                                    errorPolicy: D,
                                    context: P,
                                    updateQueries: p,
                                    update: b,
                                    keepRootFields: S
                                }), this.broadcastQueries(), l = this, [2, new Promise(function(N, E) {
                                    return ea(l.getObservableFromLink(h, T(T({}, P), {
                                        optimisticResponse: s ? f : void 0
                                    }), d, {}, !1), function(O) {
                                        if (ci(O) && D === "none")
                                            throw new mr({
                                                graphQLErrors: Da(O)
                                            });
                                        a && (a.loading = !1, a.error = null);
                                        var U = T({}, O);
                                        return typeof y == "function" && (y = y(U)), D === "ignore" && ci(U) && delete U.errors, l.markMutationResult({
                                            mutationId: n,
                                            result: U,
                                            document: h,
                                            variables: d,
                                            fetchPolicy: x,
                                            errorPolicy: D,
                                            context: P,
                                            update: b,
                                            updateQueries: p,
                                            awaitRefetchQueries: g,
                                            refetchQueries: y,
                                            removeOptimistic: s ? n : void 0,
                                            onQueryUpdated: C,
                                            keepRootFields: S
                                        });
                                    }).subscribe({
                                        next: function(O) {
                                            l.broadcastQueries(), (!("hasNext" in O) || O.hasNext === !1) && N(O);
                                        },
                                        error: function(O) {
                                            a && (a.loading = !1, a.error = O), s && l.cache.removeOptimistic(n), l.broadcastQueries(), E(O instanceof mr ? O : new mr({
                                                networkError: O
                                            }));
                                        }
                                    });
                                })];
                        }
                    });
                });
            }, t.prototype.markMutationResult = function(e, r) {
                var n = this;
                r === void 0 && (r = this.cache);
                var i = e.result,
                    a = [],
                    s = e.fetchPolicy === "no-cache";
                if (!s && qa(i, e.errorPolicy)) {
                    if (jr(i) || a.push({
                            result: i.data,
                            dataId: "ROOT_MUTATION",
                            query: e.document,
                            variables: e.variables
                        }), jr(i) && bt(i.incremental)) {
                        var l = r.diff({
                                id: "ROOT_MUTATION",
                                // The cache complains if passed a mutation where it expects a
                                // query, so we transform mutations and subscriptions to queries
                                // (only once, thanks to this.transformCache).
                                query: this.getDocumentInfo(e.document).asQuery,
                                variables: e.variables,
                                optimistic: !1,
                                returnPartialData: !0
                            }),
                            c = void 0;
                        l.result && (c = ec(l.result, i)), typeof c < "u" && (i.data = c, a.push({
                            result: c,
                            dataId: "ROOT_MUTATION",
                            query: e.document,
                            variables: e.variables
                        }));
                    }
                    var u = e.updateQueries;
                    u && this.queries.forEach(function(d, f) {
                        var p = d.observableQuery,
                            m = p && p.queryName;
                        if (!(!m || !q6.call(u, m))) {
                            var y = u[m],
                                v = n.queries.get(f),
                                g = v.document,
                                b = v.variables,
                                C = r.diff({
                                    query: g,
                                    variables: b,
                                    returnPartialData: !0,
                                    optimistic: !1
                                }),
                                F = C.result,
                                x = C.complete;
                            if (x && F) {
                                var k = y(F, {
                                    mutationResult: i,
                                    queryName: g && Aa(g) || void 0,
                                    queryVariables: b
                                });
                                k && a.push({
                                    result: k,
                                    dataId: "ROOT_QUERY",
                                    query: g,
                                    variables: b
                                });
                            }
                        }
                    });
                }
                if (a.length > 0 || (e.refetchQueries || "").length > 0 || e.update || e.onQueryUpdated || e.removeOptimistic) {
                    var h = [];
                    if (this.refetchQueries({
                            updateCache: function(d) {
                                s || a.forEach(function(y) {
                                    return d.write(y);
                                });
                                var f = e.update,
                                    p = !$4(i) || jr(i) && !i.hasNext;
                                if (f) {
                                    if (!s) {
                                        var m = d.diff({
                                            id: "ROOT_MUTATION",
                                            // The cache complains if passed a mutation where it expects a
                                            // query, so we transform mutations and subscriptions to queries
                                            // (only once, thanks to this.transformCache).
                                            query: n.getDocumentInfo(e.document).asQuery,
                                            variables: e.variables,
                                            optimistic: !1,
                                            returnPartialData: !0
                                        });
                                        m.complete && (i = T(T({}, i), {
                                            data: m.result
                                        }), "incremental" in i && delete i.incremental, "hasNext" in i && delete i.hasNext);
                                    }
                                    p && f(d, i, {
                                        context: e.context,
                                        variables: e.variables
                                    });
                                }!s && !e.keepRootFields && p && d.modify({
                                    id: "ROOT_MUTATION",
                                    fields: function(y, v) {
                                        var g = v.fieldName,
                                            b = v.DELETE;
                                        return g === "__typename" ? y : b;
                                    }
                                });
                            },
                            include: e.refetchQueries,
                            // Write the final mutation.result to the root layer of the cache.
                            optimistic: !1,
                            // Remove the corresponding optimistic layer at the same time as we
                            // write the final non-optimistic result.
                            removeOptimistic: e.removeOptimistic,
                            // Let the caller of client.mutate optionally determine the refetching
                            // behavior for watched queries after the mutation.update function runs.
                            // If no onQueryUpdated function was provided for this mutation, pass
                            // null instead of undefined to disable the default refetching behavior.
                            onQueryUpdated: e.onQueryUpdated || null
                        }).forEach(function(d) {
                            return h.push(d);
                        }), e.awaitRefetchQueries || e.onQueryUpdated)
                        return Promise.all(h).then(function() {
                            return i;
                        });
                }
                return Promise.resolve(i);
            }, t.prototype.markMutationOptimistic = function(e, r) {
                var n = this,
                    i = typeof e == "function" ? e(r.variables, {
                        IGNORE: Vs
                    }) : e;
                return i === Vs ? !1 : (this.cache.recordOptimisticTransaction(function(a) {
                    try {
                        n.markMutationResult(T(T({}, r), {
                            result: {
                                data: i
                            }
                        }), a);
                    } catch (s) {
                        globalThis.__DEV__ !== !1 && le.error(s);
                    }
                }, r.mutationId), !0);
            }, t.prototype.fetchQuery = function(e, r, n) {
                return this.fetchConcastWithInfo(e, r, n).concast.promise;
            }, t.prototype.getQueryStore = function() {
                var e = /* @__PURE__ */ Object.create(null);
                return this.queries.forEach(function(r, n) {
                    e[n] = {
                        variables: r.variables,
                        networkStatus: r.networkStatus,
                        networkError: r.networkError,
                        graphQLErrors: r.graphQLErrors
                    };
                }), e;
            }, t.prototype.resetErrors = function(e) {
                var r = this.queries.get(e);
                r && (r.networkError = void 0, r.graphQLErrors = []);
            }, t.prototype.transform = function(e) {
                return this.documentTransform.transformDocument(e);
            }, t.prototype.getDocumentInfo = function(e) {
                var r = this.transformCache;
                if (!r.has(e)) {
                    var n = {
                        // TODO These three calls (hasClientExports, shouldForceResolvers, and
                        // usesNonreactiveDirective) are performing independent full traversals
                        // of the transformed document. We should consider merging these
                        // traversals into a single pass in the future, though the work is
                        // cached after the first time.
                        hasClientExports: by(e),
                        hasForcedResolvers: this.localState.shouldForceResolvers(e),
                        hasNonreactiveDirective: Ln(["nonreactive"], e),
                        clientQuery: this.localState.clientQuery(e),
                        serverQuery: Hl([{
                                name: "client",
                                remove: !0
                            },
                            {
                                name: "connection"
                            },
                            {
                                name: "nonreactive"
                            }
                        ], e),
                        defaultVars: no(qn(e)),
                        // Transform any mutation or subscription operations to query operations
                        // so we can read/write them from/to the cache.
                        asQuery: T(T({}, e), {
                            definitions: e.definitions.map(function(i) {
                                return i.kind === "OperationDefinition" && i.operation !== "query" ? T(T({}, i), {
                                    operation: "query"
                                }) : i;
                            })
                        })
                    };
                    r.set(e, n);
                }
                return r.get(e);
            }, t.prototype.getVariables = function(e, r) {
                return T(T({}, this.getDocumentInfo(e).defaultVars), r);
            }, t.prototype.watchQuery = function(e) {
                var r = this.transform(e.query);
                e = T(T({}, e), {
                    variables: this.getVariables(r, e.variables)
                }), typeof e.notifyOnNetworkStatusChange > "u" && (e.notifyOnNetworkStatusChange = !1);
                var n = new la(this),
                    i = new Va({
                        queryManager: this,
                        queryInfo: n,
                        options: e
                    });
                return i.lastQuery = r, this.queries.set(i.queryId, n), n.init({
                    document: r,
                    observableQuery: i,
                    variables: i.variables
                }), i;
            }, t.prototype.query = function(e, r) {
                var n = this;
                return r === void 0 && (r = this.generateQueryId()), le(e.query, 29), le(e.query.kind === "Document", 30), le(!e.returnPartialData, 31), le(!e.pollInterval, 32), this.fetchQuery(r, T(T({}, e), {
                    query: this.transform(e.query)
                })).finally(function() {
                    return n.stopQuery(r);
                });
            }, t.prototype.generateQueryId = function() {
                return String(this.queryIdCounter++);
            }, t.prototype.generateRequestId = function() {
                return this.requestIdCounter++;
            }, t.prototype.generateMutationId = function() {
                return String(this.mutationIdCounter++);
            }, t.prototype.stopQueryInStore = function(e) {
                this.stopQueryInStoreNoBroadcast(e), this.broadcastQueries();
            }, t.prototype.stopQueryInStoreNoBroadcast = function(e) {
                var r = this.queries.get(e);
                r && r.stop();
            }, t.prototype.clearStore = function(e) {
                return e === void 0 && (e = {
                    discardWatches: !0
                }), this.cancelPendingFetches(Ye(33)), this.queries.forEach(function(r) {
                    r.observableQuery ? r.networkStatus = be.loading : r.stop();
                }), this.mutationStore && (this.mutationStore = /* @__PURE__ */ Object.create(null)), this.cache.reset(e);
            }, t.prototype.getObservableQueries = function(e) {
                var r = this;
                e === void 0 && (e = "active");
                var n = /* @__PURE__ */ new Map(),
                    i = /* @__PURE__ */ new Map(),
                    a = /* @__PURE__ */ new Set();
                return Array.isArray(e) && e.forEach(function(s) {
                    typeof s == "string" ? i.set(s, !1) : zy(s) ? i.set(r.transform(s), !1) : De(s) && s.query && a.add(s);
                }), this.queries.forEach(function(s, l) {
                    var c = s.observableQuery,
                        u = s.document;
                    if (c) {
                        if (e === "all") {
                            n.set(l, c);
                            return;
                        }
                        var h = c.queryName,
                            d = c.options.fetchPolicy;
                        if (d === "standby" || e === "active" && !c.hasObservers())
                            return;
                        (e === "active" || h && i.has(h) || u && i.has(u)) && (n.set(l, c), h && i.set(h, !0), u && i.set(u, !0));
                    }
                }), a.size && a.forEach(function(s) {
                    var l = ya("legacyOneTimeQuery"),
                        c = r.getQuery(l).init({
                            document: s.query,
                            variables: s.variables
                        }),
                        u = new Va({
                            queryManager: r,
                            queryInfo: c,
                            options: T(T({}, s), {
                                fetchPolicy: "network-only"
                            })
                        });
                    le(u.queryId === l), c.setObservableQuery(u), n.set(l, u);
                }), globalThis.__DEV__ !== !1 && i.size && i.forEach(function(s, l) {
                    s || globalThis.__DEV__ !== !1 && le.warn(typeof l == "string" ? 34 : 35, l);
                }), n;
            }, t.prototype.reFetchObservableQueries = function(e) {
                var r = this;
                e === void 0 && (e = !1);
                var n = [];
                return this.getObservableQueries(e ? "all" : "active").forEach(function(i, a) {
                    var s = i.options.fetchPolicy;
                    i.resetLastResults(), (e || s !== "standby" && s !== "cache-only") && n.push(i.refetch()), r.getQuery(a).setDiff(null);
                }), this.broadcastQueries(), Promise.all(n);
            }, t.prototype.setObservableQuery = function(e) {
                this.getQuery(e.queryId).setObservableQuery(e);
            }, t.prototype.startGraphQLSubscription = function(e) {
                var r = this,
                    n = e.query,
                    i = e.fetchPolicy,
                    a = e.errorPolicy,
                    s = a === void 0 ? "none" : a,
                    l = e.variables,
                    c = e.context,
                    u = c === void 0 ? {} : c,
                    h = e.extensions,
                    d = h === void 0 ? {} : h;
                n = this.transform(n), l = this.getVariables(n, l);
                var f = function(m) {
                    return r.getObservableFromLink(n, u, m, d).map(function(y) {
                        i !== "no-cache" && (qa(y, s) && r.cache.write({
                            query: n,
                            result: y.data,
                            dataId: "ROOT_SUBSCRIPTION",
                            variables: m
                        }), r.broadcastQueries());
                        var v = ci(y),
                            g = t6(y);
                        if (v || g) {
                            var b = {};
                            if (v && (b.graphQLErrors = y.errors), g && (b.protocolErrors = y.extensions[po]), s === "none" || g)
                                throw new mr(b);
                        }
                        return s === "ignore" && delete y.errors, y;
                    });
                };
                if (this.getDocumentInfo(n).hasClientExports) {
                    var p = this.localState.addExportedVariables(n, l, u).then(f);
                    return new Ne(function(m) {
                        var y = null;
                        return p.then(function(v) {
                                return y = v.subscribe(m);
                            }, m.error),
                            function() {
                                return y && y.unsubscribe();
                            };
                    });
                }
                return f(l);
            }, t.prototype.stopQuery = function(e) {
                this.stopQueryNoBroadcast(e), this.broadcastQueries();
            }, t.prototype.stopQueryNoBroadcast = function(e) {
                this.stopQueryInStoreNoBroadcast(e), this.removeQuery(e);
            }, t.prototype.removeQuery = function(e) {
                this.fetchCancelFns.delete(e), this.queries.has(e) && (this.getQuery(e).stop(), this.queries.delete(e));
            }, t.prototype.broadcastQueries = function() {
                this.onBroadcast && this.onBroadcast(), this.queries.forEach(function(e) {
                    return e.notify();
                });
            }, t.prototype.getLocalState = function() {
                return this.localState;
            }, t.prototype.getObservableFromLink = function(e, r, n, i, a) {
                var s = this,
                    l;
                a === void 0 && (a = (l = r == null ? void 0 : r.queryDeduplication) !== null && l !== void 0 ? l : this.queryDeduplication);
                var c, u = this.getDocumentInfo(e),
                    h = u.serverQuery,
                    d = u.clientQuery;
                if (h) {
                    var f = this,
                        p = f.inFlightLinkObservables,
                        m = f.link,
                        y = {
                            query: h,
                            variables: n,
                            operationName: Aa(h) || void 0,
                            context: this.prepareContext(T(T({}, r), {
                                forceFetch: !a
                            })),
                            extensions: i
                        };
                    if (r = y.context, a) {
                        var v = Oi(h),
                            g = er(n),
                            b = p.lookup(v, g);
                        if (c = b.observable, !c) {
                            var C = new Ir([
                                Oa(m, y)
                            ]);
                            c = b.observable = C, C.beforeNext(function() {
                                p.remove(v, g);
                            });
                        }
                    } else
                        c = new Ir([
                            Oa(m, y)
                        ]);
                } else
                    c = new Ir([Ne.of({
                        data: {}
                    })]), r = this.prepareContext(r);
                return d && (c = ea(c, function(F) {
                    return s.localState.runResolvers({
                        document: d,
                        remoteResult: F,
                        context: r,
                        variables: n
                    });
                })), c;
            }, t.prototype.getResultsFromLink = function(e, r, n) {
                var i = e.lastRequestId = this.generateRequestId(),
                    a = this.cache.transformForLink(n.query);
                return ea(this.getObservableFromLink(a, n.context, n.variables), function(s) {
                    var l = Da(s),
                        c = l.length > 0,
                        u = n.errorPolicy;
                    if (i >= e.lastRequestId) {
                        if (c && u === "none")
                            throw e.markError(new mr({
                                graphQLErrors: l
                            }));
                        e.markResult(s, a, n, r), e.markReady();
                    }
                    var h = {
                        data: s.data,
                        loading: !1,
                        networkStatus: be.ready
                    };
                    return c && u === "none" && (h.data = void 0), c && u !== "ignore" && (h.errors = l, h.networkStatus = be.error), h;
                }, function(s) {
                    var l = rc(s) ? s : new mr({
                        networkError: s
                    });
                    throw i >= e.lastRequestId && e.markError(l), l;
                });
            }, t.prototype.fetchConcastWithInfo = function(e, r, n, i) {
                var a = this;
                n === void 0 && (n = be.loading), i === void 0 && (i = r.query);
                var s = this.getVariables(i, r.variables),
                    l = this.getQuery(e),
                    c = this.defaultOptions.watchQuery,
                    u = r.fetchPolicy,
                    h = u === void 0 ? c && c.fetchPolicy || "cache-first" : u,
                    d = r.errorPolicy,
                    f = d === void 0 ? c && c.errorPolicy || "none" : d,
                    p = r.returnPartialData,
                    m = p === void 0 ? !1 : p,
                    y = r.notifyOnNetworkStatusChange,
                    v = y === void 0 ? !1 : y,
                    g = r.context,
                    b = g === void 0 ? {} : g,
                    C = Object.assign({}, r, {
                        query: i,
                        variables: s,
                        fetchPolicy: h,
                        errorPolicy: f,
                        returnPartialData: m,
                        notifyOnNetworkStatusChange: v,
                        context: b
                    }),
                    F = function(P) {
                        C.variables = P;
                        var L = a.fetchQueryByPolicy(l, C, n);
                        return (
                            // If we're in standby, postpone advancing options.fetchPolicy using
                            // applyNextFetchPolicy.
                            C.fetchPolicy !== "standby" && // The "standby" policy currently returns [] from fetchQueryByPolicy, so
                            // this is another way to detect when nothing was done/fetched.
                            L.sources.length > 0 && l.observableQuery && l.observableQuery.applyNextFetchPolicy("after-fetch", r), L
                        );
                    },
                    x = function() {
                        return a.fetchCancelFns.delete(e);
                    };
                this.fetchCancelFns.set(e, function(P) {
                    x(), setTimeout(function() {
                        return k.cancel(P);
                    });
                });
                var k, D;
                if (this.getDocumentInfo(C.query).hasClientExports)
                    k = new Ir(this.localState.addExportedVariables(C.query, C.variables, C.context).then(F).then(function(P) {
                        return P.sources;
                    })), D = !0;
                else {
                    var S = F(C.variables);
                    D = S.fromLink, k = new Ir(S.sources);
                }
                return k.promise.then(x, x), {
                    concast: k,
                    fromLink: D
                };
            }, t.prototype.refetchQueries = function(e) {
                var r = this,
                    n = e.updateCache,
                    i = e.include,
                    a = e.optimistic,
                    s = a === void 0 ? !1 : a,
                    l = e.removeOptimistic,
                    c = l === void 0 ? s ? ya("refetchQueries") : void 0 : l,
                    u = e.onQueryUpdated,
                    h = /* @__PURE__ */ new Map();
                i && this.getObservableQueries(i).forEach(function(f, p) {
                    h.set(p, {
                        oq: f,
                        lastDiff: r.getQuery(p).getDiff()
                    });
                });
                var d = /* @__PURE__ */ new Map();
                return n && this.cache.batch({
                    update: n,
                    // Since you can perform any combination of cache reads and/or writes in
                    // the cache.batch update function, its optimistic option can be either
                    // a boolean or a string, representing three distinct modes of
                    // operation:
                    //
                    // * false: read/write only the root layer
                    // * true: read/write the topmost layer
                    // * string: read/write a fresh optimistic layer with that ID string
                    //
                    // When typeof optimistic === "string", a new optimistic layer will be
                    // temporarily created within cache.batch with that string as its ID. If
                    // we then pass that same string as the removeOptimistic option, we can
                    // make cache.batch immediately remove the optimistic layer after
                    // running the updateCache function, triggering only one broadcast.
                    //
                    // However, the refetchQueries method accepts only true or false for its
                    // optimistic option (not string). We interpret true to mean a temporary
                    // optimistic layer should be created, to allow efficiently rolling back
                    // the effect of the updateCache function, which involves passing a
                    // string instead of true as the optimistic option to cache.batch, when
                    // refetchQueries receives optimistic: true.
                    //
                    // In other words, we are deliberately not supporting the use case of
                    // writing to an *existing* optimistic layer (using the refetchQueries
                    // updateCache function), since that would potentially interfere with
                    // other optimistic updates in progress. Instead, you can read/write
                    // only the root layer by passing optimistic: false to refetchQueries,
                    // or you can read/write a brand new optimistic layer that will be
                    // automatically removed by passing optimistic: true.
                    optimistic: s && c || !1,
                    // The removeOptimistic option can also be provided by itself, even if
                    // optimistic === false, to remove some previously-added optimistic
                    // layer safely and efficiently, like we do in markMutationResult.
                    //
                    // If an explicit removeOptimistic string is provided with optimistic:
                    // true, the removeOptimistic string will determine the ID of the
                    // temporary optimistic layer, in case that ever matters.
                    removeOptimistic: c,
                    onWatchUpdated: function(f, p, m) {
                        var y = f.watcher instanceof la && f.watcher.observableQuery;
                        if (y) {
                            if (u) {
                                h.delete(y.queryId);
                                var v = u(y, p, m);
                                return v === !0 && (v = y.refetch()), v !== !1 && d.set(y, v), v;
                            }
                            u !== null && h.set(y.queryId, {
                                oq: y,
                                lastDiff: m,
                                diff: p
                            });
                        }
                    }
                }), h.size && h.forEach(function(f, p) {
                    var m = f.oq,
                        y = f.lastDiff,
                        v = f.diff,
                        g;
                    if (u) {
                        if (!v) {
                            var b = m.queryInfo;
                            b.reset(), v = b.getDiff();
                        }
                        g = u(m, v, y);
                    }
                    (!u || g === !0) && (g = m.refetch()), g !== !1 && d.set(m, g), p.indexOf("legacyOneTimeQuery") >= 0 && r.stopQueryNoBroadcast(p);
                }), c && this.cache.removeOptimistic(c), d;
            }, t.prototype.fetchQueryByPolicy = function(e, r, n) {
                var i = this,
                    a = r.query,
                    s = r.variables,
                    l = r.fetchPolicy,
                    c = r.refetchWritePolicy,
                    u = r.errorPolicy,
                    h = r.returnPartialData,
                    d = r.context,
                    f = r.notifyOnNetworkStatusChange,
                    p = e.networkStatus;
                e.init({
                    document: a,
                    variables: s,
                    networkStatus: n
                });
                var m = function() {
                        return e.getDiff();
                    },
                    y = function(F, x) {
                        x === void 0 && (x = e.networkStatus || be.loading);
                        var k = F.result;
                        globalThis.__DEV__ !== !1 && !h && !Ae(k, {}) && bc(F.missing);
                        var D = function(S) {
                            return Ne.of(T({
                                data: S,
                                loading: $n(x),
                                networkStatus: x
                            }, F.complete ? null : {
                                partial: !0
                            }));
                        };
                        return k && i.getDocumentInfo(a).hasForcedResolvers ? i.localState.runResolvers({
                            document: a,
                            remoteResult: {
                                data: k
                            },
                            context: d,
                            variables: s,
                            onlyRunForcedResolvers: !0
                        }).then(function(S) {
                            return D(S.data || void 0);
                        }) : u === "none" && x === be.refetch && Array.isArray(F.missing) ? D(void 0) : D(k);
                    },
                    v = l === "no-cache" ? 0 : n === be.refetch && c !== "merge" ? 1 : 2,
                    g = function() {
                        return i.getResultsFromLink(e, v, {
                            query: a,
                            variables: s,
                            context: d,
                            fetchPolicy: l,
                            errorPolicy: u
                        });
                    },
                    b = f && typeof p == "number" && p !== n && $n(n);
                switch (l) {
                    default:
                        case "cache-first":
                    {
                        var C = m();
                        return C.complete ? {
                            fromLink: !1,
                            sources: [y(C, e.markReady())]
                        } : h || b ? {
                            fromLink: !0,
                            sources: [y(C), g()]
                        } : {
                            fromLink: !0,
                            sources: [g()]
                        };
                    }
                    case "cache-and-network":
                        {
                            var C = m();
                            return C.complete || h || b ? {
                                fromLink: !0,
                                sources: [y(C), g()]
                            } : {
                                fromLink: !0,
                                sources: [g()]
                            };
                        }
                    case "cache-only":
                            return {
                            fromLink: !1,
                            sources: [y(m(), e.markReady())]
                        };
                    case "network-only":
                            return b ? {
                            fromLink: !0,
                            sources: [y(m()), g()]
                        } : {
                            fromLink: !0,
                            sources: [g()]
                        };
                    case "no-cache":
                            return b ? {
                            fromLink: !0,
                            // Note that queryInfo.getDiff() for no-cache queries does not call
                            // cache.diff, but instead returns a { complete: false } stub result
                            // when there is no queryInfo.diff already defined.
                            sources: [y(e.getDiff()), g()]
                        } : {
                            fromLink: !0,
                            sources: [g()]
                        };
                    case "standby":
                            return {
                            fromLink: !1,
                            sources: []
                        };
                }
            }, t.prototype.getQuery = function(e) {
                return e && !this.queries.has(e) && this.queries.set(e, new la(this, e)), this.queries.get(e);
            }, t.prototype.prepareContext = function(e) {
                e === void 0 && (e = {});
                var r = this.localState.prepareContext(e);
                return T(T(T({}, this.defaultContext), r), {
                    clientAwareness: this.clientAwareness
                });
            }, t;
        }()
    ),
    Q6 = (
        /** @class */
        function() {
            function t(e) {
                var r = e.cache,
                    n = e.client,
                    i = e.resolvers,
                    a = e.fragmentMatcher;
                this.selectionsToResolveCache = /* @__PURE__ */ new WeakMap(), this.cache = r, n && (this.client = n), i && this.addResolvers(i), a && this.setFragmentMatcher(a);
            }
            return t.prototype.addResolvers = function(e) {
                var r = this;
                this.resolvers = this.resolvers || {}, Array.isArray(e) ? e.forEach(function(n) {
                    r.resolvers = ls(r.resolvers, n);
                }) : this.resolvers = ls(this.resolvers, e);
            }, t.prototype.setResolvers = function(e) {
                this.resolvers = {}, this.addResolvers(e);
            }, t.prototype.getResolvers = function() {
                return this.resolvers || {};
            }, t.prototype.runResolvers = function(e) {
                return Kt(this, arguments, void 0, function(r) {
                    var n = r.document,
                        i = r.remoteResult,
                        a = r.context,
                        s = r.variables,
                        l = r.onlyRunForcedResolvers,
                        c = l === void 0 ? !1 : l;
                    return Yt(this, function(u) {
                        return n ? [2, this.resolveDocument(n, i.data, a, s, this.fragmentMatcher, c).then(function(h) {
                            return T(T({}, i), {
                                data: h.result
                            });
                        })] : [2, i];
                    });
                });
            }, t.prototype.setFragmentMatcher = function(e) {
                this.fragmentMatcher = e;
            }, t.prototype.getFragmentMatcher = function() {
                return this.fragmentMatcher;
            }, t.prototype.clientQuery = function(e) {
                return Ln(["client"], e) && this.resolvers ? e : null;
            }, t.prototype.serverQuery = function(e) {
                return Gl(e);
            }, t.prototype.prepareContext = function(e) {
                var r = this.cache;
                return T(T({}, e), {
                    cache: r,
                    // Getting an entry's cache key is useful for local state resolvers.
                    getCacheKey: function(n) {
                        return r.identify(n);
                    }
                });
            }, t.prototype.addExportedVariables = function(e) {
                return Kt(this, arguments, void 0, function(r, n, i) {
                    return n === void 0 && (n = {}), i === void 0 && (i = {}), Yt(this, function(a) {
                        return r ? [2, this.resolveDocument(r, this.buildRootValueFromCache(r, n) || {}, this.prepareContext(i), n).then(function(s) {
                            return T(T({}, n), s.exportedVariables);
                        })] : [2, T({}, n)];
                    });
                });
            }, t.prototype.shouldForceResolvers = function(e) {
                var r = !1;
                return It(e, {
                    Directive: {
                        enter: function(n) {
                            if (n.name.value === "client" && n.arguments && (r = n.arguments.some(function(i) {
                                    return i.name.value === "always" && i.value.kind === "BooleanValue" && i.value.value === !0;
                                }), r))
                                return ro;
                        }
                    }
                }), r;
            }, t.prototype.buildRootValueFromCache = function(e, r) {
                return this.cache.diff({
                    query: k4(e),
                    variables: r,
                    returnPartialData: !0,
                    optimistic: !1
                }).result;
            }, t.prototype.resolveDocument = function(e, r) {
                return Kt(this, arguments, void 0, function(n, i, a, s, l, c) {
                    var u, h, d, f, p, m, y, v, g, b, C;
                    return a === void 0 && (a = {}), s === void 0 && (s = {}), l === void 0 && (l = function() {
                        return !0;
                    }), c === void 0 && (c = !1), Yt(this, function(F) {
                        return u = Un(n), h = Si(n), d = Ai(h), f = this.collectSelectionsToResolve(u, d), p = u.operation, m = p ? p.charAt(0).toUpperCase() + p.slice(1) : "Query", y = this, v = y.cache, g = y.client, b = {
                            fragmentMap: d,
                            context: T(T({}, a), {
                                cache: v,
                                client: g
                            }),
                            variables: s,
                            fragmentMatcher: l,
                            defaultOperationType: m,
                            exportedVariables: {},
                            selectionsToResolve: f,
                            onlyRunForcedResolvers: c
                        }, C = !1, [2, this.resolveSelectionSet(u.selectionSet, C, i, b).then(function(x) {
                            return {
                                result: x,
                                exportedVariables: b.exportedVariables
                            };
                        })];
                    });
                });
            }, t.prototype.resolveSelectionSet = function(e, r, n, i) {
                return Kt(this, void 0, void 0, function() {
                    var a, s, l, c, u, h = this;
                    return Yt(this, function(d) {
                        return a = i.fragmentMap, s = i.context, l = i.variables, c = [n], u = function(f) {
                            return Kt(h, void 0, void 0, function() {
                                var p, m;
                                return Yt(this, function(y) {
                                    return !r && !i.selectionsToResolve.has(f) ? [
                                        2
                                        /*return*/
                                    ] : jn(f, l) ? ir(f) ? [2, this.resolveField(f, r, n, i).then(function(v) {
                                        var g;
                                        typeof v < "u" && c.push((g = {}, g[nr(f)] = v, g));
                                    })] : (i4(f) ? p = f : (p = a[f.name.value], le(p, 18, f.name.value)), p && p.typeCondition && (m = p.typeCondition.name.value, i.fragmentMatcher(n, m, s)) ? [2, this.resolveSelectionSet(p.selectionSet, r, n, i).then(function(v) {
                                        c.push(v);
                                    })] : [
                                        2
                                        /*return*/
                                    ]) : [
                                        2
                                        /*return*/
                                    ];
                                });
                            });
                        }, [2, Promise.all(e.selections.map(u)).then(function() {
                            return Li(c);
                        })];
                    });
                });
            }, t.prototype.resolveField = function(e, r, n, i) {
                return Kt(this, void 0, void 0, function() {
                    var a, s, l, c, u, h, d, f, p, m = this;
                    return Yt(this, function(y) {
                        return n ? (a = i.variables, s = e.name.value, l = nr(e), c = s !== l, u = n[l] || n[s], h = Promise.resolve(u), (!i.onlyRunForcedResolvers || this.shouldForceResolvers(e)) && (d = n.__typename || i.defaultOperationType, f = this.resolvers && this.resolvers[d], f && (p = f[c ? s : l], p && (h = Promise.resolve(
                            // In case the resolve function accesses reactive variables,
                            // set cacheSlot to the current cache instance.
                            _o.withValue(this.cache, p, [
                                n,
                                Mi(e, a),
                                i.context,
                                {
                                    field: e,
                                    fragmentMap: i.fragmentMap
                                }
                            ])
                        )))), [2, h.then(function(v) {
                            var g, b;
                            if (v === void 0 && (v = u), e.directives && e.directives.forEach(function(F) {
                                    F.name.value === "export" && F.arguments && F.arguments.forEach(function(x) {
                                        x.name.value === "as" && x.value.kind === "StringValue" && (i.exportedVariables[x.value.value] = v);
                                    });
                                }), !e.selectionSet || v == null)
                                return v;
                            var C = (b = (g = e.directives) === null || g === void 0 ? void 0 : g.some(function(F) {
                                return F.name.value === "client";
                            })) !== null && b !== void 0 ? b : !1;
                            if (Array.isArray(v))
                                return m.resolveSubSelectedArray(e, r || C, v, i);
                            if (e.selectionSet)
                                return m.resolveSelectionSet(e.selectionSet, r || C, v, i);
                        })]) : [2, null];
                    });
                });
            }, t.prototype.resolveSubSelectedArray = function(e, r, n, i) {
                var a = this;
                return Promise.all(n.map(function(s) {
                    if (s === null)
                        return null;
                    if (Array.isArray(s))
                        return a.resolveSubSelectedArray(e, r, s, i);
                    if (e.selectionSet)
                        return a.resolveSelectionSet(e.selectionSet, r, s, i);
                }));
            }, t.prototype.collectSelectionsToResolve = function(e, r) {
                var n = function(s) {
                        return !Array.isArray(s);
                    },
                    i = this.selectionsToResolveCache;

                function a(s) {
                    if (!i.has(s)) {
                        var l = /* @__PURE__ */ new Set();
                        i.set(s, l), It(s, {
                            Directive: function(c, u, h, d, f) {
                                c.name.value === "client" && f.forEach(function(p) {
                                    n(p) && Jo(p) && l.add(p);
                                });
                            },
                            FragmentSpread: function(c, u, h, d, f) {
                                var p = r[c.name.value];
                                le(p, 19, c.name.value);
                                var m = a(p);
                                m.size > 0 && (f.forEach(function(y) {
                                    n(y) && Jo(y) && l.add(y);
                                }), l.add(c), m.forEach(function(y) {
                                    l.add(y);
                                }));
                            }
                        });
                    }
                    return i.get(s);
                }
                return a(e);
            }, t;
        }()
    ),
    qs = !1,
    Cc = (
        /** @class */
        function() {
            function t(e) {
                var r = this;
                if (this.resetStoreCallbacks = [], this.clearStoreCallbacks = [], !e.cache)
                    throw Ye(15);
                var n = e.uri,
                    i = e.credentials,
                    a = e.headers,
                    s = e.cache,
                    l = e.documentTransform,
                    c = e.ssrMode,
                    u = c === void 0 ? !1 : c,
                    h = e.ssrForceFetchDelay,
                    d = h === void 0 ? 0 : h,
                    f = e.connectToDevTools,
                    p = e.queryDeduplication,
                    m = p === void 0 ? !0 : p,
                    y = e.defaultOptions,
                    v = e.defaultContext,
                    g = e.assumeImmutableResults,
                    b = g === void 0 ? s.assumeImmutableResults : g,
                    C = e.resolvers,
                    F = e.typeDefs,
                    x = e.fragmentMatcher,
                    k = e.name,
                    D = e.version,
                    S = e.devtools,
                    P = e.link;
                P || (P = n ? new v6({
                    uri: n,
                    credentials: i,
                    headers: a
                }) : Qn.empty()), this.link = P, this.cache = s, this.disableNetworkFetches = u || d > 0, this.queryDeduplication = m, this.defaultOptions = y || /* @__PURE__ */ Object.create(null), this.typeDefs = F, this.devtoolsConfig = T(T({}, S), {
                    enabled: (S == null ? void 0 : S.enabled) || f
                }), this.devtoolsConfig.enabled === void 0 && (this.devtoolsConfig.enabled = globalThis.__DEV__ !== !1), d && setTimeout(function() {
                    return r.disableNetworkFetches = !1;
                }, d), this.watchQuery = this.watchQuery.bind(this), this.query = this.query.bind(this), this.mutate = this.mutate.bind(this), this.watchFragment = this.watchFragment.bind(this), this.resetStore = this.resetStore.bind(this), this.reFetchObservableQueries = this.reFetchObservableQueries.bind(this), this.version = Ya, this.localState = new Q6({
                    cache: s,
                    client: this,
                    resolvers: C,
                    fragmentMatcher: x
                }), this.queryManager = new U6({
                    cache: this.cache,
                    link: this.link,
                    defaultOptions: this.defaultOptions,
                    defaultContext: v,
                    documentTransform: l,
                    queryDeduplication: m,
                    ssrMode: u,
                    clientAwareness: {
                        name: k,
                        version: D
                    },
                    localState: this.localState,
                    assumeImmutableResults: b,
                    onBroadcast: this.devtoolsConfig.enabled ? function() {
                        r.devToolsHookCb && r.devToolsHookCb({
                            action: {},
                            state: {
                                queries: r.queryManager.getQueryStore(),
                                mutations: r.queryManager.mutationStore || {}
                            },
                            dataWithOptimisticResults: r.cache.extract(!0)
                        });
                    } : void 0
                }), this.devtoolsConfig.enabled && this.connectToDevTools();
            }
            return t.prototype.connectToDevTools = function() {
                if (!(typeof window > "u")) {
                    var e = window,
                        r = Symbol.for("apollo.devtools");
                    (e[r] = e[r] || []).push(this), e.__APOLLO_CLIENT__ = this, !qs && globalThis.__DEV__ !== !1 && (qs = !0, window.document && window.top === window.self && /^(https?|file):$/.test(window.location.protocol) && setTimeout(function() {
                        if (!window.__APOLLO_DEVTOOLS_GLOBAL_HOOK__) {
                            var n = window.navigator,
                                i = n && n.userAgent,
                                a = void 0;
                            typeof i == "string" && (i.indexOf("Chrome/") > -1 ? a = "https://chrome.google.com/webstore/detail/apollo-client-developer-t/jdkknkkbebbapilgoeccciglkfbmbnfm" : i.indexOf("Firefox/") > -1 && (a = "https://addons.mozilla.org/en-US/firefox/addon/apollo-developer-tools/")), a && globalThis.__DEV__ !== !1 && le.log("Download the Apollo DevTools for a better development experience: %s", a);
                        }
                    }, 1e4));
                }
            }, Object.defineProperty(t.prototype, "documentTransform", {
                /**
                 * The `DocumentTransform` used to modify GraphQL documents before a request
                 * is made. If a custom `DocumentTransform` is not provided, this will be the
                 * default document transform.
                 */
                get: function() {
                    return this.queryManager.documentTransform;
                },
                enumerable: !1,
                configurable: !0
            }), t.prototype.stop = function() {
                this.queryManager.stop();
            }, t.prototype.watchQuery = function(e) {
                return this.defaultOptions.watchQuery && (e = ta(this.defaultOptions.watchQuery, e)), this.disableNetworkFetches && (e.fetchPolicy === "network-only" || e.fetchPolicy === "cache-and-network") && (e = T(T({}, e), {
                    fetchPolicy: "cache-first"
                })), this.queryManager.watchQuery(e);
            }, t.prototype.query = function(e) {
                return this.defaultOptions.query && (e = ta(this.defaultOptions.query, e)), le(e.fetchPolicy !== "cache-and-network", 16), this.disableNetworkFetches && e.fetchPolicy === "network-only" && (e = T(T({}, e), {
                    fetchPolicy: "cache-first"
                })), this.queryManager.query(e);
            }, t.prototype.mutate = function(e) {
                return this.defaultOptions.mutate && (e = ta(this.defaultOptions.mutate, e)), this.queryManager.mutate(e);
            }, t.prototype.subscribe = function(e) {
                return this.queryManager.startGraphQLSubscription(e);
            }, t.prototype.readQuery = function(e, r) {
                return r === void 0 && (r = !1), this.cache.readQuery(e, r);
            }, t.prototype.watchFragment = function(e) {
                return this.cache.watchFragment(e);
            }, t.prototype.readFragment = function(e, r) {
                return r === void 0 && (r = !1), this.cache.readFragment(e, r);
            }, t.prototype.writeQuery = function(e) {
                var r = this.cache.writeQuery(e);
                return e.broadcast !== !1 && this.queryManager.broadcastQueries(), r;
            }, t.prototype.writeFragment = function(e) {
                var r = this.cache.writeFragment(e);
                return e.broadcast !== !1 && this.queryManager.broadcastQueries(), r;
            }, t.prototype.__actionHookForDevTools = function(e) {
                this.devToolsHookCb = e;
            }, t.prototype.__requestRaw = function(e) {
                return Oa(this.link, e);
            }, t.prototype.resetStore = function() {
                var e = this;
                return Promise.resolve().then(function() {
                    return e.queryManager.clearStore({
                        discardWatches: !1
                    });
                }).then(function() {
                    return Promise.all(e.resetStoreCallbacks.map(function(r) {
                        return r();
                    }));
                }).then(function() {
                    return e.reFetchObservableQueries();
                });
            }, t.prototype.clearStore = function() {
                var e = this;
                return Promise.resolve().then(function() {
                    return e.queryManager.clearStore({
                        discardWatches: !0
                    });
                }).then(function() {
                    return Promise.all(e.clearStoreCallbacks.map(function(r) {
                        return r();
                    }));
                });
            }, t.prototype.onResetStore = function(e) {
                var r = this;
                return this.resetStoreCallbacks.push(e),
                    function() {
                        r.resetStoreCallbacks = r.resetStoreCallbacks.filter(function(n) {
                            return n !== e;
                        });
                    };
            }, t.prototype.onClearStore = function(e) {
                var r = this;
                return this.clearStoreCallbacks.push(e),
                    function() {
                        r.clearStoreCallbacks = r.clearStoreCallbacks.filter(function(n) {
                            return n !== e;
                        });
                    };
            }, t.prototype.reFetchObservableQueries = function(e) {
                return this.queryManager.reFetchObservableQueries(e);
            }, t.prototype.refetchQueries = function(e) {
                var r = this.queryManager.refetchQueries(e),
                    n = [],
                    i = [];
                r.forEach(function(s, l) {
                    n.push(l), i.push(s);
                });
                var a = Promise.all(i);
                return a.queries = n, a.results = i, a.catch(function(s) {
                    globalThis.__DEV__ !== !1 && le.debug(17, s);
                }), a;
            }, t.prototype.getObservableQueries = function(e) {
                return e === void 0 && (e = "active"), this.queryManager.getObservableQueries(e);
            }, t.prototype.extract = function(e) {
                return this.cache.extract(e);
            }, t.prototype.restore = function(e) {
                return this.cache.restore(e);
            }, t.prototype.addResolvers = function(e) {
                this.localState.addResolvers(e);
            }, t.prototype.setResolvers = function(e) {
                this.localState.setResolvers(e);
            }, t.prototype.getResolvers = function() {
                return this.localState.getResolvers();
            }, t.prototype.setLocalStateFragmentMatcher = function(e) {
                this.localState.setFragmentMatcher(e);
            }, t.prototype.setLink = function(e) {
                this.link = this.queryManager.link = e;
            }, Object.defineProperty(t.prototype, "defaultContext", {
                get: function() {
                    return this.queryManager.defaultContext;
                },
                enumerable: !1,
                configurable: !0
            }), t;
        }()
    );
globalThis.__DEV__ !== !1 && (Cc.prototype.getMemoryInternals = Py);
var hi = /* @__PURE__ */ new Map(),
    Ua = /* @__PURE__ */ new Map(),
    wc = !0,
    mi = !1;

function Tc(t) {
    return t.replace(/[\s,]+/g, " ").trim();
}

function W6(t) {
    return Tc(t.source.body.substring(t.start, t.end));
}

function z6(t) {
    var e = /* @__PURE__ */ new Set(),
        r = [];
    return t.definitions.forEach(function(n) {
        if (n.kind === "FragmentDefinition") {
            var i = n.name.value,
                a = W6(n.loc),
                s = Ua.get(i);
            s && !s.has(a) ? wc && console.warn("Warning: fragment with name " + i + ` already exists.
graphql-tag enforces all fragment names across your application to be unique; read more about
this in the docs: http://dev.apollodata.com/core/fragments.html#unique-names`) : s || Ua.set(i, s = /* @__PURE__ */ new Set()), s.add(a), e.has(a) || (e.add(a), r.push(n));
        } else
            r.push(n);
    }), T(T({}, t), {
        definitions: r
    });
}

function H6(t) {
    var e = new Set(t.definitions);
    e.forEach(function(n) {
        n.loc && delete n.loc, Object.keys(n).forEach(function(i) {
            var a = n[i];
            a && typeof a == "object" && e.add(a);
        });
    });
    var r = t.loc;
    return r && (delete r.startToken, delete r.endToken), t;
}

function G6(t) {
    var e = Tc(t);
    if (!hi.has(e)) {
        var r = uy(t, {
            experimentalFragmentVariables: mi,
            allowLegacyFragmentVariables: mi
        });
        if (!r || r.kind !== "Document")
            throw new Error("Not a valid GraphQL document.");
        hi.set(e, H6(z6(r)));
    }
    return hi.get(e);
}

function Cr(t) {
    for (var e = [], r = 1; r < arguments.length; r++)
        e[r - 1] = arguments[r];
    typeof t == "string" && (t = [t]);
    var n = t[0];
    return e.forEach(function(i, a) {
        i && i.kind === "Document" ? n += i.loc.source.body : n += i, n += t[a + 1];
    }), G6(n);
}

function Z6() {
    hi.clear(), Ua.clear();
}

function K6() {
    wc = !1;
}

function Y6() {
    mi = !0;
}

function J6() {
    mi = !1;
}
var yn = {
    gql: Cr,
    resetCaches: Z6,
    disableFragmentWarnings: K6,
    enableExperimentalFragmentVariables: Y6,
    disableExperimentalFragmentVariables: J6
};
(function(t) {
    t.gql = yn.gql, t.resetCaches = yn.resetCaches, t.disableFragmentWarnings = yn.disableFragmentWarnings, t.enableExperimentalFragmentVariables = yn.enableExperimentalFragmentVariables, t.disableExperimentalFragmentVariables = yn.disableExperimentalFragmentVariables;
})(Cr || (Cr = {}));
Cr.default = Cr;
const X6 = Cr `
  query PricesChartRoundTrip(
    $origin: String!
    $destination: String!
    $limit: Int!
    $offset: Int!
    $minDepartStart: Date!
    $maxDepartStart: Date!
    $minReturnStart: Date!
    $maxReturnStart: Date!
    $currency: String!
    $withBaggage: Boolean
    $directOnly: Boolean
    $tripClass: TripClass
  ) {
    prices_round_trip(
      paging: { offset: $offset, limit: $limit }
      params: {
        origin: $origin
        destination: $destination
        depart_date_min: $minDepartStart
        depart_date_max: $maxDepartStart
        return_date_min: $minReturnStart
        return_date_max: $maxReturnStart
        with_baggage: $withBaggage
        direct: $directOnly
        trip_class: $tripClass
      }
      currency: $currency
    ) {
      ...PriceDetails
    }
  }

  fragment PriceDetails on Price {
    departure_at
    return_at
    value
  }
`,
    e5 = Cr `
  query PricesChartRoundTrip(
    $origin: String!
    $destination: String!
    $limit: Int!
    $offset: Int!
    $minDepartStart: Date!
    $maxDepartStart: Date!
    $currency: String!
    $withBaggage: Boolean
    $directOnly: Boolean
    $tripClass: TripClass
  ) {
    prices_one_way(
      paging: { offset: $offset, limit: $limit }
      params: {
        origin: $origin
        destination: $destination
        depart_date_min: $minDepartStart
        depart_date_max: $maxDepartStart
        with_baggage: $withBaggage
        direct: $directOnly
        trip_class: $tripClass
      }
      currency: $currency
    ) {
      ...PriceDetails
    }
  }

  fragment PriceDetails on Price {
    departure_at
    value
  }
`,
    Mn = class Mn {};
Mn.apiUrl = "https://api.apistp.com/", Mn.getPriceMatrix = async ({
    originIata: e,
    destinationIata: r,
    departStart: n,
    returnStart: i,
    range: a,
    withBaggage: s,
    direct: l,
    currency: c,
    tripClass: u,
    marker: h
}) => {
    const d = new Cc({
        uri: Mn.apiUrl + "whitelabels/web/flights/v1/prices/graphql/query",
        headers: {
            "Affiliate-Marker": h,
            "Content-Type": "application/json"
        },
        cache: new vc()
    });
    if (!n) return {
        prices: [],
        errors: {}
    };
    const {
        data: f
    } = await d.query({
        query: i ? X6 : e5,
        variables: {
            origin: e,
            destination: r,
            limit: 50,
            offset: 0,
            minDepartStart: We(
                da(_t(n), a),
                "yyyy-MM-dd"
            ),
            maxDepartStart: We(
                qr(_t(n), a),
                "yyyy-MM-dd"
            ),
            minReturnStart: i ? We(
                da(_t(i), a),
                "yyyy-MM-dd"
            ) : void 0,
            maxReturnStart: i ? We(
                qr(_t(i), a),
                "yyyy-MM-dd"
            ) : void 0,
            currency: c,
            directOnly: l,
            withBaggage: s,
            tripClass: u === "business" ? "C" : "Y"
        }
    });
    return {
        prices: f[i ? "prices_round_trip" : "prices_one_way"].map(
            (m) => i ? {
                value: m.value,
                return_date: m.return_at.split("T")[0],
                depart_date: m.departure_at.split("T")[0]
            } : {
                value: m.value,
                depart_date: m.departure_at.split("T")[0]
            }
        )
    };
};
let Qa = Mn;
ol();
const t5 = (t, e) => t.reduce(
        (r, n) => e(n) < r ? e(n) : r,
        1 / 0
    ),
    r5 = (t, e) => t.reduce(
        (r, n) => e(n) > r ? e(n) : r, -1 / 0
    ),
    Us = () => {
        _.filters.reset(), _.modal.closeLastModal();
    },
    Qs = () => {
        _.search.params && (_.search.setParams({
            ..._.search.params,
            tripClass: "economy"
        }), _.modal.closeLastModal());
    };
let Ws = !0;
const ca = Ha(),
    n5 = !!(ca != null && ca.flightSearch),
    o5 = () => {
        var ze, He, qe, mt, Lt, Rt, Pt;
        if (!_.langs.defaultLang || !_.currency.currentCurrency.code || !_.langs.isLoadedLang) return null;
        n5 && Ws && (_.resultsWidget.show(), Ws = !1);
        const t = ut(() => !!_.resultsWidget.isShowing),
            e = q(!0),
            r = _.filters.values.isSingleAirline,
            n = q(-1 / 0),
            i = q(1 / 0),
            a = () => {
                n.value = -1 / 0, i.value = 1 / 0;
            },
            s = () => {
                const re = t5(x, (ke) => ke.price.value),
                    ne = r5(x, (ke) => ke.price.value);
                n.value = n.value === -1 / 0 ? re : Math.min(re, n.value), i.value = i.value === 1 / 0 ? ne : Math.max(ne, i.value);
            },
            l = () => {
                Qs(), No(_.search.params);
            },
            {
                ticketsRes: c,
                isLoading: u,
                appliedFilters: h,
                searchId: d,
                resultUrl: f,
                isDone: p
            } = lv({
                onTicketsRefetch: s
            }),
            {
                t: m
            } = Z(),
            y = q(null),
            v = q(10),
            g = q(!1),
            {
                searchTickets: b,
                startSearchTickets: C,
                searchTicketsWithoutResetFilters: F
            } = F2(),
            x = ((qe = (He = (ze = c == null ? void 0 : c.tickets) == null ? void 0 : ze.map((re) => rv(re, c))) == null ? void 0 : He.filter(Boolean)) == null ? void 0 : qe.filter(
                (re) => r ? yi(re.airlineList, (ne, ke) => ne.iata === ke.iata).length <= 1 : !0
            )) ? ? [],
            {
                progress: k,
                resetTimer: D,
                showRefreshButton: S,
                updateShowRefreshButton: P
            } = av();
        let L = null;
        const N = _.search.params,
            E = "modalFilterMatrix",
            [O, U] = Be(!1),
            [W, ie] = Be(!1),
            [$, xe] = Be([]),
            [z, ae] = Be(null),
            [Te, ve] = Be(null),
            [Ee, R] = Be(!1),
            M = () => _.modal.isModalOpen({
                name: E
            }) ? /* @__PURE__ */ o(
                c3, {
                    prices: $,
                    load: Ee,
                    initialDepartureStartDate: z,
                    initialReturnStartDate: Te,
                    daysRange: 3,
                    onClose: () => {
                        _.modal.closeAllModals();
                    },
                    onSelectDate: Ce,
                    direct: O,
                    withBaggage: W,
                    onDatesChange: (ne) => {
                        if (ae(ne.departureDate), ve((ne == null ? void 0 : ne.returnDate) || null), _.search.params.directions == null)
                            throw new Error("No directions");
                        const ke = _.search.params.directions[0],
                            Le = _.search.params.directions[1];
                        U(ne.direct), ie(ne.withBaggage), H({
                            startDate: ne.departureDate,
                            originIata: ke.origin,
                            returnDate: Le == null ? void 0 : ne.returnDate,
                            destinationIata: Le == null ? ke.destination : Le.origin,
                            direct: ne.direct,
                            withBaggage: ne.withBaggage
                        });
                    }
                }
            ) : /* @__PURE__ */ o(Ie, {}),
            H = async (re) => {
                try {
                    R(!0);
                    const ne = await Qa.getPriceMatrix({
                        originIata: re.originIata,
                        destinationIata: re.destinationIata,
                        departStart: re.startDate,
                        returnStart: re.returnDate ? re.returnDate : void 0,
                        range: 3,
                        direct: re.direct,
                        withBaggage: re.withBaggage,
                        currency: _.currency.currentCurrency.code,
                        tripClass: _.search.params.tripClass,
                        marker: _.base.marker || ""
                    });
                    xe(ne.prices), _.modal.updateModalContent({
                        name: E,
                        content: M()
                    });
                } catch (ne) {
                    console.error(ne);
                } finally {
                    R(!1);
                }
            },
            Y = () => {
                if (!L) return;
                const re = L.directions[0],
                    ne = L.directions[1];
                ae(re.date), ve((ne == null ? void 0 : ne.date) || null), H({
                    startDate: re.date,
                    originIata: re.origin,
                    returnDate: ne == null ? void 0 : ne.date,
                    destinationIata: ne == null ? re.destination : ne.origin,
                    direct: O,
                    withBaggage: W
                });
            },
            X = q(""),
            A = () => {
                var $t;
                const re = Ha();
                if (!re) return;
                const ne = (re == null ? void 0 : re.flightSearch) || "";
                if (!ne) return;
                const ke = tu(ne, {
                    destinationAirports: re.destinationAirports,
                    originAirports: re.originAirports
                });
                if (!ke) {
                    _.resultsWidget.hide();
                    return;
                }
                L = {
                    directions: ke == null ? void 0 : ke.segments.map((Xe) => {
                        var jt, Vt, qt, Yr;
                        return {
                            origin: ((jt = Xe.origin) == null ? void 0 : jt.iata) || "",
                            originType: (Vt = Xe.origin) == null ? void 0 : Vt.type,
                            destination: ((qt = Xe.destination) == null ? void 0 : qt.iata) || "",
                            destinationType: (Yr = Xe.destination) == null ? void 0 : Yr.type,
                            date: Xe.date
                        };
                    }),
                    adults: ke.passengers.adults || 1,
                    children: ke.passengers.children || 0,
                    infants: ke.passengers.infants || 0,
                    tripClass: ru(nu, ke.tripClass) || "economy",
                    ...re.ticketId && {
                        ticketId: re.ticketId
                    }
                }, _.filters.setIsUserInteraction(!1), _.search.setParams(L);
                const Le = ($t = L.directions) == null ? void 0 : $t.filter(
                    (Xe) => Xe.origin && Xe.destination && Xe.date
                );
                Le != null && Le.length || _.resultsWidget.hide(), D();
                const Bt = Ks(Le);
                (Bt.type === "oneway" || Bt.type === "roundtrip") && iu({
                    params: { ...L
                    },
                    key: ne
                }), v.value = 10, a(), _.search.isInMultiRouteMode || Y(), Le != null && Le.length && (g.value = !1, P(!1), X.value && X.value === ne ? F() : b(), X.value = ne);
            };
        if (ee(() => (A(), window.addEventListener("urlchange", A), () => {
                window.removeEventListener("urlchange", A);
            }), []), !t.value) return null;
        ee(() => {
            var ne;
            if (!p || !t.value || u || !(c != null && c.tickets) || c.tickets.length || (c == null ? void 0 : c.searchId) !== ((ne = _.search.requestRes) == null ? void 0 : ne.search_id) || !c.isLast)
                return;
            Object.keys(h).length > 0 && c.meta.total_tickets_count ? _.modal.openModal({
                content: /* @__PURE__ */ o(
                    tv, {
                        totalTicketsCount: c.meta.total_tickets_count ? ? 0,
                        onWeakenFilters: Us
                    }
                ),
                onClose: Us
            }) : _.search.params.tripClass === "business" ? _.modal.openModal({
                content: /* @__PURE__ */ o(
                    Vf, {
                        onChangeClass: l
                    }
                ),
                onClose: Qs
            }) : (e.value = !1, _.modal.openModal({
                content: /* @__PURE__ */ o(qm, {}),
                onClose: () => {
                    _.resultsWidget.hide(), e.value = !0;
                }
            }));
        }, [p, u, c]);
        const j = () => {
                P(!1), V(), C(), setTimeout(
                    () => P(!0),
                    Ka() + 30
                );
            },
            te = () => {
                v.value = x.length;
            },
            he = ((mt = c == null ? void 0 : c.direct_flights_v2) == null ? void 0 : mt.map(
                (re) => f2(re, c)
            )) || [],
            ye = q(!1);
        ee(() => {
            var re, ne, ke, Le, Bt;
            if (!((ke = (ne = (re = _.search) == null ? void 0 : re.params) == null ? void 0 : ne.ticketId) != null && ke.includes("direct")) && x.length)
                if ((Bt = (Le = _.search) == null ? void 0 : Le.params) != null && Bt.ticketId) {
                    const $t = x.find((Xe) => {
                        var jt, Vt, qt;
                        return Xe.id === ((qt = (Vt = (jt = _) == null ? void 0 : jt.search) == null ? void 0 : Vt.params) == null ? void 0 : qt.ticketId);
                    }) || null;
                    $t && !ye.value ? (y.value = $t, ye.value = !0) : p && !ye.value && (_.modal.openModal({
                        content: /* @__PURE__ */ o(Za, {})
                    }), y.value = null, ye.value = !0);
                } else
                    y.value = null;
        }, [(Rt = (Lt = _.search) == null ? void 0 : Lt.params) == null ? void 0 : Rt.ticketId, x, p]);
        const Fe = ((Pt = _.search.params) == null ? void 0 : Pt.directions.flatMap((re) => [
                re.origin,
                re.destination
            ])) ? ? [],
            V = () => {
                _.modal.closeLastModal();
            },
            ue = () => {
                _.modal.closeAllModals(), j();
            },
            Ke = () => {
                _.modal.openModal({
                    content: /* @__PURE__ */ o(e2, {
                        onClose: V,
                        onUpdate: ue
                    }),
                    variant: "popup"
                });
            };
        ee(() => {
            S && !u && Ke();
        }, [S]);
        const Pe = (re, ne) => Hs(al(re, ne));
        ee(() => {
            var re, ne;
            g.value = !!((c == null ? void 0 : c.searchId) === ((re = _.search.requestRes) == null ? void 0 : re.search_id) && ((ne = c == null ? void 0 : c.tickets) != null && ne.length));
        }, [c]);
        const it = () => {
                No(_.search.params);
            },
            {
                pathname: Q,
                search: G
            } = Zc();
        ee(() => {
            document.getElementById(Xc.search) || eu();
        }, [Q, G]), ee(() => {
            u || _.search.isInMultiRouteMode || Y();
        }, [u]);
        const se = (re, ne) => {
                N.directions[0].date = re, ne && (N.directions[N.directions.length - 1].date = ne), it();
            },
            Ce = (re, ne) => {
                se(re, ne), it && it();
            },
            Ve = async () => {
                if (_.search.params.directions == null)
                    throw new Error("No directions");
                Y(), _.modal.openModal({
                    name: E,
                    content: M(),
                    variant: "popup"
                });
            };
        return _.modal.updateModalContent({
            name: E,
            content: M()
        }), /* @__PURE__ */ o("div", {
            className: ct.root,
            children: e.value && /* @__PURE__ */ o(Ie, {
                children: [
                    (u || !g.value) && /* @__PURE__ */ o(
                        Kc, {
                            progress: k,
                            className: ct.progressBar
                        }
                    ), !u && g.value && _.search.isInMultiRouteMode == !1 ? /* @__PURE__ */ o(Ie, {
                        children: [
                            /* @__PURE__ */
                            o(
                                _3, {
                                    prices: $,
                                    start: z,
                                    end: Te,
                                    onSelectDate: se
                                }
                            ),
                            /* @__PURE__ */
                            o(
                                E3, {
                                    prices: $,
                                    start: z,
                                    end: Te,
                                    onSelectDate: se,
                                    onClickButton: Ve
                                }
                            )
                        ]
                    }) : /* @__PURE__ */ o(Ie, {}),
                    g.value && c ? /* @__PURE__ */ o(
                        Lf, {
                            initialInfo: {
                                selectedIatas: Fe,
                                agencies: c == null ? void 0 : c.agents,
                                places: c == null ? void 0 : c.places,
                                alliances: c == null ? void 0 : c.alliances,
                                airlines: c == null ? void 0 : c.airlines,
                                tickets: x,
                                prices: {
                                    min: n.value,
                                    max: i.value
                                },
                                flightLegs: c != null && c.flight_legs ? Object.values(c.flight_legs) : [],
                                filter_boundaries: c == null ? void 0 : c.filter_boundaries
                            },
                            classNames: {
                                contentDesktop: ct.filtersDesktop,
                                mobileMenu: ct.filtersMobileMenu,
                                filtersMobileView: ct.filtersMobileView
                            },
                            isStale: S,
                            openUpdateModal: Ke
                        }
                    ) : /* @__PURE__ */ o(
                        Yc, {
                            progress: k,
                            className: ct.filtersLoader
                        }
                    ),
                    /* @__PURE__ */
                    o("div", {
                        className: ct.wrapper,
                        children: [
                            g.value && !!he.length && /* @__PURE__ */ o(
                                qv, {
                                    flights: he,
                                    ticketsRes: c,
                                    isStale: S,
                                    updateTickets: j,
                                    openUpdateModal: Ke
                                }
                            ),
                            g.value && /* @__PURE__ */ o("div", {
                                className: ct.cards,
                                children: [
                                    x.slice(0, v.value).map((re, ne) => /* @__PURE__ */ o(
                                        $o, {
                                            item: re,
                                            isStale: S,
                                            tabIndex: ne + 1,
                                            updateTickets: j,
                                            ticketForDetail: Pe(re.id, c),
                                            searchId: d,
                                            resultUrl: f,
                                            openUpdateModal: Ke
                                        },
                                        re.id
                                    )),
                                    x.length > 10 && v.value < x.length && /* @__PURE__ */ o(
                                        "button", {
                                            className: ct.moreTickets,
                                            onClick: S ? j : te,
                                            children: S ? /* @__PURE__ */ o(Ie, {
                                                children: [
                                                    "Update search",
                                                    " ",
                                                    /* @__PURE__ */
                                                    o("span", {
                                                        children: m("ticketswidget.prices_may_be_outdated")
                                                    })
                                                ]
                                            }) : m("inputs.show_more_options")
                                        }
                                    ),
                                    y.value && /* @__PURE__ */ o("div", {
                                        className: ct.hideCard,
                                        children: /* @__PURE__ */ o(
                                            $o, {
                                                isFromUrl: !0,
                                                item: y.value,
                                                isStale: S,
                                                tabIndex: -1,
                                                updateTickets: j,
                                                ticketForDetail: Pe(
                                                    y.value.id,
                                                    c
                                                ),
                                                searchId: d,
                                                resultUrl: f
                                            }
                                        )
                                    })
                                ]
                            }),
                            /* @__PURE__ */
                            o(
                                Jc, {
                                    className: g.value ? ct.hidden : ct.visible
                                }
                            )
                        ]
                    })
                ]
            })
        });
    };
export {
    o5 as TicketsWidget
};