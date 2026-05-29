try {
    let e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
        a = (new e.Error).stack;
    a && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[a] = "a57b12d4-9cec-4272-afaa-da9009790521", e._sentryDebugIdIdentifier = "sentry-dbid-a57b12d4-9cec-4272-afaa-da9009790521")
} catch (e) {} {
    let e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
    e._sentryModuleMetadata = e._sentryModuleMetadata || {}, e._sentryModuleMetadata[(new e.Error).stack] = Object.assign({}, e._sentryModuleMetadata[(new e.Error).stack], {
        "_sentryBundlerPluginAppKey:cascoon": !0
    })
}("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
    id: "7a5830f23c2c8997a694be8b6d7e777c643e100e"
};
(self.webpackChunkcascoon = self.webpackChunkcascoon || []).push([
    [785], {
        4785: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, {
                Calendar: function() {
                    return Z
                },
                default: function() {
                    return U
                }
            });
            var l = t(6400),
                n = t(396),
                r = t(7484),
                o = t.n(r),
                s = t(2937),
                i = t(4007),
                c = t(4385),
                d = t(3244),
                h = t(6159),
                u = t(3407),
                m = t(2061);
            const f = ({
                    className: e
                }) => (0, l.h)("svg", {
                    className: e,
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, (0, l.h)("path", {
                    fillRule: "evenodd",
                    clipRule: "evenodd",
                    d: "M6.54133 0C2.92865 0 0 2.92865 0 6.54133C0 10.154 2.92865 13.0827 6.54133 13.0827C8.16789 13.0827 9.65579 12.489 10.8002 11.5065L15.1465 15.8535C15.3418 16.0488 15.6584 16.0488 15.8537 15.8536C16.0489 15.6583 16.049 15.3417 15.8537 15.1465L11.5072 10.7993C12.4893 9.65508 13.0827 8.1675 13.0827 6.54133C13.0827 2.92865 10.154 0 6.54133 0ZM1 6.54133C1 3.48094 3.48094 1 6.54133 1C9.60173 1 12.0827 3.48094 12.0827 6.54133C12.0827 9.60173 9.60173 12.0827 6.54133 12.0827C3.48094 12.0827 1 9.60173 1 6.54133Z"
                })),
                p = ({
                    title: e,
                    view: a,
                    value: t,
                    reducedValue: r,
                    isLoading: o,
                    label: s,
                    url: i,
                    date: c,
                    callback: d,
                    className: h,
                    titleClassName: p,
                    valueClassName: b,
                    labelClassName: v,
                    loupeClassName: C
                }) => {
                    const y = u.U.isMobile(),
                        w = (0, n.sO)(null),
                        g = (0, n.sO)(null),
                        M = (0, n.sO)(null),
                        N = () => {
                            c && t && d && d({
                                date: c,
                                price: t
                            })
                        };
                    if (o) return (0, l.h)("div", {
                        className: `calendar-cell--animated ${h}`
                    });
                    const D = ({
                            children: e
                        }) => (0, l.h)("button", {
                            className: h,
                            ref: w,
                            "aria-label": "button",
                            onClick: N,
                            type: "button"
                        }, e),
                        _ = ({
                            children: e
                        }) => (0, l.h)("a", {
                            className: h,
                            ref: g,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            href: i
                        }, e),
                        k = (0, n.I4)((({
                            children: e
                        }) => !i || "year" !== a && y ? (0, l.h)(D, null, e) : (0, l.h)(_, null, e)), [i, c, t]);
                    return (0, l.h)(k, null, (0, l.h)("span", {
                        className: (0, m.W)("calendar-cell-title", p),
                        ref: M
                    }, e), null != t && (0, l.h)("span", {
                        className: (0, m.W)("calendar-cell-value", b)
                    }, r), null === t && (0, l.h)(f, {
                        className: (0, m.W)("calendar-cell-loupe", C)
                    }), void 0 !== s && (0, l.h)("span", {
                        className: (0, m.W)("calendar-cell-label", v)
                    }, s))
                },
                b = Array(12).fill(null).reduce(((e, a, t) => ({ ...e,
                    [`${t}key`]: {
                        value: ""
                    }
                })), {}),
                v = ({
                    callback: e,
                    isLoading: a,
                    request: t,
                    translations: r,
                    partialCastYearData: s,
                    formParams: c,
                    currency: d
                }) => {
                    const [h, u] = (0, n.eJ)(b), f = (0, n.Ye)((() => Object.entries(h).map((([e, a]) => {
                        const t = Number(e.split("-")[1]) - 1;
                        return [r.dayjs.months[t], { ...a,
                            name: e
                        }]
                    }))), [h, a]);
                    (0, n.d4)((() => {
                        var e;
                        0 !== Object.keys(c).length && t(e = c, (a => {
                            const t = new Date,
                                l = new Date(t.getFullYear(), t.getMonth(), 1),
                                n = {
                                    year: {}
                                };
                            for (let e = 0; e < 12; e += 1) {
                                const t = o()(l).add(e, "month"),
                                    s = i.M.date(t, "YYYY-MM-DD", r.dayjs);
                                n.year[s] = a.year[s] ? a.year[s] : {
                                    value: null,
                                    currency: d
                                }
                            }
                            const c = s(n.year, e);
                            u(c)
                        }))
                    }), [c]);
                    const v = a => {
                        e(a)
                    };
                    return (0, l.h)("div", {
                        className: "calendar__year"
                    }, f.map((([e, {
                        value: t,
                        best: n,
                        reducedValue: r,
                        label: o,
                        url: s,
                        name: i
                    }]) => (0, l.h)(p, {
                        key: i,
                        title: e,
                        value: t,
                        reducedValue: r,
                        isLoading: a,
                        view: "year",
                        label: o,
                        callback: v,
                        url: s,
                        date: i,
                        className: (0, m.W)("year-cell", {
                            "year-cell--filled": !a,
                            "year-cell--best": n
                        }),
                        titleClassName: "year-cell__title",
                        valueClassName: "year-cell__value",
                        loupeClassName: "year-cell__loupe",
                        labelClassName: "year-cell__label"
                    }))))
                };
            var C = t(7462),
                y = t(178),
                w = t.n(y),
                g = t(9057),
                M = t(3838),
                N = t(3551);
            const D = ({
                    className: e
                }) => (0, l.h)("svg", {
                    width: "11",
                    height: "11",
                    viewBox: "0 0 11 11",
                    className: e,
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, (0, l.h)("path", {
                    d: "M2.32665 0.700675C2.2095 0.583518 2.01955 0.583518 1.90239 0.700675L0.895255 1.70781C0.778098 1.82497 0.778098 2.01492 0.895255 2.13207L4.03933 5.27615C4.15649 5.39331 4.15649 5.58326 4.03933 5.70041L0.894993 8.84475C0.777836 8.96191 0.777836 9.15186 0.894993 9.26902L1.90213 10.2761C2.01928 10.3933 2.20923 10.3933 2.32639 10.2761L5.47073 7.13181C5.58789 7.01465 5.77784 7.01465 5.89499 7.13181L9.03903 10.2758C9.15618 10.393 9.34613 10.393 9.46329 10.2758L10.4704 9.26871C10.5876 9.15155 10.5876 8.9616 10.4704 8.84445L7.32639 5.70041C7.20923 5.58326 7.20923 5.39331 7.32639 5.27615L10.4707 2.13181C10.5879 2.01465 10.5879 1.8247 10.4707 1.70755L9.4636 0.700413C9.34644 0.583256 9.15649 0.583256 9.03933 0.700413L5.89499 3.84475C5.77784 3.96191 5.58789 3.96191 5.47073 3.84475L2.32665 0.700675Z",
                    fill: "inherit"
                })),
                _ = ({
                    desktopChildren: e,
                    mobileChildren: a,
                    onClose: t,
                    target: n,
                    show: r,
                    direction: o
                }) => {
                    const s = u.U.isMobile(),
                        i = s ? a : e,
                        c = "rtl" === o ? "bottom-start" : "bottom-end",
                        d = "rtl" === o ? [-150, 2] : [150, 2];
                    return s ? (0, l.h)(l.HY, null, (0, l.h)("div", {
                        className: (0, m.W)("tooltip-mobile-overlay", {
                            "tooltip-mobile-overlay--show": r
                        }),
                        onClick: t
                    }), (0, l.h)("div", {
                        className: (0, m.W)("tooltip-mobile-wrapper", {
                            "tooltip-mobile-wrapper--show": r
                        }),
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-labelledby": "tooltipTitle",
                        "aria-hidden": !r
                    }, (0, l.h)("button", {
                        type: "button",
                        onClick: t,
                        className: "tooltip-mobile-close",
                        "aria-label": "Close tooltip"
                    }, (0, l.h)(D, {
                        className: "tooltip-mobile-cross",
                        "aria-hidden": "true"
                    })), i)) : (0, l.h)(N.u, {
                        offset: d,
                        interactivity: !1,
                        position: "absolute",
                        placement: c,
                        target: n,
                        show: r
                    }, i)
                };
            var k = t(9288);
            const Y = ({
                    className: e
                }) => (0, l.h)("svg", {
                    className: e,
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, (0, l.h)("g", {
                    clipPath: "url(#clip0)"
                }, (0, l.h)("path", {
                    fillRule: "evenodd",
                    clipRule: "evenodd",
                    d: "M10 1.3C10 1.13431 9.86569 1 9.7 1H6.3C6.13431 1 6 1.13431 6 1.3V3.7C6 3.86569 5.86569 4 5.7 4H2.3C2.13431 4 2 3.86569 2 3.7V1.3C2 1.13431 1.86569 1 1.7 1H0.3C0.134315 1 0 1.13432 0 1.3V15.7C0 15.8657 0.134315 16 0.3 16H15.7C15.8657 16 16 15.8657 16 15.7V1.3C16 1.13431 15.8657 1 15.7 1H14.3C14.1343 1 14 1.13431 14 1.3V3.7C14 3.86569 13.8657 4 13.7 4H10.3C10.1343 4 10 3.86569 10 3.7V1.3ZM14 6.3C14 6.13431 13.8657 6 13.7 6H2.3C2.13431 6 2 6.13431 2 6.3V13.7C2 13.8657 2.13432 14 2.3 14H13.7C13.8657 14 14 13.8657 14 13.7V6.3Z",
                    fill: "inherit"
                }), (0, l.h)("path", {
                    d: "M3 0.3C3 0.134314 3.13431 0 3.3 0H4.7C4.86569 0 5 0.134315 5 0.3V2.7C5 2.86569 4.86569 3 4.7 3H3.3C3.13431 3 3 2.86569 3 2.7V0.3Z",
                    fill: "inherti"
                }), (0, l.h)("path", {
                    d: "M11 0.3C11 0.134314 11.1343 0 11.3 0H12.7C12.8657 0 13 0.134315 13 0.3V2.7C13 2.86569 12.8657 3 12.7 3H11.3C11.1343 3 11 2.86569 11 2.7V0.3Z",
                    fill: "inherit"
                }), (0, l.h)("rect", {
                    x: "8",
                    y: "9",
                    width: "4",
                    height: "3",
                    rx: "0.3",
                    fill: "inherit"
                })), (0, l.h)("defs", null, (0, l.h)("clipPath", {
                    id: "clip0"
                }, (0, l.h)("rect", {
                    width: "16",
                    height: "16",
                    fill: "white"
                })))),
                L = ({
                    locale: e,
                    setMonth: a,
                    callback: t,
                    translations: r,
                    fromMonth: s,
                    toMonth: i
                }) => {
                    const {
                        currentMonth: c
                    } = (0, g.HJ)(), d = o()(c).get("month"), h = `${r.dayjs.months[d]} ${o()(c).locale(e).format("YYYY")}`, u = o()(c).isSame(s, "month"), {
                        all_months: f
                    } = r.dayjs, p = o()(c).isSame(i, "month"), b = (0, n.I4)((() => {
                        a(o()(c).subtract(1, "month").format("YYYY-MM-DD"))
                    }), [c]), v = (0, n.I4)((() => {
                        a(o()(c).add(1, "month").format("YYYY-MM-DD"))
                    }), [c]);
                    return (0, l.h)("div", {
                        className: "calendar-navbar"
                    }, (0, l.h)("div", {
                        className: "calendar-navbar-wrapper"
                    }, (0, l.h)("div", {
                        className: "calendar-navbar-control-wrapper"
                    }, (0, l.h)("div", {
                        className: (0, m.W)("calendar-navbar-arrow", "calendar-navbar-arrow--left", {
                            "calendar-navbar-arrow--hide": u
                        })
                    }, (0, l.h)("button", {
                        className: "calendar-navbar-arrow-background",
                        type: "button",
                        onClick: b,
                        onKeyPress: b,
                        "aria-label": "Previous Month"
                    }, (0, l.h)(k.v, {
                        className: "calendar-month-arrow",
                        "aria-hidden": "true"
                    }))), (0, l.h)("div", {
                        className: "calendar-navbar__date",
                        "aria-live": "polite",
                        "aria-atomic": "true"
                    }, h), (0, l.h)("div", {
                        className: (0, m.W)("calendar-navbar-arrow", "calendar-navbar-arrow--right", {
                            "calendar-navbar-arrow--hide": p
                        })
                    }, (0, l.h)("button", {
                        className: "calendar-navbar-arrow-background",
                        onClick: v,
                        onKeyPress: v,
                        type: "button",
                        "aria-label": "Next Month"
                    }, (0, l.h)(k.v, {
                        className: "calendar-month-arrow",
                        "aria-hidden": "true"
                    })))), (0, l.h)("button", {
                        type: "button",
                        className: "calendar-month-button",
                        "aria-haspopup": "true",
                        "aria-expanded": "false",
                        onClick: () => t()
                    }, (0, l.h)("span", {
                        className: "calendar-month-url__text"
                    }, f), (0, l.h)(Y, {
                        className: "calendar-month-icon",
                        "aria-hidden": "true"
                    }))))
                },
                $ = ({
                    translations: e,
                    weekStartsOn: a
                }) => {
                    const t = (0, n.Ye)((() => {
                        const t = e.slice(0, a);
                        return [...e.slice(a), ...t]
                    }), []);
                    return (0, l.h)("div", {
                        className: "calendar-month-head"
                    }, t.map((e => (0, l.h)("div", {
                        className: "calendar-month-head__cell"
                    }, e))))
                };
            const V = (0, t(8661).X$)((({
                dates: e,
                isLoading: a,
                getDateParams: t,
                displayMonth: n,
                onDayClick: r,
                onDayMouseEnter: s,
                onDayMouseLeave: i
            }) => (0, l.h)("div", {
                className: "calendar-month-row"
            }, e.map((e => {
                const c = !o()(n).isSame(e, "month"),
                    d = o()().isAfter(e, "day"),
                    h = (c || d) && !a,
                    u = e.getDate(),
                    f = t(e),
                    {
                        url: b,
                        value: v,
                        reducedValue: C,
                        best: y
                    } = f;
                return (0, l.h)("div", {
                    className: "month-cell-wrapper",
                    key: e.toString(),
                    onClick: () => r(e),
                    onMouseEnter: a => {
                        h || s(e, a)
                    },
                    onMouseLeave: () => i(e)
                }, (0, l.h)(p, {
                    title: u,
                    view: "month",
                    value: v,
                    reducedValue: C,
                    isLoading: a,
                    className: (0, m.W)("month-cell", {
                        "month-cell--filled": !a,
                        "month-cell--best": y,
                        "month-cell--disabled": h
                    }),
                    titleClassName: "month-cell__title",
                    valueClassName: "month-cell__value",
                    loupeClassName: "month-cell__loupe",
                    url: b
                }))
            })))));
            o().extend(w());
            const H = {
                    best: new Date(2018, 8, 19)
                },
                I = ({
                    request: e,
                    month: a,
                    setMonth: t,
                    isLoading: r,
                    partialCastMonthData: s,
                    translations: c,
                    tooltipChildren: d,
                    tooltipMobileChildren: h,
                    widgetId: m,
                    locale: f,
                    callback: p,
                    direction: b,
                    formParams: v,
                    currency: y
                }) => {
                    const [w, N] = (0, n.eJ)({}), [D, k] = (0, n.eJ)(!1), [Y, I] = (0, n.eJ)({}), {
                        weekdaysShort: O,
                        firstDay: T
                    } = c.dayjs, {
                        fromMonth: x,
                        toMonth: S
                    } = (0, n.Ye)((() => {
                        const e = o()().startOf("month"),
                            a = e.add(11, "month");
                        return {
                            fromMonth: e.toDate(),
                            toMonth: a.toDate(),
                            previousMonth: e.subtract(1, "month"),
                            nextMonth: a.add(1, "month")
                        }
                    }), []);
                    (0, n.d4)((() => {
                        var t;
                        t = v, e({ ...t,
                            month: a
                        }, (e => {
                            const l = o()(a).daysInMonth(),
                                n = e.month,
                                r = {
                                    month: {}
                                };
                            for (let e = 0; e < l; e += 1) {
                                const t = o()(a).add(e, "day"),
                                    l = i.M.date(t, "YYYY-MM-DD", c.dayjs);
                                t >= o()().utc().subtract(1, "day") && (r.month[l] = n[l] ? n[l] : {
                                    value: null,
                                    currency: y
                                })
                            }
                            const d = s(r.month, t);
                            N(d)
                        }))
                    }), [a, v]);
                    const W = (0, n.I4)((e => {
                            const a = o()(e).format("YYYY-MM-DD");
                            return w[a] || {}
                        }), [w]),
                        Z = new Date(o()(a).utc().format()),
                        U = u.U.isMobile(),
                        E = (0, n.I4)(((e, a) => {
                            if (U) return;
                            const {
                                target: t
                            } = a, l = W(e);
                            M.u.emitEvent(`${m}_cell_data_updated`, [l]), t && I({
                                [a.type]: t
                            }), k(!0)
                        }), [U, w]),
                        P = (0, n.I4)((() => {
                            U || k(!1)
                        }), [U]),
                        J = (0, n.I4)((e => {
                            e.stopPropagation(), k(!1)
                        }), []),
                        j = (0, n.I4)((e => {
                            if (!D) {
                                const a = W(e);
                                M.u.emitEvent(`${m}_cell_data_updated`, [a]), k(!0)
                            }
                        }), [D, w]),
                        B = (0, n.I4)((e => o()(e) <= o()().utc().subtract(1, "day")), []),
                        R = (0, n.I4)((({
                            dates: e,
                            displayMonth: a
                        }) => (0, l.h)(V, {
                            dates: e,
                            displayMonth: a,
                            getDateParams: W,
                            isLoading: r,
                            onDayClick: j,
                            onDayMouseEnter: E,
                            onDayMouseLeave: P
                        })), [W, r]);
                    return (0, l.h)("div", {
                        className: "calendar-month"
                    }, (0, l.h)(_, {
                        desktopChildren: d,
                        mobileChildren: h,
                        show: D,
                        target: Y.mouseenter,
                        direction: b,
                        onClose: J
                    }), (0, l.h)(g._W, {
                        modifiers: H,
                        month: Z,
                        showOutsideDays: !1,
                        fromMonth: x,
                        toMonth: S,
                        disabled: B,
                        weekStartsOn: T || 0,
                        components: {
                            Caption: e => (0, l.h)(L, (0, C.Z)({}, e, {
                                fromMonth: x,
                                locale: f,
                                translations: c,
                                callback: p,
                                toMonth: S,
                                setMonth: t
                            })),
                            Row: R,
                            Head: () => (0, l.h)($, {
                                translations: O,
                                weekStartsOn: T || 0
                            })
                        }
                    }))
                },
                O = ({
                    className: e
                }) => (0, l.h)("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 11 11",
                    className: e,
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, (0, l.h)("path", {
                    d: "M2.32665 0.700675C2.2095 0.583518 2.01955 0.583518 1.90239 0.700675L0.895255 1.70781C0.778098 1.82497 0.778098 2.01492 0.895255 2.13207L4.03933 5.27615C4.15649 5.39331 4.15649 5.58326 4.03933 5.70041L0.894993 8.84475C0.777836 8.96191 0.777836 9.15186 0.894993 9.26902L1.90213 10.2761C2.01928 10.3933 2.20923 10.3933 2.32639 10.2761L5.47073 7.13181C5.58789 7.01465 5.77784 7.01465 5.89499 7.13181L9.03903 10.2758C9.15618 10.393 9.34613 10.393 9.46329 10.2758L10.4704 9.26871C10.5876 9.15155 10.5876 8.9616 10.4704 8.84445L7.32639 5.70041C7.20923 5.58326 7.20923 5.39331 7.32639 5.27615L10.4707 2.13181C10.5879 2.01465 10.5879 1.8247 10.4707 1.70755L9.4636 0.700413C9.34644 0.583256 9.15649 0.583256 9.03933 0.700413L5.89499 3.84475C5.77784 3.96191 5.58789 3.96191 5.47073 3.84475L2.32665 0.700675Z",
                    fill: "inherit"
                })),
                T = ({
                    children: e,
                    onToggle: a,
                    isOpen: t
                }) => {
                    const r = (0, n.I4)((() => {
                        a(!1)
                    }), [t]);
                    return (0, l.h)("div", {
                        className: (0, m.W)("calendar-sidebar-wrapper", {
                            "calendar-sidebar-wrapper--show": t
                        })
                    }, (0, l.h)("div", {
                        className: (0, m.W)("calendar-overlay", {
                            "calendar-overlay--show": t
                        }),
                        onClick: r
                    }), (0, l.h)("form", {
                        "aria-hidden": !t,
                        role: "complementary",
                        "aria-label": "Calendar Details",
                        className: (0, m.W)("calendar-sidebar", {
                            "calendar-sidebar--show": t,
                            "calendar-sidebar--hide": !t
                        })
                    }, (0, l.h)("button", {
                        type: "button",
                        className: "calendar-sidebar-button",
                        onClick: r,
                        "aria-label": "Close sidebar"
                    }, (0, l.h)(O, {
                        className: "calendar-sidebar-cross",
                        "aria-hidden": "true"
                    })), e))
                },
                x = ({
                    className: e
                }) => (0, l.h)("svg", {
                    className: e,
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                }, (0, l.h)("path", {
                    d: "M0 10.6667H24V13.3333H0V10.6667ZM0 1.33333H24V3.99999H0V1.33333ZM0 20H24V22.6667H0V20Z",
                    fill: "inherit"
                }), (0, l.h)("path", {
                    d: "M14.667 2.66667C14.667 4.13933 13.473 5.33333 12.0003 5.33333C10.5277 5.33333 9.33366 4.13933 9.33366 2.66667C9.33366 1.194 10.5277 0 12.0003 0C13.473 0 14.667 1.194 14.667 2.66667ZM20.667 12C20.667 13.4727 19.473 14.6667 18.0003 14.6667C16.5277 14.6667 15.3337 13.4727 15.3337 12C15.3337 10.5273 16.5277 9.33333 18.0003 9.33333C19.473 9.33333 20.667 10.5273 20.667 12ZM10.0003 21.3333C10.0003 22.806 8.80632 24 7.33366 24C5.86099 24 4.66699 22.806 4.66699 21.3333C4.66699 19.8607 5.86099 18.6667 7.33366 18.6667C8.80632 18.6667 10.0003 19.8607 10.0003 21.3333Z",
                    fill: "inherit"
                })),
                S = ({
                    children: e,
                    onClick: a
                }) => (0, l.h)("div", {
                    className: "travel-info-wrapper"
                }, (0, l.h)("button", {
                    type: "button",
                    className: "travel-info",
                    onClick: a,
                    "aria-label": "button"
                }, (0, l.h)(x, {
                    className: "travel-info-icon",
                    "aria-hidden": "true"
                }), (0, l.h)("div", {
                    className: "travel-info_content"
                }, e))),
                W = ({
                    sidebar: e,
                    header: a,
                    children: t,
                    isBorder: n,
                    activeView: r
                }) => {
                    const o = "year" === r;
                    return (0, l.h)("div", {
                        className: (0, m.W)("calendar-layout", {
                            "calendar-layout--border": n,
                            "calendar-layout--gapped": o
                        })
                    }, e, (0, l.h)("div", {
                        className: "calendar-wrapper"
                    }, (0, l.h)("div", {
                        className: "calendar-header"
                    }, a), (0, l.h)("div", {
                        className: "calendar-content"
                    }, t)))
                },
                Z = e => {
                    const {
                        dataRequests: a,
                        translations: t,
                        period: r,
                        currency: u,
                        castYearData: m,
                        castMonthData: f,
                        tooltip: p,
                        tooltip_mobile: b,
                        sidebar: C,
                        locale: y,
                        travel_info: w,
                        border: g,
                        children: M,
                        direction: N,
                        widget_id: D
                    } = e, [_, k] = (0, n.eJ)("year" === r ? "year" : "month"), [Y, L] = (0, n.eJ)(!0), [$, V] = (0, n.eJ)("current_month" === r || "year" === r || o()().startOf("month").isAfter(r) ? o()().startOf("month").format("YYYY-MM-DD") : r), [H, O] = (0, n.eJ)(!1), [x, Z] = (0, n.eJ)({}), U = (0, n.sO)((() => {})), E = (t, l) => {
                        const n = { ...e,
                                ...t
                            },
                            r = a.url(n);
                        if (!r) return;
                        U.current(), L(!0);
                        const {
                            get: o
                        } = (0, d.J)({
                            url: r
                        }), {
                            request: s,
                            cancel: i
                        } = o({
                            path: "/"
                        });
                        U.current = i, L(!0), (0, c.r)(s, 1e3).then((e => {
                            L(!1), void 0 !== e && l(e)
                        })).catch((e => {
                            if (!(e instanceof h.FU)) throw L(!1), e
                        }))
                    };
                    (0, n.d4)((() => {
                        s.h.subscribe("sidebar_form", D, (e => {
                            Z(e)
                        }))
                    }), []);
                    const P = (0, n.I4)((e => Object.keys(e).reduce(((a, l) => {
                            const n = e[l];
                            return a[l] = n, null !== n.value && void 0 !== n.value && (n.value > 1e5 && n.value < 1e6 ? (a[l].reducedValue = i.M.reduceAmount(Number(n.value), 1e3, t.thousand, n.currency), a[l].value = i.M.money(Number(n.value), n.currency)) : n.value > 1e6 ? (a[l].reducedValue = i.M.reduceAmount(Number(n.value), 1e6, t.million, n.currency, 10), a[l].value = i.M.money(Number(n.value), n.currency)) : (a[l].value = i.M.money(Number(n.value), n.currency), a[l].reducedValue = a[l].value)), a
                        }), {})), []),
                        J = (0, n.I4)(((a, t) => {
                            const l = { ...e,
                                ...t
                            };
                            return "function" == typeof f ? P(f(l, a)) : {}
                        }), []),
                        j = (0, n.I4)(((a, l) => {
                            const n = { ...e,
                                ...l
                            };
                            return "function" == typeof m ? P(m(n, {
                                year: a
                            }, t)) : a
                        }), []),
                        B = M.find((e => e.props.id === C)),
                        R = M.find((e => e.props.id === p)),
                        A = M.find((e => e.props.id === b)),
                        q = M.find((e => e.props.id === w)) || document.createElement("div"),
                        F = "false" !== g;
                    return (0, l.h)(W, {
                        sidebar: (0, l.h)(T, {
                            onToggle: O,
                            isOpen: H
                        }, B),
                        header: (0, l.h)(S, {
                            onClick: () => {
                                O(!H)
                            }
                        }, q),
                        isBorder: F,
                        activeView: _
                    }, {
                        month: (0, l.h)(I, {
                            request: E,
                            month: $,
                            setMonth: V,
                            partialCastMonthData: J,
                            locale: y,
                            callback: () => {
                                k("year")
                            },
                            direction: N,
                            translations: t,
                            currency: u,
                            tooltipChildren: R,
                            tooltipMobileChildren: A,
                            widgetId: D,
                            isLoading: Y,
                            formParams: x
                        }, R),
                        year: (0, l.h)(v, {
                            request: E,
                            callback: e => {
                                const {
                                    date: a
                                } = e;
                                a && (k("month"), V(a))
                            },
                            isLoading: Y,
                            translations: t,
                            currency: u,
                            partialCastYearData: j,
                            formParams: x
                        })
                    }[_])
                };
            var U = Z
        },
        178: function(e) {
            e.exports = function() {
                "use strict";
                return function(e, a, t) {
                    var l = (new Date).getTimezoneOffset(),
                        n = a.prototype;
                    t.utc = function(e, t) {
                        return new a({
                            date: e,
                            utc: !0,
                            format: t
                        })
                    }, n.utc = function() {
                        return t(this.toDate(), {
                            locale: this.$L,
                            utc: !0
                        })
                    }, n.local = function() {
                        return t(this.toDate(), {
                            locale: this.$L,
                            utc: !1
                        })
                    };
                    var r = n.parse;
                    n.parse = function(e) {
                        e.utc && (this.$u = !0), this.$utils().u(e.$offset) || (this.$offset = e.$offset), r.call(this, e)
                    };
                    var o = n.init;
                    n.init = function() {
                        if (this.$u) {
                            var e = this.$d;
                            this.$y = e.getUTCFullYear(), this.$M = e.getUTCMonth(), this.$D = e.getUTCDate(), this.$W = e.getUTCDay(), this.$H = e.getUTCHours(), this.$m = e.getUTCMinutes(), this.$s = e.getUTCSeconds(), this.$ms = e.getUTCMilliseconds()
                        } else o.call(this)
                    };
                    var s = n.utcOffset;
                    n.utcOffset = function(e) {
                        var a = this.$utils().u;
                        if (a(e)) return this.$u ? 0 : a(this.$offset) ? s.call(this) : this.$offset;
                        var t, n = Math.abs(e) <= 16 ? 60 * e : e;
                        return 0 !== e ? (t = this.local().add(n + l, "minute")).$offset = n : t = this.utc(), t
                    };
                    var i = n.format;
                    n.format = function(e) {
                        var a = e || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
                        return i.call(this, a)
                    }, n.valueOf = function() {
                        var e = this.$utils().u(this.$offset) ? 0 : this.$offset + l;
                        return this.$d.valueOf() - 6e4 * e
                    }, n.isUTC = function() {
                        return !!this.$u
                    }, n.toISOString = function() {
                        return this.toDate().toISOString()
                    }, n.toString = function() {
                        return this.toDate().toUTCString()
                    }
                }
            }()
        }
    }
]);
//# sourceMappingURL=785.289fc72d7ddee63599d8.chunk.js.map