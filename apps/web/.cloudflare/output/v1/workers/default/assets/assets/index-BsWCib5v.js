const __vite__mapDeps = (
	i,
	m = __vite__mapDeps,
	d = m.f ||
		(m.f = [
			"assets/routes-B5kRK6TQ.js",
			"assets/ai-input-BRmWhP46.js",
			"assets/button-pILaK1e3.js",
			"assets/_app-BmGV8ImX.js",
			"assets/useHoverPopupInteraction-DL-qhSBu.js",
			"assets/_app.directory-CYr92JaL.js",
			"assets/jobs-DtYphLQ6.js",
			"assets/_app.search-BhJW3uOr.js",
			"assets/_app-71nPaRVi.css",
		]),
) => i.map((i) => d[i]);
var o = Object.create,
	c = Object.defineProperty,
	g = Object.getOwnPropertyDescriptor,
	wa = Object.getOwnPropertyNames,
	i = Object.getPrototypeOf,
	a = Object.prototype.hasOwnProperty,
	e = (e, t) => () => (
		t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)), t.exports
	),
	s = (e, t, n, r) => {
		if ((t && typeof t == "object") || typeof t == "function")
			for (const i of wa(t))
				!a.call(e, i) &&
					i !== n &&
					((r = g(t, i)),
					c(e, i, {
						get: r && r.get && !r.configurable ? r.get : () => t[i],
						enumerable: !r || r.enumerable,
					}));
		return e;
	},
	t = (e, t, n) => (
		(n = e == null ? {} : o(i(e))),
		s(
			t || !e || !e.__esModule || !a.call(e, "default")
				? c(n, "default", { value: e, enumerable: !0 })
				: n,
			e,
		)
	);
(globalThis.__varlockThrowOnMissingKeys = !0),
	(globalThis.__varlockPublicDynamicKeys = []);
var l = e((e) => {
		var t = Symbol.for("react.transitional.element"),
			n = Symbol.for("react.portal"),
			r = Symbol.for("react.fragment"),
			i = Symbol.for("react.strict_mode"),
			a = Symbol.for("react.profiler"),
			o = Symbol.for("react.consumer"),
			s = Symbol.for("react.context"),
			c = Symbol.for("react.forward_ref"),
			l = Symbol.for("react.suspense"),
			u = Symbol.for("react.memo"),
			d = Symbol.for("react.lazy"),
			f = Symbol.for("react.activity"),
			p = Symbol.for("react.view_transition"),
			m = Symbol.iterator,
			h = {
				isMounted: () => !1,
				enqueueForceUpdate: () => {},
				enqueueReplaceState: () => {},
				enqueueSetState: () => {},
			},
			g = Object.assign,
			_ = {};
		function v(e, t, n) {
			(this.props = e),
				(this.context = t),
				(this.refs = _),
				(this.updater = n || h);
		}
		function y() {}
		(v.prototype.isReactComponent = {}),
			(v.prototype.setState = function (e, t) {
				if (typeof e != "object" && typeof e != "function" && e != null)
					throw Error(
						"takes an object of state variables to update or a function which returns an object of state variables.",
					);
				this.updater.enqueueSetState(this, e, t, "setState");
			}),
			(v.prototype.forceUpdate = function (e) {
				this.updater.enqueueForceUpdate(this, e, "forceUpdate");
			}),
			(y.prototype = v.prototype);
		function b(e, t, n) {
			(this.props = e),
				(this.context = t),
				(this.refs = _),
				(this.updater = n || h);
		}
		var x = (b.prototype = new y());
		(x.constructor = b), g(x, v.prototype), (x.isPureReactComponent = !0);
		var S = Array.isArray;
		function C() {}
		var w = { H: null, A: null, T: null, S: null },
			T = Object.prototype.hasOwnProperty;
		function E(e, n, r) {
			var i = r.ref;
			return {
				$$typeof: t,
				type: e,
				key: n,
				ref: i === void 0 ? null : i,
				props: r,
			};
		}
		function ee(e) {
			return typeof e == "object" && !!e && e.$$typeof === t;
		}
		var D = /\/+/g;
		function O(e, t) {
			return typeof e == "object" && e && e.key != null
				? ((e) => {
						var t = { "=": "=0", ":": "=2" };
						return "$" + e.replace(/[=:]/g, (e) => t[e]);
					})("" + e.key)
				: t.toString(36);
		}
		function k(e, r, i, a, o) {
			var s = typeof e;
			(s === "undefined" || s === "boolean") && (e = null);
			var c = !1;
			if (e === null) c = !0;
			else
				switch (s) {
					case "bigint":
					case "string":
					case "number":
						c = !0;
						break;
					case "object":
						switch (e.$$typeof) {
							case t:
							case n:
								c = !0;
								break;
							case d:
								return ((c = e._init), k(c(e._payload), r, i, a, o));
						}
				}
			if (c)
				return (
					(o = o(e)),
					(c = a === "" ? "." + O(e, 0) : a),
					S(o)
						? ((i = ""),
							c != null && (i = c.replace(D, "$&/") + "/"),
							k(o, r, i, "", (e) => e))
						: o != null &&
							(ee(o) &&
								(o = ((e, t) => E(e.type, t, e.props))(
									o,
									i +
										(o.key == null || (e && e.key === o.key)
											? ""
											: ("" + o.key).replace(D, "$&/") + "/") +
										c,
								)),
							r.push(o)),
					1
				);
			c = 0;
			var l = a === "" ? "." : a + ":";
			if (S(e))
				for (var u = 0; u < e.length; u++)
					(a = e[u]), (s = l + O(a, u)), (c += k(a, r, i, s, o));
			else if (
				typeof (u = ((e) =>
					typeof e != "object" || !e
						? null
						: typeof (e = (m && e[m]) || e["@@iterator"]) == "function"
							? e
							: null)(e)) == "function"
			)
				for (e = u.call(e), u = 0; !(a = e.next()).done; )
					(a = a.value), (s = l + O(a, u++)), (c += k(a, r, i, s, o));
			else if (s === "object") {
				if (typeof e.then == "function")
					return k(
						((e) => {
							switch (e.status) {
								case "fulfilled":
									return e.value;
								case "rejected":
									throw e.reason;
								default:
									switch (
										(typeof e.status == "string"
											? e.then(C, C)
											: ((e.status = "pending"),
												e.then(
													(t) => {
														e.status === "pending" &&
															((e.status = "fulfilled"), (e.value = t));
													},
													(t) => {
														e.status === "pending" &&
															((e.status = "rejected"), (e.reason = t));
													},
												)),
										e.status)
									) {
										case "fulfilled":
											return e.value;
										case "rejected":
											throw e.reason;
									}
							}
							throw e;
						})(e),
						r,
						i,
						a,
						o,
					);
				throw (
					(r = String(e)),
					Error(
						"Objects are not valid as a React child (found: " +
							(r === "[object Object]"
								? "object with keys {" + Object.keys(e).join(", ") + "}"
								: r) +
							"). If you meant to render a collection of children, use an array instead.",
					)
				);
			}
			return c;
		}
		function te(e, t, n) {
			if (e == null) return e;
			var r = [],
				i = 0;
			return (k(e, r, "", "", (e) => t.call(n, e, i++)), r);
		}
		function A(e) {
			if (e._status === -1) {
				var t = (0, e._result)();
				t.then(
					(n) => {
						(e._status === 0 || e._status === -1) &&
							((e._status = 1),
							(e._result = n),
							t.status === void 0 && ((t.status = "fulfilled"), (t.value = n)));
					},
					(n) => {
						(e._status === 0 || e._status === -1) &&
							((e._status = 2),
							(e._result = n),
							t.status === void 0 && ((t.status = "rejected"), (t.reason = n)));
					},
				),
					e._status === -1 && ((e._status = 0), (e._result = t));
			}
			if (e._status === 1) return e._result.default;
			throw e._result;
		}
		var j =
			typeof reportError == "function"
				? reportError
				: (e) => {
						if (
							typeof window == "object" &&
							typeof window.ErrorEvent == "function"
						) {
							var t = new window.ErrorEvent("error", {
								bubbles: !0,
								cancelable: !0,
								message:
									typeof e == "object" && e && typeof e.message == "string"
										? String(e.message)
										: String(e),
								error: e,
							});
							if (!window.dispatchEvent(t)) return;
						} else if (
							typeof process == "object" &&
							typeof process.emit == "function"
						) {
							process.emit("uncaughtException", e);
							return;
						}
						console.error(e);
					};
		function M(e) {
			var t = w.T,
				n = {};
			(n.types = t === null ? null : t.types), (w.T = n);
			try {
				var r = e(),
					i = w.S;
				i !== null && i(n, r),
					typeof r == "object" &&
						r &&
						typeof r.then == "function" &&
						r.then(C, j);
			} catch (e) {
				j(e);
			} finally {
				t !== null && n.types !== null && (t.types = n.types), (w.T = t);
			}
		}
		function ne(e) {
			var t = w.T;
			if (t !== null) {
				var n = t.types;
				n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
			} else M(ne.bind(null, e));
		}
		var N = {
			map: te,
			forEach: (e, t, n) => {
				te(
					e,
					function () {
						t.apply(this, arguments);
					},
					n,
				);
			},
			count: (e) => {
				var t = 0;
				return (
					te(e, () => {
						t++;
					}),
					t
				);
			},
			toArray: (e) => te(e, (e) => e) || [],
			only: (e) => {
				if (!ee(e))
					throw Error(
						"React.Children.only expected to receive a single React element child.",
					);
				return e;
			},
		};
		(e.Activity = f),
			(e.Children = N),
			(e.Component = v),
			(e.Fragment = r),
			(e.Profiler = a),
			(e.PureComponent = b),
			(e.StrictMode = i),
			(e.Suspense = l),
			(e.ViewTransition = p),
			(e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
			(e.__COMPILER_RUNTIME = {
				__proto__: null,
				c: (e) => w.H.useMemoCache(e),
			}),
			(e.addTransitionType = ne),
			(e.cache = (e) =>
				function () {
					return e.apply(null, arguments);
				}),
			(e.cacheSignal = () => null),
			(e.cloneElement = function (e, t, n) {
				if (e == null)
					throw Error(
						"The argument must be a React element, but you passed " + e + ".",
					);
				var r = g({}, e.props),
					i = e.key;
				if (t != null)
					for (a in (t.key !== void 0 && (i = "" + t.key), t))
						!T.call(t, a) ||
							a === "key" ||
							a === "__self" ||
							a === "__source" ||
							(a === "ref" && t.ref === void 0) ||
							(r[a] = t[a]);
				var a = arguments.length - 2;
				if (a === 1) r.children = n;
				else if (1 < a) {
					for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
					r.children = o;
				}
				return E(e.type, i, r);
			}),
			(e.createContext = (e) => (
				(e = {
					$$typeof: s,
					_currentValue: e,
					_currentValue2: e,
					_threadCount: 0,
					Provider: null,
					Consumer: null,
				}),
				(e.Provider = e),
				(e.Consumer = { $$typeof: o, _context: e }),
				e
			)),
			(e.createElement = function (e, t, n) {
				var r,
					i = {},
					a = null;
				if (t != null)
					for (r in (t.key !== void 0 && (a = "" + t.key), t))
						T.call(t, r) &&
							r !== "key" &&
							r !== "__self" &&
							r !== "__source" &&
							(i[r] = t[r]);
				var o = arguments.length - 2;
				if (o === 1) i.children = n;
				else if (1 < o) {
					for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
					i.children = s;
				}
				if (e && e.defaultProps)
					for (r in (o = e.defaultProps)) i[r] === void 0 && (i[r] = o[r]);
				return E(e, a, i);
			}),
			(e.createRef = () => ({ current: null })),
			(e.forwardRef = (e) => ({ $$typeof: c, render: e })),
			(e.isValidElement = ee),
			(e.lazy = (e) => ({
				$$typeof: d,
				_payload: { _status: -1, _result: e },
				_init: A,
			})),
			(e.memo = (e, t) => ({
				$$typeof: u,
				type: e,
				compare: t === void 0 ? null : t,
			})),
			(e.startTransition = M),
			(e.unstable_useCacheRefresh = () => w.H.useCacheRefresh()),
			(e.use = (e) => w.H.use(e)),
			(e.useActionState = (e, t, n) => w.H.useActionState(e, t, n)),
			(e.useCallback = (e, t) => w.H.useCallback(e, t)),
			(e.useContext = (e) => w.H.useContext(e)),
			(e.useDebugValue = () => {}),
			(e.useDeferredValue = (e, t) => w.H.useDeferredValue(e, t)),
			(e.useEffect = (e, t) => w.H.useEffect(e, t)),
			(e.useEffectEvent = (e) => w.H.useEffectEvent(e)),
			(e.useId = () => w.H.useId()),
			(e.useImperativeHandle = (e, t, n) => w.H.useImperativeHandle(e, t, n)),
			(e.useInsertionEffect = (e, t) => w.H.useInsertionEffect(e, t)),
			(e.useLayoutEffect = (e, t) => w.H.useLayoutEffect(e, t)),
			(e.useMemo = (e, t) => w.H.useMemo(e, t)),
			(e.useOptimistic = (e, t) => w.H.useOptimistic(e, t)),
			(e.useReducer = (e, t, n) => w.H.useReducer(e, t, n)),
			(e.useRef = (e) => w.H.useRef(e)),
			(e.useState = (e) => w.H.useState(e)),
			(e.useSyncExternalStore = (e, t, n) => w.H.useSyncExternalStore(e, t, n)),
			(e.useTransition = () => w.H.useTransition()),
			(e.version = "19.3.1");
	}),
	u = e((e, t) => {
		t.exports = l();
	}),
	d = e((e) => {
		function t(e, t) {
			var n = e.length;
			for (e.push(t); 0 < n; ) {
				var r = (n - 1) >>> 1,
					a = e[r];
				if (0 < i(a, t)) (e[r] = t), (e[n] = a), (n = r);
				else break;
			}
		}
		function n(e) {
			return e.length === 0 ? null : e[0];
		}
		function r(e) {
			if (e.length === 0) return null;
			var t = e[0],
				n = e.pop();
			if (n !== t) {
				e[0] = n;
				for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
					var s = 2 * (r + 1) - 1,
						c = e[s],
						l = s + 1,
						u = e[l];
					if (0 > i(c, n))
						l < a && 0 > i(u, c)
							? ((e[r] = u), (e[l] = n), (r = l))
							: ((e[r] = c), (e[s] = n), (r = s));
					else if (l < a && 0 > i(u, n)) (e[r] = u), (e[l] = n), (r = l);
					else break;
				}
			}
			return t;
		}
		function i(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		if (
			((e.unstable_now = void 0),
			typeof performance == "object" && typeof performance.now == "function")
		) {
			var a = performance;
			e.unstable_now = () => a.now();
		} else {
			var o = Date,
				s = o.now();
			e.unstable_now = () => o.now() - s;
		}
		var c = [],
			l = [],
			u = 1,
			d = null,
			f = 3,
			p = !1,
			m = !1,
			h = !1,
			g = !1,
			_ = typeof setTimeout == "function" ? setTimeout : null,
			v = typeof clearTimeout == "function" ? clearTimeout : null,
			y = typeof setImmediate < "u" ? setImmediate : null;
		function b(e) {
			for (var i = n(l); i !== null; ) {
				if (i.callback === null) r(l);
				else if (i.startTime <= e)
					r(l), (i.sortIndex = i.expirationTime), t(c, i);
				else break;
				i = n(l);
			}
		}
		function x(e) {
			if (((h = !1), b(e), !m)) {
				if (n(c) !== null) (m = !0), S || ((S = !0), D());
				else {
					var t = n(l);
					t !== null && te(x, t.startTime - e);
				}
			}
		}
		var S = !1,
			C = -1,
			w = 5,
			T = -1;
		function E() {
			return g ? !0 : !(e.unstable_now() - T < w);
		}
		function ee() {
			if (((g = !1), S)) {
				var t = e.unstable_now();
				T = t;
				var i = !0;
				try {
					e: {
						(m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0);
						var a = f;
						try {
							t: {
								for (
									b(t), d = n(c);
									d !== null && !(d.expirationTime > t && E());
								) {
									var o = d.callback;
									if (typeof o == "function") {
										(d.callback = null), (f = d.priorityLevel);
										var s = o(d.expirationTime <= t);
										if (((t = e.unstable_now()), typeof s == "function")) {
											(d.callback = s), b(t), (i = !0);
											break t;
										}
										d === n(c) && r(c), b(t);
									} else r(c);
									d = n(c);
								}
								if (d !== null) i = !0;
								else {
									var u = n(l);
									u !== null && te(x, u.startTime - t), (i = !1);
								}
							}
							break e;
						} finally {
							(d = null), (f = a), (p = !1);
						}
						i = void 0;
					}
				} finally {
					i ? D() : (S = !1);
				}
			}
		}
		var D;
		if (typeof y == "function")
			D = () => {
				y(ee);
			};
		else if (typeof MessageChannel < "u") {
			var O = new MessageChannel(),
				k = O.port2;
			(O.port1.onmessage = ee),
				(D = () => {
					k.postMessage(null);
				});
		} else
			D = () => {
				_(ee, 0);
			};
		function te(t, n) {
			C = _(() => {
				t(e.unstable_now());
			}, n);
		}
		(e.unstable_IdlePriority = 5),
			(e.unstable_ImmediatePriority = 1),
			(e.unstable_LowPriority = 4),
			(e.unstable_NormalPriority = 3),
			(e.unstable_Profiling = null),
			(e.unstable_UserBlockingPriority = 2),
			(e.unstable_cancelCallback = (e) => {
				e.callback = null;
			}),
			(e.unstable_forceFrameRate = (e) => {
				0 > e || 125 < e
					? console.error(
							"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
						)
					: (w = 0 < e ? Math.floor(1e3 / e) : 5);
			}),
			(e.unstable_getCurrentPriorityLevel = () => f),
			(e.unstable_next = (e) => {
				switch (f) {
					case 1:
					case 2:
					case 3:
						var t = 3;
						break;
					default:
						t = f;
				}
				var n = f;
				f = t;
				try {
					return e();
				} finally {
					f = n;
				}
			}),
			(e.unstable_requestPaint = () => {
				g = !0;
			}),
			(e.unstable_runWithPriority = (e, t) => {
				switch (e) {
					case 1:
					case 2:
					case 3:
					case 4:
					case 5:
						break;
					default:
						e = 3;
				}
				var n = f;
				f = e;
				try {
					return t();
				} finally {
					f = n;
				}
			}),
			(e.unstable_scheduleCallback = (r, i, a) => {
				var o = e.unstable_now();
				switch (
					(typeof a == "object" && a
						? ((a = a.delay), (a = typeof a == "number" && 0 < a ? o + a : o))
						: (a = o),
					r)
				) {
					case 1:
						var s = -1;
						break;
					case 2:
						s = 250;
						break;
					case 5:
						s = 0x3fffffff;
						break;
					case 4:
						s = 1e4;
						break;
					default:
						s = 5e3;
				}
				return (
					(s = a + s),
					(r = {
						id: u++,
						callback: i,
						priorityLevel: r,
						startTime: a,
						expirationTime: s,
						sortIndex: -1,
					}),
					a > o
						? ((r.sortIndex = a),
							t(l, r),
							n(c) === null &&
								r === n(l) &&
								(h ? (v(C), (C = -1)) : (h = !0), te(x, a - o)))
						: ((r.sortIndex = s),
							t(c, r),
							m || p || ((m = !0), S || ((S = !0), D()))),
					r
				);
			}),
			(e.unstable_shouldYield = E),
			(e.unstable_wrapCallback = (e) => {
				var t = f;
				return function () {
					var n = f;
					f = t;
					try {
						return e.apply(this, arguments);
					} finally {
						f = n;
					}
				};
			});
	}),
	f = e((e, t) => {
		t.exports = d();
	}),
	p = e((e) => {
		var t = u();
		function n(e) {
			var t = "https://react.dev/errors/" + e;
			if (1 < arguments.length) {
				t += "?args[]=" + encodeURIComponent(arguments[1]);
				for (var n = 2; n < arguments.length; n++)
					t += "&args[]=" + encodeURIComponent(arguments[n]);
			}
			return (
				"Minified React error #" +
				e +
				"; visit " +
				t +
				" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
			);
		}
		function r() {}
		var i = {
				d: {
					f: r,
					r: () => {
						throw Error(n(522));
					},
					D: r,
					C: r,
					L: r,
					m: r,
					X: r,
					S: r,
					M: r,
				},
				p: 0,
				findDOMNode: null,
			},
			a = Symbol.for("react.portal"),
			o = Symbol.for("react.recoverable"),
			s = Symbol.for("react.optimistic_key"),
			c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		function l(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		(e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
			(e.browser = (e) => ({ $$typeof: o, _reason: e })),
			(e.createPortal = function (e, t) {
				var r =
					2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
				if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
					throw Error(n(299));
				return (function (e, t, n) {
					var r =
						3 < arguments.length && arguments[3] !== void 0
							? arguments[3]
							: null;
					return {
						$$typeof: a,
						key: r == null ? null : r === s ? s : "" + r,
						children: e,
						containerInfo: t,
						implementation: n,
					};
				})(e, t, null, r);
			}),
			(e.flushSync = (e) => {
				var t = c.T,
					n = i.p;
				try {
					if (((c.T = null), (i.p = 2), e)) return e();
				} finally {
					(c.T = t), (i.p = n), i.d.f();
				}
			}),
			(e.preconnect = (e, t) => {
				typeof e == "string" &&
					(t
						? ((t = t.crossOrigin),
							(t =
								typeof t == "string"
									? t === "use-credentials"
										? t
										: ""
									: void 0))
						: (t = null),
					i.d.C(e, t));
			}),
			(e.prefetchDNS = (e) => {
				typeof e == "string" && i.d.D(e);
			}),
			(e.preinit = (e, t) => {
				if (typeof e == "string" && t && typeof t.as == "string") {
					var n = t.as,
						r = l(n, t.crossOrigin),
						a = typeof t.integrity == "string" ? t.integrity : void 0,
						o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
					n === "style"
						? i.d.S(
								e,
								typeof t.precedence == "string" ? t.precedence : void 0,
								{ crossOrigin: r, integrity: a, fetchPriority: o },
							)
						: n === "script" &&
							i.d.X(e, {
								crossOrigin: r,
								integrity: a,
								fetchPriority: o,
								nonce: typeof t.nonce == "string" ? t.nonce : void 0,
							});
				}
			}),
			(e.preinitModule = (e, t) => {
				if (typeof e == "string") {
					if (typeof t == "object" && t) {
						if (t.as == null || t.as === "script") {
							var n = l(t.as, t.crossOrigin);
							i.d.M(e, {
								crossOrigin: n,
								integrity:
									typeof t.integrity == "string" ? t.integrity : void 0,
								nonce: typeof t.nonce == "string" ? t.nonce : void 0,
								fetchPriority:
									typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
							});
						}
					} else t ?? i.d.M(e);
				}
			}),
			(e.preload = (e, t) => {
				if (
					typeof e == "string" &&
					typeof t == "object" &&
					t &&
					typeof t.as == "string"
				) {
					var n = t.as,
						r = l(n, t.crossOrigin);
					i.d.L(e, n, {
						crossOrigin: r,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						type: typeof t.type == "string" ? t.type : void 0,
						fetchPriority:
							typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
						referrerPolicy:
							typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
						imageSrcSet:
							typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
						imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
						media: typeof t.media == "string" ? t.media : void 0,
					});
				}
			}),
			(e.preloadModule = (e, t) => {
				if (typeof e == "string") {
					if (t) {
						var n = l(t.as, t.crossOrigin);
						i.d.m(e, {
							as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
							crossOrigin: n,
							integrity: typeof t.integrity == "string" ? t.integrity : void 0,
							nonce: typeof t.nonce == "string" ? t.nonce : void 0,
							fetchPriority:
								typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
						});
					} else i.d.m(e);
				}
			}),
			(e.requestFormReset = (e) => {
				i.d.r(e);
			}),
			(e.unstable_batchedUpdates = (e, t) => e(t)),
			(e.useFormState = (e, t, n) => c.H.useFormState(e, t, n)),
			(e.useFormStatus = () => c.H.useHostTransitionStatus()),
			(e.version = "19.3.1");
	}),
	m = e((e, t) => {
		function n() {
			if (
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function"
			)
				try {
					__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
				} catch (e) {
					console.error(e);
				}
		}
		n(), (t.exports = p());
	}),
	h = e((e) => {
		var t = f(),
			n = u(),
			r = m();
		function i(e) {
			var t = "https://react.dev/errors/" + e;
			if (1 < arguments.length) {
				t += "?args[]=" + encodeURIComponent(arguments[1]);
				for (var n = 2; n < arguments.length; n++)
					t += "&args[]=" + encodeURIComponent(arguments[n]);
			}
			return (
				"Minified React error #" +
				e +
				"; visit " +
				t +
				" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
			);
		}
		function a(e) {
			for (var t = e, n = t; n && !n.alternate; )
				(t = n).flags & 4098 && (e = t.return), (n = t.return);
			for (; t.return; ) t = t.return;
			return t.tag === 3 ? e : null;
		}
		function o(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (
					(t === null && (e = e.alternate) !== null && (t = e.memoizedState),
					t !== null)
				)
					return t.dehydrated;
			}
			return null;
		}
		function s(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (
					(t === null && (e = e.alternate) !== null && (t = e.memoizedState),
					t !== null)
				)
					return t.dehydrated;
			}
			return null;
		}
		function c(e) {
			if (a(e) !== e) throw Error(i(188));
		}
		function l(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null; ) {
				if ((t = l(e)) !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function d(e, t, n, r, i, a) {
			for (; e !== null; ) {
				if (
					((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
					((e.tag !== 22 || e.memoizedState === null) &&
						(t || (e.tag !== 5 && e.tag !== 27)) &&
						d(e.child, t, n, r, i, a))
				)
					return !0;
				e = e.sibling;
			}
			return !1;
		}
		function p(e) {
			for (e = e.return; e !== null; ) {
				if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
				e = e.return;
			}
			return null;
		}
		function h(e) {
			var t = !1;
			for (
				e = e.return;
				e !== null &&
				(e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
			)
				e = e.return;
			return t;
		}
		function g(e) {
			var t = [null, null],
				n = p(e);
			return (n === null || _(t, e, n.child, { foundSelf: !1 }), t);
		}
		function _(e, t, n, r) {
			for (; n !== null; ) {
				if (n === t) r.foundSelf = !0;
				else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
					if (r.foundSelf) return ((e[1] = n), !0);
					e[0] = n;
				} else if (
					(n.tag !== 22 || n.memoizedState === null) &&
					_(e, t, n.child, r)
				)
					return !0;
				n = n.sibling;
			}
			return !1;
		}
		function v(e) {
			switch (e.tag) {
				case 5:
				case 27:
				case 6:
					return e.stateNode;
				case 3:
					return e.stateNode.containerInfo;
				default:
					throw Error(i(559));
			}
		}
		var y = null,
			b = null;
		function x(e, t, n) {
			return e === n || (e === t && ((y = e), !0));
		}
		function S(e, t, n) {
			return e === n ? ((b = e), !1) : e === t && (b !== null && (y = e), !0);
		}
		function C(e) {
			if (e === null) return null;
			do e = e === null ? null : e.return;
			while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
			return e || null;
		}
		function w(e, t, n) {
			for (var r = 0, i = e; i; i = n(i)) r++;
			i = 0;
			for (var a = t; a; a = n(a)) i++;
			for (; 0 < r - i; ) (e = n(e)), r--;
			for (; 0 < i - r; ) (t = n(t)), i--;
			for (; r--; ) {
				if (e === t || (t !== null && e === t.alternate)) return e;
				(e = n(e)), (t = n(t));
			}
			return null;
		}
		var T = Object.assign,
			E = Symbol.for("react.element"),
			ee = Symbol.for("react.transitional.element"),
			D = Symbol.for("react.portal"),
			O = Symbol.for("react.fragment"),
			k = Symbol.for("react.strict_mode"),
			te = Symbol.for("react.profiler"),
			A = Symbol.for("react.consumer"),
			j = Symbol.for("react.context"),
			M = Symbol.for("react.forward_ref"),
			ne = Symbol.for("react.suspense"),
			N = Symbol.for("react.suspense_list"),
			re = Symbol.for("react.memo"),
			ie = Symbol.for("react.lazy"),
			ae = Symbol.for("react.activity"),
			oe = Symbol.for("react.legacy_hidden"),
			se = Symbol.for("react.memo_cache_sentinel"),
			ce = Symbol.for("react.view_transition"),
			le = Symbol.for("react.recoverable"),
			ue = Symbol.iterator;
		function de(e) {
			return typeof e != "object" || !e
				? null
				: typeof (e = (ue && e[ue]) || e["@@iterator"]) == "function"
					? e
					: null;
		}
		var fe = Symbol.for("react.client.reference");
		function pe(e) {
			if (e == null) return null;
			if (typeof e == "function")
				return e.$$typeof === fe ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case O:
					return "Fragment";
				case te:
					return "Profiler";
				case k:
					return "StrictMode";
				case ne:
					return "Suspense";
				case N:
					return "SuspenseList";
				case ae:
					return "Activity";
				case ce:
					return "ViewTransition";
			}
			if (typeof e == "object")
				switch (e.$$typeof) {
					case D:
						return "Portal";
					case j:
						return e.displayName || "Context";
					case A:
						return (e._context.displayName || "Context") + ".Consumer";
					case M:
						var t = e.render;
						return (
							(e = e.displayName),
							(e ||=
								(e = t.displayName || t.name || "") === ""
									? "ForwardRef"
									: "ForwardRef(" + e + ")")
						);
					case re:
						return (t = e.displayName || null) === null
							? pe(e.type) || "Memo"
							: t;
					case ie:
						(t = e._payload), (e = e._init);
						try {
							return pe(e(t));
						} catch {}
				}
			return null;
		}
		var me = Array.isArray,
			P = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
			F = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
			he = { pending: !1, data: null, method: null, action: null },
			ge = [],
			_e = -1;
		function ve(e) {
			return { current: e };
		}
		function ye(e) {
			0 > _e || ((e.current = ge[_e]), (ge[_e] = null), _e--);
		}
		function I(e, t) {
			_e++, (ge[_e] = e.current), (e.current = t);
		}
		var be = ve(null),
			xe = ve(null),
			Se = ve(null),
			Ce = ve(null);
		function we(e, t) {
			switch ((I(Se, t), I(xe, e), I(be, null), t.nodeType)) {
				case 9:
				case 11:
					e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
					break;
				default:
					if (((e = t.tagName), (t = t.namespaceURI)))
						(t = g6(t)), (e = _6(t, e));
					else
						switch (e) {
							case "svg":
								e = 1;
								break;
							case "math":
								e = 2;
								break;
							default:
								e = 0;
						}
			}
			ye(be), I(be, e);
		}
		function Te() {
			ye(be), ye(xe), ye(Se);
		}
		function Ee(e) {
			var t = e.memoizedState;
			t !== null && ((Cx._currentValue = t.memoizedState), I(Ce, e)),
				(t = be.current);
			var n = _6(t, e.type);
			t !== n && (I(xe, e), I(be, n));
		}
		function et(e) {
			xe.current === e && (ye(be), ye(xe)),
				Ce.current === e && (ye(Ce), (Cx._currentValue = he));
		}
		var tt, nt;
		function rt(e) {
			if (tt === void 0)
				try {
					throw Error();
				} catch (e) {
					var t = e.stack.trim().match(/\n( *(at )?)/);
					(tt = (t && t[1]) || ""),
						(nt =
							-1 <
							e.stack.indexOf(`
    at`)
								? " (<anonymous>)"
								: -1 < e.stack.indexOf("@")
									? "@unknown:0:0"
									: "");
				}
			return (
				`
` +
				tt +
				e +
				nt
			);
		}
		var it = !1;
		function at(e, t) {
			if (!e || it) return "";
			it = !0;
			var n = Error.prepareStackTrace;
			Error.prepareStackTrace = void 0;
			try {
				var r = {
					DetermineComponentFrameRoot: () => {
						try {
							if (t) {
								var n = () => {
									throw Error();
								};
								if (
									(Object.defineProperty(n.prototype, "props", {
										set: () => {
											throw Error();
										},
									}),
									typeof Reflect == "object" && Reflect.construct)
								) {
									try {
										Reflect.construct(n, []);
									} catch (e) {
										var r = e;
									}
									Reflect.construct(e, [], n);
								} else {
									try {
										n.call();
									} catch (e) {
										r = e;
									}
									n = !1;
									try {
										var i = Object.getOwnPropertyDescriptor(
											e.prototype,
											"props",
										);
										Object.defineProperty(e.prototype, "props", {
											configurable: !0,
											set: () => {
												throw Error();
											},
										}),
											(n = !0),
											new e();
									} finally {
										n &&
											(i === void 0
												? delete e.prototype.props
												: Object.defineProperty(e.prototype, "props", i));
									}
								}
							} else {
								try {
									throw Error();
								} catch (e) {
									r = e;
								}
								(n = e()) && typeof n.catch == "function" && n.catch(() => {});
							}
						} catch (e) {
							if (e && r && typeof e.stack == "string")
								return [e.stack, r.stack];
						}
						return [null, null];
					},
				};
				r.DetermineComponentFrameRoot.displayName =
					"DetermineComponentFrameRoot";
				var i = Object.getOwnPropertyDescriptor(
					r.DetermineComponentFrameRoot,
					"name",
				);
				i &&
					i.configurable &&
					Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
						value: "DetermineComponentFrameRoot",
					});
				var a = r.DetermineComponentFrameRoot(),
					o = a[0],
					s = a[1];
				if (o && s) {
					var c = o.split(`
`),
						l = s.split(`
`);
					for (
						i = r = 0;
						r < c.length && !c[r].includes("DetermineComponentFrameRoot");
					)
						r++;
					for (
						;
						i < l.length && !l[i].includes("DetermineComponentFrameRoot");
					)
						i++;
					if (r === c.length || i === l.length)
						for (
							r = c.length - 1, i = l.length - 1;
							1 <= r && 0 <= i && c[r] !== l[i];
						)
							i--;
					for (; 1 <= r && 0 <= i; r--, i--)
						if (c[r] !== l[i]) {
							if (r !== 1 || i !== 1)
								do
									if ((r--, i--, 0 > i || c[r] !== l[i])) {
										var u =
											`
` + c[r].replace(" at new ", " at ");
										return (
											e.displayName &&
												u.includes("<anonymous>") &&
												(u = u.replace("<anonymous>", e.displayName)),
											u
										);
									}
								while (1 <= r && 0 <= i);
							break;
						}
				}
			} finally {
				(it = !1), (Error.prepareStackTrace = n);
			}
			return (n = e ? e.displayName || e.name : "") ? rt(n) : "";
		}
		function ot(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5:
					return rt(e.type);
				case 16:
					return rt("Lazy");
				case 13:
					return e.child !== t && t !== null
						? rt("Suspense Fallback")
						: rt("Suspense");
				case 19:
					return rt("SuspenseList");
				case 0:
				case 15:
					return at(e.type, !1);
				case 11:
					return at(e.type.render, !1);
				case 1:
					return at(e.type, !0);
				case 31:
					return rt("Activity");
				case 30:
					return rt("ViewTransition");
				default:
					return "";
			}
		}
		function st(e) {
			try {
				var t = "",
					n = null;
				do (t += ot(e, n)), (n = e), (e = e.return);
				while (e);
				return t;
			} catch (e) {
				return (
					`
Error generating stack: ` +
					e.message +
					`
` +
					e.stack
				);
			}
		}
		var ct = Object.prototype.hasOwnProperty,
			lt = t.unstable_scheduleCallback,
			ut = t.unstable_cancelCallback,
			dt = t.unstable_shouldYield,
			ft = t.unstable_requestPaint,
			pt = t.unstable_now,
			mt = t.unstable_getCurrentPriorityLevel,
			ht = t.unstable_ImmediatePriority,
			gt = t.unstable_UserBlockingPriority,
			_t = t.unstable_NormalPriority,
			vt = t.unstable_LowPriority,
			yt = t.unstable_IdlePriority,
			bt = t.log,
			xt = t.unstable_setDisableYieldValue,
			St = null,
			Ct = null;
		function wt(e) {
			if (
				(typeof bt == "function" && xt(e),
				Ct && typeof Ct.setStrictMode == "function")
			)
				try {
					Ct.setStrictMode(St, e);
				} catch {}
		}
		var Tt = Math.clz32
				? Math.clz32
				: (e) => ((e >>>= 0) == 0 ? 32 : (31 - ((Et(e) / en) | 0)) | 0),
			Et = Math.log,
			en = Math.LN2,
			tn = 256,
			nn = 262144,
			rn = 4194304;
		function an(e) {
			var t = e & 42;
			if (t !== 0) return t;
			switch (e & -e) {
				case 1:
					return 1;
				case 2:
					return 2;
				case 4:
					return 4;
				case 8:
					return 8;
				case 16:
					return 16;
				case 32:
					return 32;
				case 64:
					return 64;
				case 128:
					return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
					return e & -e;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
					return e & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					return e & 62914560;
				case 67108864:
					return 67108864;
				case 0x8000000:
					return 0x8000000;
				case 268435456:
					return 268435456;
				case 536870912:
					return 536870912;
				case 0x40000000:
					return 0;
				default:
					return e;
			}
		}
		function on(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0,
				a = e.suspendedLanes,
				o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 0x7ffffff;
			return (
				s === 0
					? (s = r & ~a) === 0
						? o === 0
							? n || ((n = r & ~e) !== 0 && (i = an(n)))
							: (i = an(o))
						: (i = an(s))
					: (r = s & ~a) === 0
						? (o &= s) === 0
							? n || ((n = s & ~e) !== 0 && (i = an(n)))
							: (i = an(o))
						: (i = an(r)),
				i === 0
					? 0
					: t !== 0 &&
							t !== i &&
							(t & a) === 0 &&
							((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
						? t
						: i
			);
		}
		function sn(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function cn(e, t) {
			t & 8 && (t |= t & 32);
			var n = e.entangledLanes;
			if (n !== 0)
				for (e = e.entanglements, n &= t; 0 < n; ) {
					var r = 31 - Tt(n),
						i = 1 << r;
					(t |= e[r]), (n &= ~i);
				}
			return t;
		}
		function ln(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64:
					return t + 250;
				case 16:
				case 32:
				case 128:
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
					return t + 5e3;
				default:
					return -1;
			}
		}
		function un() {
			var e = rn;
			return (!((rn <<= 1) & 62914560) && (rn = 4194304), e);
		}
		function dn(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function fn(e, t) {
			(e.pendingLanes |= t),
				t !== 268435456 &&
					((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
		}
		function pn(e, t, n) {
			(e.pendingLanes |= t), (e.suspendedLanes &= ~t);
			var r = 31 - Tt(t);
			(e.entangledLanes |= t),
				(e.entanglements[r] = e.entanglements[r] | 0x40000000 | (n & 261930));
		}
		function mn(e, t) {
			var n = (e.entangledLanes |= t);
			for (e = e.entanglements; n; ) {
				var r = 31 - Tt(n),
					i = 1 << r;
				(i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
			}
		}
		function hn(e, t) {
			var n = t & -t;
			return ((n = n & 42 ? 1 : gn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function gn(e) {
			switch (e) {
				case 2:
					e = 1;
					break;
				case 8:
					e = 4;
					break;
				case 32:
					e = 16;
					break;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					e = 128;
					break;
				case 268435456:
					e = 0x8000000;
					break;
				default:
					e = 0;
			}
			return e;
		}
		function _n(e) {
			return (
				(e &= -e), 2 < e ? (8 < e ? (e & 0x7ffffff ? 32 : 268435456) : 8) : 2
			);
		}
		function vn() {
			var e = F.p;
			return e === 0 ? ((e = window.event) === void 0 ? 32 : d5(e.type)) : e;
		}
		function yn(e, t) {
			var n = F.p;
			try {
				return ((F.p = e), t());
			} finally {
				F.p = n;
			}
		}
		var bn = Math.random().toString(36).slice(2),
			xn = "__reactFiber$" + bn,
			Sn = "__reactProps$" + bn,
			Cn = "__reactContainer$" + bn,
			wn = "__reactEvents$" + bn,
			Tn = "__reactListeners$" + bn,
			En = "__reactHandles$" + bn,
			er = "__reactResources$" + bn,
			tr = "__reactMarker$" + bn,
			nr = "__reactLoad$" + bn;
		function rr(e) {
			delete e[xn], delete e[Sn], delete e[Tn], delete e[En];
		}
		function ir(e) {
			var t;
			if ((t = e[xn])) return t;
			for (var n = e.parentNode; n; ) {
				if ((t = n[Cn] || n[xn])) {
					if (
						((n = t.alternate),
						t.child !== null || (n !== null && n.child !== null))
					)
						for (e = m8(e); e !== null; ) {
							if ((n = e[xn])) return n;
							e = m8(e);
						}
					return t;
				}
				(e = n), (n = e.parentNode);
			}
			return null;
		}
		function ar(e) {
			if ((e = e[xn] || e[Cn])) {
				var t = e.tag;
				if (
					t === 5 ||
					t === 6 ||
					t === 13 ||
					t === 31 ||
					t === 26 ||
					t === 27 ||
					t === 3
				)
					return e;
			}
			return null;
		}
		function or(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error(i(33));
		}
		function sr(e) {
			var t = e[er];
			return (t ||= e[er] =
				{ hoistableStyles: new Map(), hoistableScripts: new Map() });
		}
		function cr(e) {
			e[tr] = !0;
		}
		function lr(e) {
			e[nr] = void 0;
		}
		var ur = new Set(),
			dr = {};
		function fr(e, t) {
			pr(e, t), pr(e + "Capture", t);
		}
		function pr(e, t) {
			for (dr[e] = t, e = 0; e < t.length; e++) ur.add(t[e]);
		}
		var mr =
				/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
			hr = {},
			gr = {},
			L = !1;
		function _r() {
			var e = L;
			return ((L = !1), e);
		}
		function vr(e, t, n) {
			if (
				ct.call(gr, t) ||
				(!ct.call(hr, t) && (mr.test(t) ? (gr[t] = !0) : ((hr[t] = !0), 0)))
			) {
				if (n === null) e.removeAttribute(t);
				else {
					switch (typeof n) {
						case "undefined":
						case "function":
						case "symbol":
							e.removeAttribute(t);
							return;
						case "boolean":
							var r = t.toLowerCase().slice(0, 5);
							if (r !== "data-" && r !== "aria-") {
								e.removeAttribute(t);
								return;
							}
					}
					e.setAttribute(t, n);
				}
			}
		}
		function yr(e, t, n) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(t);
						return;
				}
				e.setAttribute(t, n);
			}
		}
		function br(e, t, n, r) {
			if (r === null) e.removeAttribute(n);
			else {
				switch (typeof r) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(n);
						return;
				}
				e.setAttributeNS(t, n, r);
			}
		}
		function xr(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined":
				case "object":
					return e;
				default:
					return "";
			}
		}
		function Sr(e) {
			var t = e.type;
			return (
				(e = e.nodeName) &&
				e.toLowerCase() === "input" &&
				(t === "checkbox" || t === "radio")
			);
		}
		function Cr(e) {
			if (!e._valueTracker) {
				var t = Sr(e) ? "checked" : "value";
				e._valueTracker = ((e, t, n) => {
					var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
					if (
						!Object.hasOwn(e, t) &&
						r !== void 0 &&
						typeof r.get == "function" &&
						typeof r.set == "function"
					) {
						var i = r.get,
							a = r.set;
						return (
							Object.defineProperty(e, t, {
								configurable: !0,
								get: function () {
									return i.call(this);
								},
								set: function (e) {
									(n = "" + e), a.call(this, e);
								},
							}),
							Object.defineProperty(e, t, { enumerable: r.enumerable }),
							{
								getValue: () => n,
								setValue: (e) => {
									n = "" + e;
								},
								stopTracking: () => {
									(e._valueTracker = null), delete e[t];
								},
							}
						);
					}
				})(e, t, "" + e[t]);
			}
		}
		function wr(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(),
				r = "";
			return (
				e && (r = Sr(e) ? (e.checked ? "true" : "false") : e.value),
				(e = r) !== n && (t.setValue(e), !0)
			);
		}
		var Tr = /[\n"\\]/g;
		function Er(e) {
			return e.replace(Tr, (e) => "\\" + e.charCodeAt(0).toString(16) + " ");
		}
		function ei(e, t, n, r, i, a, o, s) {
			(e.name = ""),
				o != null &&
				typeof o != "function" &&
				typeof o != "symbol" &&
				typeof o != "boolean"
					? (e.type = o)
					: e.removeAttribute("type"),
				t == null
					? (o !== "submit" && o !== "reset") || e.removeAttribute("value")
					: o === "number"
						? ((t === 0 && e.value === "") || e.value != t) &&
							(e.value = "" + xr(t))
						: e.value !== "" + xr(t) && (e.value = "" + xr(t)),
				t == null
					? n == null
						? r != null && e.removeAttribute("value")
						: ni(e, xr(n))
					: o === "number" && e.value == t
						? ni(e, xr(e.value))
						: ni(e, xr(t)),
				i == null && a != null && (e.defaultChecked = !!a),
				i != null &&
					(e.checked = i && typeof i != "function" && typeof i != "symbol"),
				s != null &&
				typeof s != "function" &&
				typeof s != "symbol" &&
				typeof s != "boolean"
					? (e.name = "" + xr(s))
					: e.removeAttribute("name");
		}
		function ti(e, t, n, r, i, a, o, s) {
			if (
				(a != null &&
					typeof a != "function" &&
					typeof a != "symbol" &&
					typeof a != "boolean" &&
					(e.type = a),
				t != null || n != null)
			) {
				if (!((a !== "submit" && a !== "reset") || t != null)) {
					Cr(e);
					return;
				}
				(n = n == null ? "" : "" + xr(n)),
					(t = t == null ? n : "" + xr(t)),
					s || t === e.value || (e.value = t),
					(e.defaultValue = t);
			}
			(r ??= i),
				(r = typeof r != "function" && typeof r != "symbol" && !!r),
				(e.checked = s ? e.checked : !!r),
				(e.defaultChecked = !!r),
				o != null &&
					typeof o != "function" &&
					typeof o != "symbol" &&
					typeof o != "boolean" &&
					(e.name = o),
				Cr(e);
		}
		function ni(e, t) {
			e.defaultValue !== "" + t && (e.defaultValue = "" + t);
		}
		function ri(e, t, n, r) {
			if (((e = e.options), t)) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++)
					(i = Object.hasOwn(t, "$" + e[n].value)),
						e[n].selected !== i && (e[n].selected = i),
						i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + xr(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						(e[i].selected = !0), r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function ii(e, t, n) {
			t != null && ((t = "" + xr(t)) !== e.value && (e.value = t), n == null)
				? e.defaultValue !== t && (e.defaultValue = t)
				: (e.defaultValue = n == null ? "" : "" + xr(n));
		}
		function ai(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error(i(92));
					if (me(r)) {
						if (1 < r.length) throw Error(i(93));
						r = r[0];
					}
					n = r;
				}
				t = n ??= "";
			}
			(n = xr(t)),
				(e.defaultValue = n),
				(r = e.textContent) === n && r !== "" && r !== null && (e.value = r),
				Cr(e);
		}
		function oi(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		var si = new Set(
			"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
				" ",
			),
		);
		function ci(e, t, n) {
			var r = t.indexOf("--") === 0;
			n == null || typeof n == "boolean" || n === ""
				? r
					? e.setProperty(t, "")
					: t === "float"
						? (e.cssFloat = "")
						: (e[t] = "")
				: r
					? e.setProperty(t, n)
					: typeof n != "number" || n === 0 || si.has(t)
						? t === "float"
							? (e.cssFloat = n)
							: (e[t] = ("" + n).trim())
						: (e[t] = n + "px");
		}
		function li(e, t, n) {
			if (t != null && typeof t != "object") throw Error(i(62));
			if (((e = e.style), n != null)) {
				for (var r in n)
					!Object.hasOwn(n, r) ||
						(t != null && Object.hasOwn(t, r)) ||
						(r.indexOf("--") === 0
							? e.setProperty(r, "")
							: r === "float"
								? (e.cssFloat = "")
								: (e[r] = ""),
						(L = !0));
				for (var a in t)
					(r = t[a]),
						Object.hasOwn(t, a) && n[a] !== r && (ci(e, a, r), (L = !0));
			} else for (var o in t) Object.hasOwn(t, o) && ci(e, o, t[o]);
		}
		function ui(e) {
			if (e.indexOf("-") === -1) return !1;
			switch (e) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph":
					return !1;
				default:
					return !0;
			}
		}
		var di = new Map([
				["acceptCharset", "accept-charset"],
				["htmlFor", "for"],
				["httpEquiv", "http-equiv"],
				["crossOrigin", "crossorigin"],
				["accentHeight", "accent-height"],
				["alignmentBaseline", "alignment-baseline"],
				["arabicForm", "arabic-form"],
				["baselineShift", "baseline-shift"],
				["capHeight", "cap-height"],
				["clipPath", "clip-path"],
				["clipRule", "clip-rule"],
				["colorInterpolation", "color-interpolation"],
				["colorInterpolationFilters", "color-interpolation-filters"],
				["colorProfile", "color-profile"],
				["colorRendering", "color-rendering"],
				["dominantBaseline", "dominant-baseline"],
				["enableBackground", "enable-background"],
				["fillOpacity", "fill-opacity"],
				["fillRule", "fill-rule"],
				["floodColor", "flood-color"],
				["floodOpacity", "flood-opacity"],
				["fontFamily", "font-family"],
				["fontSize", "font-size"],
				["fontSizeAdjust", "font-size-adjust"],
				["fontStretch", "font-stretch"],
				["fontStyle", "font-style"],
				["fontVariant", "font-variant"],
				["fontWeight", "font-weight"],
				["glyphName", "glyph-name"],
				["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
				["glyphOrientationVertical", "glyph-orientation-vertical"],
				["horizAdvX", "horiz-adv-x"],
				["horizOriginX", "horiz-origin-x"],
				["imageRendering", "image-rendering"],
				["letterSpacing", "letter-spacing"],
				["lightingColor", "lighting-color"],
				["markerEnd", "marker-end"],
				["markerMid", "marker-mid"],
				["markerStart", "marker-start"],
				["maskType", "mask-type"],
				["overlinePosition", "overline-position"],
				["overlineThickness", "overline-thickness"],
				["paintOrder", "paint-order"],
				["panose-1", "panose-1"],
				["pointerEvents", "pointer-events"],
				["renderingIntent", "rendering-intent"],
				["shapeRendering", "shape-rendering"],
				["stopColor", "stop-color"],
				["stopOpacity", "stop-opacity"],
				["strikethroughPosition", "strikethrough-position"],
				["strikethroughThickness", "strikethrough-thickness"],
				["strokeDasharray", "stroke-dasharray"],
				["strokeDashoffset", "stroke-dashoffset"],
				["strokeLinecap", "stroke-linecap"],
				["strokeLinejoin", "stroke-linejoin"],
				["strokeMiterlimit", "stroke-miterlimit"],
				["strokeOpacity", "stroke-opacity"],
				["strokeWidth", "stroke-width"],
				["textAnchor", "text-anchor"],
				["textDecoration", "text-decoration"],
				["textRendering", "text-rendering"],
				["transformOrigin", "transform-origin"],
				["underlinePosition", "underline-position"],
				["underlineThickness", "underline-thickness"],
				["unicodeBidi", "unicode-bidi"],
				["unicodeRange", "unicode-range"],
				["unitsPerEm", "units-per-em"],
				["vAlphabetic", "v-alphabetic"],
				["vHanging", "v-hanging"],
				["vIdeographic", "v-ideographic"],
				["vMathematical", "v-mathematical"],
				["vectorEffect", "vector-effect"],
				["vertAdvY", "vert-adv-y"],
				["vertOriginX", "vert-origin-x"],
				["vertOriginY", "vert-origin-y"],
				["wordSpacing", "word-spacing"],
				["writingMode", "writing-mode"],
				["xmlnsXlink", "xmlns:xlink"],
				["xHeight", "x-height"],
			]),
			fi =
				/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
		function pi(e) {
			return fi.test("" + e)
				? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
				: e;
		}
		function mi() {}
		var hi = null;
		function gi(e) {
			return (
				(e = e.target || e.srcElement || window).correspondingUseElement &&
					(e = e.correspondingUseElement),
				e.nodeType === 3 ? e.parentNode : e
			);
		}
		var _i = null,
			vi = null;
		function yi(e) {
			var t = ar(e);
			if (t && (e = t.stateNode)) {
				var n = e[Sn] || null;
				switch (((e = t.stateNode), t.type)) {
					case "input":
						if (
							(ei(
								e,
								n.value,
								n.defaultValue,
								n.defaultValue,
								n.checked,
								n.defaultChecked,
								n.type,
								n.name,
							),
							(t = n.name),
							n.type === "radio" && t != null)
						) {
							for (n = e; n.parentNode; ) n = n.parentNode;
							for (
								n = n.querySelectorAll(
									`input[name="` + Er("" + t) + `"][type="radio"]`,
								),
									t = 0;
								t < n.length;
								t++
							) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var a = r[Sn] || null;
									if (!a) throw Error(i(90));
									ei(
										r,
										a.value,
										a.defaultValue,
										a.defaultValue,
										a.checked,
										a.defaultChecked,
										a.type,
										a.name,
									);
								}
							}
							for (t = 0; t < n.length; t++)
								(r = n[t]).form === e.form && wr(r);
						}
						break;
					case "textarea":
						ii(e, n.value, n.defaultValue);
						break;
					case "select":
						(t = n.value) != null && ri(e, !!n.multiple, t, !1);
				}
			}
		}
		var bi = !1;
		function xi(e, t, n) {
			if (bi) return e(t, n);
			bi = !0;
			try {
				return e(t);
			} finally {
				if (
					((bi = !1),
					(_i !== null || vi !== null) &&
						(w2(), _i && ((t = _i), (e = vi), (vi = _i = null), yi(t), e)))
				)
					for (t = 0; t < e.length; t++) yi(e[t]);
			}
		}
		function Si(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Sn] || null;
			if (r === null) return null;
			switch (((n = r[t]), t)) {
				case "onClick":
				case "onClickCapture":
				case "onDoubleClick":
				case "onDoubleClickCapture":
				case "onMouseDown":
				case "onMouseDownCapture":
				case "onMouseMove":
				case "onMouseMoveCapture":
				case "onMouseUp":
				case "onMouseUpCapture":
				case "onMouseEnter":
					(r = !r.disabled) ||
						((e = e.type),
						(r =
							e !== "button" &&
							e !== "input" &&
							e !== "select" &&
							e !== "textarea")),
						(e = !r);
					break;
				default:
					e = !1;
			}
			if (e) return null;
			if (n && typeof n != "function") throw Error(i(231, t, typeof n));
			return n;
		}
		var Ci =
				typeof window < "u" &&
				window.document !== void 0 &&
				window.document.createElement !== void 0,
			wi = !1;
		if (Ci)
			try {
				var Ti = {};
				Object.defineProperty(Ti, "passive", {
					get: () => {
						wi = !0;
					},
				}),
					window.addEventListener("test", Ti, Ti),
					window.removeEventListener("test", Ti, Ti);
			} catch {
				wi = !1;
			}
		var Ei = null,
			ea = null,
			ta = null;
		function na() {
			if (ta) return ta;
			var e,
				t = ea,
				n = t.length,
				r,
				i = "value" in Ei ? Ei.value : Ei.textContent,
				a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return (ta = i.slice(e, 1 < r ? 1 - r : void 0));
		}
		function ra(e) {
			var t = e.keyCode;
			return (
				"charCode" in e
					? (e = e.charCode) === 0 && t === 13 && (e = 13)
					: (e = t),
				e === 10 && (e = 13),
				32 <= e || e === 13 ? e : 0
			);
		}
		function ia() {
			return !0;
		}
		function aa() {
			return !1;
		}
		function oa(e) {
			function t(t, n, r, i, a) {
				for (var o in ((this._reactName = t),
				(this._targetInst = r),
				(this.type = n),
				(this.nativeEvent = i),
				(this.target = a),
				(this.currentTarget = null),
				e))
					Object.hasOwn(e, o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
				return (
					(this.isDefaultPrevented = (
						i.defaultPrevented == null
							? !1 === i.returnValue
							: i.defaultPrevented
					)
						? ia
						: aa),
					(this.isPropagationStopped = aa),
					this
				);
			}
			return (
				T(t.prototype, {
					preventDefault: function () {
						this.defaultPrevented = !0;
						var e = this.nativeEvent;
						e &&
							(e.preventDefault
								? e.preventDefault()
								: typeof e.returnValue != "unknown" && (e.returnValue = !1),
							(this.isDefaultPrevented = ia));
					},
					stopPropagation: function () {
						var e = this.nativeEvent;
						e &&
							(e.stopPropagation
								? e.stopPropagation()
								: typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
							(this.isPropagationStopped = ia));
					},
					persist: () => {},
					isPersistent: ia,
				}),
				t
			);
		}
		var sa = {
				eventPhase: 0,
				bubbles: 0,
				cancelable: 0,
				timeStamp: (e) => e.timeStamp || Date.now(),
				defaultPrevented: 0,
				isTrusted: 0,
			},
			ca = oa(sa),
			la = T({}, sa, { view: 0, detail: 0 }),
			ua = oa(la),
			da,
			fa,
			pa,
			ma = T({}, la, {
				screenX: 0,
				screenY: 0,
				clientX: 0,
				clientY: 0,
				pageX: 0,
				pageY: 0,
				ctrlKey: 0,
				shiftKey: 0,
				altKey: 0,
				metaKey: 0,
				getModifierState: Ta,
				button: 0,
				buttons: 0,
				relatedTarget: (e) =>
					e.relatedTarget === void 0
						? e.fromElement === e.srcElement
							? e.toElement
							: e.fromElement
						: e.relatedTarget,
				movementX: (e) =>
					"movementX" in e
						? e.movementX
						: (e !== pa &&
								(pa && e.type === "mousemove"
									? ((da = e.screenX - pa.screenX),
										(fa = e.screenY - pa.screenY))
									: (fa = da = 0),
								(pa = e)),
							da),
				movementY: (e) => ("movementY" in e ? e.movementY : fa),
			}),
			ha = oa(ma),
			ga = oa(T({}, ma, { dataTransfer: 0 })),
			_a = oa(T({}, la, { relatedTarget: 0 })),
			va = oa(
				T({}, sa, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
			),
			ya = oa(
				T({}, sa, {
					clipboardData: (e) =>
						"clipboardData" in e ? e.clipboardData : window.clipboardData,
				}),
			),
			ba = oa(T({}, sa, { data: 0 })),
			xa = {
				Esc: "Escape",
				Spacebar: " ",
				Left: "ArrowLeft",
				Up: "ArrowUp",
				Right: "ArrowRight",
				Down: "ArrowDown",
				Del: "Delete",
				Win: "OS",
				Menu: "ContextMenu",
				Apps: "ContextMenu",
				Scroll: "ScrollLock",
				MozPrintableKey: "Unidentified",
			},
			Sa = {
				8: "Backspace",
				9: "Tab",
				12: "Clear",
				13: "Enter",
				16: "Shift",
				17: "Control",
				18: "Alt",
				19: "Pause",
				20: "CapsLock",
				27: "Escape",
				32: " ",
				33: "PageUp",
				34: "PageDown",
				35: "End",
				36: "Home",
				37: "ArrowLeft",
				38: "ArrowUp",
				39: "ArrowRight",
				40: "ArrowDown",
				45: "Insert",
				46: "Delete",
				112: "F1",
				113: "F2",
				114: "F3",
				115: "F4",
				116: "F5",
				117: "F6",
				118: "F7",
				119: "F8",
				120: "F9",
				121: "F10",
				122: "F11",
				123: "F12",
				144: "NumLock",
				145: "ScrollLock",
				224: "Meta",
			},
			Ca = {
				Alt: "altKey",
				Control: "ctrlKey",
				Meta: "metaKey",
				Shift: "shiftKey",
			};
		function wa(e) {
			var t = this.nativeEvent;
			return t.getModifierState
				? t.getModifierState(e)
				: (e = Ca[e])
					? !!t[e]
					: !1;
		}
		function Ta() {
			return wa;
		}
		var Ea = oa(
				T({}, la, {
					key: (e) => {
						if (e.key) {
							var t = xa[e.key] || e.key;
							if (t !== "Unidentified") return t;
						}
						return e.type === "keypress"
							? (e = ra(e)) === 13
								? "Enter"
								: String.fromCharCode(e)
							: e.type === "keydown" || e.type === "keyup"
								? Sa[e.keyCode] || "Unidentified"
								: "";
					},
					code: 0,
					location: 0,
					ctrlKey: 0,
					shiftKey: 0,
					altKey: 0,
					metaKey: 0,
					repeat: 0,
					locale: 0,
					getModifierState: Ta,
					charCode: (e) => (e.type === "keypress" ? ra(e) : 0),
					keyCode: (e) =>
						e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0,
					which: (e) =>
						e.type === "keypress"
							? ra(e)
							: e.type === "keydown" || e.type === "keyup"
								? e.keyCode
								: 0,
				}),
			),
			eo = oa(
				T({}, ma, {
					pointerId: 0,
					width: 0,
					height: 0,
					pressure: 0,
					tangentialPressure: 0,
					tiltX: 0,
					tiltY: 0,
					twist: 0,
					pointerType: 0,
					isPrimary: 0,
				}),
			),
			to = oa(T({}, sa, { submitter: 0 })),
			no = oa(
				T({}, la, {
					touches: 0,
					targetTouches: 0,
					changedTouches: 0,
					altKey: 0,
					metaKey: 0,
					ctrlKey: 0,
					shiftKey: 0,
					getModifierState: Ta,
				}),
			),
			ro = oa(T({}, sa, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
			io = oa(
				T({}, ma, {
					deltaX: (e) =>
						"deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0,
					deltaY: (e) =>
						"deltaY" in e
							? e.deltaY
							: "wheelDeltaY" in e
								? -e.wheelDeltaY
								: "wheelDelta" in e
									? -e.wheelDelta
									: 0,
					deltaZ: 0,
					deltaMode: 0,
				}),
			),
			ao = oa(T({}, sa, { newState: 0, oldState: 0, source: 0 })),
			oo = [9, 13, 27, 32],
			so = Ci && "CompositionEvent" in window,
			co = null;
		Ci && "documentMode" in document && (co = document.documentMode);
		var lo = Ci && "TextEvent" in window && !co,
			uo = Ci && (!so || (co && 8 < co && 11 >= co)),
			fo = " ",
			po = !1;
		function mo(e, t) {
			switch (e) {
				case "keyup":
					return oo.indexOf(t.keyCode) !== -1;
				case "keydown":
					return t.keyCode !== 229;
				case "keypress":
				case "mousedown":
				case "focusout":
					return !0;
				default:
					return !1;
			}
		}
		function ho(e) {
			return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
		}
		var go = !1,
			_o = {
				color: !0,
				date: !0,
				datetime: !0,
				"datetime-local": !0,
				email: !0,
				month: !0,
				number: !0,
				password: !0,
				range: !0,
				search: !0,
				tel: !0,
				text: !0,
				time: !0,
				url: !0,
				week: !0,
			};
		function vo(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!_o[e.type] : t === "textarea";
		}
		function yo(e, t, n, r) {
			_i ? (vi ? vi.push(r) : (vi = [r])) : (_i = r),
				(t = e6(t, "onChange")),
				0 < t.length &&
					((n = new ca("onChange", "change", null, n, r)),
					e.push({ event: n, listeners: t }));
		}
		var bo = null,
			xo = null;
		function So(e) {
			b3(e, 0);
		}
		function Co(e) {
			if (wr(or(e))) return e;
		}
		function wo(e, t) {
			if (e === "change") return t;
		}
		var To = !1;
		if (Ci) {
			var Eo;
			if (Ci) {
				var es = "oninput" in document;
				if (!es) {
					var ts = document.createElement("div");
					ts.setAttribute("oninput", "return;"),
						(es = typeof ts.oninput == "function");
				}
				Eo = es;
			} else Eo = !1;
			To = Eo && (!document.documentMode || 9 < document.documentMode);
		}
		function ns() {
			bo && (bo.detachEvent("onpropertychange", rs), (xo = bo = null));
		}
		function rs(e) {
			if (e.propertyName === "value" && Co(xo)) {
				var t = [];
				yo(t, xo, e, gi(e)), xi(So, t);
			}
		}
		function is(e, t, n) {
			e === "focusin"
				? (ns(), (bo = t), (xo = n), bo.attachEvent("onpropertychange", rs))
				: e === "focusout" && ns();
		}
		function as(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown")
				return Co(xo);
		}
		function os(e, t) {
			if (e === "click") return Co(t);
		}
		function ss(e, t) {
			if (e === "input" || e === "change") return Co(t);
		}
		var cs =
			typeof Object.is == "function"
				? Object.is
				: (e, t) =>
						(e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
		function ls(e, t) {
			if (cs(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e),
				r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!ct.call(t, i) || !cs(e[i], t[i])) return !1;
			}
			return !0;
		}
		function us(e) {
			if ((e ||= typeof document < "u" ? document : void 0) === void 0)
				return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function ds(e) {
			for (; e && e.firstChild; ) e = e.firstChild;
			return e;
		}
		function fs(e, t) {
			var n = ds(e);
			e = 0;
			for (var r; n; ) {
				if (n.nodeType === 3) {
					if (((r = e + n.textContent.length), e <= t && r >= t))
						return { node: n, offset: t - e };
					e = r;
				}
				e: {
					for (; n; ) {
						if (n.nextSibling) {
							n = n.nextSibling;
							break e;
						}
						n = n.parentNode;
					}
					n = void 0;
				}
				n = ds(n);
			}
		}
		function ps(e, t) {
			return e && t
				? e === t
					? !0
					: e && e.nodeType === 3
						? !1
						: t && t.nodeType === 3
							? ps(e, t.parentNode)
							: "contains" in e
								? e.contains(t)
								: e.compareDocumentPosition
									? !!(e.compareDocumentPosition(t) & 16)
									: !1
				: !1;
		}
		function ms(e) {
			e =
				e != null &&
				e.ownerDocument != null &&
				e.ownerDocument.defaultView != null
					? e.ownerDocument.defaultView
					: window;
			for (var t = us(e.document); t instanceof e.HTMLIFrameElement; ) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = us(e.document);
			}
			return t;
		}
		function hs(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return (
				t &&
				((t === "input" &&
					(e.type === "text" ||
						e.type === "search" ||
						e.type === "tel" ||
						e.type === "url" ||
						e.type === "password")) ||
					t === "textarea" ||
					e.contentEditable === "true")
			);
		}
		var gs = Ci && "documentMode" in document && 11 >= document.documentMode,
			_s = null,
			vs = null,
			ys = null,
			bs = !1;
		function xs(e, t, n) {
			var r =
				n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			bs ||
				_s == null ||
				_s !== us(r) ||
				((r = _s),
				"selectionStart" in r && hs(r)
					? (r = { start: r.selectionStart, end: r.selectionEnd })
					: ((r = (
							(r.ownerDocument && r.ownerDocument.defaultView) ||
							window
						).getSelection()),
						(r = {
							anchorNode: r.anchorNode,
							anchorOffset: r.anchorOffset,
							focusNode: r.focusNode,
							focusOffset: r.focusOffset,
						})),
				(ys && ls(ys, r)) ||
					((ys = r),
					(r = e6(vs, "onSelect")),
					0 < r.length &&
						((t = new ca("onSelect", "select", null, t, n)),
						e.push({ event: t, listeners: r }),
						(t.target = _s))));
		}
		function Ss(e, t) {
			var n = {};
			return (
				(n[e.toLowerCase()] = t.toLowerCase()),
				(n["Webkit" + e] = "webkit" + t),
				(n["Moz" + e] = "moz" + t),
				n
			);
		}
		var Cs = {
				animationend: Ss("Animation", "AnimationEnd"),
				animationiteration: Ss("Animation", "AnimationIteration"),
				animationstart: Ss("Animation", "AnimationStart"),
				transitionrun: Ss("Transition", "TransitionRun"),
				transitionstart: Ss("Transition", "TransitionStart"),
				transitioncancel: Ss("Transition", "TransitionCancel"),
				transitionend: Ss("Transition", "TransitionEnd"),
			},
			ws = {},
			Ts = {};
		Ci &&
			((Ts = document.createElement("div").style),
			"AnimationEvent" in window ||
				(delete Cs.animationend.animation,
				delete Cs.animationiteration.animation,
				delete Cs.animationstart.animation),
			"TransitionEvent" in window || delete Cs.transitionend.transition);
		function Es(e) {
			if (ws[e]) return ws[e];
			if (!Cs[e]) return e;
			var t = Cs[e],
				n;
			for (n in t) if (Object.hasOwn(t, n) && n in Ts) return (ws[e] = t[n]);
			return e;
		}
		var ec = Es("animationend"),
			tc = Es("animationiteration"),
			nc = Es("animationstart"),
			rc = Es("transitionrun"),
			ic = Es("transitionstart"),
			ac = Es("transitioncancel"),
			oc = Es("transitionend"),
			sc = new Map(),
			cc =
				"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
					" ",
				);
		cc.push("scrollEnd");
		function lc(e, t) {
			sc.set(e, t), fr(t, [e]);
		}
		var uc = 0;
		function dc(e, t) {
			if (e.name != null && e.name !== "auto") return e.name;
			if (t.autoName !== null) return t.autoName;
			e = a2.identifierPrefix;
			var n = uc++;
			return ((e = "_" + e + "t_" + n.toString(32) + "_"), (t.autoName = e));
		}
		function fc(e) {
			if (e == null || typeof e == "string") return e;
			var t = null,
				n = p2;
			if (n !== null)
				for (var r = 0; r < n.length; r++) {
					var i = e[n[r]];
					if (i != null) {
						if (i === "none") return "none";
						t = t == null ? i : t + (" " + i);
					}
				}
			return t ?? e.default;
		}
		function pc(e, t) {
			return (
				(e = fc(e)),
				(t = fc(t)) == null
					? e === "auto"
						? null
						: e
					: t === "auto"
						? null
						: t
			);
		}
		var mc =
				typeof reportError == "function"
					? reportError
					: (e) => {
							if (
								typeof window == "object" &&
								typeof window.ErrorEvent == "function"
							) {
								var t = new window.ErrorEvent("error", {
									bubbles: !0,
									cancelable: !0,
									message:
										typeof e == "object" && e && typeof e.message == "string"
											? String(e.message)
											: String(e),
									error: e,
								});
								if (!window.dispatchEvent(t)) return;
							} else if (
								typeof process == "object" &&
								typeof process.emit == "function"
							) {
								process.emit("uncaughtException", e);
								return;
							}
							console.error(e);
						},
			hc = [],
			gc = 0,
			_c = 0;
		function vc() {
			for (var e = gc, t = (_c = gc = 0); t < e; ) {
				var n = hc[t];
				hc[t++] = null;
				var r = hc[t];
				hc[t++] = null;
				var i = hc[t];
				hc[t++] = null;
				var a = hc[t];
				if (((hc[t++] = null), r !== null && i !== null)) {
					var o = r.pending;
					o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
						(r.pending = i);
				}
				a !== 0 && Sc(n, i, a);
			}
		}
		function yc(e, t, n, r) {
			(hc[gc++] = e),
				(hc[gc++] = t),
				(hc[gc++] = n),
				(hc[gc++] = r),
				(_c |= r),
				(e.lanes |= r),
				(e = e.alternate) !== null && (e.lanes |= r);
		}
		function bc(e, t, n, r) {
			return (yc(e, t, n, r), Cc(e));
		}
		function xc(e, t) {
			return (yc(e, null, null, t), Cc(e));
		}
		function Sc(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null; )
				(a.childLanes |= n),
					(r = a.alternate) !== null && (r.childLanes |= n),
					a.tag === 22 &&
						((e = a.stateNode) === null || e._visibility & 1 || (i = !0)),
					(e = a),
					(a = a.return);
			return e.tag === 3
				? ((a = e.stateNode),
					i &&
						t !== null &&
						((i = 31 - Tt(n)),
						(e = a.hiddenUpdates),
						(r = e[i]) === null ? (e[i] = [t]) : r.push(t),
						(t.lane = n | 536870912)),
					a)
				: null;
		}
		function Cc(e) {
			if (50 < m2) throw ((m2 = 0), (h2 = null), Error(i(185)));
			for (var t = e.return; t !== null; ) (e = t), (t = e.return);
			return e.tag === 3 ? e.stateNode : null;
		}
		var wc = {};
		function Tc(e, t, n, r) {
			(this.tag = e),
				(this.key = n),
				(this.sibling =
					this.child =
					this.return =
					this.stateNode =
					this.type =
					this.elementType =
						null),
				(this.index = 0),
				(this.refCleanup = this.ref = null),
				(this.pendingProps = t),
				(this.dependencies =
					this.memoizedState =
					this.updateQueue =
					this.memoizedProps =
						null),
				(this.mode = r),
				(this.subtreeFlags = this.flags = 0),
				(this.deletions = null),
				(this.childLanes = this.lanes = 0),
				(this.alternate = null);
		}
		function Ec(e, t, n, r) {
			return new Tc(e, t, n, r);
		}
		function el(e) {
			return !(!(e = e.prototype) || !e.isReactComponent);
		}
		function tl(e, t) {
			var n = e.alternate;
			return (
				n === null
					? ((n = Ec(e.tag, t, e.key, e.mode)),
						(n.elementType = e.elementType),
						(n.type = e.type),
						(n.stateNode = e.stateNode),
						(n.alternate = e),
						(e.alternate = n))
					: ((n.pendingProps = t),
						(n.type = e.type),
						(n.flags = 0),
						(n.subtreeFlags = 0),
						(n.deletions = null)),
				(n.flags = e.flags & 0x47f00000),
				(n.childLanes = e.childLanes),
				(n.lanes = e.lanes),
				(n.child = e.child),
				(n.memoizedProps = e.memoizedProps),
				(n.memoizedState = e.memoizedState),
				(n.updateQueue = e.updateQueue),
				(t = e.dependencies),
				(n.dependencies =
					t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
				(n.sibling = e.sibling),
				(n.index = e.index),
				(n.ref = e.ref),
				(n.refCleanup = e.refCleanup),
				n
			);
		}
		function nl(e, t) {
			e.flags &= 0x47f00002;
			var n = e.alternate;
			return (
				n === null
					? ((e.childLanes = 0),
						(e.lanes = t),
						(e.child = null),
						(e.subtreeFlags = 0),
						(e.memoizedProps = null),
						(e.memoizedState = null),
						(e.updateQueue = null),
						(e.dependencies = null),
						(e.stateNode = null))
					: ((e.childLanes = n.childLanes),
						(e.lanes = n.lanes),
						(e.child = n.child),
						(e.subtreeFlags = 0),
						(e.deletions = null),
						(e.memoizedProps = n.memoizedProps),
						(e.memoizedState = n.memoizedState),
						(e.updateQueue = n.updateQueue),
						(e.type = n.type),
						(t = n.dependencies),
						(e.dependencies =
							t === null
								? null
								: { lanes: t.lanes, firstContext: t.firstContext })),
				e
			);
		}
		function rl(e, t, n, r, a, o) {
			var s = 0;
			if (typeof (r = e) == "function") el(r) && (s = 1);
			else if (typeof r == "string")
				s = ((e, t, n) => {
					if (n === 1 || t.itemProp != null) return !1;
					switch (e) {
						case "meta":
						case "title":
							return !0;
						case "style":
							if (
								typeof t.precedence != "string" ||
								typeof t.href != "string" ||
								t.href === ""
							)
								break;
							return !0;
						case "link":
							if (
								typeof t.rel != "string" ||
								typeof t.href != "string" ||
								t.href === "" ||
								t.onLoad ||
								t.onError
							)
								break;
							return (
								t.rel !== "stylesheet" ||
								((e = t.disabled), typeof t.precedence == "string" && e == null)
							);
						case "script":
							if (
								t.async &&
								typeof t.async != "function" &&
								typeof t.async != "symbol" &&
								!t.onLoad &&
								!t.onError &&
								t.src &&
								typeof t.src == "string"
							)
								return !0;
					}
					return !1;
				})(e, n, be.current)
					? 26
					: e === "html" || e === "head" || e === "body"
						? 27
						: 5;
			else
				e: switch (r) {
					case ae:
						return (
							(e = Ec(31, n, t, a)), (e.elementType = ae), (e.lanes = o), e
						);
					case O:
						return il(n.children, a, o, t);
					case k:
						(s = 8), (a |= 24);
						break;
					case te:
						return (
							(e = Ec(12, n, t, a | 2)), (e.elementType = te), (e.lanes = o), e
						);
					case ne:
						return (
							(e = Ec(13, n, t, a)), (e.elementType = ne), (e.lanes = o), e
						);
					case N:
						return (
							(e = Ec(19, n, t, a)), (e.elementType = N), (e.lanes = o), e
						);
					case oe:
					case ce:
						return (
							(e = a | 32),
							(e = Ec(30, n, t, e)),
							(e.elementType = ce),
							(e.lanes = o),
							(e.stateNode = {
								autoName: null,
								paired: null,
								clones: null,
								ref: null,
							}),
							e
						);
					default:
						if (typeof r == "object" && r)
							switch (r.$$typeof) {
								case j:
									s = 10;
									break e;
								case A:
									s = 9;
									break e;
								case M:
									s = 11;
									break e;
								case re:
									s = 14;
									break e;
								case ie:
									(s = 16), (r = null);
									break e;
							}
						(s = 29),
							(n = Error(i(130, e === null ? "null" : typeof e, ""))),
							(r = null);
				}
			return (
				(t = Ec(s, n, t, a)),
				(t.elementType = e),
				(t.type = r),
				(t.lanes = o),
				t
			);
		}
		function il(e, t, n, r) {
			return ((e = Ec(7, e, r, t)), (e.lanes = n), e);
		}
		function al(e, t, n) {
			return ((e = Ec(6, e, null, t)), (e.lanes = n), e);
		}
		function ol(e) {
			var t = Ec(18, null, null, 0);
			return ((t.stateNode = e), t);
		}
		function sl(e, t, n) {
			return (
				(t = Ec(4, e.children === null ? [] : e.children, e.key, t)),
				(t.lanes = n),
				(t.stateNode = {
					containerInfo: e.containerInfo,
					pendingChildren: null,
					implementation: e.implementation,
				}),
				t
			);
		}
		var cl = new WeakMap();
		function ll(e, t) {
			if (typeof e == "object" && e) {
				var n = cl.get(e);
				return n === void 0
					? ((t = { value: e, source: t, stack: st(t) }), cl.set(e, t), t)
					: n;
			}
			return { value: e, source: t, stack: st(t) };
		}
		var ul = [],
			dl = 0,
			fl = null,
			pl = 0,
			R = [],
			ml = 0,
			hl = null,
			gl = 1,
			_l = "";
		function vl(e, t) {
			(ul[dl++] = pl), (ul[dl++] = fl), (fl = e), (pl = t);
		}
		function yl(e, t, n) {
			(R[ml++] = gl), (R[ml++] = _l), (R[ml++] = hl), (hl = e);
			var r = gl;
			e = _l;
			var i = 32 - Tt(r) - 1;
			(r &= ~(1 << i)), (n += 1);
			var a = 32 - Tt(t) + i;
			if (30 < a) {
				var o = i - (i % 5);
				(a = (r & ((1 << o) - 1)).toString(32)),
					(r >>= o),
					(i -= o),
					(gl = (1 << (32 - Tt(t) + i)) | (n << i) | r),
					(_l = a + e);
			} else (gl = (1 << a) | (n << i) | r), (_l = e);
		}
		function bl(e) {
			e.return !== null && (vl(e, 1), yl(e, 1, 0));
		}
		function xl(e) {
			for (; e === fl; )
				(fl = ul[--dl]), (ul[dl] = null), (pl = ul[--dl]), (ul[dl] = null);
			for (; e === hl; )
				(hl = R[--ml]),
					(R[ml] = null),
					(_l = R[--ml]),
					(R[ml] = null),
					(gl = R[--ml]),
					(R[ml] = null);
		}
		function Sl(e, t) {
			(R[ml++] = gl),
				(R[ml++] = _l),
				(R[ml++] = hl),
				(gl = t.id),
				(_l = t.overflow),
				(hl = e);
		}
		var Cl = null,
			wl = null,
			z = !1,
			Tl = null,
			El = !1,
			eu = Error(i(519));
		function tu(e) {
			throw (
				su(
					ll(
						Error(
							i(
								418,
								1 < arguments.length && arguments[1] !== void 0 && arguments[1]
									? "text"
									: "HTML",
								"",
							),
						),
						e,
					),
				),
				eu
			);
		}
		function nu(e) {
			var t = e.stateNode,
				n = e.type,
				r = e.memoizedProps;
			switch (((t[xn] = e), (t[Sn] = r), n)) {
				case "dialog":
					$("cancel", t), $("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					$("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < v3.length; n++) $(v3[n], t);
					break;
				case "source":
					$("error", t);
					break;
				case "img":
				case "image":
				case "link":
					$("error", t), $("load", t);
					break;
				case "details":
					$("toggle", t);
					break;
				case "input":
					$("invalid", t),
						ti(
							t,
							r.value,
							r.defaultValue,
							r.checked,
							r.defaultChecked,
							r.type,
							r.name,
							!0,
						);
					break;
				case "select":
					$("invalid", t);
					break;
				case "textarea":
					$("invalid", t), ai(t, r.value, r.defaultValue, r.children);
			}
			(typeof (n = r.children) != "string" &&
				typeof n != "number" &&
				typeof n != "bigint") ||
			t.textContent === "" + n ||
			!0 === r.suppressHydrationWarning ||
			o6(t.textContent, n)
				? (r.popover != null && ($("beforetoggle", t), $("toggle", t)),
					r.onScroll != null && $("scroll", t),
					r.onScrollEnd != null && $("scrollend", t),
					r.onClick != null && (t.onclick = mi),
					(t = !0))
				: (t = !1),
				t || tu(e, !0);
		}
		function ru(e) {
			for (Cl = e.return; Cl; )
				switch (Cl.tag) {
					case 5:
					case 31:
					case 13:
						El = !1;
						return;
					case 27:
					case 3:
						El = !0;
						return;
					default:
						Cl = Cl.return;
				}
		}
		function iu(e) {
			if (e !== Cl) return !1;
			if (!z) return (ru(e), (z = !0), !1);
			var t = e.tag,
				n;
			if (
				((n = t !== 3 && t !== 27) &&
					((n = t === 5) &&
						((n = e.type),
						(n =
							n === "form" || n === "button" || y6(e.type, e.memoizedProps))),
					(n = !n)),
				n && wl && tu(e),
				ru(e),
				t === 13)
			) {
				if (((e = e.memoizedState), !(e = e === null ? null : e.dehydrated)))
					throw Error(i(317));
				wl = p8(e);
			} else if (t === 31) {
				if (((e = e.memoizedState), !(e = e === null ? null : e.dehydrated)))
					throw Error(i(317));
				wl = p8(e);
			} else
				t === 27
					? ((t = wl),
						eb(e.type) ? ((e = f8), (f8 = null), (wl = e)) : (wl = t))
					: (wl = Cl ? d8(e.stateNode.nextSibling) : null);
			return !0;
		}
		function au() {
			(wl = Cl = null), (z = !1);
		}
		function ou() {
			var e = Tl;
			return (
				e !== null &&
					(wy === null ? (wy = e) : wy.push.apply(wy, e), (Tl = null)),
				e
			);
		}
		function su(e) {
			Tl === null ? (Tl = [e]) : Tl.push(e);
		}
		var cu = ve(null),
			lu = null,
			uu = null;
		function du(e, t, n) {
			I(cu, t._currentValue), (t._currentValue = n);
		}
		function fu(e) {
			(e._currentValue = cu.current), ye(cu);
		}
		function pu(e, t, n) {
			for (; e !== null; ) {
				var r = e.alternate;
				if (
					((e.childLanes & t) === t
						? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
						: ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
					e === n)
				)
					break;
				e = e.return;
			}
		}
		function mu(e, t, n, r) {
			var a = e.child;
			for (a !== null && (a.return = e); a !== null; ) {
				var o = a.dependencies;
				if (o !== null) {
					var s = a.child;
					o = o.firstContext;
					e: for (; o !== null; ) {
						var c = o;
						o = a;
						for (var l = 0; l < t.length; l++)
							if (c.context === t[l]) {
								(o.lanes |= n),
									(c = o.alternate) !== null && (c.lanes |= n),
									pu(o.return, n, e),
									r || (s = null);
								break e;
							}
						o = c.next;
					}
				} else if (a.tag === 18) {
					if ((s = a.return) === null) throw Error(i(341));
					(s.lanes |= n),
						(o = s.alternate) !== null && (o.lanes |= n),
						pu(s, n, e),
						(s = null);
				} else
					a.tag === 13 &&
					a.memoizedState !== null &&
					a.memoizedState.dehydrated === null
						? ((a.lanes |= n),
							(s = a.alternate) !== null && (s.lanes |= n),
							pu(a.return, n, e),
							(s = a.child),
							(s = s === null ? null : s.sibling))
						: (s = a.child);
				if (s !== null) s.return = a;
				else
					for (s = a; s !== null; ) {
						if (s === e) {
							s = null;
							break;
						}
						if ((a = s.sibling) !== null) {
							(a.return = s.return), (s = a);
							break;
						}
						s = s.return;
					}
				a = s;
			}
		}
		function hu(e, t, n, r) {
			e = null;
			for (var a = t, o = !1; a !== null; ) {
				if (!o) {
					if (a.flags & 524288) o = !0;
					else if (a.flags & 262144) break;
				}
				if (a.tag === 10) {
					var s = a.alternate;
					if (s === null) throw Error(i(387));
					if ((s = s.memoizedProps) !== null) {
						var c = a.type;
						cs(a.pendingProps.value, s.value) ||
							(e === null ? (e = [c]) : e.push(c));
					}
				} else if (a === Ce.current) {
					if ((s = a.alternate) === null) throw Error(i(387));
					s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
						(e === null ? (e = [Cx]) : e.push(Cx));
				}
				a = a.return;
			}
			return (e !== null && mu(t, e, n, r), (t.flags |= 262144), e !== null);
		}
		function gu(e) {
			for (e = e.firstContext; e !== null; ) {
				if (!cs(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function _u(e) {
			(lu = e),
				(uu = null),
				(e = e.dependencies) !== null && (e.firstContext = null);
		}
		function vu(e) {
			return bu(lu, e);
		}
		function yu(e, t) {
			return (lu === null && _u(e), bu(e, t));
		}
		function bu(e, t) {
			var n = t._currentValue;
			if (((t = { context: t, memoizedValue: n, next: null }), uu === null)) {
				if (e === null) throw Error(i(308));
				(uu = t),
					(e.dependencies = { lanes: 0, firstContext: t }),
					(e.flags |= 524288);
			} else uu = uu.next = t;
			return n;
		}
		var xu =
				typeof AbortController < "u"
					? AbortController
					: function () {
							var e = [],
								t = (this.signal = {
									aborted: !1,
									addEventListener: (t, n) => {
										e.push(n);
									},
								});
							this.abort = () => {
								(t.aborted = !0), e.forEach((e) => e());
							};
						},
			Su = t.unstable_scheduleCallback,
			Cu = t.unstable_NormalPriority,
			wu = {
				$$typeof: j,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0,
			};
		function Tu() {
			return { controller: new xu(), data: new Map(), refCount: 0 };
		}
		function Eu(e) {
			e.refCount--,
				e.refCount === 0 &&
					Su(Cu, () => {
						e.controller.abort();
					});
		}
		function ed(e, t) {
			if (e.pendingLanes & 4194048) {
				var n = e.transitionTypes;
				for (
					n === null && (n = e.transitionTypes = []), e = 0;
					e < t.length;
					e++
				) {
					var r = t[e];
					n.indexOf(r) === -1 && n.push(r);
				}
			}
		}
		var td = null,
			nd = null,
			rd = 0,
			id = 0,
			ad = null;
		function od() {
			if (--rd === 0 && ((td = null), nd !== null)) {
				ad !== null && (ad.status = "fulfilled");
				var e = nd;
				(nd = null), (id = 0), (ad = null);
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function sd(e, t) {
			var n = [],
				r = {
					status: "pending",
					value: null,
					reason: null,
					then: (e) => {
						n.push(e);
					},
				};
			return (
				e.then(
					() => {
						(r.status = "fulfilled"), (r.value = t);
						for (var e = 0; e < n.length; e++) (0, n[e])(t);
					},
					(e) => {
						for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++)
							(0, n[e])(void 0);
					},
				),
				r
			);
		}
		var cd = P.S;
		P.S = (e, t) => {
			if (
				((e2 = pt()),
				typeof t == "object" &&
					t &&
					typeof t.then == "function" &&
					((e, t) => {
						if (nd === null) {
							var n = (nd = []);
							(rd = 0),
								(id = m3()),
								(ad = {
									status: "pending",
									value: void 0,
									then: (e) => {
										n.push(e);
									},
								});
						}
						return (rd++, t.then(od, od), t);
					})(e, t),
				td !== null)
			)
				for (var n = t3; n !== null; ) ed(n, td), (n = n.next);
			if ((n = e.types) !== null) {
				for (var r = t3; r !== null; ) ed(r, n), (r = r.next);
				if (id !== 0) {
					(r = td) === null && (r = td = []);
					for (var i = 0; i < n.length; i++) {
						var a = n[i];
						r.indexOf(a) === -1 && r.push(a);
					}
				}
			}
			cd !== null && cd(e, t);
		};
		var ld = ve(null);
		function ud() {
			var e = ld.current;
			return e === null ? J.pooledCache : e;
		}
		function dd(e, t) {
			t === null ? I(ld, ld.current) : I(ld, t.pool);
		}
		function fd() {
			var e = ud();
			return e === null ? null : { parent: wu._currentValue, pool: e };
		}
		var pd = Error(i(460)),
			md = Error(i(474)),
			hd = Error(i(542)),
			gd = { then: () => {} };
		function _d(e) {
			return (e = e.status) === "fulfilled" || e === "rejected";
		}
		function vd(e, t, n) {
			switch (
				((n = e[n]) === void 0
					? e.push(t)
					: n !== t && (t.then(mi, mi), (t = n)),
				t.status)
			) {
				case "fulfilled":
					return t.value;
				case "rejected":
					throw (
						(e = t.reason),
						Sd(e),
						e === void 0 && !("reason" in t) ? Error(i(600)) : e
					);
				default:
					if (typeof t.status == "string") t.then(mi, mi);
					else {
						if ((e = J) !== null && 100 < e.shellSuspendCounter)
							throw Error(i(482));
						(e = t),
							(e.status = "pending"),
							e.then(
								(e) => {
									if (t.status === "pending") {
										var n = t;
										(n.status = "fulfilled"), (n.value = e);
									}
								},
								(e) => {
									if (t.status === "pending") {
										var n = t;
										(n.status = "rejected"), (n.reason = e);
									}
								},
							);
					}
					switch (t.status) {
						case "fulfilled":
							return t.value;
						case "rejected":
							throw ((e = t.reason), Sd(e), e);
					}
					throw ((bd = t), pd);
			}
		}
		function yd(e) {
			try {
				return (0, e._init)(e._payload);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function"
					? ((bd = e), pd)
					: e;
			}
		}
		var bd = null;
		function xd() {
			if (bd === null) throw Error(i(459));
			var e = bd;
			return ((bd = null), e);
		}
		function Sd(e) {
			if (e === pd || e === hd) throw Error(i(483));
		}
		var Cd = null,
			wd = 0;
		function Td(e) {
			var t = wd;
			return ((wd += 1), Cd === null && (Cd = []), vd(Cd, e, t));
		}
		function Ed(e, t) {
			(t = t.props.ref), (e.ref = t === void 0 ? null : t);
		}
		function ef(e, t) {
			throw t.$$typeof === E
				? Error(i(525))
				: ((e = Object.prototype.toString.call(t)),
					Error(
						i(
							31,
							e === "[object Object]"
								? "object with keys {" + Object.keys(t).join(", ") + "}"
								: e,
						),
					));
		}
		function tf(e) {
			function t(t, n) {
				if (e) {
					var r = t.deletions;
					r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
				}
			}
			function n(n, r) {
				if (!e) return null;
				for (; r !== null; ) t(n, r), (r = r.sibling);
				return null;
			}
			function r(e) {
				for (var t = new Map(); e !== null; )
					e.key === null ? t.set(e.index, e) : t.set(e.key, e), (e = e.sibling);
				return t;
			}
			function a(e, t) {
				return ((e = tl(e, t)), (e.index = 0), (e.sibling = null), e);
			}
			function o(t, n, r) {
				return (
					(t.index = r),
					e
						? (r = t.alternate) === null
							? ((t.flags |= 0x8000002), n)
							: (r = r.index) < n
								? ((t.flags |= 2), n)
								: r
						: ((t.flags |= 1048576), n)
				);
			}
			function s(t) {
				return (e && t.alternate === null && (t.flags |= 0x8000002), t);
			}
			function c(e, t, n, r) {
				return (
					(t = t === null || t.tag !== 6 ? al(n, e.mode, r) : a(t, n)),
					(t.return = e),
					t
				);
			}
			function l(e, t, n, r) {
				var i = n.type;
				return i === O
					? ((e = d(e, t, n.props.children, r, n.key)), Ed(e, n), e)
					: ((t =
							t !== null &&
							(t.elementType === i ||
								(typeof i == "object" &&
									i &&
									i.$$typeof === ie &&
									yd(i) === t.type))
								? a(t, n.props)
								: rl(n.type, n.key, n.props, null, e.mode, r)),
						Ed(t, n),
						(t.return = e),
						t);
			}
			function u(e, t, n, r) {
				return (
					(t =
						t === null ||
						t.tag !== 4 ||
						t.stateNode.containerInfo !== n.containerInfo ||
						t.stateNode.implementation !== n.implementation
							? sl(n, e.mode, r)
							: a(t, n.children || [])),
					(t.return = e),
					t
				);
			}
			function d(e, t, n, r, i) {
				return (
					(t = t === null || t.tag !== 7 ? il(n, e.mode, r, i) : a(t, n)),
					(t.return = e),
					t
				);
			}
			function f(e, t, n) {
				if (
					(typeof t == "string" && t !== "") ||
					typeof t == "number" ||
					typeof t == "bigint"
				)
					return ((t = al("" + t, e.mode, n)), (t.return = e), t);
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case ee:
							return (
								(n = rl(t.type, t.key, t.props, null, e.mode, n)),
								Ed(n, t),
								(n.return = e),
								n
							);
						case D:
							return ((t = sl(t, e.mode, n)), (t.return = e), t);
						case ie:
							return ((t = yd(t)), f(e, t, n));
					}
					if (me(t) || de(t))
						return ((t = il(t, e.mode, n, null)), (t.return = e), t);
					if (typeof t.then == "function") return f(e, Td(t), n);
					if (t.$$typeof === j) return f(e, yu(e, t), n);
					ef(e, t);
				}
				return null;
			}
			function p(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (
					(typeof n == "string" && n !== "") ||
					typeof n == "number" ||
					typeof n == "bigint"
				)
					return i === null ? c(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case ee:
							return n.key === i ? l(e, t, n, r) : null;
						case D:
							return n.key === i ? u(e, t, n, r) : null;
						case ie:
							return ((n = yd(n)), p(e, t, n, r));
					}
					if (me(n) || de(n)) return i === null ? d(e, t, n, r, null) : null;
					if (typeof n.then == "function") return p(e, t, Td(n), r);
					if (n.$$typeof === j) return p(e, t, yu(e, n), r);
					ef(e, n);
				}
				return null;
			}
			function m(e, t, n, r, i) {
				if (
					(typeof r == "string" && r !== "") ||
					typeof r == "number" ||
					typeof r == "bigint"
				)
					return ((e = e.get(n) || null), c(t, e, "" + r, i));
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case ee:
							return (
								(e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i)
							);
						case D:
							return (
								(e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i)
							);
						case ie:
							return ((r = yd(r)), m(e, t, n, r, i));
					}
					if (me(r) || de(r))
						return ((e = e.get(n) || null), d(t, e, r, i, null));
					if (typeof r.then == "function") return m(e, t, n, Td(r), i);
					if (r.$$typeof === j) return m(e, t, n, yu(t, r), i);
					ef(t, r);
				}
				return null;
			}
			function h(c, l, u, d) {
				if (
					(typeof u == "object" &&
						u &&
						u.type === O &&
						u.key === null &&
						u.props.ref === void 0 &&
						(u = u.props.children),
					typeof u == "object" && u)
				) {
					switch (u.$$typeof) {
						case ee:
							e: {
								for (var g = u.key; l !== null; ) {
									if (l.key === g) {
										if ((g = u.type) === O) {
											if (l.tag === 7) {
												n(c, l.sibling),
													(d = a(l, u.props.children)),
													Ed(d, u),
													(d.return = c),
													(c = d);
												break e;
											}
										} else if (
											l.elementType === g ||
											(typeof g == "object" &&
												g &&
												g.$$typeof === ie &&
												yd(g) === l.type)
										) {
											n(c, l.sibling),
												(d = a(l, u.props)),
												Ed(d, u),
												(d.return = c),
												(c = d);
											break e;
										}
										n(c, l);
										break;
									}
									t(c, l), (l = l.sibling);
								}
								(d =
									u.type === O
										? il(u.props.children, c.mode, d, u.key)
										: rl(u.type, u.key, u.props, null, c.mode, d)),
									Ed(d, u),
									(d.return = c),
									(c = d);
							}
							return s(c);
						case D:
							e: {
								for (g = u.key; l !== null; ) {
									if (l.key === g) {
										if (
											l.tag === 4 &&
											l.stateNode.containerInfo === u.containerInfo &&
											l.stateNode.implementation === u.implementation
										) {
											n(c, l.sibling),
												(d = a(l, u.children || [])),
												(d.return = c),
												(c = d);
											break e;
										}
										n(c, l);
										break;
									}
									t(c, l), (l = l.sibling);
								}
								(d = sl(u, c.mode, d)), (d.return = c), (c = d);
							}
							return s(c);
						case ie:
							return ((u = yd(u)), h(c, l, u, d));
					}
					if (me(u))
						return ((i, a, s, c) => {
							for (
								var l = null, u = null, d = a, h = (a = 0), g = null;
								d !== null && h < s.length;
								h++
							) {
								d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
								var _ = p(i, d, s[h], c);
								if (_ === null) {
									d === null && (d = g);
									break;
								}
								e && d && _.alternate === null && t(i, d),
									(a = o(_, a, h)),
									u === null ? (l = _) : (u.sibling = _),
									(u = _),
									(d = g);
							}
							if (h === s.length) return (n(i, d), z && vl(i, h), l);
							if (d === null) {
								for (; h < s.length; h++)
									(d = f(i, s[h], c)) !== null &&
										((a = o(d, a, h)),
										u === null ? (l = d) : (u.sibling = d),
										(u = d));
								return (z && vl(i, h), l);
							}
							for (d = r(d); h < s.length; h++)
								(g = m(d, i, h, s[h], c)) !== null &&
									(e &&
										(_ = g.alternate) !== null &&
										d.delete(_.key === null ? h : _.key),
									(a = o(g, a, h)),
									u === null ? (l = g) : (u.sibling = g),
									(u = g));
							return (e && d.forEach((e) => t(i, e)), z && vl(i, h), l);
						})(c, l, u, d);
					if (de(u)) {
						if (typeof (g = de(u)) != "function") throw Error(i(150));
						return (
							(u = g.call(u)),
							((a, s, c, l) => {
								if (c == null) throw Error(i(151));
								for (
									var u = null,
										d = null,
										h = s,
										g = (s = 0),
										_ = null,
										v = c.next();
									h !== null && !v.done;
									g++, v = c.next()
								) {
									h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
									var y = p(a, h, v.value, l);
									if (y === null) {
										h === null && (h = _);
										break;
									}
									e && h && y.alternate === null && t(a, h),
										(s = o(y, s, g)),
										d === null ? (u = y) : (d.sibling = y),
										(d = y),
										(h = _);
								}
								if (v.done) return (n(a, h), z && vl(a, g), u);
								if (h === null) {
									for (; !v.done; g++, v = c.next())
										(v = f(a, v.value, l)) !== null &&
											((s = o(v, s, g)),
											d === null ? (u = v) : (d.sibling = v),
											(d = v));
									return (z && vl(a, g), u);
								}
								for (h = r(h); !v.done; g++, v = c.next())
									(v = m(h, a, g, v.value, l)) !== null &&
										(e &&
											(_ = v.alternate) !== null &&
											h.delete(_.key === null ? g : _.key),
										(s = o(v, s, g)),
										d === null ? (u = v) : (d.sibling = v),
										(d = v));
								return (e && h.forEach((e) => t(a, e)), z && vl(a, g), u);
							})(c, l, u, d)
						);
					}
					if (typeof u.then == "function") return h(c, l, Td(u), d);
					if (u.$$typeof === j) return h(c, l, yu(c, u), d);
					ef(c, u);
				}
				return (typeof u == "string" && u !== "") ||
					typeof u == "number" ||
					typeof u == "bigint"
					? ((u = "" + u),
						l !== null && l.tag === 6
							? (n(c, l.sibling), (d = a(l, u)))
							: (n(c, l), (d = al(u, c.mode, d))),
						(d.return = c),
						(c = d),
						s(c))
					: n(c, l);
			}
			return (e, t, n, r) => {
				try {
					wd = 0;
					var i = h(e, t, n, r);
					return ((Cd = null), i);
				} catch (t) {
					if (t === pd || t === hd) throw t;
					var a = Ec(29, t, null, e.mode);
					return ((a.lanes = r), (a.return = e), a);
				}
			};
		}
		var nf = tf(!0),
			rf = tf(!1),
			af = !1;
		function of(e) {
			e.updateQueue = {
				baseState: e.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: { pending: null, lanes: 0, hiddenCallbacks: null },
				callbacks: null,
			};
		}
		function sf(e, t) {
			(e = e.updateQueue),
				t.updateQueue === e &&
					(t.updateQueue = {
						baseState: e.baseState,
						firstBaseUpdate: e.firstBaseUpdate,
						lastBaseUpdate: e.lastBaseUpdate,
						shared: e.shared,
						callbacks: null,
					});
		}
		function cf(e) {
			return { lane: e, tag: 0, payload: null, callback: null, next: null };
		}
		function lf(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (((r = r.shared), q & 2)) {
				var i = r.pending;
				return (
					i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
					(r.pending = t),
					(t = Cc(e)),
					Sc(e, null, n),
					t
				);
			}
			return (yc(e, r, t, n), Cc(e));
		}
		function uf(e, t, n) {
			if ((t = t.updateQueue) !== null && ((t = t.shared), n & 4194048)) {
				var r = t.lanes;
				(r &= e.pendingLanes), (n |= r), (t.lanes = n), mn(e, n);
			}
		}
		function df(e, t) {
			var n = e.updateQueue,
				r = e.alternate;
			if (r !== null && ((r = r.updateQueue), n === r)) {
				var i = null,
					a = null;
				if ((n = n.firstBaseUpdate) !== null) {
					do {
						var o = {
							lane: n.lane,
							tag: n.tag,
							payload: n.payload,
							callback: null,
							next: null,
						};
						a === null ? (i = a = o) : (a = a.next = o), (n = n.next);
					} while (n !== null);
					a === null ? (i = a = t) : (a = a.next = t);
				} else i = a = t;
				(n = {
					baseState: r.baseState,
					firstBaseUpdate: i,
					lastBaseUpdate: a,
					shared: r.shared,
					callbacks: r.callbacks,
				}),
					(e.updateQueue = n);
			} else
				(e = n.lastBaseUpdate) === null
					? (n.firstBaseUpdate = t)
					: (e.next = t),
					(n.lastBaseUpdate = t);
		}
		var ff = !1;
		function pf() {
			if (ff) {
				var e = ad;
				if (e !== null) throw e;
			}
		}
		function mf(e, t, n, r) {
			ff = !1;
			var i = e.updateQueue;
			af = !1;
			var a = i.firstBaseUpdate,
				o = i.lastBaseUpdate,
				s = i.shared.pending;
			if (s !== null) {
				i.shared.pending = null;
				var c = s,
					l = c.next;
				(c.next = null), o === null ? (a = l) : (o.next = l), (o = c);
				var u = e.alternate;
				u !== null &&
					((u = u.updateQueue),
					(s = u.lastBaseUpdate) !== o &&
						(s === null ? (u.firstBaseUpdate = l) : (s.next = l),
						(u.lastBaseUpdate = c)));
			}
			if (a !== null) {
				var d = i.baseState;
				(o = 0), (u = l = c = null), (s = a);
				do {
					var f = s.lane & -536870913,
						p = f !== s.lane;
					if (p ? (X & f) === f : (r & f) === f) {
						f !== 0 && f === id && (ff = !0),
							u !== null &&
								(u = u.next =
									{
										lane: 0,
										tag: s.tag,
										payload: s.payload,
										callback: null,
										next: null,
									});
						e: {
							var m = e,
								h = s;
							f = t;
							var g = n;
							switch (h.tag) {
								case 1:
									if (typeof (m = h.payload) == "function") {
										d = m.call(g, d, f);
										break e;
									}
									d = m;
									break e;
								case 3:
									m.flags = (m.flags & -65537) | 128;
								case 0:
									if (
										((m = h.payload),
										(f = typeof m == "function" ? m.call(g, d, f) : m) == null)
									)
										break e;
									d = T({}, d, f);
									break e;
								case 2:
									af = !0;
							}
						}
						(f = s.callback) !== null &&
							((e.flags |= 64),
							p && (e.flags |= 8192),
							(p = i.callbacks) === null ? (i.callbacks = [f]) : p.push(f));
					} else
						(p = {
							lane: f,
							tag: s.tag,
							payload: s.payload,
							callback: s.callback,
							next: null,
						}),
							u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
							(o |= f);
					if ((s = s.next) === null) {
						if ((s = i.shared.pending) === null) break;
						(p = s),
							(s = p.next),
							(p.next = null),
							(i.lastBaseUpdate = p),
							(i.shared.pending = null);
					}
				} while (1);
				u === null && (c = d),
					(i.baseState = c),
					(i.firstBaseUpdate = l),
					(i.lastBaseUpdate = u),
					a === null && (i.shared.lanes = 0),
					(vy |= o),
					(e.lanes = o),
					(e.memoizedState = d);
			}
		}
		function hf(e, t) {
			if (typeof e != "function") throw Error(i(191, e));
			e.call(t);
		}
		function B(e, t) {
			var n = e.callbacks;
			if (n !== null)
				for (e.callbacks = null, e = 0; e < n.length; e++) hf(n[e], t);
		}
		var gf = ve(null),
			_f = ve(0);
		function vf(e, t) {
			(e = gy), I(_f, e), I(gf, t), (gy = e | t.baseLanes);
		}
		function yf() {
			I(_f, gy), I(gf, gf.current);
		}
		function bf() {
			(gy = _f.current), ye(gf), ye(_f);
		}
		var V = ve(null),
			xf = null;
		function Sf(e) {
			var t = e.alternate;
			I(ep, ep.current & 1),
				I(V, e),
				xf === null &&
					(t === null || gf.current !== null || t.memoizedState !== null) &&
					(xf = e);
		}
		function Cf(e) {
			I(ep, ep.current), I(V, e), xf === null && (xf = e);
		}
		function wf(e) {
			e.tag === 22
				? (I(ep, ep.current), I(V, e), xf === null && (xf = e))
				: Tf();
		}
		function Tf() {
			I(ep, ep.current), I(V, V.current);
		}
		function Ef(e) {
			ye(V), xf === e && (xf = null), ye(ep);
		}
		var ep = ve(0);
		function tp(e, t) {
			I(V, V.current), I(ep, t);
		}
		function np(e) {
			ye(ep), ye(V), xf === e && (xf = null);
		}
		function rp(e) {
			for (var t = e; t !== null; ) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n)))
						return t;
				} else if (
					t.tag === 19 &&
					t.memoizedProps.revealOrder !== "independent"
				) {
					if (t.flags & 128) return t;
				} else if (t.child !== null) {
					(t.child.return = t), (t = t.child);
					continue;
				}
				if (t === e) break;
				for (; t.sibling === null; ) {
					if (t.return === null || t.return === e) return null;
					t = t.return;
				}
				(t.sibling.return = t.return), (t = t.sibling);
			}
			return null;
		}
		var ip = 0,
			H = null,
			ap = null,
			op = null,
			sp = !1,
			cp = !1,
			lp = !1,
			up = 0,
			dp = 0,
			fp = null,
			pp = 0;
		function mp() {
			throw Error(i(321));
		}
		function hp(e, t) {
			if (t === null) return !1;
			for (var n = 0; n < t.length && n < e.length; n++)
				if (!cs(e[n], t[n])) return !1;
			return !0;
		}
		function gp(e, t, n, r, i, a) {
			return (
				(ip = a),
				(H = t),
				(t.memoizedState = null),
				(t.updateQueue = null),
				(t.lanes = 0),
				(P.H = e === null || e.memoizedState === null ? ag : og),
				(lp = !1),
				(a = n(r, i)),
				(lp = !1),
				cp && (a = vp(t, n, r, i)),
				_p(e),
				a
			);
		}
		function _p(e) {
			P.H = ig;
			var t = ap !== null && ap.next !== null;
			if (((ip = 0), (op = ap = H = null), (sp = !1), (dp = 0), (fp = null), t))
				throw Error(i(300));
			e === null || Cg || ((e = e.dependencies) !== null && gu(e) && (Cg = !0));
		}
		function vp(e, t, n, r) {
			H = e;
			var a = 0;
			do {
				if ((cp && (fp = null), (dp = 0), (cp = !1), 25 <= a))
					throw Error(i(301));
				if (((a += 1), (op = ap = null), e.updateQueue != null)) {
					var o = e.updateQueue;
					(o.lastEffect = null),
						(o.events = null),
						(o.stores = null),
						o.memoCache != null && (o.memoCache.index = 0);
				}
				(P.H = sg), (o = t(n, r));
			} while (cp);
			return o;
		}
		function yp() {
			var e = P.H,
				t = e.useState()[0];
			return (
				(t = typeof t.then == "function" ? Ep(t) : t),
				(e = e.useState()[0]),
				(ap === null ? null : ap.memoizedState) !== e && (H.flags |= 1024),
				t
			);
		}
		function bp() {
			var e = up !== 0;
			return ((up = 0), e);
		}
		function xp(e, t, n) {
			(t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
		}
		function Sp(e) {
			if (sp) {
				for (e = e.memoizedState; e !== null; ) {
					var t = e.queue;
					t !== null && (t.pending = null), (e = e.next);
				}
				sp = !1;
			}
			(ip = 0), (op = ap = H = null), (cp = !1), (dp = up = 0), (fp = null);
		}
		function Cp() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null,
			};
			return (
				op === null ? (H.memoizedState = op = e) : (op = op.next = e), op
			);
		}
		function wp() {
			if (ap === null) {
				var e = H.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = ap.next;
			var t = op === null ? H.memoizedState : op.next;
			if (t !== null) (op = t), (ap = e);
			else {
				if (e === null)
					throw H.alternate === null ? Error(i(467)) : Error(i(310));
				(ap = e),
					(e = {
						memoizedState: ap.memoizedState,
						baseState: ap.baseState,
						baseQueue: ap.baseQueue,
						queue: ap.queue,
						next: null,
					}),
					op === null ? (H.memoizedState = op = e) : (op = op.next = e);
			}
			return op;
		}
		function Tp() {
			return { lastEffect: null, events: null, stores: null, memoCache: null };
		}
		function Ep(e) {
			var t = dp;
			return (
				(dp += 1),
				fp === null && (fp = []),
				(e = vd(fp, e, t)),
				(t = H),
				(op === null ? t.memoizedState : op.next) === null &&
					((t = t.alternate),
					(P.H = t === null || t.memoizedState === null ? ag : og)),
				e
			);
		}
		function em(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Ep(e);
				if (e.$$typeof === le) return;
				if (e.$$typeof === j) return vu(e);
			}
			throw Error(i(438, String(e)));
		}
		function tm(e) {
			var t = null,
				n = H.updateQueue;
			if ((n !== null && (t = n.memoCache), t == null)) {
				var r = H.alternate;
				r !== null &&
					(r = r.updateQueue) !== null &&
					(r = r.memoCache) != null &&
					(t = { data: r.data.map((e) => e.slice()), index: 0 });
			}
			if (
				((t ??= { data: [], index: 0 }),
				n === null && ((n = Tp()), (H.updateQueue = n)),
				(n.memoCache = t),
				(n = t.data[t.index]) === void 0)
			)
				for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = se;
			return (t.index++, n);
		}
		function nm(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function rm(e) {
			return im(wp(), ap, e);
		}
		function im(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error(i(311));
			r.lastRenderedReducer = n;
			var a = e.baseQueue,
				o = r.pending;
			if (o !== null) {
				if (a !== null) {
					var s = a.next;
					(a.next = o.next), (o.next = s);
				}
				(t.baseQueue = a = o), (r.pending = null);
			}
			if (((o = e.baseState), a === null)) e.memoizedState = o;
			else {
				t = a.next;
				var c = (s = null),
					l = null,
					u = t,
					d = !1;
				do {
					var f = u.lane & -536870913;
					if (f === u.lane ? (ip & f) === f : (X & f) === f) {
						var p = u.revertLane;
						if (p === 0)
							l !== null &&
								(l = l.next =
									{
										lane: 0,
										revertLane: 0,
										gesture: null,
										action: u.action,
										hasEagerState: u.hasEagerState,
										eagerState: u.eagerState,
										next: null,
									}),
								f === id && (d = !0);
						else if ((ip & p) === p) {
							(u = u.next), p === id && (d = !0);
							continue;
						} else
							(f = {
								lane: 0,
								revertLane: u.revertLane,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null,
							}),
								l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
								(H.lanes |= p),
								(vy |= p);
						(f = u.action),
							lp && n(o, f),
							(o = u.hasEagerState ? u.eagerState : n(o, f));
					} else
						(p = {
							lane: f,
							revertLane: u.revertLane,
							gesture: u.gesture,
							action: u.action,
							hasEagerState: u.hasEagerState,
							eagerState: u.eagerState,
							next: null,
						}),
							l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
							(H.lanes |= f),
							(vy |= f);
					u = u.next;
				} while (u !== null && u !== t);
				if (
					(l === null ? (s = o) : (l.next = c),
					!cs(o, e.memoizedState) && ((Cg = !0), d && (n = ad) !== null))
				)
					throw n;
				(e.memoizedState = o),
					(e.baseState = s),
					(e.baseQueue = l),
					(r.lastRenderedState = o);
			}
			return (a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
		}
		function am(e) {
			var t = wp(),
				n = t.queue;
			if (n === null) throw Error(i(311));
			n.lastRenderedReducer = e;
			var r = n.dispatch,
				a = n.pending,
				o = t.memoizedState;
			if (a !== null) {
				n.pending = null;
				var s = (a = a.next);
				do (o = e(o, s.action)), (s = s.next);
				while (s !== a);
				cs(o, t.memoizedState) || (Cg = !0),
					(t.memoizedState = o),
					t.baseQueue === null && (t.baseState = o),
					(n.lastRenderedState = o);
			}
			return [o, r];
		}
		function om(e, t, n) {
			var r = H,
				a = wp(),
				o = z;
			if (o) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else n = t();
			var s = !cs((ap || a).memoizedState, n);
			if (
				(s && ((a.memoizedState = n), (Cg = !0)),
				(a = a.queue),
				ih(lm.bind(null, r, a, e), [e]),
				(e =
					a.getSnapshot !== t ||
					s ||
					(op !== null && !!(op.memoizedState.tag & 1))),
				Em(e ? 9 : 8, { destroy: void 0 }, cm.bind(null, r, a, n, t), null),
				e)
			) {
				if (((r.flags |= 2048), J === null)) throw Error(i(349));
				o || ip & 127 || sm(r, t, n);
			}
			return n;
		}
		function sm(e, t, n) {
			(e.flags |= 16384),
				(e = { getSnapshot: t, value: n }),
				(t = H.updateQueue) === null
					? ((t = Tp()), (H.updateQueue = t), (t.stores = [e]))
					: (n = t.stores) === null
						? (t.stores = [e])
						: n.push(e);
		}
		function cm(e, t, n, r) {
			(t.value = n), (t.getSnapshot = r), um(t) && dm(e);
		}
		function lm(e, t, n) {
			return n(() => {
				um(t) && dm(e);
			});
		}
		function um(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !cs(e, n);
			} catch {
				return !0;
			}
		}
		function dm(e) {
			var t = xc(e, 2);
			t !== null && y2(t, e, 2);
		}
		function fm(e) {
			var t = Cp();
			if (typeof e == "function") {
				var n = e;
				if (((e = n()), lp)) {
					wt(!0);
					try {
						n();
					} finally {
						wt(!1);
					}
				}
			}
			return (
				(t.memoizedState = t.baseState = e),
				(t.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: nm,
					lastRenderedState: e,
				}),
				t
			);
		}
		function pm(e, t, n, r) {
			return ((e.baseState = n), im(e, ap, typeof r == "function" ? r : nm));
		}
		function mm(e, t, n, r, a) {
			if (tg(e)) throw Error(i(485));
			if ((e = t.action) !== null) {
				var o = {
					payload: a,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: (e) => {
						o.listeners.push(e);
					},
				};
				P.T === null ? (o.isTransition = !1) : n(!0),
					r(o),
					(n = t.pending) === null
						? ((o.next = t.pending = o), hm(t, o))
						: ((o.next = n.next), (t.pending = n.next = o));
			}
		}
		function hm(e, t) {
			var n = t.action,
				r = t.payload,
				i = e.state;
			if (t.isTransition) {
				var a = P.T,
					o = {};
				(o.types = a === null ? null : a.types), (P.T = o);
				try {
					var s = n(i, r),
						c = P.S;
					c !== null && c(o, s), gm(e, t, s);
				} catch (n) {
					vm(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types = o.types), (P.T = a);
				}
			} else
				try {
					(a = n(i, r)), gm(e, t, a);
				} catch (n) {
					vm(e, t, n);
				}
		}
		function gm(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function"
				? n.then(
						(n) => {
							_m(e, t, n);
						},
						(n) => vm(e, t, n),
					)
				: _m(e, t, n);
		}
		function _m(e, t, n) {
			(t.status = "fulfilled"),
				(t.value = n),
				ym(t),
				(e.state = n),
				(t = e.pending) !== null &&
					((n = t.next) === t
						? (e.pending = null)
						: ((n = n.next), (t.next = n), hm(e, n)));
		}
		function vm(e, t, n) {
			var r = e.pending;
			if (((e.pending = null), r !== null)) {
				r = r.next;
				do (t.status = "rejected"), (t.reason = n), ym(t), (t = t.next);
				while (t !== r);
			}
			e.action = null;
		}
		function ym(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function bm(e, t) {
			return t;
		}
		function xm(e, t) {
			if (z) {
				var n = J.formState;
				if (n !== null) {
					e: {
						var r = H;
						if (z) {
							if (wl) {
								t: {
									for (var i = wl, a = El; i.nodeType !== 8; )
										if (!a || (i = d8(i.nextSibling)) === null) {
											i = null;
											break t;
										}
									(a = i.data), (i = a === "F!" || a === "F" ? i : null);
								}
								if (i) {
									(wl = d8(i.nextSibling)), (r = i.data === "F!");
									break e;
								}
							}
							tu(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return (
				(n = Cp()),
				(n.memoizedState = n.baseState = t),
				(r = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: bm,
					lastRenderedState: t,
				}),
				(n.queue = r),
				(n = Th.bind(null, H, r)),
				(r.dispatch = n),
				(r = fm(!1)),
				(a = eg.bind(null, H, !1, r.queue)),
				(r = Cp()),
				(i = { state: t, dispatch: null, action: e, pending: null }),
				(r.queue = i),
				(n = mm.bind(null, H, i, a, n)),
				(i.dispatch = n),
				(r.memoizedState = e),
				[t, n, !1]
			);
		}
		function Sm(e) {
			return Cm(wp(), ap, e);
		}
		function Cm(e, t, n) {
			if (
				((t = im(e, t, bm)[0]),
				(e = rm(nm)[0]),
				typeof t == "object" && t && typeof t.then == "function")
			)
				try {
					var r = Ep(t);
				} catch (e) {
					throw e === pd ? hd : e;
				}
			else r = t;
			t = wp();
			var i = t.queue,
				a = i.dispatch;
			return (
				n !== t.memoizedState &&
					((H.flags |= 2048),
					Em(9, { destroy: void 0 }, wm.bind(null, i, n), null)),
				[r, a, e]
			);
		}
		function wm(e, t) {
			e.action = t;
		}
		function Tm(e) {
			var t = wp(),
				n = ap;
			if (n !== null) return Cm(t, n, e);
			wp(), (t = t.memoizedState), (n = wp());
			var r = n.queue.dispatch;
			return ((n.memoizedState = e), [t, r, !1]);
		}
		function Em(e, t, n, r) {
			return (
				(e = { tag: e, create: n, deps: r, inst: t, next: null }),
				(t = H.updateQueue) === null && ((t = Tp()), (H.updateQueue = t)),
				(n = t.lastEffect) === null
					? (t.lastEffect = e.next = e)
					: ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
				e
			);
		}
		function eh() {
			return wp().memoizedState;
		}
		function th(e, t, n, r) {
			var i = Cp();
			(H.flags |= e),
				(i.memoizedState = Em(
					1 | t,
					{ destroy: void 0 },
					n,
					r === void 0 ? null : r,
				));
		}
		function nh(e, t, n, r) {
			var i = wp();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			ap !== null && r !== null && hp(r, ap.memoizedState.deps)
				? (i.memoizedState = Em(t, a, n, r))
				: ((H.flags |= e), (i.memoizedState = Em(1 | t, a, n, r)));
		}
		function rh(e, t) {
			th(8390656, 8, e, t);
		}
		function ih(e, t) {
			nh(2048, 8, e, t);
		}
		function ah(e) {
			var t = wp().memoizedState;
			return (
				((e) => {
					H.flags |= 4;
					var t = H.updateQueue;
					if (t === null) (t = Tp()), (H.updateQueue = t), (t.events = [e]);
					else {
						var n = t.events;
						n === null ? (t.events = [e]) : n.push(e);
					}
				})({ ref: t, nextImpl: e }),
				function () {
					if (q & 2) throw Error(i(440));
					return t.impl.apply(void 0, arguments);
				}
			);
		}
		function oh(e, t) {
			return nh(4, 2, e, t);
		}
		function sh(e, t) {
			return nh(4, 4, e, t);
		}
		function ch(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return () => {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null)
				return (
					(e = e()),
					(t.current = e),
					() => {
						t.current = null;
					}
				);
		}
		function lh(e, t, n) {
			(n = n == null ? null : n.concat([e])), nh(4, 4, ch.bind(null, t, e), n);
		}
		function uh() {}
		function dh(e, t) {
			var n = wp();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && hp(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
		}
		function fh(e, t) {
			var n = wp();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && hp(t, r[1])) return r[0];
			if (((r = e()), lp)) {
				wt(!0);
				try {
					e();
				} finally {
					wt(!1);
				}
			}
			return ((n.memoizedState = [r, t]), r);
		}
		function ph(e, t, n) {
			return n === void 0 || (ip & 0x40000000 && !(X & 261930))
				? (e.memoizedState = t)
				: ((e.memoizedState = n), (e = _2()), (H.lanes |= e), (vy |= e), n);
		}
		function mh(e, t, n, r) {
			return cs(n, t)
				? n
				: gf.current === null
					? !(ip & 106) || (ip & 0x40000000 && !(X & 261930))
						? ((Cg = !0), (e.memoizedState = n))
						: ((e = _2()), (H.lanes |= e), (vy |= e), t)
					: ((e = ph(e, n, r)), cs(e, t) || (Cg = !0), e);
		}
		function hh(e, t, n, r, i) {
			var a = F.p;
			F.p = a !== 0 && 8 > a ? a : 8;
			var o = P.T,
				s = {};
			(s.types = o === null ? null : o.types), (P.T = s), eg(e, !1, t, n);
			try {
				var c = i(),
					l = P.S;
				l !== null && l(s, c),
					typeof c == "object" && c && typeof c.then == "function"
						? Eh(e, t, sd(c, r), g2(e))
						: Eh(e, t, r, g2(e));
			} catch (n) {
				Eh(e, t, { then: () => {}, status: "rejected", reason: n }, g2());
			} finally {
				(F.p = a),
					o !== null && s.types !== null && (o.types = s.types),
					(P.T = o);
			}
		}
		function gh() {}
		function _h(e, t, n, r) {
			if (e.tag !== 5) throw Error(i(476));
			hh(e, vh(e).queue, t, he, n === null ? gh : () => (yh(e), n(r)));
		}
		function vh(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: he,
				baseState: he,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: nm,
					lastRenderedState: he,
				},
				next: null,
			};
			var n = {};
			return (
				(t.next = {
					memoizedState: n,
					baseState: n,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: nm,
						lastRenderedState: n,
					},
					next: null,
				}),
				(e.memoizedState = t),
				(e = e.alternate) !== null && (e.memoizedState = t),
				t
			);
		}
		function yh(e) {
			var t = vh(e);
			t.next === null && (t = e.alternate.memoizedState),
				Eh(e, t.next.queue, {}, g2());
		}
		function bh() {
			return vu(Cx);
		}
		function xh() {
			return wp().memoizedState;
		}
		function Sh() {
			return wp().memoizedState;
		}
		function Ch(e) {
			for (var t = e.return; t !== null; ) {
				switch (t.tag) {
					case 24:
					case 3:
						var n = g2();
						e = cf(n);
						var r = lf(t, e, n);
						r !== null && (y2(r, t, n), uf(r, t, n)),
							(t = { cache: Tu() }),
							(e.payload = t);
						return;
				}
				t = t.return;
			}
		}
		function wh(e, t, n) {
			var r = g2();
			(n = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null,
			}),
				tg(e)
					? ng(t, n)
					: (n = bc(e, t, n, r)) !== null && (y2(n, e, r), rg(n, t, r));
		}
		function Th(e, t, n) {
			Eh(e, t, n, g2());
		}
		function Eh(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null,
			};
			if (tg(e)) ng(t, i);
			else {
				var a = e.alternate;
				if (
					e.lanes === 0 &&
					(a === null || a.lanes === 0) &&
					(a = t.lastRenderedReducer) !== null
				)
					try {
						var o = t.lastRenderedState,
							s = a(o, n);
						if (((i.hasEagerState = !0), (i.eagerState = s), cs(s, o)))
							return (yc(e, t, i, 0), J === null && vc(), !1);
					} catch {}
				if ((n = bc(e, t, i, r)) !== null)
					return (y2(n, e, r), rg(n, t, r), !0);
			}
			return !1;
		}
		function eg(e, t, n, r) {
			if (
				((r = {
					lane: 2,
					revertLane: m3(),
					gesture: null,
					action: r,
					hasEagerState: !1,
					eagerState: null,
					next: null,
				}),
				tg(e))
			) {
				if (t) throw Error(i(479));
			} else (t = bc(e, n, r, 2)) !== null && y2(t, e, 2);
		}
		function tg(e) {
			var t = e.alternate;
			return e === H || (t !== null && t === H);
		}
		function ng(e, t) {
			cp = sp = !0;
			var n = e.pending;
			n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
				(e.pending = t);
		}
		function rg(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				(r &= e.pendingLanes), (n |= r), (t.lanes = n), mn(e, n);
			}
		}
		var ig = {
				readContext: vu,
				use: em,
				useCallback: mp,
				useContext: mp,
				useEffect: mp,
				useImperativeHandle: mp,
				useLayoutEffect: mp,
				useInsertionEffect: mp,
				useMemo: mp,
				useReducer: mp,
				useRef: mp,
				useState: mp,
				useDebugValue: mp,
				useDeferredValue: mp,
				useTransition: mp,
				useSyncExternalStore: mp,
				useId: mp,
				useHostTransitionStatus: mp,
				useFormState: mp,
				useActionState: mp,
				useOptimistic: mp,
				useMemoCache: mp,
				useCacheRefresh: mp,
				useEffectEvent: mp,
			},
			ag = {
				readContext: vu,
				use: em,
				useCallback: (e, t) => (
					(Cp().memoizedState = [e, t === void 0 ? null : t]), e
				),
				useContext: vu,
				useEffect: rh,
				useImperativeHandle: (e, t, n) => {
					(n = n == null ? null : n.concat([e])),
						th(4194308, 4, ch.bind(null, t, e), n);
				},
				useLayoutEffect: (e, t) => th(4194308, 4, e, t),
				useInsertionEffect: (e, t) => {
					th(4, 2, e, t);
				},
				useMemo: (e, t) => {
					var n = Cp();
					t = t === void 0 ? null : t;
					var r = e();
					if (lp) {
						wt(!0);
						try {
							e();
						} finally {
							wt(!1);
						}
					}
					return ((n.memoizedState = [r, t]), r);
				},
				useReducer: (e, t, n) => {
					var r = Cp();
					if (n !== void 0) {
						var i = n(t);
						if (lp) {
							wt(!0);
							try {
								n(t);
							} finally {
								wt(!1);
							}
						}
					} else i = t;
					return (
						(r.memoizedState = r.baseState = i),
						(e = {
							pending: null,
							lanes: 0,
							dispatch: null,
							lastRenderedReducer: e,
							lastRenderedState: i,
						}),
						(r.queue = e),
						(e = e.dispatch = wh.bind(null, H, e)),
						[r.memoizedState, e]
					);
				},
				useRef: (e) => {
					var t = Cp();
					return ((e = { current: e }), (t.memoizedState = e));
				},
				useState: (e) => {
					e = fm(e);
					var t = e.queue,
						n = Th.bind(null, H, t);
					return ((t.dispatch = n), [e.memoizedState, n]);
				},
				useDebugValue: uh,
				useDeferredValue: (e, t) => ph(Cp(), e, t),
				useTransition: () => {
					var e = fm(!1);
					return (
						(e = hh.bind(null, H, e.queue, !0, !1)),
						(Cp().memoizedState = e),
						[!1, e]
					);
				},
				useSyncExternalStore: (e, t, n) => {
					var r = H,
						a = Cp();
					if (z) {
						if (n === void 0) throw Error(i(407));
						n = n();
					} else {
						if (((n = t()), J === null)) throw Error(i(349));
						X & 127 || sm(r, t, n);
					}
					a.memoizedState = n;
					var o = { value: n, getSnapshot: t };
					return (
						(a.queue = o),
						rh(lm.bind(null, r, o, e), [e]),
						(r.flags |= 2048),
						Em(9, { destroy: void 0 }, cm.bind(null, r, o, n, t), null),
						n
					);
				},
				useId: () => {
					var e = Cp(),
						t = J.identifierPrefix;
					if (z) {
						var n = _l,
							r = gl;
						(n = (r & ~(1 << (32 - Tt(r) - 1))).toString(32) + n),
							(t = "_" + t + "R_" + n),
							(n = up++),
							0 < n && (t += "H" + n.toString(32)),
							(t += "_");
					} else (n = pp++), (t = "_" + t + "r_" + n.toString(32) + "_");
					return (e.memoizedState = t);
				},
				useHostTransitionStatus: bh,
				useFormState: xm,
				useActionState: xm,
				useOptimistic: (e) => {
					var t = Cp();
					t.memoizedState = t.baseState = e;
					var n = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null,
					};
					return (
						(t.queue = n),
						(t = eg.bind(null, H, !0, n)),
						(n.dispatch = t),
						[e, t]
					);
				},
				useMemoCache: tm,
				useCacheRefresh: () => (Cp().memoizedState = Ch.bind(null, H)),
				useEffectEvent: (e) => {
					var t = Cp(),
						n = { impl: e };
					return (
						(t.memoizedState = n),
						function () {
							if (q & 2) throw Error(i(440));
							return n.impl.apply(void 0, arguments);
						}
					);
				},
			},
			og = {
				readContext: vu,
				use: em,
				useCallback: dh,
				useContext: vu,
				useEffect: ih,
				useImperativeHandle: lh,
				useInsertionEffect: oh,
				useLayoutEffect: sh,
				useMemo: fh,
				useReducer: rm,
				useRef: eh,
				useState: () => rm(nm),
				useDebugValue: uh,
				useDeferredValue: (e, t) => mh(wp(), ap.memoizedState, e, t),
				useTransition: () => {
					var e = rm(nm)[0],
						t = wp().memoizedState;
					return [typeof e == "boolean" ? e : Ep(e), t];
				},
				useSyncExternalStore: om,
				useId: xh,
				useHostTransitionStatus: bh,
				useFormState: Sm,
				useActionState: Sm,
				useOptimistic: (e, t) => pm(wp(), ap, e, t),
				useMemoCache: tm,
				useCacheRefresh: Sh,
				useEffectEvent: ah,
			},
			sg = {
				readContext: vu,
				use: em,
				useCallback: dh,
				useContext: vu,
				useEffect: ih,
				useImperativeHandle: lh,
				useInsertionEffect: oh,
				useLayoutEffect: sh,
				useMemo: fh,
				useReducer: am,
				useRef: eh,
				useState: () => am(nm),
				useDebugValue: uh,
				useDeferredValue: (e, t) => {
					var n = wp();
					return ap === null ? ph(n, e, t) : mh(n, ap.memoizedState, e, t);
				},
				useTransition: () => {
					var e = am(nm)[0],
						t = wp().memoizedState;
					return [typeof e == "boolean" ? e : Ep(e), t];
				},
				useSyncExternalStore: om,
				useId: xh,
				useHostTransitionStatus: bh,
				useFormState: Tm,
				useActionState: Tm,
				useOptimistic: (e, t) => {
					var n = wp();
					return ap === null
						? ((n.baseState = e), [e, n.queue.dispatch])
						: pm(n, ap, e, t);
				},
				useMemoCache: tm,
				useCacheRefresh: Sh,
				useEffectEvent: ah,
			};
		function cg(e, t, n, r) {
			(t = e.memoizedState),
				(n = n(r, t)),
				(n = n == null ? t : T({}, t, n)),
				(e.memoizedState = n),
				e.lanes === 0 && (e.updateQueue.baseState = n);
		}
		var lg = {
			enqueueSetState: (e, t, n) => {
				e = e._reactInternals;
				var r = g2(),
					i = cf(r);
				(i.payload = t),
					n != null && (i.callback = n),
					(t = lf(e, i, r)) !== null && (y2(t, e, r), uf(t, e, r));
			},
			enqueueReplaceState: (e, t, n) => {
				e = e._reactInternals;
				var r = g2(),
					i = cf(r);
				(i.tag = 1),
					(i.payload = t),
					n != null && (i.callback = n),
					(t = lf(e, i, r)) !== null && (y2(t, e, r), uf(t, e, r));
			},
			enqueueForceUpdate: (e, t) => {
				e = e._reactInternals;
				var n = g2(),
					r = cf(n);
				(r.tag = 2),
					t != null && (r.callback = t),
					(t = lf(e, r, n)) !== null && (y2(t, e, n), uf(t, e, n));
			},
		};
		function ug(e, t, n, r, i, a, o) {
			return typeof (e = e.stateNode).shouldComponentUpdate == "function"
				? e.shouldComponentUpdate(r, a, o)
				: t.prototype && t.prototype.isPureReactComponent
					? !ls(n, r) || !ls(i, a)
					: !0;
		}
		function dg(e, t, n, r) {
			(e = t.state),
				typeof t.componentWillReceiveProps == "function" &&
					t.componentWillReceiveProps(n, r),
				typeof t.UNSAFE_componentWillReceiveProps == "function" &&
					t.UNSAFE_componentWillReceiveProps(n, r),
				t.state !== e && lg.enqueueReplaceState(t, t.state, null);
		}
		function fg(e, t) {
			var n = t;
			if ("ref" in t) for (var r in ((n = {}), t)) r !== "ref" && (n[r] = t[r]);
			if ((e = e.defaultProps))
				for (var i in (n === t && (n = T({}, n)), e))
					n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function pg(e) {
			mc(e);
		}
		function mg(e) {
			console.error(e);
		}
		function hg(e) {
			mc(e);
		}
		function gg(e, t) {
			try {
				(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
			} catch (e) {
				setTimeout(() => {
					throw e;
				});
			}
		}
		function _g(e, t, n) {
			try {
				(0, e.onCaughtError)(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null,
				});
			} catch (e) {
				setTimeout(() => {
					throw e;
				});
			}
		}
		function vg(e, t, n) {
			return (
				(n = cf(n)),
				(n.tag = 3),
				(n.payload = { element: null }),
				(n.callback = () => {
					gg(e, t);
				}),
				n
			);
		}
		function yg(e) {
			return ((e = cf(e)), (e.tag = 3), e);
		}
		function bg(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				(e.payload = () => i(a)),
					(e.callback = () => {
						_g(t, n, r);
					});
			}
			var o = n.stateNode;
			o !== null &&
				typeof o.componentDidCatch == "function" &&
				(e.callback = function () {
					_g(t, n, r),
						typeof i != "function" &&
							(r2 === null ? (r2 = new Set([this])) : r2.add(this));
					var e = r.stack;
					this.componentDidCatch(r.value, {
						componentStack: e === null ? "" : e,
					});
				});
		}
		function xg(e, t, n, r, a) {
			if (
				((n.flags |= 32768),
				typeof r == "object" && r && typeof r.then == "function")
			) {
				if (
					((t = n.alternate) !== null && hu(t, n, a, !0),
					(n = V.current) !== null)
				) {
					switch (n.tag) {
						case 31:
						case 13:
						case 19:
							return (
								xf === null
									? i4()
									: n.alternate === null && _y === 0 && (_y = 3),
								(n.flags &= -257),
								(n.flags |= 65536),
								(n.lanes = a),
								r === gd
									? (n.flags |= 16384)
									: ((t = n.updateQueue) === null
											? (n.updateQueue = new Set([r]))
											: t.add(r),
										C4(e, r, a)),
								!1
							);
						case 22:
							return (
								(n.flags |= 65536),
								r === gd
									? (n.flags |= 16384)
									: ((t = n.updateQueue) === null
											? ((t = {
													transitions: null,
													markerInstances: null,
													retryQueue: new Set([r]),
												}),
												(n.updateQueue = t))
											: (n = t.retryQueue) === null
												? (t.retryQueue = new Set([r]))
												: n.add(r),
										C4(e, r, a)),
								!1
							);
					}
					throw Error(i(435, n.tag));
				}
				return (C4(e, r, a), i4(), !1);
			}
			if (z)
				return (
					(t = V.current) === null
						? (r !== eu && ((t = Error(i(423), { cause: r })), su(ll(t, n))),
							(e = e.current.alternate),
							(e.flags |= 65536),
							(a &= -a),
							(e.lanes |= a),
							(r = ll(r, n)),
							(a = vg(e.stateNode, r, a)),
							df(e, a),
							_y !== 4 && (_y = 2))
						: (!(t.flags & 65536) && (t.flags |= 256),
							(t.flags |= 65536),
							(t.lanes = a),
							r !== eu && ((e = Error(i(422), { cause: r })), su(ll(e, n)))),
					!1
				);
			var o = Error(i(520), { cause: r });
			if (
				((o = ll(o, n)),
				Cy === null ? (Cy = [o]) : Cy.push(o),
				_y !== 4 && (_y = 2),
				t === null)
			)
				return !0;
			(r = ll(r, n)), (n = t);
			do {
				switch (n.tag) {
					case 3:
						return (
							(n.flags |= 65536),
							(e = a & -a),
							(n.lanes |= e),
							(e = vg(n.stateNode, r, e)),
							df(n, e),
							!1
						);
					case 1:
						if (
							((t = n.type),
							(o = n.stateNode),
							!(n.flags & 128) &&
								(typeof t.getDerivedStateFromError == "function" ||
									(o !== null &&
										typeof o.componentDidCatch == "function" &&
										(r2 === null || !r2.has(o)))))
						)
							return (
								(n.flags |= 65536),
								(a &= -a),
								(n.lanes |= a),
								(a = yg(a)),
								bg(a, e, n, r),
								df(n, a),
								!1
							);
						break;
					case 22:
						if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		var Sg = Error(i(461)),
			Cg = !1;
		function wg(e, t, n, r) {
			t.child = e === null ? rf(t, null, n, r) : nf(t, e.child, n, r);
		}
		function Tg(e, t, n, r, i) {
			n = n.render;
			var a = t.ref;
			if ("ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return (
				_u(t),
				(r = gp(e, t, n, o, a, i)),
				(s = bp()),
				e !== null && !Cg
					? (xp(e, t, i), T_(e, t, i))
					: (z && s && bl(t), (t.flags |= 1), wg(e, t, r, i), t.child)
			);
		}
		function Eg(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" &&
					!el(a) &&
					a.defaultProps === void 0 &&
					n.compare === null
					? ((t.tag = 15), (t.type = a), e_(e, t, a, r, i))
					: ((e = rl(n.type, null, r, t, t.mode, i)),
						(e.ref = t.ref),
						(e.return = t),
						(t.child = e));
			}
			if (((a = e.child), !E_(e, i))) {
				var o = a.memoizedProps;
				if (
					((n = n.compare),
					(n = n === null ? ls : n),
					n(o, r) && e.ref === t.ref)
				)
					return T_(e, t, i);
			}
			return (
				(t.flags |= 1),
				(e = tl(a, r)),
				(e.ref = t.ref),
				(e.return = t),
				(t.child = e)
			);
		}
		function e_(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (ls(a, r) && e.ref === t.ref) {
					if (((Cg = !1), (t.pendingProps = r = a), E_(e, i)))
						e.flags & 131072 && (Cg = !0);
					else return ((t.lanes = e.lanes), T_(e, t, i));
				}
			}
			return c_(e, t, n, r, i);
		}
		function t_(e, t, n, r) {
			var i = r.children,
				a = e === null ? null : e.memoizedState;
			if (
				(e === null &&
					t.stateNode === null &&
					(t.stateNode = {
						_visibility: 1,
						_pendingMarkers: null,
						_retryCache: null,
						_transitions: null,
					}),
				r.mode === "hidden")
			) {
				if (t.flags & 128) {
					if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
						for (r = t.child = e.child, i = 0; r !== null; )
							(i = i | r.lanes | r.childLanes), (r = r.sibling);
						r = i & ~a;
					} else (r = 0), (t.child = null);
					return r_(e, t, a, n, r);
				}
				if (n & 536870912)
					(t.memoizedState = { baseLanes: 0, cachePool: null }),
						e !== null && dd(t, a === null ? null : a.cachePool),
						a === null ? yf() : vf(t, a),
						wf(t);
				else
					return (
						(r = t.lanes = 536870912),
						r_(e, t, a === null ? n : a.baseLanes | n, n, r)
					);
			} else
				a === null
					? (e !== null && dd(t, null), yf(), Tf())
					: (dd(t, a.cachePool), vf(t, a), Tf(), (t.memoizedState = null));
			return (wg(e, t, i, n), t.child);
		}
		function n_(e, t) {
			return (
				(e !== null && e.tag === 22) ||
					t.stateNode !== null ||
					(t.stateNode = {
						_visibility: 1,
						_pendingMarkers: null,
						_retryCache: null,
						_transitions: null,
					}),
				t.sibling
			);
		}
		function r_(e, t, n, r, i) {
			var a = ud();
			return (
				(a = a === null ? null : { parent: wu._currentValue, pool: a }),
				(t.memoizedState = { baseLanes: n, cachePool: a }),
				e !== null && dd(t, null),
				yf(),
				wf(t),
				e !== null && hu(e, t, r, !0),
				(t.childLanes = i),
				null
			);
		}
		function i_(e, t) {
			return (
				(t = __({ mode: t.mode, children: t.children }, e.mode)),
				(t.ref = e.ref),
				(e.child = t),
				(t.return = e),
				t
			);
		}
		function a_(e, t, n) {
			return (
				nf(t, e.child, null, n),
				(e = i_(t, t.pendingProps)),
				(e.flags |= 2),
				Ef(t),
				(t.memoizedState = null),
				e
			);
		}
		function o_(e, t, n) {
			var r = t.pendingProps,
				a = !!(t.flags & 128);
			if (((t.flags &= -129), e === null)) {
				if (z) {
					if (r.mode === "hidden")
						return (
							(e = i_(t, r)),
							(t.lanes = 536870912),
							(e.memoizedState = { baseLanes: 0, cachePool: null }),
							n_(null, e)
						);
					if (
						(Cf(t),
						(e = wl)
							? ((e = s8(e, El)),
								(e = e !== null && e.data === "&" ? e : null) !== null &&
									((t.memoizedState = {
										dehydrated: e,
										treeContext: hl === null ? null : { id: gl, overflow: _l },
										retryLane: 536870912,
										hydrationErrors: null,
									}),
									(n = ol(e)),
									(n.return = t),
									(t.child = n),
									(Cl = t),
									(wl = null)))
							: (e = null),
						e === null)
					)
						throw tu(t);
					return ((t.lanes = 536870912), null);
				}
				return i_(t, r);
			}
			var o = e.memoizedState;
			if (o !== null) {
				var s = o.dehydrated;
				if ((Cf(t), a)) {
					if (t.flags & 256) (t.flags &= -257), (t = a_(e, t, n));
					else if (t.memoizedState !== null)
						(t.child = e.child), (t.flags |= 128), (t = null);
					else throw Error(i(558));
				} else if (
					(Cg || hu(e, t, n, !1), (a = (n & e.childLanes) !== 0), Cg || a)
				) {
					if (gf.current === null) {
						if ((r = J) !== null && (s = hn(r, n)) !== 0 && s !== o.retryLane)
							throw ((o.retryLane = s), xc(e, s), y2(r, e, s), Sg);
						i4();
					}
					t = a_(e, t, n);
				} else
					(e = o.treeContext),
						(wl = d8(s.nextSibling)),
						(Cl = t),
						(z = !0),
						(Tl = null),
						(El = !1),
						e !== null && Sl(t, e),
						(t = i_(t, r)),
						(t.flags |= 0x8001000);
				return t;
			}
			return (
				(e = tl(e.child, { mode: r.mode, children: r.children })),
				(e.ref = t.ref),
				(t.child = e),
				(e.return = t),
				e
			);
		}
		function s_(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error(i(284));
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function c_(e, t, n, r, i) {
			return (
				_u(t),
				(n = gp(e, t, n, r, void 0, i)),
				(r = bp()),
				e !== null && !Cg
					? (xp(e, t, i), T_(e, t, i))
					: (z && r && bl(t), (t.flags |= 1), wg(e, t, n, i), t.child)
			);
		}
		function l_(e, t, n, r, i, a) {
			return (
				_u(t),
				(t.updateQueue = null),
				(n = vp(t, r, n, i)),
				_p(e),
				(r = bp()),
				e !== null && !Cg
					? (xp(e, t, a), T_(e, t, a))
					: (z && r && bl(t), (t.flags |= 1), wg(e, t, n, a), t.child)
			);
		}
		function u_(e, t, n, r, i) {
			if ((_u(t), t.stateNode === null)) {
				var a = wc,
					o = n.contextType;
				typeof o == "object" && o && (a = vu(o)),
					(a = new n(r, a)),
					(t.memoizedState =
						a.state !== null && a.state !== void 0 ? a.state : null),
					(a.updater = lg),
					(t.stateNode = a),
					(a._reactInternals = t),
					(a = t.stateNode),
					(a.props = r),
					(a.state = t.memoizedState),
					(a.refs = {}),
					of(t),
					(o = n.contextType),
					(a.context = typeof o == "object" && o ? vu(o) : wc),
					(a.state = t.memoizedState),
					typeof (o = n.getDerivedStateFromProps) == "function" &&
						(cg(t, n, o, r), (a.state = t.memoizedState)),
					typeof n.getDerivedStateFromProps == "function" ||
						typeof a.getSnapshotBeforeUpdate == "function" ||
						(typeof a.UNSAFE_componentWillMount != "function" &&
							typeof a.componentWillMount != "function") ||
						((o = a.state),
						typeof a.componentWillMount == "function" && a.componentWillMount(),
						typeof a.UNSAFE_componentWillMount == "function" &&
							a.UNSAFE_componentWillMount(),
						o !== a.state && lg.enqueueReplaceState(a, a.state, null),
						mf(t, r, a, i),
						pf(),
						(a.state = t.memoizedState)),
					typeof a.componentDidMount == "function" && (t.flags |= 4194308),
					(r = !0);
			} else if (e === null) {
				a = t.stateNode;
				var s = t.memoizedProps,
					c = fg(n, s);
				a.props = c;
				var l = a.context,
					u = n.contextType;
				(o = wc), typeof u == "object" && u && (o = vu(u));
				var d = n.getDerivedStateFromProps;
				(u =
					typeof d == "function" ||
					typeof a.getSnapshotBeforeUpdate == "function"),
					(s = t.pendingProps !== s),
					u ||
						(typeof a.UNSAFE_componentWillReceiveProps != "function" &&
							typeof a.componentWillReceiveProps != "function") ||
						((s || l !== o) && dg(t, a, r, o)),
					(af = !1);
				var f = t.memoizedState;
				(a.state = f),
					mf(t, r, a, i),
					pf(),
					(l = t.memoizedState),
					s || f !== l || af
						? (typeof d == "function" &&
								(cg(t, n, d, r), (l = t.memoizedState)),
							(c = af || ug(t, n, c, r, f, l, o))
								? (u ||
										(typeof a.UNSAFE_componentWillMount != "function" &&
											typeof a.componentWillMount != "function") ||
										(typeof a.componentWillMount == "function" &&
											a.componentWillMount(),
										typeof a.UNSAFE_componentWillMount == "function" &&
											a.UNSAFE_componentWillMount()),
									typeof a.componentDidMount == "function" &&
										(t.flags |= 4194308))
								: (typeof a.componentDidMount == "function" &&
										(t.flags |= 4194308),
									(t.memoizedProps = r),
									(t.memoizedState = l)),
							(a.props = r),
							(a.state = l),
							(a.context = o),
							(r = c))
						: (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
							(r = !1));
			} else {
				(a = t.stateNode),
					sf(e, t),
					(o = t.memoizedProps),
					(u = fg(n, o)),
					(a.props = u),
					(d = t.pendingProps),
					(f = a.context),
					(l = n.contextType),
					(c = wc),
					typeof l == "object" && l && (c = vu(l)),
					(s = n.getDerivedStateFromProps),
					(l =
						typeof s == "function" ||
						typeof a.getSnapshotBeforeUpdate == "function") ||
						(typeof a.UNSAFE_componentWillReceiveProps != "function" &&
							typeof a.componentWillReceiveProps != "function") ||
						((o !== d || f !== c) && dg(t, a, r, c)),
					(af = !1),
					(f = t.memoizedState),
					(a.state = f),
					mf(t, r, a, i),
					pf();
				var p = t.memoizedState;
				o !== d ||
				f !== p ||
				af ||
				(e !== null && e.dependencies !== null && gu(e.dependencies))
					? (typeof s == "function" && (cg(t, n, s, r), (p = t.memoizedState)),
						(u =
							af ||
							ug(t, n, u, r, f, p, c) ||
							(e !== null && e.dependencies !== null && gu(e.dependencies)))
							? (l ||
									(typeof a.UNSAFE_componentWillUpdate != "function" &&
										typeof a.componentWillUpdate != "function") ||
									(typeof a.componentWillUpdate == "function" &&
										a.componentWillUpdate(r, p, c),
									typeof a.UNSAFE_componentWillUpdate == "function" &&
										a.UNSAFE_componentWillUpdate(r, p, c)),
								typeof a.componentDidUpdate == "function" && (t.flags |= 4),
								typeof a.getSnapshotBeforeUpdate == "function" &&
									(t.flags |= 1024))
							: (typeof a.componentDidUpdate != "function" ||
									(o === e.memoizedProps && f === e.memoizedState) ||
									(t.flags |= 4),
								typeof a.getSnapshotBeforeUpdate != "function" ||
									(o === e.memoizedProps && f === e.memoizedState) ||
									(t.flags |= 1024),
								(t.memoizedProps = r),
								(t.memoizedState = p)),
						(a.props = r),
						(a.state = p),
						(a.context = c),
						(r = u))
					: (typeof a.componentDidUpdate != "function" ||
							(o === e.memoizedProps && f === e.memoizedState) ||
							(t.flags |= 4),
						typeof a.getSnapshotBeforeUpdate != "function" ||
							(o === e.memoizedProps && f === e.memoizedState) ||
							(t.flags |= 1024),
						(r = !1));
			}
			return (
				(a = r),
				s_(e, t),
				(r = !!(t.flags & 128)),
				a || r
					? ((a = t.stateNode),
						(n =
							r && typeof n.getDerivedStateFromError != "function"
								? null
								: a.render()),
						(t.flags |= 1),
						e !== null && r
							? ((t.child = nf(t, e.child, null, i)),
								(t.child = nf(t, null, n, i)))
							: wg(e, t, n, i),
						(t.memoizedState = a.state),
						(e = t.child))
					: (e = T_(e, t, i)),
				e
			);
		}
		function d_(e, t, n, r) {
			return (au(), (t.flags |= 256), wg(e, t, n, r), t.child);
		}
		var f_ = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null,
		};
		function p_(e) {
			return { baseLanes: e, cachePool: fd() };
		}
		function m_(e, t, n) {
			return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= xy), e);
		}
		function h_(e, t, n) {
			var r = t.pendingProps,
				a = !1,
				o = !!(t.flags & 128),
				s;
			if (
				((s = o) ||
					(s =
						e !== null && e.memoizedState === null ? !1 : !!(ep.current & 2)),
				s && ((a = !0), (t.flags &= -129)),
				(s = !!(t.flags & 32)),
				(t.flags &= -33),
				e === null)
			) {
				if (z) {
					if (
						(a ? Sf(t) : Tf(),
						(e = wl)
							? ((e = s8(e, El)),
								(e = e !== null && e.data !== "&" ? e : null) !== null &&
									((t.memoizedState = {
										dehydrated: e,
										treeContext: hl === null ? null : { id: gl, overflow: _l },
										retryLane: 536870912,
										hydrationErrors: null,
									}),
									(n = ol(e)),
									(n.return = t),
									(t.child = n),
									(Cl = t),
									(wl = null)))
							: (e = null),
						e === null)
					)
						throw tu(t);
					return ((t.lanes = l8(e) ? 32 : 536870912), null);
				}
				return (
					(o = r.children),
					(r = r.fallback),
					a
						? (Tf(),
							(a = t.mode),
							(o = __({ mode: "hidden", children: o }, a)),
							(r = il(r, a, n, null)),
							(o.return = t),
							(r.return = t),
							(o.sibling = r),
							(t.child = o),
							(r = t.child),
							(r.memoizedState = p_(n)),
							(r.childLanes = m_(e, s, n)),
							(t.memoizedState = f_),
							n_(null, r))
						: (Sf(t), g_(t, o))
				);
			}
			var c = e.memoizedState;
			if (c !== null) {
				var l = c.dehydrated;
				if (l !== null)
					return ((e, t, n, r, a, o, s, c) => {
						if (n)
							return t.flags & 256
								? (Sf(t), (t.flags &= -257), v_(e, t, c))
								: t.memoizedState === null
									? (Tf(),
										(o = a.fallback),
										(s = t.mode),
										(a = __({ mode: "visible", children: a.children }, s)),
										(o = il(o, s, c, null)),
										(o.flags |= 2),
										(a.return = t),
										(o.return = t),
										(a.sibling = o),
										(t.child = a),
										nf(t, e.child, null, c),
										(a = t.child),
										(a.memoizedState = p_(c)),
										(a.childLanes = m_(e, r, c)),
										(t.memoizedState = f_),
										n_(null, a))
									: (Tf(), (t.child = e.child), (t.flags |= 128), null);
						if ((Sf(t), l8(o))) {
							if ((r = o.nextSibling && o.nextSibling.dataset)) var l = r.dgst;
							return (
								(r = l) !== "" &&
									((a = Error(i(419))),
									(a.stack = ""),
									(a.digest = r),
									su({ value: a, source: null, stack: null })),
								v_(e, t, c)
							);
						}
						if (
							(Cg || hu(e, t, c, !1), (r = (c & e.childLanes) !== 0), Cg || r)
						) {
							if (gf.current !== null) return v_(e, t, c);
							if ((r = J) !== null && (a = hn(r, c)) !== 0 && a !== s.retryLane)
								throw ((s.retryLane = a), xc(e, a), y2(r, e, a), Sg);
							return (c8(o) || i4(), v_(e, t, c));
						}
						return c8(o)
							? ((t.flags |= 192), (t.child = e.child), null)
							: ((e = s.treeContext),
								(wl = d8(o.nextSibling)),
								(Cl = t),
								(z = !0),
								(Tl = null),
								(El = !1),
								e !== null && Sl(t, e),
								(t = g_(t, a.children)),
								(t.flags |= 0x8001000),
								t);
					})(e, t, o, s, r, l, c, n);
			}
			return a
				? (Tf(),
					(a = r.fallback),
					(o = t.mode),
					(c = e.child),
					(l = c.sibling),
					(r = tl(c, { mode: "hidden", children: r.children })),
					(r.subtreeFlags = c.subtreeFlags & 0x47f00000),
					l === null
						? ((a = il(a, o, n, null)), (a.flags |= 2))
						: (a = tl(l, a)),
					(a.return = t),
					(r.return = t),
					(r.sibling = a),
					(t.child = r),
					n_(null, r),
					(r = t.child),
					(a = e.child.memoizedState) === null
						? (a = p_(n))
						: ((o = a.cachePool) === null
								? (o = fd())
								: ((c = wu._currentValue),
									(o = o.parent === c ? o : { parent: c, pool: c })),
							(a = { baseLanes: a.baseLanes | n, cachePool: o })),
					(r.memoizedState = a),
					(r.childLanes = m_(e, s, n)),
					(t.memoizedState = f_),
					n_(e.child, r))
				: (Sf(t),
					(n = e.child),
					(e = n.sibling),
					(n = tl(n, { mode: "visible", children: r.children })),
					(n.return = t),
					(n.sibling = null),
					e !== null &&
						((s = t.deletions) === null
							? ((t.deletions = [e]), (t.flags |= 16))
							: s.push(e)),
					(t.child = n),
					(t.memoizedState = null),
					n);
		}
		function g_(e, t) {
			return (
				(t = __({ mode: "visible", children: t }, e.mode)),
				(t.return = e),
				(e.child = t)
			);
		}
		function __(e, t) {
			return ((e = Ec(22, e, null, t)), (e.lanes = 0), e);
		}
		function v_(e, t, n) {
			return (
				nf(t, e.child, null, n),
				(e = g_(t, t.pendingProps.children)),
				(e.flags |= 2),
				(t.memoizedState = null),
				e
			);
		}
		function y_(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), pu(e.return, t, n);
		}
		function b_(e) {
			for (var t = null; e !== null; ) {
				var n = e.alternate;
				n !== null && rp(n) === null && (t = e), (e = e.sibling);
			}
			return t;
		}
		function x_(e, t, n, r, i, a) {
			var o = e.memoizedState;
			o === null
				? (e.memoizedState = {
						isBackwards: t,
						rendering: null,
						renderingStartTime: 0,
						last: r,
						tail: n,
						tailMode: i,
						treeForkCount: a,
					})
				: ((o.isBackwards = t),
					(o.rendering = null),
					(o.renderingStartTime = 0),
					(o.last = r),
					(o.tail = n),
					(o.tailMode = i),
					(o.treeForkCount = a));
		}
		function S_(e) {
			var t = e.child;
			for (e.child = null; t !== null; ) {
				var n = t.sibling;
				(t.sibling = e.child), (e.child = t), (t = n);
			}
		}
		function C_(e, t, n) {
			var r = t.pendingProps,
				i = r.revealOrder,
				a = r.tail;
			r = r.children;
			var o = ep.current;
			if (t.flags & 128) return (tp(t, o), null);
			var s = !!(o & 2);
			if (
				(s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
				tp(t, o),
				i === "backwards" && e !== null
					? (S_(e), wg(e, t, r, n), S_(e))
					: wg(e, t, r, n),
				(r = z ? pl : 0),
				!s && e !== null && e.flags & 128)
			)
				e: for (e = t.child; e !== null; ) {
					if (e.tag === 13) e.memoizedState !== null && y_(e, n, t);
					else if (e.tag === 19) y_(e, n, t);
					else if (e.child !== null) {
						(e.child.return = e), (e = e.child);
						continue;
					}
					if (e === t) break;
					for (; e.sibling === null; ) {
						if (e.return === null || e.return === t) break e;
						e = e.return;
					}
					(e.sibling.return = e.return), (e = e.sibling);
				}
			switch (i) {
				case "backwards":
					(n = b_(t.child)) === null
						? ((i = t.child), (t.child = null))
						: ((i = n.sibling), (n.sibling = null), S_(t)),
						x_(t, !0, i, null, a, r);
					break;
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null; ) {
						if ((e = i.alternate) !== null && rp(e) === null) {
							t.child = i;
							break;
						}
						(e = i.sibling), (i.sibling = n), (n = i), (i = e);
					}
					x_(t, !0, n, null, a, r);
					break;
				case "together":
					x_(t, !1, null, null, void 0, r);
					break;
				case "independent":
					t.memoizedState = null;
					break;
				default:
					(n = b_(t.child)) === null
						? ((i = t.child), (t.child = null))
						: ((i = n.sibling), (n.sibling = null)),
						x_(t, !1, i, n, a, r);
			}
			return t.child;
		}
		function w_(e, t, n) {
			var r = t.pendingProps;
			return (du(t, t.type, r.value), wg(e, t, r.children, n), t.child);
		}
		function T_(e, t, n) {
			if (
				(e !== null && (t.dependencies = e.dependencies),
				(vy |= t.lanes),
				(n & t.childLanes) === 0)
			) {
				if (e !== null) {
					if ((hu(e, t, n, !1), (n & t.childLanes) === 0)) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error(i(153));
			if (t.child !== null) {
				for (
					e = t.child, n = tl(e, e.pendingProps), t.child = n, n.return = t;
					e.sibling !== null;
				)
					(e = e.sibling),
						(n = n.sibling = tl(e, e.pendingProps)),
						(n.return = t);
				n.sibling = null;
			}
			return t.child;
		}
		function E_(e, t) {
			return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && gu(e));
		}
		function e1(e, t, n) {
			if (e !== null) {
				if (e.memoizedProps !== t.pendingProps) Cg = !0;
				else {
					if (!E_(e, n) && !(t.flags & 128))
						return (
							(Cg = !1),
							((e, t, n) => {
								switch (t.tag) {
									case 3:
										we(t, t.stateNode.containerInfo),
											du(t, wu, e.memoizedState.cache),
											au();
										break;
									case 27:
									case 5:
										Ee(t);
										break;
									case 4:
										we(t, t.stateNode.containerInfo);
										break;
									case 10:
										du(t, t.type, t.memoizedProps.value);
										break;
									case 31:
										if (t.memoizedState !== null)
											return ((t.flags |= 128), Cf(t), null);
										break;
									case 13:
										var r = t.memoizedState;
										if (r !== null) {
											if (r.dehydrated !== null)
												return (Sf(t), (t.flags |= 128), null);
											r = hu(e, t, n, !1);
											var i = t.child.childLanes;
											return r || (n & i) !== 0
												? h_(e, t, n)
												: (Sf(t),
													(e = T_(e, t, n)) === null ? null : e.sibling);
										}
										Sf(t);
										break;
									case 19:
										if (t.flags & 128) return C_(e, t, n);
										if (
											((i = !!(e.flags & 128)),
											(r = (n & t.childLanes) !== 0),
											(r ||= (hu(e, t, n, !1), (n & t.childLanes) !== 0)),
											i)
										) {
											if (r) return C_(e, t, n);
											t.flags |= 128;
										}
										if (
											((i = t.memoizedState) !== null &&
												((i.rendering = null),
												(i.tail = null),
												(i.lastEffect = null)),
											tp(t, ep.current),
											r)
										)
											break;
										return null;
									case 22:
										return ((t.lanes = 0), t_(e, t, n, t.pendingProps));
									case 24:
										du(t, wu, e.memoizedState.cache);
								}
								return T_(e, t, n);
							})(e, t, n)
						);
					Cg = !!(e.flags & 131072);
				}
			} else (Cg = !1), z && t.flags & 1048576 && yl(t, pl, t.index);
			switch (((t.lanes = 0), t.tag)) {
				case 16:
					e: {
						var r = t.pendingProps;
						if (((e = yd(t.elementType)), (t.type = e), typeof e == "function"))
							el(e)
								? ((r = fg(e, r)), (t.tag = 1), (t = u_(null, t, e, r, n)))
								: ((t.tag = 0), (t = c_(null, t, e, r, n)));
						else {
							if (e != null) {
								var a = e.$$typeof;
								if (a === M) {
									(t.tag = 11), (t = Tg(null, t, e, r, n));
									break e;
								}
								if (a === re) {
									(t.tag = 14), (t = Eg(null, t, e, r, n));
									break e;
								}
								if (a === j) {
									(t.tag = 10), (t.type = e), (t = w_(null, t, n));
									break e;
								}
							}
							throw ((t = pe(e) || e), Error(i(306, t, "")));
						}
					}
					return t;
				case 0:
					return c_(e, t, t.type, t.pendingProps, n);
				case 1:
					return ((r = t.type), (a = fg(r, t.pendingProps)), u_(e, t, r, a, n));
				case 3:
					e: {
						if ((we(t, t.stateNode.containerInfo), e === null))
							throw Error(i(387));
						r = t.pendingProps;
						var o = t.memoizedState;
						(a = o.element), sf(e, t), mf(t, r, null, n);
						var s = t.memoizedState;
						if (
							((r = s.cache),
							du(t, wu, r),
							r !== o.cache && mu(t, [wu], n, !0),
							pf(),
							(r = s.element),
							o.isDehydrated)
						) {
							if (
								((o = { element: r, isDehydrated: !1, cache: s.cache }),
								(t.updateQueue.baseState = o),
								(t.memoizedState = o),
								t.flags & 256)
							) {
								t = d_(e, t, r, n);
								break e;
							}
							if (r !== a) {
								(a = ll(Error(i(424)), t)), su(a), (t = d_(e, t, r, n));
								break e;
							}
							for (
								e =
									(e = t.stateNode.containerInfo).nodeType === 9
										? e.body
										: e.nodeName === "HTML"
											? e.ownerDocument.body
											: e,
									wl = d8(e.firstChild),
									Cl = t,
									z = !0,
									Tl = null,
									El = !0,
									n = rf(t, null, r, n),
									t.child = n;
								n;
							)
								(n.flags = (n.flags & -3) | 0x8001000), (n = n.sibling);
						} else {
							if ((au(), r === a)) {
								t = T_(e, t, n);
								break e;
							}
							wg(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26:
					return (
						s_(e, t),
						e === null
							? (n = w8(t.type, null, t.pendingProps, null))
								? (t.memoizedState = n)
								: z || (t.stateNode = v6(t.type, t.pendingProps, Se.current, t))
							: (t.memoizedState = w8(
									t.type,
									e.memoizedProps,
									t.pendingProps,
									e.memoizedState,
								)),
						null
					);
				case 27:
					return (
						Ee(t),
						e === null &&
							z &&
							((r = t.stateNode = h8(t.type, t.pendingProps, Se.current)),
							(Cl = t),
							(El = !0),
							(a = wl),
							eb(t.type) ? ((f8 = a), (wl = d8(r.firstChild))) : (wl = a)),
						wg(e, t, t.pendingProps.children, n),
						s_(e, t),
						e === null && (t.flags |= 4194304),
						t.child
					);
				case 5:
					return (
						e === null &&
							z &&
							((a = r = wl) &&
								((r = a8(r, t.type, t.pendingProps, El)) === null
									? (a = !1)
									: ((t.stateNode = r),
										(Cl = t),
										(wl = d8(r.firstChild)),
										(El = !1),
										(a = !0))),
							a || tu(t)),
						Ee(t),
						(a = t.type),
						(o = t.pendingProps),
						(s = e === null ? null : e.memoizedProps),
						(r = o.children),
						y6(a, o) ? (r = null) : s !== null && y6(a, s) && (t.flags |= 32),
						t.memoizedState !== null &&
							((a = gp(e, t, yp, null, null, n)), (Cx._currentValue = a)),
						s_(e, t),
						wg(e, t, r, n),
						t.child
					);
				case 6:
					return (
						e === null &&
							z &&
							((e = n = wl) &&
								((n = o8(n, t.pendingProps, El)) === null
									? (e = !1)
									: ((t.stateNode = n), (Cl = t), (wl = null), (e = !0))),
							e || tu(t)),
						null
					);
				case 13:
					return h_(e, t, n);
				case 4:
					return (
						we(t, t.stateNode.containerInfo),
						(r = t.pendingProps),
						e === null ? (t.child = nf(t, null, r, n)) : wg(e, t, r, n),
						t.child
					);
				case 11:
					return Tg(e, t, t.type, t.pendingProps, n);
				case 7:
					return ((r = t.pendingProps), s_(e, t), wg(e, t, r, n), t.child);
				case 8:
				case 12:
					return (wg(e, t, t.pendingProps.children, n), t.child);
				case 10:
					return w_(e, t, n);
				case 9:
					return (
						(a = t.type._context),
						(r = t.pendingProps.children),
						_u(t),
						(a = vu(a)),
						(r = r(a)),
						(t.flags |= 1),
						wg(e, t, r, n),
						t.child
					);
				case 14:
					return Eg(e, t, t.type, t.pendingProps, n);
				case 15:
					return e_(e, t, t.type, t.pendingProps, n);
				case 19:
					return C_(e, t, n);
				case 31:
					return o_(e, t, n);
				case 22:
					return t_(e, t, n, t.pendingProps);
				case 24:
					return (
						_u(t),
						(r = vu(wu)),
						e === null
							? ((a = ud()) === null &&
									((a = J),
									(o = Tu()),
									(a.pooledCache = o),
									o.refCount++,
									o !== null && (a.pooledCacheLanes |= n),
									(a = o)),
								(t.memoizedState = { parent: r, cache: a }),
								of(t),
								du(t, wu, a))
							: ((e.lanes & n) !== 0 && (sf(e, t), mf(t, null, null, n), pf()),
								(a = e.memoizedState),
								(o = t.memoizedState),
								a.parent === r
									? ((r = o.cache),
										du(t, wu, r),
										r !== a.cache && mu(t, [wu], n, !0))
									: ((a = { parent: r, cache: r }),
										(t.memoizedState = a),
										t.lanes === 0 &&
											(t.memoizedState = t.updateQueue.baseState = a),
										du(t, wu, r))),
						wg(e, t, t.pendingProps.children, n),
						t.child
					);
				case 30:
					return (
						t.stateNode === null &&
							(t.stateNode = {
								autoName: null,
								paired: null,
								clones: null,
								ref: null,
							}),
						(r = t.pendingProps).name != null && r.name !== "auto"
							? (t.flags |= e === null ? 18882560 : 18874368)
							: z && bl(t),
						e !== null && e.memoizedProps.name !== r.name
							? (t.flags |= 4194816)
							: s_(e, t),
						wg(e, t, r.children, n),
						t.child
					);
				case 29:
					throw t.pendingProps;
			}
			throw Error(i(156, t.tag));
		}
		function t1(e) {
			e.flags |= 4;
		}
		function n1(e, t, n, r, i) {
			var a;
			if (
				((a = !!(e.mode & 32)) &&
					(a =
						n === null
							? dx(t, r)
							: dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
				a)
			) {
				if (((e.flags |= 16777216), (i & 335544128) === i)) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (t4()) e.flags |= 8192;
					else throw ((bd = gd), md);
				}
			} else e.flags &= -16777217;
		}
		function r1(e, t) {
			if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
			else if (((e.flags |= 16777216), !fx(t))) {
				if (t4()) e.flags |= 8192;
				else throw ((bd = gd), md);
			}
		}
		function i1(e, t) {
			t !== null && (e.flags |= 4),
				e.flags & 16384 &&
					((t = e.tag === 22 ? 536870912 : un()), (e.lanes |= t), (Sy |= t));
		}
		function a1(e, t) {
			if (!z)
				switch (e.tailMode) {
					case "visible":
						break;
					case "collapsed":
						for (var n = e.tail, r = null; n !== null; )
							n.alternate !== null && (r = n), (n = n.sibling);
						r === null
							? t || e.tail === null
								? (e.tail = null)
								: (e.tail.sibling = null)
							: (r.sibling = null);
						break;
					default:
						for (t = e.tail, n = null; t !== null; )
							t.alternate !== null && (n = t), (t = t.sibling);
						n === null ? (e.tail = null) : (n.sibling = null);
				}
		}
		function o1(e) {
			var t = e.alternate !== null && e.alternate.child === e.child,
				n = 0,
				r = 0;
			if (t)
				for (var i = e.child; i !== null; )
					(n |= i.lanes | i.childLanes),
						(r |= i.subtreeFlags & 0x47f00000),
						(r |= i.flags & 0x47f00000),
						(i.return = e),
						(i = i.sibling);
			else
				for (i = e.child; i !== null; )
					(n |= i.lanes | i.childLanes),
						(r |= i.subtreeFlags),
						(r |= i.flags),
						(i.return = e),
						(i = i.sibling);
			return ((e.subtreeFlags |= r), (e.childLanes = n), t);
		}
		function s1(e, t, n) {
			var r = t.pendingProps;
			switch ((xl(t), t.tag)) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14:
				case 1:
					return (o1(t), null);
				case 3:
					return (
						(n = t.stateNode),
						(r = null),
						e !== null && (r = e.memoizedState.cache),
						t.memoizedState.cache !== r && (t.flags |= 2048),
						fu(wu),
						Te(),
						n.pendingContext &&
							((n.context = n.pendingContext), (n.pendingContext = null)),
						(e === null || e.child === null) &&
							(iu(t)
								? t1(t)
								: e === null ||
									(e.memoizedState.isDehydrated && !(t.flags & 256)) ||
									((t.flags |= 1024), ou())),
						o1(t),
						null
					);
				case 26:
					var a = t.type,
						o = t.memoizedState;
					return (
						e === null
							? (t1(t),
								o === null ? (o1(t), n1(t, a, null, r, n)) : (o1(t), r1(t, o)))
							: o
								? o === e.memoizedState
									? (o1(t), (t.flags &= -16777217))
									: (t1(t), o1(t), r1(t, o))
								: ((e = e.memoizedProps) !== r && t1(t),
									o1(t),
									n1(t, a, e, r, n)),
						null
					);
				case 27:
					if (
						(et(t),
						(n = Se.current),
						(a = t.type),
						e !== null && t.stateNode != null)
					)
						e.memoizedProps !== r && t1(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error(i(166));
							return (o1(t), (t.subtreeFlags &= -33554433), null);
						}
						(e = be.current),
							iu(t) ? nu(t, e) : ((e = h8(a, r, n)), (t.stateNode = e), t1(t));
					}
					return (o1(t), (t.subtreeFlags &= -33554433), null);
				case 5:
					if ((et(t), (a = t.type), e !== null && t.stateNode != null))
						e.memoizedProps !== r && t1(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error(i(166));
							return (o1(t), (t.subtreeFlags &= -33554433), null);
						}
						if (((o = be.current), iu(t))) nu(t, o);
						else {
							var s = h6(Se.current);
							switch (o) {
								case 1:
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case 2:
									o = s.createElementNS(
										"http://www.w3.org/1998/Math/MathML",
										a,
									);
									break;
								default:
									switch (a) {
										case "svg":
											o = s.createElementNS("http://www.w3.org/2000/svg", a);
											break;
										case "math":
											o = s.createElementNS(
												"http://www.w3.org/1998/Math/MathML",
												a,
											);
											break;
										case "script":
											(o = s.createElement("div")),
												(o.innerHTML = "<script><\/script>"),
												(o = o.removeChild(o.firstChild));
											break;
										case "select":
											(o =
												typeof r.is == "string"
													? s.createElement("select", { is: r.is })
													: s.createElement("select")),
												r.multiple
													? (o.multiple = !0)
													: r.size && (o.size = r.size);
											break;
										default:
											o =
												typeof r.is == "string"
													? s.createElement(a, { is: r.is })
													: s.createElement(a);
									}
							}
							(o[xn] = t), (o[Sn] = r);
							e: for (s = t.child; s !== null; ) {
								if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
								else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
									(s.child.return = s), (s = s.child);
									continue;
								}
								if (s === t) break;
								for (; s.sibling === null; ) {
									if (s.return === null || s.return === t) break e;
									s = s.return;
								}
								(s.sibling.return = s.return), (s = s.sibling);
							}
							switch (((t.stateNode = o), l6(o, a, r), a)) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break;
								case "img":
									r = !0;
									break;
								default:
									r = !1;
							}
							r && t1(t);
						}
					}
					return (
						o1(t),
						(t.subtreeFlags &= -33554433),
						n1(
							t,
							t.type,
							e === null ? null : e.memoizedProps,
							t.pendingProps,
							n,
						),
						null
					);
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && t1(t);
					else {
						if (typeof r != "string" && t.stateNode === null)
							throw Error(i(166));
						if (((e = Se.current), iu(t))) {
							if (
								((e = t.stateNode),
								(n = t.memoizedProps),
								(r = null),
								(a = Cl) !== null)
							)
								switch (a.tag) {
									case 27:
									case 5:
										r = a.memoizedProps;
								}
							(e[xn] = t),
								(e = !!(
									e.nodeValue === n ||
									(r !== null && !0 === r.suppressHydrationWarning) ||
									o6(e.nodeValue, n)
								)) || tu(t, !0);
						} else
							(e = h6(e).createTextNode(r)), (e[xn] = t), (t.stateNode = e);
					}
					return (o1(t), null);
				case 31:
					if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
						if (((r = iu(t)), n !== null)) {
							if (e === null) {
								if (!r) throw Error(i(318));
								if (
									((e = t.memoizedState),
									!(e = e === null ? null : e.dehydrated))
								)
									throw Error(i(557));
								e[xn] = t;
							} else
								au(),
									!(t.flags & 128) && (t.memoizedState = null),
									(t.flags |= 4);
							o1(t), (e = !1);
						} else
							(n = ou()),
								e !== null &&
									e.memoizedState !== null &&
									(e.memoizedState.hydrationErrors = n),
								(e = !0);
						if (!e) return t.flags & 256 ? (Ef(t), t) : (Ef(t), null);
						if (t.flags & 128) throw Error(i(558));
					}
					return (o1(t), null);
				case 13:
					if (
						((r = t.memoizedState),
						e === null ||
							(e.memoizedState !== null && e.memoizedState.dehydrated !== null))
					) {
						if (((a = iu(t)), r !== null && r.dehydrated !== null)) {
							if (e === null) {
								if (!a) throw Error(i(318));
								if (
									((a = t.memoizedState),
									!(a = a === null ? null : a.dehydrated))
								)
									throw Error(i(317));
								a[xn] = t;
							} else
								au(),
									!(t.flags & 128) && (t.memoizedState = null),
									(t.flags |= 4);
							o1(t), (a = !1);
						} else
							(a = ou()),
								e !== null &&
									e.memoizedState !== null &&
									(e.memoizedState.hydrationErrors = a),
								(a = !0);
						if (!a) return t.flags & 256 ? (Ef(t), t) : (Ef(t), null);
					}
					return (
						Ef(t),
						t.flags & 128
							? ((t.lanes = n), t)
							: ((n = r !== null),
								(e = e !== null && e.memoizedState !== null),
								n &&
									((r = t.child),
									(a = null),
									r.alternate !== null &&
										r.alternate.memoizedState !== null &&
										r.alternate.memoizedState.cachePool !== null &&
										(a = r.alternate.memoizedState.cachePool.pool),
									(o = null),
									r.memoizedState !== null &&
										r.memoizedState.cachePool !== null &&
										(o = r.memoizedState.cachePool.pool),
									o !== a && (r.flags |= 2048)),
								n !== e && n && (t.child.flags |= 8192),
								i1(t, t.updateQueue),
								o1(t),
								null)
					);
				case 4:
					return (
						Te(),
						e === null && C3(t.stateNode.containerInfo),
						(t.flags |= 67108864),
						o1(t),
						null
					);
				case 10:
					return (fu(t.type), o1(t), null);
				case 19:
					if ((np(t), (r = t.memoizedState) === null)) return (o1(t), null);
					if (((a = !!(t.flags & 128)), (o = r.rendering) === null)) {
						if (a) a1(r, !1);
						else {
							if (_y !== 0 || (e !== null && e.flags & 128))
								for (e = t.child; e !== null; ) {
									if ((o = rp(e)) !== null) {
										for (
											t.flags |= 128,
												a1(r, !1),
												e = o.updateQueue,
												t.updateQueue = e,
												i1(t, e),
												t.subtreeFlags = 0,
												e = n,
												n = t.child;
											n !== null;
										)
											nl(n, e), (n = n.sibling);
										return (
											tp(t, (ep.current & 1) | 2),
											z && vl(t, r.treeForkCount),
											t.child
										);
									}
									e = e.sibling;
								}
							r.tail !== null &&
								pt() > t2 &&
								((t.flags |= 128), (a = !0), a1(r, !1), (t.lanes = 4194304));
						}
					} else {
						if (!a) {
							if ((e = rp(o)) !== null) {
								if (
									((t.flags |= 128),
									(a = !0),
									(e = e.updateQueue),
									(t.updateQueue = e),
									i1(t, e),
									a1(r, !0),
									r.tail === null &&
										r.tailMode !== "collapsed" &&
										r.tailMode !== "visible" &&
										!o.alternate &&
										!z)
								)
									return (o1(t), null);
							} else
								2 * pt() - r.renderingStartTime > t2 &&
									n !== 536870912 &&
									((t.flags |= 128), (a = !0), a1(r, !1), (t.lanes = 4194304));
						}
						r.isBackwards
							? ((o.sibling = t.child), (t.child = o))
							: ((e = r.last) === null ? (t.child = o) : (e.sibling = o),
								(r.last = o));
					}
					if (r.tail !== null) {
						e = r.tail;
						e: {
							for (n = e; n !== null; ) {
								if (n.alternate !== null) {
									n = !1;
									break e;
								}
								n = n.sibling;
							}
							n = !0;
						}
						return (
							(r.rendering = e),
							(r.tail = e.sibling),
							(r.renderingStartTime = pt()),
							(e.sibling = null),
							(o = ep.current),
							(o = a ? (o & 1) | 2 : o & 1),
							r.tailMode === "visible" || r.tailMode === "collapsed" || !n || z
								? tp(t, o)
								: ((n = o), I(V, t), I(ep, n), xf === null && (xf = t)),
							z && vl(t, r.treeForkCount),
							e
						);
					}
					return (o1(t), null);
				case 22:
				case 23:
					return (
						Ef(t),
						bf(),
						(r = t.memoizedState !== null),
						e === null
							? r && (t.flags |= 8192)
							: (e.memoizedState !== null) !== r && (t.flags |= 8192),
						r
							? n & 536870912 &&
								!(t.flags & 128) &&
								(o1(t), t.subtreeFlags & 6 && (t.flags |= 8192))
							: o1(t),
						(n = t.updateQueue) !== null && i1(t, n.retryQueue),
						(n = null),
						e !== null &&
							e.memoizedState !== null &&
							e.memoizedState.cachePool !== null &&
							(n = e.memoizedState.cachePool.pool),
						(r = null),
						t.memoizedState !== null &&
							t.memoizedState.cachePool !== null &&
							(r = t.memoizedState.cachePool.pool),
						r !== n && (t.flags |= 2048),
						e !== null && ye(ld),
						null
					);
				case 24:
					return (
						(n = null),
						e !== null && (n = e.memoizedState.cache),
						t.memoizedState.cache !== n && (t.flags |= 2048),
						fu(wu),
						o1(t),
						null
					);
				case 25:
					return null;
				case 30:
					return ((t.flags |= 33554432), o1(t), null);
			}
			throw Error(i(156, t.tag));
		}
		function c1(e, t) {
			switch ((xl(t), t.tag)) {
				case 1:
					return (e = t.flags) & 65536
						? ((t.flags = (e & -65537) | 128), t)
						: null;
				case 3:
					return (
						fu(wu),
						Te(),
						(e = t.flags) & 65536 && !(e & 128)
							? ((t.flags = (e & -65537) | 128), t)
							: null
					);
				case 26:
				case 27:
				case 5:
					return (et(t), null);
				case 31:
					if (t.memoizedState !== null) {
						if ((Ef(t), t.alternate === null)) throw Error(i(340));
						au();
					}
					return (e = t.flags) & 65536
						? ((t.flags = (e & -65537) | 128), t)
						: null;
				case 13:
					if (
						(Ef(t), (e = t.memoizedState) !== null && e.dehydrated !== null)
					) {
						if (t.alternate === null) throw Error(i(340));
						au();
					}
					return (e = t.flags) & 65536
						? ((t.flags = (e & -65537) | 128), t)
						: null;
				case 19:
					return (
						np(t),
						(e = t.flags) & 65536
							? ((t.flags = (e & -65537) | 128),
								(e = t.memoizedState) !== null &&
									((e.rendering = null), (e.tail = null)),
								(t.flags |= 4),
								t)
							: null
					);
				case 4:
					return (Te(), null);
				case 10:
					return (fu(t.type), null);
				case 22:
				case 23:
					return (
						Ef(t),
						bf(),
						e !== null && ye(ld),
						(e = t.flags) & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
					);
				case 24:
					return (fu(wu), null);
				default:
					return null;
			}
		}
		function l1(e, t) {
			switch ((xl(t), t.tag)) {
				case 3:
					fu(wu), Te();
					break;
				case 26:
				case 27:
				case 5:
					et(t);
					break;
				case 4:
					Te();
					break;
				case 31:
					t.memoizedState !== null && Ef(t);
					break;
				case 13:
					Ef(t);
					break;
				case 19:
					np(t);
					break;
				case 10:
					fu(t.type);
					break;
				case 22:
				case 23:
					Ef(t), bf(), e !== null && ye(ld);
					break;
				case 24:
					fu(wu);
			}
		}
		function u1(e, t) {
			try {
				var n = t.updateQueue,
					r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e) {
							r = void 0;
							var a = n.create,
								o = n.inst;
							(r = a()), (o.destroy = r);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Q(t, t.return, e);
			}
		}
		function d1(e, t, n) {
			try {
				var r = t.updateQueue,
					i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst,
								s = o.destroy;
							if (s !== void 0) {
								(o.destroy = void 0), (i = t);
								var c = n,
									l = s;
								try {
									l();
								} catch (e) {
									Q(i, c, e);
								}
							}
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Q(t, t.return, e);
			}
		}
		function f1(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				try {
					B(t, n);
				} catch (t) {
					Q(e, e.return, t);
				}
			}
		}
		function p1(e, t, n) {
			(n.props = fg(e.type, e.memoizedProps)), (n.state = e.memoizedState);
			try {
				n.componentWillUnmount();
			} catch (n) {
				Q(e, t, n);
			}
		}
		function m1(e, t) {
			try {
				var n = e.ref;
				if (n !== null) {
					switch (e.tag) {
						case 26:
						case 27:
						case 5:
							var r = e.stateNode;
							break;
						case 30:
							var i = e.stateNode,
								a = dc(e.memoizedProps, i);
							(i.ref === null || i.ref.name !== a) && (i.ref = db(a)),
								(r = i.ref);
							break;
						case 7:
							if (e.stateNode === null) {
								var o = new fb(e);
								d(e.child, !1, e8, o, void 0, void 0), (e.stateNode = o);
							}
							r = e.stateNode;
							break;
						default:
							r = e.stateNode;
					}
					typeof n == "function" ? (e.refCleanup = n(r)) : (n.current = r);
				}
			} catch (n) {
				Q(e, t, n);
			}
		}
		function h1(e, t) {
			var n = e.ref,
				r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function")
					try {
						r();
					} catch (n) {
						Q(e, t, n);
					} finally {
						(e.refCleanup = null),
							(e = e.alternate) != null && (e.refCleanup = null);
					}
				else if (typeof n == "function")
					try {
						n(null);
					} catch (n) {
						Q(e, t, n);
					}
				else n.current = null;
			}
		}
		function g1(e, t) {
			if (
				(e.tag === 5 || e.tag === 27 || e.tag === 6) &&
				e.alternate === null &&
				t !== null
			)
				for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
		}
		function _1(e) {
			for (
				var t = e.return;
				t !== null && (b1(t) && n8(e.stateNode, t.stateNode), !y1(t));
			)
				t = t.return;
		}
		function v1(e) {
			for (
				var t = e.return;
				t !== null && (b1(t) && r8(e.stateNode, t.stateNode), !y1(t));
			)
				t = t.return;
		}
		function y1(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 27;
		}
		function b1(e) {
			return e && e.tag === 7 && e.stateNode !== null;
		}
		function x1(e) {
			var t = e.type,
				n = e.memoizedProps,
				r = e.stateNode;
			try {
				switch (t) {
					case "button":
					case "input":
					case "select":
					case "textarea":
						n.autoFocus && r.focus();
						break;
					case "img":
						n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
				}
			} catch (t) {
				Q(e, e.return, t);
			}
		}
		function S1(e, t, n) {
			try {
				var r = e.stateNode;
				d6(r, e.type, n, t), (r[Sn] = t);
			} catch (t) {
				Q(e, e.return, t);
			}
		}
		function C1(e) {
			return (
				e.tag === 5 ||
				e.tag === 3 ||
				e.tag === 26 ||
				(e.tag === 27 && eb(e.type)) ||
				e.tag === 4
			);
		}
		function w1(e) {
			e: for (;;) {
				for (; e.sibling === null; ) {
					if (e.return === null || C1(e.return)) return null;
					e = e.return;
				}
				for (
					e.sibling.return = e.return, e = e.sibling;
					e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
				) {
					if (
						(e.tag === 27 && eb(e.type)) ||
						e.flags & 2 ||
						e.child === null ||
						e.tag === 4
					)
						continue e;
					(e.child.return = e), (e = e.child);
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function T1(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6)
				(i = e.stateNode),
					t
						? (n.nodeType === 9
								? n.body
								: n.nodeName === "HTML"
									? n.ownerDocument.body
									: n
							).insertBefore(i, t)
						: ((t =
								n.nodeType === 9
									? n.body
									: n.nodeName === "HTML"
										? n.ownerDocument.body
										: n).appendChild(i),
							(n = n._reactRootContainer) != null ||
								t.onclick !== null ||
								(t.onclick = mi)),
					g1(e, r),
					(L = !0);
			else if (
				i !== 4 &&
				(i === 27 &&
					(g1(e, r), (r = null), eb(e.type) && ((n = e.stateNode), (t = null))),
				(e = e.child) !== null)
			)
				for (T1(e, t, n, r), e = e.sibling; e !== null; )
					T1(e, t, n, r), (e = e.sibling);
		}
		function E1(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6)
				(i = e.stateNode),
					t ? n.insertBefore(i, t) : n.appendChild(i),
					g1(e, r),
					(L = !0);
			else if (
				i !== 4 &&
				(i === 27 && (g1(e, r), (r = null), eb(e.type) && (n = e.stateNode)),
				(e = e.child) !== null)
			)
				for (E1(e, t, n, r), e = e.sibling; e !== null; )
					E1(e, t, n, r), (e = e.sibling);
		}
		function e0(e) {
			var t = e.stateNode,
				n = e.memoizedProps;
			try {
				for (var r = e.type, i = t.attributes; i.length; )
					t.removeAttributeNode(i[0]);
				l6(t, r, n), (t[xn] = e), (t[Sn] = n);
			} catch (t) {
				Q(e, e.return, t);
			}
		}
		var t0 = !1,
			n0 = null;
		function r0(e) {
			(e.tag === 30 || e.subtreeFlags & 33554432) && (t0 = !0);
		}
		var i0 = null;
		function a0() {
			var e = i0;
			return ((i0 = null), e);
		}
		var o0 = 0;
		function s0(e, t, n, r, i) {
			return ((o0 = 0), c0(e.child, t, n, r, i));
		}
		function c0(e, t, n, r, i) {
			for (var a = !1; e !== null; ) {
				if (e.tag === 5) {
					var o = e.stateNode;
					if (r !== null) {
						var s = ob(o);
						r.push(s), s.view && (a = !0);
					} else a || (ob(o).view && (a = !0));
					(t0 = !0), rb(o, o0 === 0 ? t : t + "_" + o0, n), o0++;
				} else
					(e.tag === 22 && e.memoizedState !== null) ||
						(e.tag === 30 && i) ||
						(c0(e.child, t, n, r, i) && (a = !0));
				e = e.sibling;
			}
			return a;
		}
		function l0(e, t) {
			for (; e !== null; )
				e.tag === 5
					? ib(e.stateNode, e.memoizedProps)
					: (e.tag === 22 && e.memoizedState !== null) ||
						(e.tag === 30 && t) ||
						l0(e.child, t),
					(e = e.sibling);
		}
		function u0(e) {
			if (e.subtreeFlags & 18874368)
				for (e = e.child; e !== null; ) {
					if (
						(e.tag !== 22 || e.memoizedState === null) &&
						(u0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
					) {
						var t = e.memoizedProps;
						if (t.name == null || t.name === "auto") throw Error(i(544));
						var n = t.name;
						(t = pc(t.default, t.share)) !== "none" &&
							(s0(e, n, t, null, !1) || l0(e.child, !1));
					}
					e = e.sibling;
				}
		}
		function U(e, t) {
			if (e.tag === 30) {
				var n = e.stateNode,
					r = e.memoizedProps,
					i = dc(r, n),
					a = pc(r.default, n.paired ? r.share : r.enter);
				a === "none"
					? u0(e)
					: s0(e, i, a, null, !1)
						? (u0(e), n.paired || t || v2(e, r.onEnter))
						: l0(e.child, !1);
			} else if (e.subtreeFlags & 33554432)
				for (e = e.child; e !== null; ) U(e, t), (e = e.sibling);
			else u0(e);
		}
		function d0(e) {
			if (n0 !== null && n0.size !== 0) {
				var t = n0;
				if (e.subtreeFlags & 18874368)
					for (e = e.child; e !== null; ) {
						if (e.tag !== 22 || e.memoizedState === null) {
							if (e.tag === 30 && e.flags & 18874368) {
								var n = e.memoizedProps,
									r = n.name;
								if (r != null && r !== "auto") {
									var i = t.get(r);
									if (i !== void 0) {
										var a = pc(n.default, n.share);
										if (
											(a !== "none" &&
												(s0(e, r, a, null, !1)
													? ((a = e.stateNode),
														(i.paired = a),
														(a.paired = i),
														v2(e, n.onShare))
													: l0(e.child, !1)),
											t.delete(r),
											t.size === 0)
										)
											break;
									}
								}
							}
							d0(e);
						}
						e = e.sibling;
					}
			}
		}
		function f0(e) {
			if (e.tag === 30) {
				var t = e.memoizedProps,
					n = dc(t, e.stateNode),
					r = n0 === null ? void 0 : n0.get(n),
					i = pc(t.default, r === void 0 ? t.exit : t.share);
				i !== "none" &&
					(s0(e, n, i, null, !1)
						? r === void 0
							? v2(e, t.onExit)
							: ((i = e.stateNode),
								(r.paired = i),
								(i.paired = r),
								n0.delete(n),
								v2(e, t.onShare))
						: l0(e.child, !1)),
					n0 !== null && d0(e);
			} else if (e.subtreeFlags & 33554432)
				for (e = e.child; e !== null; ) f0(e), (e = e.sibling);
			else n0 !== null && d0(e);
		}
		function p0(e) {
			for (e = e.child; e !== null; ) {
				if (e.tag === 30) {
					var t = e.memoizedProps,
						n = dc(t, e.stateNode);
					(t = pc(t.default, t.update)),
						(e.flags &= -5),
						t !== "none" && s0(e, n, t, (e.memoizedState = []), !1);
				} else e.subtreeFlags & 33554432 && p0(e);
				e = e.sibling;
			}
		}
		function m0(e) {
			if (e.subtreeFlags & 18874368)
				for (e = e.child; e !== null; ) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var t = e.stateNode;
							t.paired !== null && ((t.paired = null), l0(e.child, !1));
						}
						m0(e);
					}
					e = e.sibling;
				}
		}
		function h0(e) {
			if (e.tag === 30) (e.stateNode.paired = null), l0(e.child, !1), m0(e);
			else if (e.subtreeFlags & 33554432)
				for (e = e.child; e !== null; ) h0(e), (e = e.sibling);
			else m0(e);
		}
		function g0(e) {
			for (e = e.child; e !== null; )
				e.tag === 30 ? l0(e.child, !1) : e.subtreeFlags & 33554432 && g0(e),
					(e = e.sibling);
		}
		function _0(e, t, n, r, i, a, o) {
			for (var s = !1; t !== null; ) {
				if (t.tag === 5) {
					var c = t.stateNode;
					if (a !== null && o0 < a.length) {
						var l = a[o0],
							u = ob(c);
						(l.view || u.view) && (s = !0);
						var d;
						if ((d = !(e.flags & 4))) {
							if (u.clip) d = !0;
							else {
								d = l.rect;
								var f = u.rect;
								d =
									d.y !== f.y ||
									d.x !== f.x ||
									d.height !== f.height ||
									d.width !== f.width;
							}
						}
						d && (e.flags |= 4),
							u.abs
								? (u = !l.abs)
								: ((l = l.rect),
									(u = u.rect),
									(u = l.height !== u.height || l.width !== u.width)),
							u && (e.flags |= 32);
					} else e.flags |= 32;
					e.flags & 4 && rb(c, o0 === 0 ? n : n + "_" + o0, i),
						(s && e.flags & 4) ||
							(i0 === null && (i0 = []),
							i0.push(c, o0 === 0 ? r : r + "_" + o0, t.memoizedProps)),
						o0++;
				} else
					(t.tag !== 22 || t.memoizedState === null) &&
						(t.tag === 30 && o
							? (e.flags |= t.flags & 32)
							: _0(e, t.child, n, r, i, a, o) && (s = !0));
				t = t.sibling;
			}
			return s;
		}
		function v0(e, t) {
			for (e = e.child; e !== null; ) {
				if (e.tag === 30) {
					var n = e.memoizedProps,
						r = e.stateNode,
						i = dc(n, r),
						a = pc(n.default, n.update);
					if (t) {
						r = r.clones;
						var o = r === null ? null : r.map(sb);
					} else (o = e.memoizedState), (e.memoizedState = null);
					r = e;
					var s = e.child;
					(o0 = 0),
						(i = _0(r, s, i, i, a, o, !1)),
						e.flags & 4 && i && (t || v2(e, n.onUpdate));
				} else e.subtreeFlags & 33554432 && v0(e, t);
				e = e.sibling;
			}
		}
		var y0 = !1,
			W = !1,
			b0 = !1,
			x0 = !1,
			G = typeof WeakSet == "function" ? WeakSet : Set,
			S0 = null,
			C0 = !1,
			w0 = !1,
			T0 = !1,
			E0 = !1;
		function ev(e, t, n) {
			if (((e = e.containerInfo), (p6 = i5), (e = ms(e)), hs(e))) {
				if ("selectionStart" in e)
					var r = { start: e.selectionStart, end: e.selectionEnd };
				else
					e: {
						r = ((r = e.ownerDocument) && r.defaultView) || window;
						var i = r.getSelection && r.getSelection();
						if (i && i.rangeCount !== 0) {
							r = i.anchorNode;
							var a = i.anchorOffset,
								o = i.focusNode;
							i = i.focusOffset;
							try {
								r.nodeType, o.nodeType;
							} catch {
								r = null;
								break e;
							}
							var s = 0,
								c = -1,
								l = -1,
								u = 0,
								d = 0,
								f = e,
								p = null;
							t: for (;;) {
								for (
									var m;
									f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
										f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
										f.nodeType === 3 && (s += f.nodeValue.length),
										(m = f.firstChild) !== null;
								)
									(p = f), (f = m);
								for (;;) {
									if (f === e) break t;
									if (
										(p === r && ++u === a && (c = s),
										p === o && ++d === i && (l = s),
										(m = f.nextSibling) !== null)
									)
										break;
									(f = p), (p = f.parentNode);
								}
								f = m;
							}
							r = c === -1 || l === -1 ? null : { start: c, end: l };
						} else r = null;
					}
				r ||= { start: 0, end: 0 };
			} else r = null;
			for (
				m6 = { focusedElem: e, selectionRange: r },
					i5 = !1,
					n = (n & 335544064) === n,
					S0 = t,
					t = n ? 9270 : 1024;
				S0 !== null;
			) {
				if (((e = S0), n && (r = e.deletions) !== null))
					for (a = 0; a < r.length; a++) n && f0(r[a]);
				if (e.alternate === null && e.flags & 2) n && r0(e), tv(n);
				else {
					if (e.tag === 22) {
						if (((r = e.alternate), e.memoizedState !== null)) {
							r !== null && r.memoizedState === null && n && f0(r), tv(n);
							continue;
						}
						if (r !== null && r.memoizedState !== null) {
							n && r0(e), tv(n);
							continue;
						}
					}
					(r = e.child),
						(e.subtreeFlags & t) !== 0 && r !== null
							? ((r.return = e), (S0 = r))
							: (n && p0(e), tv(n));
				}
			}
			n0 = null;
		}
		function tv(e) {
			for (; S0 !== null; ) {
				var t = S0,
					n = e,
					r = t.alternate,
					a = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						break;
					case 1:
						if (a & 1024 && r !== null) {
							(n = void 0), (a = r.memoizedProps), (r = r.memoizedState);
							var o = t.stateNode;
							try {
								var s = fg(t.type, a);
								(n = o.getSnapshotBeforeUpdate(s, r)),
									(o.__reactInternalSnapshotBeforeUpdate = n);
							} catch (e) {
								Q(t, t.return, e);
							}
						}
						break;
					case 3:
						if (a & 1024) {
							if (((r = t.stateNode.containerInfo), (n = r.nodeType) === 9))
								i8(r);
							else if (n === 1)
								switch (r.nodeName) {
									case "HEAD":
									case "HTML":
									case "BODY":
										i8(r);
										break;
									default:
										r.textContent = "";
								}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17:
						break;
					case 30:
						n &&
							r !== null &&
							((n = dc(r.memoizedProps, r.stateNode)),
							(a = t.memoizedProps),
							(a = pc(a.default, a.update)) !== "none" &&
								s0(r, n, a, (r.memoizedState = []), !0));
						break;
					default:
						if (a & 1024) throw Error(i(163));
				}
				if ((r = t.sibling) !== null) {
					(r.return = t.return), (S0 = r);
					break;
				}
				S0 = t.return;
			}
		}
		function nv(e, t, n) {
			var r = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					bv(e, n), r & 4 && u1(5, n);
					break;
				case 1:
					if ((bv(e, n), r & 4)) {
						if (((e = n.stateNode), t === null))
							try {
								e.componentDidMount();
							} catch (e) {
								Q(n, n.return, e);
							}
						else {
							var i = fg(n.type, t.memoizedProps);
							t = t.memoizedState;
							try {
								e.componentDidUpdate(
									i,
									t,
									e.__reactInternalSnapshotBeforeUpdate,
								);
							} catch (e) {
								Q(n, n.return, e);
							}
						}
					}
					r & 64 && f1(n), r & 512 && m1(n, n.return);
					break;
				case 3:
					if ((bv(e, n), r & 64 && (e = n.updateQueue) !== null)) {
						if (((t = null), n.child !== null))
							switch (n.child.tag) {
								case 27:
								case 5:
								case 1:
									t = n.child.stateNode;
							}
						try {
							B(e, t);
						} catch (e) {
							Q(n, n.return, e);
						}
					}
					break;
				case 27:
					t === null && r & 4 && e0(n);
				case 26:
				case 5:
					bv(e, n), t === null && r & 4 && x1(n), r & 512 && m1(n, n.return);
					break;
				case 12:
					bv(e, n);
					break;
				case 31:
					bv(e, n), r & 4 && uv(e, n);
					break;
				case 13:
					bv(e, n),
						r & 4 && dv(e, n),
						r & 64 &&
							(e = n.memoizedState) !== null &&
							(e = e.dehydrated) !== null &&
							((n = E4.bind(null, n)), u8(e, n));
					break;
				case 22:
					if (!(r = n.memoizedState !== null || y0)) {
						var a = (t !== null && t.memoizedState !== null) || W;
						(t = y0),
							(i = W),
							(y0 = r),
							(W = a) && !i
								? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), Sv(e, n, r))
								: bv(e, n),
							(y0 = t),
							(W = i);
					}
					break;
				case 30:
					bv(e, n), r & 512 && m1(n, n.return);
					break;
				case 7:
					r & 512 && m1(n, n.return);
				default:
					bv(e, n);
			}
		}
		function K(e, t) {
			for (e = e.child; e !== null; ) rv(e, t), (e = e.sibling);
		}
		function rv(e, t) {
			switch (e.tag) {
				case 5:
				case 26:
					try {
						var n = e.stateNode;
						if (t) {
							var r = n.style;
							typeof r.setProperty == "function"
								? r.setProperty("display", "none", "important")
								: (r.display = "none");
						} else {
							var i = e.stateNode,
								a = e.memoizedProps.style,
								o = a != null && Object.hasOwn(a, "display") ? a.display : null;
							i.style.display =
								o == null || typeof o == "boolean" ? "" : ("" + o).trim();
						}
					} catch (t) {
						Q(e, e.return, t);
					}
					iv(e, t);
					break;
				case 6:
					try {
						(e.stateNode.nodeValue = t ? "" : e.memoizedProps), (L = !0);
					} catch (t) {
						Q(e, e.return, t);
					}
					break;
				case 18:
					try {
						var s = e.stateNode;
						t ? nb(s, !0) : nb(e.stateNode, !1);
					} catch (t) {
						Q(e, e.return, t);
					}
					break;
				case 22:
				case 23:
					e.memoizedState === null && K(e, t);
					break;
				default:
					K(e, t);
			}
		}
		function iv(e, t) {
			if (e.subtreeFlags & 67108864)
				for (e = e.child; e !== null; ) {
					e: {
						var n = e,
							r = t;
						switch (n.tag) {
							case 4:
								rv(n, r);
								break e;
							case 22:
								n.memoizedState === null && iv(n, r);
								break e;
							default:
								iv(n, r);
						}
					}
					e = e.sibling;
				}
		}
		function av(e) {
			var t = e.alternate;
			t !== null && ((e.alternate = null), av(t)),
				(e.child = null),
				(e.deletions = null),
				(e.sibling = null),
				e.tag === 5 && (t = e.stateNode) !== null && rr(t),
				(e.stateNode = null),
				(e.return = null),
				(e.dependencies = null),
				(e.memoizedProps = null),
				(e.memoizedState = null),
				(e.pendingProps = null),
				(e.stateNode = null),
				(e.updateQueue = null);
		}
		var ov = null,
			sv = !1;
		function cv(e, t, n) {
			for (n = n.child; n !== null; ) lv(e, t, n), (n = n.sibling);
		}
		function lv(e, t, n) {
			if (Ct && typeof Ct.onCommitFiberUnmount == "function")
				try {
					Ct.onCommitFiberUnmount(St, n);
				} catch {}
			switch (n.tag) {
				case 26:
					W || h1(n, t),
						cv(e, t, n),
						n.memoizedState
							? n.memoizedState.count--
							: n.stateNode &&
								!W &&
								(n = n.stateNode).parentNode.removeChild(n);
					break;
				case 27:
					W || h1(n, t), v1(n);
					var r = ov,
						i = sv;
					eb(n.type) && ((ov = n.stateNode), (sv = !1)),
						cv(e, t, n),
						g8(n.stateNode, n.type, n.memoizedProps),
						(ov = r),
						(sv = i);
					break;
				case 5:
					W || h1(n, t), v1(n);
				case 6:
					if (
						(n.tag === 6 && v1(n),
						(r = ov),
						(i = sv),
						(ov = null),
						cv(e, t, n),
						(ov = r),
						(sv = i),
						ov !== null)
					) {
						if (sv)
							try {
								(ov.nodeType === 9
									? ov.body
									: ov.nodeName === "HTML"
										? ov.ownerDocument.body
										: ov
								).removeChild(n.stateNode),
									(L = !0);
							} catch (e) {
								Q(n, t, e);
							}
						else
							try {
								ov.removeChild(n.stateNode), (L = !0);
							} catch (e) {
								Q(n, t, e);
							}
					}
					break;
				case 18:
					ov !== null &&
						(sv
							? ((e = ov),
								tb(
									e.nodeType === 9
										? e.body
										: e.nodeName === "HTML"
											? e.ownerDocument.body
											: e,
									n.stateNode,
								),
								n7(e))
							: tb(ov, n.stateNode));
					break;
				case 4:
					(r = ov),
						(i = sv),
						(ov = n.stateNode.containerInfo),
						(sv = !0),
						cv(e, t, n),
						(ov = r),
						(sv = i);
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					d1(2, n, t), W || d1(4, n, t), cv(e, t, n);
					break;
				case 1:
					W ||
						(h1(n, t),
						typeof (r = n.stateNode).componentWillUnmount == "function" &&
							p1(n, t, r)),
						cv(e, t, n);
					break;
				case 21:
					cv(e, t, n);
					break;
				case 22:
					(W = (r = W) || n.memoizedState !== null), cv(e, t, n), (W = r);
					break;
				case 30:
					h1(n, t), cv(e, t, n);
					break;
				case 7:
					W || h1(n, t), cv(e, t, n);
					break;
				default:
					cv(e, t, n);
			}
		}
		function uv(e, t) {
			if (
				t.memoizedState === null &&
				(e = t.alternate) !== null &&
				(e = e.memoizedState) !== null
			) {
				e = e.dehydrated;
				try {
					n7(e);
				} catch (e) {
					Q(t, t.return, e);
				}
			}
		}
		function dv(e, t) {
			if (
				t.memoizedState === null &&
				(e = t.alternate) !== null &&
				(e = e.memoizedState) !== null &&
				(e = e.dehydrated) !== null
			)
				try {
					n7(e);
				} catch (e) {
					Q(t, t.return, e);
				}
		}
		function fv(e, t) {
			var n = ((e) => {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return (t === null && (t = e.stateNode = new G()), t);
					case 22:
						return (
							(e = e.stateNode),
							(t = e._retryCache) === null && (t = e._retryCache = new G()),
							t
						);
					default:
						throw Error(i(435, e.tag));
				}
			})(e);
			t.forEach((t) => {
				if (!n.has(t)) {
					n.add(t);
					var r = e3.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function pv(e, t, n) {
			var r = t.deletions;
			if (r !== null)
				for (var a = 0; a < r.length; a++) {
					var o = r[a],
						s = e,
						c = t,
						l = c;
					e: for (; l !== null; ) {
						switch (l.tag) {
							case 27:
								if (eb(l.type)) {
									(ov = l.stateNode), (sv = !1);
									break e;
								}
								break;
							case 5:
								(ov = l.stateNode), (sv = !1);
								break e;
							case 3:
							case 4:
								(ov = l.stateNode.containerInfo), (sv = !0);
								break e;
						}
						l = l.return;
					}
					if (ov === null) throw Error(i(160));
					lv(s, c, o),
						(ov = null),
						(sv = !1),
						(s = o.alternate) !== null && (s.return = null),
						(o.return = null);
				}
			if (t.subtreeFlags & 13886)
				for (t = t.child; t !== null; ) hv(t, e, n), (t = t.sibling);
		}
		var mv = null;
		function hv(e, t, n) {
			var r = e.alternate,
				a = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					if (
						a & 4 &&
						((r = e.updateQueue), (r = r === null ? null : r.events) !== null)
					)
						for (var o = 0; o < r.length; o++) {
							var s = r[o];
							s.ref.impl = s.nextImpl;
						}
					pv(t, e, n),
						gv(e),
						a & 4 && (d1(3, e, e.return), u1(3, e), d1(5, e, e.return));
					break;
				case 1:
					pv(t, e, n),
						gv(e),
						a & 512 && (W || r === null || h1(r, r.return)),
						a & 64 &&
							y0 &&
							(e = e.updateQueue) !== null &&
							(t = e.callbacks) !== null &&
							((n = e.shared.hiddenCallbacks),
							(e.shared.hiddenCallbacks = n === null ? t : n.concat(t)));
					break;
				case 26:
					if (
						((o = mv),
						pv(t, e, n),
						gv(e),
						a & 512 && (W || r === null || h1(r, r.return)),
						a & 4)
					) {
						if (
							((a = r === null ? null : r.memoizedState),
							(n = e.memoizedState),
							r === null)
						) {
							if (n === null) {
								if (e.stateNode === null) {
									if (y0)
										e.stateNode = v6(
											e.type,
											e.memoizedProps,
											t.containerInfo,
											e,
										);
									else {
										e: {
											(t = e.type),
												(n = e.memoizedProps),
												(a = o.ownerDocument || o);
											t: switch (t) {
												case "title":
													(!(r = a.getElementsByTagName("title")[0]) ||
														r[tr] ||
														r[xn] ||
														r.namespaceURI === "http://www.w3.org/2000/svg" ||
														r.hasAttribute("itemprop")) &&
														((r = a.createElement(t)),
														a.head.insertBefore(
															r,
															a.querySelector("head > title"),
														)),
														l6(r, t, n),
														(r[xn] = e),
														cr(r),
														(t = r);
													break e;
												case "link":
													if (
														(o = lx("link", "href", a).get(t + (n.href || "")))
													) {
														for (s = 0; s < o.length; s++)
															if (
																(r = o[s]).getAttribute("href") ===
																	(n.href == null || n.href === ""
																		? null
																		: n.href) &&
																r.getAttribute("rel") ===
																	(n.rel == null ? null : n.rel) &&
																r.getAttribute("title") ===
																	(n.title == null ? null : n.title) &&
																r.getAttribute("crossorigin") ===
																	(n.crossOrigin == null ? null : n.crossOrigin)
															) {
																o.splice(s, 1);
																break t;
															}
													}
													(r = a.createElement(t)),
														l6(r, t, n),
														a.head.appendChild(r);
													break;
												case "meta":
													if (
														(o = lx("meta", "content", a).get(
															t + (n.content || ""),
														))
													) {
														for (s = 0; s < o.length; s++)
															if (
																(r = o[s]).getAttribute("content") ===
																	(n.content == null ? null : "" + n.content) &&
																r.getAttribute("name") ===
																	(n.name == null ? null : n.name) &&
																r.getAttribute("property") ===
																	(n.property == null ? null : n.property) &&
																r.getAttribute("http-equiv") ===
																	(n.httpEquiv == null ? null : n.httpEquiv) &&
																r.getAttribute("charset") ===
																	(n.charSet == null ? null : n.charSet)
															) {
																o.splice(s, 1);
																break t;
															}
													}
													(r = a.createElement(t)),
														l6(r, t, n),
														a.head.appendChild(r);
													break;
												default:
													throw Error(i(468, t));
											}
											(r[xn] = e), cr(r), (t = r);
										}
										e.stateNode = t;
									}
								} else y0 || ux(o, e.type, e.stateNode);
							} else e.stateNode = ix(o, n, e.memoizedProps);
						} else
							a === n
								? n === null &&
									e.stateNode !== null &&
									S1(e, e.memoizedProps, r.memoizedProps)
								: (a === null
										? (t = r.stateNode) === null ||
											W ||
											t.parentNode.removeChild(t)
										: a.count--,
									n === null
										? y0 || ux(o, e.type, e.stateNode)
										: ix(o, n, e.memoizedProps));
					}
					break;
				case 27:
					pv(t, e, n),
						gv(e),
						a & 512 && (W || r === null || h1(r, r.return)),
						r !== null && a & 4 && S1(e, e.memoizedProps, r.memoizedProps);
					break;
				case 5:
					if (
						((o = b0),
						(b0 = !1),
						pv(t, e, n),
						(b0 = o),
						gv(e),
						a & 512 && (W || r === null || h1(r, r.return)),
						e.flags & 32)
					) {
						t = e.stateNode;
						try {
							oi(t, ""), (L = !0);
						} catch (t) {
							Q(e, e.return, t);
						}
					}
					a & 4 &&
						e.stateNode != null &&
						((t = e.memoizedProps), S1(e, t, r === null ? t : r.memoizedProps)),
						a & 1024 && (x0 = !0);
					break;
				case 6:
					if ((pv(t, e, n), gv(e), a & 4)) {
						if (e.stateNode === null) throw Error(i(162));
						(t = e.memoizedProps), (n = e.stateNode);
						try {
							(n.nodeValue = t), (L = !0);
						} catch (t) {
							Q(e, e.return, t);
						}
					}
					break;
				case 3:
					if (
						((L = !1),
						(cx = null),
						(o = mv),
						(mv = b8(t.containerInfo)),
						pv(t, e, n),
						(mv = o),
						gv(e),
						a & 4 && r !== null && r.memoizedState.isDehydrated)
					)
						try {
							n7(t.containerInfo);
						} catch (t) {
							Q(e, e.return, t);
						}
					x0 && ((x0 = !1), _v(e)), (L = !1);
					break;
				case 4:
					(a = b0),
						(b0 = y0),
						(r = _r()),
						(o = mv),
						(mv = b8(e.stateNode.containerInfo)),
						pv(t, e, n),
						gv(e),
						(mv = o),
						L && w0 && (T0 = !0),
						(L = r),
						(b0 = a);
					break;
				case 12:
					pv(t, e, n), gv(e);
					break;
				case 31:
					pv(t, e, n),
						gv(e),
						a & 4 &&
							(t = e.updateQueue) !== null &&
							((e.updateQueue = null), fv(e, t));
					break;
				case 13:
					pv(t, e, n),
						gv(e),
						e.child.flags & 8192 &&
							(e.memoizedState !== null) !=
								(r !== null && r.memoizedState !== null) &&
							(Ey = pt()),
						a & 4 &&
							(t = e.updateQueue) !== null &&
							((e.updateQueue = null), fv(e, t));
					break;
				case 22:
					(o = e.memoizedState !== null),
						(s = r !== null && r.memoizedState !== null);
					var c = y0,
						l = W,
						u = b0;
					(y0 = c || o),
						(b0 = u || o),
						(W = l || s),
						pv(t, e, n),
						(W = l),
						(b0 = u),
						(y0 = c),
						gv(e),
						a & 8192 &&
							((t = e.stateNode),
							(t._visibility = o ? t._visibility & -2 : t._visibility | 1),
							!o ||
								r === null ||
								s ||
								y0 ||
								W ||
								((t = s || W),
								(n = y0),
								(r = W),
								(y0 = o || y0),
								(W = t),
								xv(e, 2),
								(y0 = n),
								(W = r)),
							(!o && b0) || K(e, o)),
						a & 4 &&
							(t = e.updateQueue) !== null &&
							(n = t.retryQueue) !== null &&
							((t.retryQueue = null), fv(e, n));
					break;
				case 19:
					pv(t, e, n),
						gv(e),
						a & 4 &&
							(t = e.updateQueue) !== null &&
							((e.updateQueue = null), fv(e, t));
					break;
				case 30:
					a & 512 && (W || r === null || h1(r, r.return)),
						(a = _r()),
						(o = w0),
						(s = (n & 335544064) === n),
						(c = e.memoizedProps),
						(w0 = s && pc(c.default, c.update) !== "none"),
						pv(t, e, n),
						gv(e),
						s && r !== null && L && (e.flags |= 4),
						(w0 = o),
						(L = a);
					break;
				case 21:
					break;
				case 7:
					a & 512 && (W || r === null || h1(r, r.return)),
						r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
				default:
					pv(t, e, n), gv(e);
			}
		}
		function gv(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					for (var n, r = e.return; r !== null; ) {
						if (C1(r)) {
							n = r;
							break;
						}
						r = r.return;
					}
					r = null;
					for (var a = e.return; a !== null; ) {
						if (b1(a)) {
							var o = a.stateNode;
							r === null ? (r = [o]) : r.push(o);
						}
						if (y1(a)) break;
						a = a.return;
					}
					var s = r;
					if (n == null) throw Error(i(160));
					switch (n.tag) {
						case 27:
							var c = n.stateNode;
							E1(e, w1(e), c, s);
							break;
						case 5:
							var l = n.stateNode;
							n.flags & 32 && (oi(l, ""), (n.flags &= -33)), E1(e, w1(e), l, s);
							break;
						case 3:
						case 4:
							var u = n.stateNode.containerInfo;
							T1(e, w1(e), u, s);
							break;
						default:
							throw Error(i(161));
					}
				} catch (t) {
					Q(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function _v(e) {
			if (e.subtreeFlags & 1024)
				for (e = e.child; e !== null; ) {
					var t = e;
					_v(t),
						t.tag === 5 &&
							t.flags & 1024 &&
							((t = t.stateNode), (i5 = !0), t.reset(), (i5 = !1)),
						(e = e.sibling);
				}
		}
		function vv(e, t) {
			if (t.subtreeFlags & 9270)
				for (t = t.child; t !== null; ) yv(t, e), (t = t.sibling);
			else v0(t, !1);
		}
		function yv(e, t) {
			var n = e.alternate;
			if (n === null) U(e, !1);
			else
				switch (e.tag) {
					case 3:
						if (((E0 = C0 = !1), a0(), vv(t, e), !C0 && !T0)) {
							if ((e = i0) !== null)
								for (var r = 0; r < e.length; r += 3) {
									n = e[r];
									var i = e[r + 1];
									ib(n, e[r + 2]),
										(n = n.ownerDocument.documentElement) !== null &&
											n.animate(
												{ opacity: [0, 0], pointerEvents: ["none", "none"] },
												{
													duration: 0,
													fill: "forwards",
													pseudoElement: "::view-transition-group(" + i + ")",
												},
											);
								}
							(e = t.containerInfo),
								(e =
									e.nodeType === 9
										? e.documentElement
										: e.ownerDocument.documentElement) !== null &&
									e.style.viewTransitionName === "" &&
									((e.style.viewTransitionName = "none"),
									e.animate(
										{ opacity: [0, 0], pointerEvents: ["none", "none"] },
										{
											duration: 0,
											fill: "forwards",
											pseudoElement: "::view-transition-group(root)",
										},
									),
									e.animate(
										{ width: [0, 0], height: [0, 0] },
										{
											duration: 0,
											fill: "forwards",
											pseudoElement: "::view-transition",
										},
									)),
								(E0 = !0);
						}
						i0 = null;
						break;
					case 5:
						vv(t, e);
						break;
					case 4:
						(r = C0), (C0 = !1), vv(t, e), C0 && (T0 = !0), (C0 = r);
						break;
					case 22:
						e.memoizedState === null &&
							(n.memoizedState === null ? vv(t, e) : U(e, !1));
						break;
					case 30:
						(r = C0), (i = a0()), (C0 = !1), vv(t, e), C0 && (e.flags |= 4);
						var a = e.memoizedProps,
							o = e.stateNode;
						(t = dc(a, o)), (o = dc(n.memoizedProps, o));
						var s = pc(a.default, a.update);
						s === "none"
							? (t = !1)
							: ((a = n.memoizedState),
								(n.memoizedState = null),
								(n = e.child),
								(o0 = 0),
								(t = _0(e, n, t, o, s, a, !0)),
								o0 !== (a === null ? 0 : a.length) && (e.flags |= 32)),
							e.flags & 4 && t
								? (v2(e, e.memoizedProps.onUpdate), (i0 = i))
								: i !== null && (i.push.apply(i, i0), (i0 = i)),
							(C0 = e.flags & 32 ? !0 : r);
						break;
					default:
						vv(t, e);
				}
		}
		function bv(e, t) {
			if (t.subtreeFlags & 8772)
				for (t = t.child; t !== null; ) nv(e, t.alternate, t), (t = t.sibling);
		}
		function xv(e, t) {
			for (e = e.child; e !== null; ) {
				var n = e,
					r = t;
				switch (n.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						d1(4, n, n.return), xv(n, r);
						break;
					case 1:
						h1(n, n.return);
						var i = n.stateNode;
						typeof i.componentWillUnmount == "function" && p1(n, n.return, i),
							xv(n, r);
						break;
					case 27:
						r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
					case 5:
						h1(n, n.return), (n.tag !== 5 && n.tag !== 27) || v1(n), xv(n, r);
						break;
					case 6:
						v1(n);
						break;
					case 26:
						h1(n, n.return),
							(i = n.stateNode),
							n.memoizedState !== null ||
								i === null ||
								W ||
								i.parentNode.removeChild(i),
							xv(n, r);
						break;
					case 22:
						n.memoizedState === null && xv(n, r);
						break;
					case 30:
						h1(n, n.return), xv(n, r);
						break;
					case 7:
						h1(n, n.return);
					default:
						xv(n, r);
				}
				e = e.sibling;
			}
		}
		function Sv(e, t, n) {
			for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null; ) {
				var r = t.alternate,
					i = e,
					a = t,
					o = a.flags,
					s = !!(n & 1);
				switch (a.tag) {
					case 0:
					case 11:
					case 15:
						Sv(i, a, n), u1(4, a);
						break;
					case 1:
						if (
							(Sv(i, a, n),
							(r = a),
							typeof (i = r.stateNode).componentDidMount == "function")
						)
							try {
								i.componentDidMount();
							} catch (e) {
								Q(r, r.return, e);
							}
						if (((r = a), (i = r.updateQueue) !== null)) {
							var c = r.stateNode;
							try {
								var l = i.shared.hiddenCallbacks;
								if (l !== null)
									for (
										i.shared.hiddenCallbacks = null, i = 0;
										i < l.length;
										i++
									)
										hf(l[i], c);
							} catch (e) {
								Q(r, r.return, e);
							}
						}
						s && o & 64 && f1(a), m1(a, a.return);
						break;
					case 27:
						n & 2 && e0(a);
					case 5:
						(a.tag !== 5 && a.tag !== 27) || _1(a),
							Sv(i, a, n),
							s && r === null && o & 4 && x1(a),
							m1(a, a.return);
						break;
					case 6:
						_1(a);
						break;
					case 26:
						(c = a.stateNode),
							a.memoizedState !== null ||
								c === null ||
								y0 ||
								ux(b8(c.ownerDocument), a.type, c),
							Sv(i, a, n),
							s && r === null && o & 4 && x1(a),
							m1(a, a.return);
						break;
					case 12:
						Sv(i, a, n);
						break;
					case 31:
						Sv(i, a, n), s && o & 4 && uv(i, a);
						break;
					case 13:
						Sv(i, a, n), s && o & 4 && dv(i, a);
						break;
					case 22:
						a.memoizedState === null && Sv(i, a, n), m1(a, a.return);
						break;
					case 30:
						Sv(i, a, n), m1(a, a.return);
						break;
					case 7:
						m1(a, a.return);
					default:
						Sv(i, a, n);
				}
				t = t.sibling;
			}
		}
		function Cv(e, t) {
			var n = null;
			e !== null &&
				e.memoizedState !== null &&
				e.memoizedState.cachePool !== null &&
				(n = e.memoizedState.cachePool.pool),
				(e = null),
				t.memoizedState !== null &&
					t.memoizedState.cachePool !== null &&
					(e = t.memoizedState.cachePool.pool),
				e !== n && (e != null && e.refCount++, n != null && Eu(n));
		}
		function wv(e, t) {
			(e = null),
				t.alternate !== null && (e = t.alternate.memoizedState.cache),
				(t = t.memoizedState.cache) !== e && (t.refCount++, e != null && Eu(e));
		}
		function Tv(e, t, n, r) {
			var i = (n & 335544064) === n;
			if (t.subtreeFlags & (i ? 10262 : 10256))
				for (t = t.child; t !== null; ) Ev(e, t, n, r), (t = t.sibling);
			else i && g0(t);
		}
		function Ev(e, t, n, r) {
			var i = (n & 335544064) === n;
			i &&
				t.alternate === null &&
				t.return !== null &&
				t.return.alternate !== null &&
				h0(t);
			var a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					Tv(e, t, n, r), a & 2048 && u1(9, t);
					break;
				case 1:
					Tv(e, t, n, r);
					break;
				case 3:
					Tv(e, t, n, r),
						i &&
							E0 &&
							((e = e.containerInfo),
							(e =
								e.nodeType === 9
									? e.body
									: e.nodeName === "HTML"
										? e.ownerDocument.body
										: e).style.viewTransitionName === "root" &&
								(e.style.viewTransitionName = ""),
							(e = e.ownerDocument.documentElement) !== null &&
								e.style.viewTransitionName === "none" &&
								(e.style.viewTransitionName = "")),
						a & 2048 &&
							((a = null),
							t.alternate !== null && (a = t.alternate.memoizedState.cache),
							(t = t.memoizedState.cache) !== a &&
								(t.refCount++, a != null && Eu(a)));
					break;
				case 12:
					if (a & 2048) {
						Tv(e, t, n, r), (a = t.stateNode);
						try {
							var o = t.memoizedProps,
								s = o.id,
								c = o.onPostCommit;
							typeof c == "function" &&
								c(
									s,
									t.alternate === null ? "mount" : "update",
									a.passiveEffectDuration,
									-0,
								);
						} catch (e) {
							Q(t, t.return, e);
						}
					} else Tv(e, t, n, r);
					break;
				case 31:
				case 13:
					Tv(e, t, n, r);
					break;
				case 23:
					break;
				case 22:
					(o = t.stateNode),
						(s = t.alternate),
						t.memoizedState === null
							? (i && s !== null && s.memoizedState !== null && h0(t),
								o._visibility & 2
									? Tv(e, t, n, r)
									: ((o._visibility |= 2),
										ey(e, t, n, r, !!(t.subtreeFlags & 10256))))
							: (i && s !== null && s.memoizedState === null && h0(s),
								o._visibility & 2 ? Tv(e, t, n, r) : ty(e, t)),
						a & 2048 && Cv(s, t);
					break;
				case 24:
					Tv(e, t, n, r), a & 2048 && wv(t.alternate, t);
					break;
				case 30:
					i && (a = t.alternate) !== null && (l0(a.child, !0), l0(t.child, !0)),
						Tv(e, t, n, r);
					break;
				default:
					Tv(e, t, n, r);
			}
		}
		function ey(e, t, n, r, i) {
			for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null; ) {
				var a = e,
					o = t,
					s = n,
					c = r,
					l = o.flags;
				switch (o.tag) {
					case 0:
					case 11:
					case 15:
						ey(a, o, s, c, i), u1(8, o);
						break;
					case 23:
						break;
					case 22:
						var u = o.stateNode;
						o.memoizedState === null
							? ((u._visibility |= 2), ey(a, o, s, c, i))
							: u._visibility & 2
								? ey(a, o, s, c, i)
								: ty(a, o),
							i && l & 2048 && Cv(o.alternate, o);
						break;
					case 24:
						ey(a, o, s, c, i), i && l & 2048 && wv(o.alternate, o);
						break;
					default:
						ey(a, o, s, c, i);
				}
				t = t.sibling;
			}
		}
		function ty(e, t) {
			if (t.subtreeFlags & 10256)
				for (t = t.child; t !== null; ) {
					var n = e,
						r = t,
						i = r.flags;
					switch (r.tag) {
						case 22:
							ty(n, r), i & 2048 && Cv(r.alternate, r);
							break;
						case 24:
							ty(n, r), i & 2048 && wv(r.alternate, r);
							break;
						default:
							ty(n, r);
					}
					t = t.sibling;
				}
		}
		var ny = 8192;
		function ry(e, t, n) {
			if (e.subtreeFlags & ny)
				for (e = e.child; e !== null; ) iy(e, t, n), (e = e.sibling);
		}
		function iy(e, t, n) {
			switch (e.tag) {
				case 26:
					ry(e, t, n),
						e.flags & ny &&
							(e.memoizedState === null
								? ((e = e.stateNode), (t & 335544128) === t && mx(n, e))
								: hx(n, mv, e.memoizedState, e.memoizedProps));
					break;
				case 5:
					ry(e, t, n),
						e.flags & ny &&
							((e = e.stateNode), (t & 335544128) === t && mx(n, e));
					break;
				case 3:
				case 4:
					var r = mv;
					(mv = b8(e.stateNode.containerInfo)), ry(e, t, n), (mv = r);
					break;
				case 22:
					e.memoizedState === null &&
						((r = e.alternate) !== null && r.memoizedState !== null
							? ((r = ny), (ny = 16777216), ry(e, t, n), (ny = r))
							: ry(e, t, n));
					break;
				case 30:
					if (
						(e.flags & ny) !== 0 &&
						(r = e.memoizedProps.name) != null &&
						r !== "auto"
					) {
						var i = e.stateNode;
						(i.paired = null), n0 === null && (n0 = new Map()), n0.set(r, i);
					}
					ry(e, t, n);
					break;
				default:
					ry(e, t, n);
			}
		}
		function ay(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child) !== null) {
				t.child = null;
				do (t = e.sibling), (e.sibling = null), (e = t);
				while (e !== null);
			}
		}
		function oy(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null)
					for (var n = 0; n < t.length; n++) {
						var r = t[n];
						(S0 = r), ly(r, e);
					}
				ay(e);
			}
			if (e.subtreeFlags & 10256)
				for (e = e.child; e !== null; ) sy(e), (e = e.sibling);
		}
		function sy(e) {
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					oy(e), e.flags & 2048 && d1(9, e, e.return);
					break;
				case 3:
				case 12:
					oy(e);
					break;
				case 22:
					var t = e.stateNode;
					e.memoizedState !== null &&
					t._visibility & 2 &&
					(e.return === null || e.return.tag !== 13)
						? ((t._visibility &= -3), cy(e))
						: oy(e);
					break;
				default:
					oy(e);
			}
		}
		function cy(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null)
					for (var n = 0; n < t.length; n++) {
						var r = t[n];
						(S0 = r), ly(r, e);
					}
				ay(e);
			}
			for (e = e.child; e !== null; ) {
				switch ((t = e).tag) {
					case 0:
					case 11:
					case 15:
						d1(8, t, t.return), cy(t);
						break;
					case 22:
						(n = t.stateNode)._visibility & 2 && ((n._visibility &= -3), cy(t));
						break;
					default:
						cy(t);
				}
				e = e.sibling;
			}
		}
		function ly(e, t) {
			for (; S0 !== null; ) {
				var n = S0;
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						d1(8, n, t);
						break;
					case 23:
					case 22:
						if (
							n.memoizedState !== null &&
							n.memoizedState.cachePool !== null
						) {
							var r = n.memoizedState.cachePool.pool;
							r != null && r.refCount++;
						}
						break;
					case 24:
						Eu(n.memoizedState.cache);
				}
				if ((r = n.child) !== null) (r.return = n), (S0 = r);
				else
					for (n = e; S0 !== null; ) {
						r = S0;
						var i = r.sibling,
							a = r.return;
						if ((av(r), r === n)) {
							S0 = null;
							break;
						}
						if (i !== null) {
							(i.return = a), (S0 = i);
							break;
						}
						S0 = a;
					}
			}
		}
		var uy = {
				getCacheForType: (e) => {
					var t = vu(wu),
						n = t.data.get(e);
					return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
				},
				cacheSignal: () => vu(wu).controller.signal,
			},
			dy = typeof WeakMap == "function" ? WeakMap : Map,
			q = 0,
			J = null,
			Y = null,
			X = 0,
			Z = 0,
			fy = null,
			py = !1,
			my = !1,
			hy = !1,
			gy = 0,
			_y = 0,
			vy = 0,
			yy = 0,
			by = 0,
			xy = 0,
			Sy = 0,
			Cy = null,
			wy = null,
			Ty = !1,
			Ey = 0,
			e2 = 0,
			t2 = 1 / 0,
			n2 = null,
			r2 = null,
			i2 = 0,
			a2 = null,
			o2 = null,
			s2 = 0,
			c2 = 0,
			l2 = null,
			u2 = null,
			d2 = null,
			f2 = null,
			p2 = null,
			m2 = 0,
			h2 = null;
		function g2() {
			return q & 2 && X !== 0 ? X & -X : P.T === null ? vn() : m3();
		}
		function _2() {
			if (xy === 0) {
				if (!(X & 536870912) || z) {
					var e = nn;
					!((nn <<= 1) & 3932160) && (nn = 262144), (xy = e);
				} else xy = 536870912;
			}
			return ((e = V.current) !== null && (e.flags |= 32), xy);
		}
		function v2(e, t) {
			if (t != null) {
				var n = e.stateNode,
					r = n.ref;
				r === null && (r = n.ref = db(dc(e.memoizedProps, n))),
					f2 === null && (f2 = []),
					f2.push(t.bind(null, r));
			}
		}
		function y2(e, t, n) {
			((e === J && (Z === 2 || Z === 9)) || e.cancelPendingCommit !== null) &&
				(E2(e, 0), C2(e, X, xy, !1)),
				fn(e, n),
				(q & 2 && e === J) ||
					(e === J && (!(q & 2) && (yy |= n), _y === 4 && C2(e, X, xy, !1)),
					s3(e));
		}
		function b2(e, t, n) {
			if (q & 6) throw Error(i(327));
			var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || sn(e, t),
				a = r
					? ((e, t) => {
							var n = q;
							q |= 2;
							var r = n4(),
								a = r4();
							J !== e || X !== t
								? ((n2 = null), (t2 = pt() + 500), E2(e, t))
								: (my = sn(e, t));
							e: do
								try {
									if (Z !== 0 && Y !== null) {
										t = Y;
										var o = fy;
										t: switch (Z) {
											case 1:
												(Z = 0), (fy = null), u4(e, t, o, 1);
												break;
											case 2:
											case 9:
												if (_d(o)) {
													(Z = 0), (fy = null), l4(t);
													break;
												}
												(t = () => {
													(Z !== 2 && Z !== 9) || J !== e || (Z = 7), s3(e);
												}),
													o.then(t, t);
												break e;
											case 3:
												Z = 7;
												break e;
											case 4:
												Z = 5;
												break e;
											case 7:
												_d(o)
													? ((Z = 0), (fy = null), l4(t))
													: ((Z = 0), (fy = null), u4(e, t, o, 7));
												break;
											case 5:
												var s = null;
												switch (Y.tag) {
													case 26:
														s = Y.memoizedState;
													case 5:
													case 27:
														var c = Y;
														if (s ? fx(s) : c.stateNode.complete) {
															(Z = 0), (fy = null);
															var l = c.sibling;
															if (l !== null) Y = l;
															else {
																var u = c.return;
																u === null ? (Y = null) : ((Y = u), d4(u));
															}
															break t;
														}
												}
												(Z = 0), (fy = null), u4(e, t, o, 5);
												break;
											case 6:
												(Z = 0), (fy = null), u4(e, t, o, 6);
												break;
											case 8:
												T2(), (_y = 6);
												break e;
											default:
												throw Error(i(462));
										}
									}
									s4();
									break;
								} catch (t) {
									e4(e, t);
								}
							while (1);
							return (
								(uu = lu = null),
								(P.H = r),
								(P.A = a),
								(q = n),
								Y === null ? ((J = null), (X = 0), vc(), _y) : 0
							);
						})(e, t)
					: a4(e, t, !0),
				o = r;
			do {
				if (a === 0) {
					my && !r && C2(e, t, 0, !1);
					break;
				}
				if (((n = e.current.alternate), o && !S2(n)))
					(a = a4(e, t, !1)), (o = !1);
				else {
					if (a === 2) {
						if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
						else
							(s = e.pendingLanes & -536870913),
								(s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s);
						if (s !== 0) {
							t = s;
							e: {
								var c = e;
								a = Cy;
								var l = c.current.memoizedState.isDehydrated;
								if (
									(l && (E2(c, s).flags |= 256),
									(s = a4(c, s, !1)) !== 2 && s !== 6)
								) {
									if (hy && !l) {
										(c.errorRecoveryDisabledLanes |= o), (yy |= o), (a = 4);
										break e;
									}
									(o = wy),
										(wy = a),
										o !== null &&
											(wy === null ? (wy = o) : wy.push.apply(wy, o));
								}
								a = s;
							}
							if (((o = !1), a !== 2)) continue;
						}
					}
					if (a === 1) {
						E2(e, 0), C2(e, t, 0, !0);
						break;
					}
					e: {
						switch (((r = e), (o = a))) {
							case 0:
							case 1:
								throw Error(i(345));
							case 4:
								if ((t & 4194048) !== t && (t & 62914560) !== t) break;
							case 6:
								C2(r, t, xy, !py);
								break e;
							case 2:
								wy = null;
								break;
							case 3:
							case 5:
								break;
							default:
								throw Error(i(329));
						}
						if ((t & 62914560) === t && ((a = Ey + 300 - pt()), 10 < a)) {
							if ((C2(r, t, xy, !py), on(r, 0, !0) !== 0)) break e;
							(s2 = t),
								(r.timeoutHandle = x6(
									x2.bind(
										null,
										r,
										n,
										wy,
										n2,
										Ty,
										t,
										xy,
										yy,
										Sy,
										py,
										o,
										"Throttled",
										-0,
										0,
									),
									a,
								));
							break e;
						}
						x2(r, n, wy, n2, Ty, t, xy, yy, Sy, py, o, null, -0, 0);
					}
					break;
				}
			} while (1);
			s3(e);
		}
		function x2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = -1;
			var m = t.subtreeFlags,
				h = (a & 335544064) === a;
			(d = null),
				(h || m & 8192 || (m & 16785408) == 16785408) &&
				((d = {
					stylesheets: null,
					count: 0,
					imgCount: 0,
					imgBytes: 0,
					suspenseyImages: [],
					waitingForImages: !0,
					waitingForViewTransition: !1,
					unsuspend: mi,
				}),
				(n0 = null),
				iy(t, a, d),
				h &&
					((m = d),
					(h = e.containerInfo),
					(h = (h.nodeType === 9 ? h : h.ownerDocument)
						.__reactViewTransition) != null &&
						(m.count++,
						(m.waitingForViewTransition = !0),
						(m = vx.bind(m)),
						h.finished.then(m, m))),
				(m =
					(a & 62914560) === a
						? Ey - pt()
						: (a & 4194048) === a
							? e2 - pt()
							: 0),
				(m = ((e, t) => (
					e.stylesheets && e.count === 0 && xx(e, e.stylesheets),
					0 < e.count || 0 < e.imgCount
						? (n) => {
								var r = setTimeout(() => {
									if ((e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
										var t = e.unsuspend;
										(e.unsuspend = null), t();
									}
								}, 6e4 + t);
								0 < e.imgBytes &&
									gx === 0 &&
									(gx =
										62500 *
										(() => {
											if (typeof performance.getEntriesByType == "function") {
												for (
													var e = 0,
														t = 0,
														n = performance.getEntriesByType("resource"),
														r = 0;
													r < n.length;
													r++
												) {
													var i = n[r],
														a = i.transferSize,
														o = i.initiatorType,
														s = i.duration;
													if (a && s && f6(o)) {
														for (
															o = 0, s = i.responseEnd, r += 1;
															r < n.length;
															r++
														) {
															var c = n[r],
																l = c.startTime;
															if (l > s) break;
															var u = c.transferSize,
																d = c.initiatorType;
															u &&
																f6(d) &&
																((c = c.responseEnd),
																(o += u * (c < s ? 1 : (s - l) / (c - l))));
														}
														if (
															(--r,
															(t += (8 * (a + o)) / (i.duration / 1e3)),
															e++,
															10 < e)
														)
															break;
													}
												}
												if (0 < e) return t / e / 1e6;
											}
											return navigator.connection &&
												typeof (e = navigator.connection.downlink) == "number"
												? e
												: 5;
										})());
								var i = setTimeout(
									() => {
										if (
											((e.waitingForImages = !1),
											e.count === 0 &&
												(e.stylesheets && xx(e, e.stylesheets), e.unsuspend))
										) {
											var t = e.unsuspend;
											(e.unsuspend = null), t();
										}
									},
									(e.imgBytes > gx ? 50 : 800) + t,
								);
								return (
									(e.unsuspend = n),
									() => {
										(e.unsuspend = null), clearTimeout(r), clearTimeout(i);
									}
								);
							}
						: null
				))(d, m)) !== null)
					? ((s2 = a),
						(e.cancelPendingCommit = m(
							p4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
						)),
						C2(e, a, o, !l))
					: p4(e, t, a, n, r, i, o, s, c, l, u, d);
		}
		function S2(e) {
			for (var t = e; ; ) {
				var n = t.tag;
				if (
					(n === 0 || n === 11 || n === 15) &&
					t.flags & 16384 &&
					(n = t.updateQueue) !== null &&
					(n = n.stores) !== null
				)
					for (var r = 0; r < n.length; r++) {
						var i = n[r],
							a = i.getSnapshot;
						i = i.value;
						try {
							if (!cs(a(), i)) return !1;
						} catch {
							return !1;
						}
					}
				if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
					(n.return = t), (t = n);
				else {
					if (t === e) break;
					for (; t.sibling === null; ) {
						if (t.return === null || t.return === e) return !0;
						t = t.return;
					}
					(t.sibling.return = t.return), (t = t.sibling);
				}
			}
			return !0;
		}
		function C2(e, t, n, r) {
			(t = cn(e, t)),
				(t &= ~by),
				(t &= ~yy),
				(e.suspendedLanes |= t),
				(e.pingedLanes &= ~t),
				r && (e.warmLanes |= t),
				(r = e.expirationTimes);
			for (var i = t; 0 < i; ) {
				var a = 31 - Tt(i),
					o = 1 << a;
				(r[a] = -1), (i &= ~o);
			}
			n !== 0 && pn(e, n, t);
		}
		function w2() {
			return q & 6 ? !0 : (c3(0, !1), !1);
		}
		function T2() {
			if (Y !== null) {
				if (Z === 0) var e = Y.return;
				else (e = Y), (uu = lu = null), Sp(e), (Cd = null), (wd = 0), (e = Y);
				for (; e !== null; ) l1(e.alternate, e), (e = e.return);
				Y = null;
			}
		}
		function E2(e, t) {
			var n = e.timeoutHandle;
			return (
				n !== -1 && ((e.timeoutHandle = -1), S6(n)),
				(n = e.cancelPendingCommit) !== null &&
					((e.cancelPendingCommit = null), n()),
				(s2 = 0),
				T2(),
				(J = e),
				(Y = n = tl(e.current, null)),
				(X = t),
				(Z = 0),
				(fy = null),
				(py = !1),
				(my = sn(e, t)),
				(hy = !1),
				(Sy = xy = by = yy = vy = _y = 0),
				(wy = Cy = null),
				(Ty = !1),
				(gy = cn(e, t)),
				vc(),
				n
			);
		}
		function e4(e, t) {
			(H = null),
				(P.H = ig),
				t === pd || t === hd
					? ((t = xd()), (Z = 3))
					: t === md
						? ((t = xd()), (Z = 4))
						: (Z =
								t === Sg
									? 8
									: typeof t == "object" && t && typeof t.then == "function"
										? 6
										: 1),
				(fy = t),
				Y === null && ((_y = 1), gg(e, ll(t, e.current)));
		}
		function t4() {
			var e = V.current;
			return e === null
				? !0
				: (X & 4194048) === X
					? xf === null
					: (X & 62914560) === X || X & 536870912
						? e === xf
						: !1;
		}
		function n4() {
			var e = P.H;
			return ((P.H = ig), e === null ? ig : e);
		}
		function r4() {
			var e = P.A;
			return ((P.A = uy), e);
		}
		function i4() {
			(_y = 4),
				py || ((X & 4194048) !== X && V.current !== null) || (my = !0),
				(!(vy & 0x7ffffff) && !(yy & 0x7ffffff)) ||
					J === null ||
					C2(J, X, xy, !1);
		}
		function a4(e, t, n) {
			var r = q;
			q |= 2;
			var i = n4(),
				a = r4();
			(J !== e || X !== t) && ((n2 = null), E2(e, t)), (t = !1);
			var o = _y;
			e: do
				try {
					if (Z !== 0 && Y !== null) {
						var s = Y,
							c = fy;
						switch (Z) {
							case 8:
								T2(), (o = 6);
								break e;
							case 3:
							case 2:
							case 9:
							case 6:
								V.current === null && (t = !0);
								var l = Z;
								if (((Z = 0), (fy = null), u4(e, s, c, l), n && my)) {
									o = 0;
									break e;
								}
								break;
							default:
								(l = Z), (Z = 0), (fy = null), u4(e, s, c, l);
						}
					}
					o4(), (o = _y);
					break;
				} catch (t) {
					e4(e, t);
				}
			while (1);
			return (
				t && e.shellSuspendCounter++,
				(uu = lu = null),
				(q = r),
				(P.H = i),
				(P.A = a),
				Y === null && ((J = null), (X = 0), vc()),
				o
			);
		}
		function o4() {
			for (; Y !== null; ) c4(Y);
		}
		function s4() {
			for (; Y !== null && !dt(); ) c4(Y);
		}
		function c4(e) {
			var t = e1(e.alternate, e, gy);
			(e.memoizedProps = e.pendingProps), t === null ? d4(e) : (Y = t);
		}
		function l4(e) {
			var t = e,
				n = t.alternate;
			switch (t.tag) {
				case 15:
				case 0:
					t = l_(n, t, t.pendingProps, t.type, void 0, X);
					break;
				case 11:
					t = l_(n, t, t.pendingProps, t.type.render, t.ref, X);
					break;
				case 5:
					Sp(t);
					var r = t;
					r === Cl &&
						(z
							? (ru(r),
								r.tag === 5 && r.stateNode != null && (wl = r.stateNode))
							: (ru(r), (z = !0)));
				default:
					l1(n, t), (t = Y = nl(t, gy)), (t = e1(n, t, gy));
			}
			(e.memoizedProps = e.pendingProps), t === null ? d4(e) : (Y = t);
		}
		function u4(e, t, n, r) {
			(uu = lu = null), Sp(t), (Cd = null), (wd = 0);
			var i = t.return;
			try {
				if (xg(e, i, t, n, X)) {
					(_y = 1), gg(e, ll(n, e.current)), (Y = null);
					return;
				}
			} catch (t) {
				if (i !== null) throw ((Y = i), t);
				(_y = 1), gg(e, ll(n, e.current)), (Y = null);
				return;
			}
			t.flags & 32768
				? (z || r === 1
						? (e = !0)
						: my || X & 536870912
							? (e = !1)
							: ((py = e = !0),
								(r === 2 || r === 9 || r === 3 || r === 6) &&
									(r = V.current) !== null &&
									r.tag === 13 &&
									(r.flags |= 16384)),
					f4(t, e))
				: d4(t);
		}
		function d4(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					f4(t, py);
					return;
				}
				e = t.return;
				var n = s1(t.alternate, t, gy);
				if (n !== null) {
					Y = n;
					return;
				}
				if ((t = t.sibling) !== null) {
					Y = t;
					return;
				}
				Y = t = e;
			} while (t !== null);
			_y === 0 && (_y = 5);
		}
		function f4(e, t) {
			do {
				var n = c1(e.alternate, e);
				if (n !== null) {
					(n.flags &= 32767), (Y = n);
					return;
				}
				if (
					((n = e.return) !== null &&
						((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
					!t && (e = e.sibling) !== null)
				) {
					Y = e;
					return;
				}
				Y = e = n;
			} while (e !== null);
			(_y = 6), (Y = null);
		}
		function p4(e, t, n, r, a, o, s, c, l, u, d, f) {
			e.cancelPendingCommit = null;
			do b4();
			while (i2 !== 0);
			if (q & 6) throw Error(i(327));
			if (t !== null) {
				if (t === e.current) throw Error(i(177));
				e === J && ((Y = J = null), (X = 0)),
					(o2 = t),
					(a2 = e),
					(s2 = n),
					(l2 = a),
					(u2 = r),
					((e, t, n, r, i, a, o) => {
						var s = t.lanes | t.childLanes;
						if (
							((c2 = s),
							(s |= _c),
							((e, t, n, r, i, a) => {
								var o = e.pendingLanes;
								(e.pendingLanes = n),
									(e.suspendedLanes = 0),
									(e.pingedLanes = 0),
									(e.warmLanes = 0),
									(e.expiredLanes &= n),
									(e.entangledLanes &= n),
									(e.errorRecoveryDisabledLanes &= n),
									(e.shellSuspendCounter = 0);
								var s = e.entanglements,
									c = e.expirationTimes,
									l = e.hiddenUpdates;
								for (n = o & ~n; 0 < n; ) {
									var u = 31 - Tt(n),
										d = 1 << u;
									(s[u] = 0), (c[u] = -1);
									var f = l[u];
									if (f !== null)
										for (l[u] = null, u = 0; u < f.length; u++) {
											var p = f[u];
											p !== null && (p.lane &= -536870913);
										}
									n &= ~d;
								}
								r !== 0 && pn(e, r, 0),
									a !== 0 &&
										i === 0 &&
										e.tag !== 0 &&
										(e.suspendedLanes |= a & ~(o & ~t));
							})(e, n, s, r, i, a),
							(f2 = null),
							(n & 335544064) === n
								? ((p2 = ((e) => {
										var t = e.transitionTypes;
										return ((e.transitionTypes = null), t);
									})(e)),
									(r = 10262))
								: ((p2 = null), (r = 10256)),
							(t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
								? ((e.callbackNode = null),
									(e.callbackPriority = 0),
									((e, t) => lt(e, t))(_t, () => (x4(), null)))
								: ((e.callbackNode = null), (e.callbackPriority = 0)),
							(t0 = !1),
							(r = !!(t.flags & 13878)),
							t.subtreeFlags & 13878 || r)
						) {
							(r = P.T), (P.T = null), (i = F.p), (F.p = 2), (a = q), (q |= 4);
							try {
								ev(e, t, n);
							} finally {
								(q = a), (F.p = i), (P.T = r);
							}
						}
						(i2 = 1),
							t0
								? (d2 = ((e, t, n, r, i, a, o, s, c) => {
										var l = t.nodeType === 9 ? t : t.ownerDocument;
										try {
											var u = l.startViewTransition({
												update: () => {
													var t = l.defaultView,
														n = t.navigation && t.navigation.transition,
														o = l.fonts.status;
													r();
													var s = [];
													if (
														(o === "loaded" &&
															(cb(l),
															l.fonts.status === "loading" &&
																s.push(l.fonts.ready)),
														(o = s.length),
														e !== null)
													)
														for (
															var c = e.suspenseyImages, u = 0, d = 0;
															d < c.length;
															d++
														) {
															var f = c[d];
															if (!f.complete) {
																var p = f.getBoundingClientRect();
																if (
																	0 < p.bottom &&
																	0 < p.right &&
																	p.top < t.innerHeight &&
																	p.left < t.innerWidth
																) {
																	if ((u += px(f)) > gx) {
																		s.length = o;
																		break;
																	}
																	(f = new Promise(lb.bind(f))), s.push(f);
																}
															}
														}
													if (0 < s.length)
														return (
															(t = Promise.race([
																Promise.all(s),
																new Promise((e) => setTimeout(e, 500)),
															]).then(i, i)),
															(n
																? Promise.allSettled([n.finished, t])
																: t
															).then(a, a)
														);
													if ((i(), n)) return n.finished.then(a, a);
													a();
												},
												types: n,
											});
											l.__reactViewTransition = u;
											var d = [];
											return (
												u.ready.then(
													() => {
														for (
															var e = l.documentElement.getAnimations({
																	subtree: !0,
																}),
																t = 0;
															t < e.length;
															t++
														) {
															var n = e[t],
																r = n.effect,
																i = r.pseudoElement;
															if (
																i != null &&
																i.startsWith("::view-transition")
															) {
																d.push(n), (n = r.getKeyframes());
																for (
																	var a = (i = void 0), s = !0, c = 0;
																	c < n.length;
																	c++
																) {
																	var u = n[c],
																		f = u.width;
																	if (i === void 0) i = f;
																	else if (i !== f) {
																		s = !1;
																		break;
																	}
																	if (((f = u.height), a === void 0)) a = f;
																	else if (a !== f) {
																		s = !1;
																		break;
																	}
																	delete u.width,
																		delete u.height,
																		u.transform === "none" &&
																			delete u.transform;
																}
																s &&
																	i !== void 0 &&
																	a !== void 0 &&
																	(r.setKeyframes(n),
																	(s = getComputedStyle(
																		r.target,
																		r.pseudoElement,
																	)).width !== i || s.height !== a) &&
																	((s = n[0]),
																	(s.width = i),
																	(s.height = a),
																	(s = n[n.length - 1]),
																	(s.width = i),
																	(s.height = a),
																	r.setKeyframes(n));
															}
														}
														o();
													},
													(e) => {
														l.__reactViewTransition === u &&
															(l.__reactViewTransition = null);
														try {
															if (typeof e == "object" && e)
																switch (e.name) {
																	case "InvalidStateError":
																		(e.message ===
																			"View transition was skipped because document visibility state is hidden." ||
																			e.message ===
																				"Skipping view transition because document visibility state has become hidden." ||
																			e.message ===
																				"Skipping view transition because viewport size changed." ||
																			e.message ===
																				"Transition was aborted because of invalid state") &&
																			(e = null);
																}
															e !== null && c(e);
														} finally {
															r(), i(), o();
														}
													},
												),
												u.finished.finally(() => {
													for (var e = 0; e < d.length; e++) d[e].cancel();
													l.__reactViewTransition === u &&
														(l.__reactViewTransition = null),
														s();
												}),
												u
											);
										} catch {
											return (r(), i(), o(), null);
										}
									})(
										o,
										e.containerInfo,
										p2,
										g4,
										_4,
										h4,
										v4,
										x4,
										m4,
										null,
										null,
									))
								: (g4(), _4(), v4());
					})(e, t, n, s, c, l, f);
			}
		}
		function m4(e) {
			i2 !== 0 && (0, a2.onRecoverableError)(e, { componentStack: null });
		}
		function h4() {
			i2 === 3 && ((i2 = 0), yv(o2, a2), (i2 = 4));
		}
		function g4() {
			if (i2 === 1) {
				i2 = 0;
				var e = a2,
					t = o2,
					n = s2,
					r = !!(t.flags & 13878);
				if (t.subtreeFlags & 13878 || r) {
					(r = P.T), (P.T = null);
					var i = F.p;
					F.p = 2;
					var a = q;
					q |= 4;
					try {
						(w0 = T0 = !1), hv(t, e, n), (n = m6);
						var o = ms(e.containerInfo),
							s = n.focusedElem,
							c = n.selectionRange;
						if (
							o !== s &&
							s &&
							s.ownerDocument &&
							ps(s.ownerDocument.documentElement, s)
						) {
							if (c !== null && hs(s)) {
								var l = c.start,
									u = c.end;
								if ((u === void 0 && (u = l), "selectionStart" in s))
									(s.selectionStart = l),
										(s.selectionEnd = Math.min(u, s.value.length));
								else {
									var d = s.ownerDocument || document,
										f = (d && d.defaultView) || window;
									if (f.getSelection) {
										var p = f.getSelection(),
											m = s.textContent.length,
											h = Math.min(c.start, m),
											g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && ((o = g), (g = h), (h = o));
										var _ = fs(s, h),
											v = fs(s, g);
										if (
											_ &&
											v &&
											(p.rangeCount !== 1 ||
												p.anchorNode !== _.node ||
												p.anchorOffset !== _.offset ||
												p.focusNode !== v.node ||
												p.focusOffset !== v.offset)
										) {
											var y = d.createRange();
											y.setStart(_.node, _.offset),
												p.removeAllRanges(),
												h > g
													? (p.addRange(y), p.extend(v.node, v.offset))
													: (y.setEnd(v.node, v.offset), p.addRange(y));
										}
									}
								}
							}
							for (d = [], p = s; (p = p.parentNode); )
								p.nodeType === 1 &&
									d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
							for (
								typeof s.focus == "function" && s.focus(), s = 0;
								s < d.length;
								s++
							) {
								var b = d[s];
								(b.element.scrollLeft = b.left), (b.element.scrollTop = b.top);
							}
						}
						(i5 = !!p6), (m6 = p6 = null);
					} finally {
						(q = a), (F.p = i), (P.T = r);
					}
				}
				(e.current = t), (i2 = 2);
			}
		}
		function _4() {
			if (i2 === 2) {
				i2 = 0;
				var e = a2,
					t = o2,
					n = !!(t.flags & 8772);
				if (t.subtreeFlags & 8772 || n) {
					(n = P.T), (P.T = null);
					var r = F.p;
					F.p = 2;
					var i = q;
					q |= 4;
					try {
						nv(e, t.alternate, t);
					} finally {
						(q = i), (F.p = r), (P.T = n);
					}
				}
				i2 = 3;
			}
		}
		function v4() {
			if (i2 === 4 || i2 === 3) {
				i2 = 0;
				var e = d2;
				(d2 = null), ft();
				var t = a2,
					n = o2,
					r = s2,
					i = u2,
					a = (r & 335544064) === r ? 10262 : 10256;
				if (
					((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
						? (i2 = 5)
						: ((i2 = 0), (o2 = a2 = null), y4(t, t.pendingLanes)),
					(a = t.pendingLanes) === 0 && (r2 = null),
					_n(r),
					(n = n.stateNode),
					Ct && typeof Ct.onCommitFiberRoot == "function")
				)
					try {
						Ct.onCommitFiberRoot(St, n, void 0, (n.current.flags & 128) == 128);
					} catch {}
				if (i !== null) {
					(n = P.T), (a = F.p), (F.p = 2), (P.T = null);
					try {
						for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
							var c = i[s];
							o(c.value, { componentStack: c.stack });
						}
					} finally {
						(P.T = n), (F.p = a);
					}
				}
				if (
					((i = f2),
					(o = p2),
					(p2 = null),
					i !== null && ((f2 = null), o === null && (o = []), e !== null))
				)
					for (c = 0; c < i.length; c++)
						(n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
				s2 & 3 && b4(),
					s3(t),
					(a = t.pendingLanes),
					r & 261930 && a & 42
						? t === h2
							? m2++
							: ((m2 = 0), (h2 = t))
						: ((m2 = 0), (h2 = null)),
					c3(0, !1);
			}
		}
		function y4(e, t) {
			(e.pooledCacheLanes &= t) === 0 &&
				(t = e.pooledCache) != null &&
				((e.pooledCache = null), Eu(t));
		}
		function b4() {
			return (
				d2 !== null && (d2.skipTransition(), (d2 = null)),
				g4(),
				_4(),
				v4(),
				x4()
			);
		}
		function x4() {
			if (i2 !== 5) return !1;
			var e = a2,
				t = c2;
			c2 = 0;
			var n = _n(s2),
				r = P.T,
				a = F.p;
			try {
				(F.p = 32 > n ? 32 : n), (P.T = null), (n = l2), (l2 = null);
				var o = a2,
					s = s2;
				if (((i2 = 0), (o2 = a2 = null), (s2 = 0), q & 6)) throw Error(i(331));
				var c = q;
				if (
					((q |= 4),
					sy(o.current),
					Ev(o, o.current, s, n),
					(q = c),
					c3(0, !1),
					Ct && typeof Ct.onPostCommitFiberRoot == "function")
				)
					try {
						Ct.onPostCommitFiberRoot(St, o);
					} catch {}
				return !0;
			} finally {
				(F.p = a), (P.T = r), y4(e, t);
			}
		}
		function S4(e, t, n) {
			(t = ll(n, t)),
				(t = vg(e.stateNode, t, 2)),
				(e = lf(e, t, 2)) !== null && (fn(e, 2), s3(e));
		}
		function Q(e, t, n) {
			if (e.tag === 3) S4(e, e, n);
			else
				for (; t !== null; ) {
					if (t.tag === 3) {
						S4(t, e, n);
						break;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (
							typeof t.type.getDerivedStateFromError == "function" ||
							(typeof r.componentDidCatch == "function" &&
								(r2 === null || !r2.has(r)))
						) {
							(e = ll(n, e)),
								(n = yg(2)),
								(r = lf(t, n, 2)) !== null && (bg(n, r, t, e), fn(r, 2), s3(r));
							break;
						}
					}
					t = t.return;
				}
		}
		function C4(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new dy();
				var i = new Set();
				r.set(t, i);
			} else (i = r.get(t)) === void 0 && ((i = new Set()), r.set(t, i));
			i.has(n) ||
				((hy = !0), i.add(n), (e = w4.bind(null, e, t, n)), t.then(e, e));
		}
		function w4(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t),
				(e.pingedLanes |= e.suspendedLanes & n),
				(e.warmLanes &= ~n),
				J === e &&
					(X & n) === n &&
					(_y === 4 || (_y === 3 && (X & 62914560) === X && 300 > pt() - Ey)
						? q & 2
							? (by |= n)
							: E2(e, 0)
						: (by |= n),
					Sy === X && (Sy = 0)),
				s3(e);
		}
		function T4(e, t) {
			t === 0 && (t = un()), (e = xc(e, t)) !== null && (fn(e, t), s3(e));
		}
		function E4(e) {
			var t = e.memoizedState,
				n = 0;
			t !== null && (n = t.retryLane), T4(e, n);
		}
		function e3(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode,
						a = e.memoizedState;
					a !== null && (n = a.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default:
					throw Error(i(314));
			}
			r !== null && r.delete(t), T4(e, n);
		}
		var t3 = null,
			n3 = null,
			r3 = !1,
			i3 = !1,
			a3 = !1,
			o3 = 0;
		function s3(e) {
			e !== n3 &&
				e.next === null &&
				(n3 === null ? (t3 = n3 = e) : (n3 = n3.next = e)),
				(i3 = !0),
				r3 ||
					((r3 = !0),
					T6(() => {
						q & 6 ? lt(ht, l3) : u3();
					}));
		}
		function c3(e, t) {
			if (!a3 && i3) {
				a3 = !0;
				do
					for (var n = !1, r = t3; r !== null; ) {
						if (!t) {
							if (e !== 0) {
								var i = r.pendingLanes;
								if (i === 0) var a = 0;
								else {
									var o = r.suspendedLanes,
										s = r.pingedLanes;
									(a = (1 << (31 - Tt(42 | e) + 1)) - 1),
										(a &= i & ~(o & ~s)),
										(a = a & 0xc000095 ? (a & 0xc000095) | 1 : a ? a | 2 : 0);
								}
								a !== 0 && ((n = !0), p3(r, a));
							} else
								(a = X),
									!(
										(a = on(
											r,
											r === J ? a : 0,
											r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
										)) & 3
									) ||
										sn(r, a) ||
										((n = !0), p3(r, a));
						}
						r = r.next;
					}
				while (n);
				a3 = !1;
			}
		}
		function l3() {
			u3();
		}
		function u3() {
			i3 = r3 = !1;
			var e = 0;
			o3 !== 0 &&
				(() => {
					var e = window.event;
					return e && e.type === "popstate"
						? e !== b6 && ((b6 = e), !0)
						: ((b6 = null), !1);
				})() &&
				(e = o3);
			for (var t = pt(), n = null, r = t3; r !== null; ) {
				var i = r.next,
					a = d3(r, t);
				a === 0
					? ((r.next = null),
						n === null ? (t3 = i) : (n.next = i),
						i === null && (n3 = n))
					: ((n = r), (e !== 0 || a & 3) && (i3 = !0)),
					(r = i);
			}
			(i2 !== 0 && i2 !== 5) || c3(e, !1), o3 !== 0 && (o3 = 0);
		}
		function d3(e, t) {
			for (
				var n = e.suspendedLanes,
					r = e.pingedLanes,
					i = e.expirationTimes,
					a = e.pendingLanes & -62914561;
				0 < a;
			) {
				var o = 31 - Tt(a),
					s = 1 << o,
					c = i[o];
				c === -1
					? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ln(s, t))
					: c <= t && (e.expiredLanes |= s),
					(a &= ~s);
			}
			if (
				((t = J),
				(n = X),
				(n = on(
					e,
					e === t ? n : 0,
					e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
				)),
				(r = e.callbackNode),
				n === 0 ||
					(e === t && (Z === 2 || Z === 9)) ||
					e.cancelPendingCommit !== null)
			)
				return (
					r !== null && r !== null && ut(r),
					(e.callbackNode = null),
					(e.callbackPriority = 0)
				);
			if (!(n & 3) || sn(e, n)) {
				if ((t = n & -n) === e.callbackPriority) return t;
				switch ((r !== null && ut(r), _n(n))) {
					case 2:
					case 8:
						n = gt;
						break;
					case 32:
						n = _t;
						break;
					case 268435456:
						n = yt;
						break;
					default:
						n = _t;
				}
				return (
					(r = f3.bind(null, e)),
					(n = lt(n, r)),
					(e.callbackPriority = t),
					(e.callbackNode = n),
					t
				);
			}
			return (
				r !== null && r !== null && ut(r),
				(e.callbackPriority = 2),
				(e.callbackNode = null),
				2
			);
		}
		function f3(e, t) {
			if (i2 !== 0 && i2 !== 5)
				return ((e.callbackNode = null), (e.callbackPriority = 0), null);
			var n = e.callbackNode;
			if (b4() && e.callbackNode !== n) return null;
			var r = X;
			return (r = on(
				e,
				e === J ? r : 0,
				e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
			)) === 0
				? null
				: (b2(e, r, t),
					d3(e, pt()),
					e.callbackNode != null && e.callbackNode === n
						? f3.bind(null, e)
						: null);
		}
		function p3(e, t) {
			if (b4()) return null;
			b2(e, t, !0);
		}
		function m3() {
			if (o3 === 0) {
				var e = id;
				e === 0 && ((e = tn), !((tn <<= 1) & 261888) && (tn = 256)), (o3 = e);
			}
			return o3;
		}
		function h3(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean"
				? null
				: typeof e == "function"
					? e
					: pi(e);
		}
		for (var g3 = 0; g3 < cc.length; g3++) {
			var _3 = cc[g3];
			lc(_3.toLowerCase(), "on" + (_3[0].toUpperCase() + _3.slice(1)));
		}
		lc(ec, "onAnimationEnd"),
			lc(tc, "onAnimationIteration"),
			lc(nc, "onAnimationStart"),
			lc("dblclick", "onDoubleClick"),
			lc("focusin", "onFocus"),
			lc("focusout", "onBlur"),
			lc(rc, "onTransitionRun"),
			lc(ic, "onTransitionStart"),
			lc(ac, "onTransitionCancel"),
			lc(oc, "onTransitionEnd"),
			pr("onMouseEnter", ["mouseout", "mouseover"]),
			pr("onMouseLeave", ["mouseout", "mouseover"]),
			pr("onPointerEnter", ["pointerout", "pointerover"]),
			pr("onPointerLeave", ["pointerout", "pointerover"]),
			fr(
				"onChange",
				"change click focusin focusout input keydown keyup selectionchange".split(
					" ",
				),
			),
			fr(
				"onSelect",
				"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
					" ",
				),
			),
			fr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
			fr(
				"onCompositionEnd",
				"compositionend focusout keydown keypress keyup mousedown".split(" "),
			),
			fr(
				"onCompositionStart",
				"compositionstart focusout keydown keypress keyup mousedown".split(" "),
			),
			fr(
				"onCompositionUpdate",
				"compositionupdate focusout keydown keypress keyup mousedown".split(
					" ",
				),
			);
		var v3 =
				"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
					" ",
				),
			y3 = new Set(
				"beforetoggle cancel close invalid load scroll scrollend toggle"
					.split(" ")
					.concat(v3),
			);
		function b3(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n],
					i = r.event;
				r = r.listeners;
				e: {
					var a = void 0;
					if (t)
						for (var o = r.length - 1; 0 <= o; o--) {
							var s = r[o],
								c = s.instance,
								l = s.currentTarget;
							if (((s = s.listener), c !== a && i.isPropagationStopped()))
								break e;
							(a = s), (i.currentTarget = l);
							try {
								a(i);
							} catch (e) {
								mc(e);
							}
							(i.currentTarget = null), (a = c);
						}
					else
						for (o = 0; o < r.length; o++) {
							if (
								((s = r[o]),
								(c = s.instance),
								(l = s.currentTarget),
								(s = s.listener),
								c !== a && i.isPropagationStopped())
							)
								break e;
							(a = s), (i.currentTarget = l);
							try {
								a(i);
							} catch (e) {
								mc(e);
							}
							(i.currentTarget = null), (a = c);
						}
				}
			}
		}
		function $(e, t) {
			var n = t[wn];
			n === void 0 && (n = t[wn] = new Set());
			var r = e + "__bubble";
			n.has(r) || (w3(t, e, 2, !1), n.add(r));
		}
		function x3(e, t, n) {
			var r = 0;
			t && (r |= 4), w3(n, e, r, t);
		}
		var S3 = "_reactListening" + Math.random().toString(36).slice(2);
		function C3(e) {
			if (!e[S3]) {
				(e[S3] = !0),
					ur.forEach((t) => {
						t !== "selectionchange" &&
							(y3.has(t) || x3(t, !1, e), x3(t, !0, e));
					});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[S3] || ((t[S3] = !0), x3("selectionchange", !1, t));
			}
		}
		function w3(e, t, n, r) {
			switch (d5(t)) {
				case 2:
					var i = a5;
					break;
				case 8:
					i = o5;
					break;
				default:
					i = s5;
			}
			(n = i.bind(null, t, n, e)),
				(i = void 0),
				!wi ||
					(t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
					(i = !0),
				r
					? i === void 0
						? e.addEventListener(t, n, !0)
						: e.addEventListener(t, n, { capture: !0, passive: i })
					: i === void 0
						? e.addEventListener(t, n, !1)
						: e.addEventListener(t, n, { passive: i });
		}
		function T3(e, t, n, r, i) {
			var o = r;
			if (!(t & 1) && !(t & 2) && r !== null)
				e: for (;;) {
					if (r === null) return;
					var s = r.tag;
					if (s === 3 || s === 4) {
						var c = r.stateNode.containerInfo;
						if (c === i) break;
						if (s === 4)
							for (s = r.return; s !== null; ) {
								var l = s.tag;
								if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
									return;
								s = s.return;
							}
						for (; c !== null; ) {
							if ((s = ir(c)) === null) return;
							if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
								r = o = s;
								continue e;
							}
							c = c.parentNode;
						}
					}
					r = r.return;
				}
			xi(() => {
				var r = o,
					i = gi(n),
					s = [];
				e: {
					var c = sc.get(e);
					if (c !== void 0) {
						var l = ca,
							u = e;
						switch (e) {
							case "keypress":
								if (ra(n) === 0) break e;
							case "keydown":
							case "keyup":
								l = Ea;
								break;
							case "focusin":
								(u = "focus"), (l = _a);
								break;
							case "focusout":
								(u = "blur"), (l = _a);
								break;
							case "beforeblur":
							case "afterblur":
								l = _a;
								break;
							case "click":
								if (n.button === 2) break e;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								l = ha;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								l = ga;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								l = no;
								break;
							case ec:
							case tc:
							case nc:
								l = va;
								break;
							case oc:
								l = ro;
								break;
							case "scroll":
							case "scrollend":
								l = ua;
								break;
							case "wheel":
								l = io;
								break;
							case "copy":
							case "cut":
							case "paste":
								l = ya;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								l = eo;
								break;
							case "submit":
								l = to;
								break;
							case "toggle":
							case "beforetoggle":
								l = ao;
						}
						var d = !!(t & 4),
							f = !d && (e === "scroll" || e === "scrollend"),
							p = d ? (c === null ? null : c + "Capture") : c;
						d = [];
						for (var m = r, h; m !== null; ) {
							var g = m;
							if (
								((h = g.stateNode),
								((g = g.tag) !== 5 && g !== 26 && g !== 27) ||
									h === null ||
									p === null ||
									((g = Si(m, p)) != null && d.push(E3(m, g, h))),
								f)
							)
								break;
							m = m.return;
						}
						0 < d.length &&
							((c = new l(c, u, null, n, i)),
							s.push({ event: c, listeners: d }));
					}
				}
				if (!(t & 7)) {
					e: {
						if (
							((l = e === "mouseover" || e === "pointerover"),
							(c = e === "mouseout" || e === "pointerout"),
							l &&
								n !== hi &&
								(u = n.relatedTarget || n.fromElement) &&
								(ir(u) || u[Cn]))
						)
							break e;
						(c || l) &&
							((u =
								i.window === i
									? i
									: (l = i.ownerDocument)
										? l.defaultView || l.parentWindow
										: window),
							c
								? ((l = n.relatedTarget || n.toElement),
									(c = r),
									(l = l ? ir(l) : null) !== null &&
										((f = a(l)),
										(d = l.tag),
										l !== f || (d !== 5 && d !== 27 && d !== 6)) &&
										(l = null))
								: ((c = null), (l = r)),
							c !== l &&
								((d = ha),
								(g = "onMouseLeave"),
								(p = "onMouseEnter"),
								(m = "mouse"),
								(e === "pointerout" || e === "pointerover") &&
									((d = eo),
									(g = "onPointerLeave"),
									(p = "onPointerEnter"),
									(m = "pointer")),
								(f = c == null ? u : or(c)),
								(h = l == null ? u : or(l)),
								(u = new d(g, m + "leave", c, n, i)),
								(u.target = f),
								(u.relatedTarget = h),
								(g = null),
								ir(i) === r &&
									((d = new d(p, m + "enter", l, n, i)),
									(d.target = h),
									(d.relatedTarget = f),
									(g = d)),
								(f = g),
								(d = c && l ? w(c, l, t6) : null),
								c !== null && n6(s, u, c, d, !1),
								l !== null && f !== null && n6(s, f, l, d, !0)));
					}
					e: {
						if (
							((c = r ? or(r) : window),
							(l = c.nodeName && c.nodeName.toLowerCase()) === "select" ||
								(l === "input" && c.type === "file"))
						)
							var _ = wo;
						else if (vo(c)) {
							if (To) _ = ss;
							else {
								_ = as;
								var v = is;
							}
						} else
							!(l = c.nodeName) ||
							l.toLowerCase() !== "input" ||
							(c.type !== "checkbox" && c.type !== "radio")
								? r && ui(r.elementType) && (_ = wo)
								: (_ = os);
						if ((_ &&= _(e, r))) {
							yo(s, _, n, i);
							break e;
						}
						v && v(e, c, r);
					}
					switch (((v = r ? or(r) : window), e)) {
						case "focusin":
							(vo(v) || v.contentEditable === "true") &&
								((_s = v), (vs = r), (ys = null));
							break;
						case "focusout":
							ys = vs = _s = null;
							break;
						case "mousedown":
							bs = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							(bs = !1), xs(s, n, i);
							break;
						case "selectionchange":
							if (gs) break;
						case "keydown":
						case "keyup":
							xs(s, n, i);
					}
					var y;
					if (so)
						e: {
							switch (e) {
								case "compositionstart":
									var b = "onCompositionStart";
									break e;
								case "compositionend":
									b = "onCompositionEnd";
									break e;
								case "compositionupdate":
									b = "onCompositionUpdate";
									break e;
							}
							b = void 0;
						}
					else
						go
							? mo(e, n) && (b = "onCompositionEnd")
							: e === "keydown" &&
								n.keyCode === 229 &&
								(b = "onCompositionStart");
					b &&
						(uo &&
							n.locale !== "ko" &&
							(go || b !== "onCompositionStart"
								? b === "onCompositionEnd" && go && (y = na())
								: ((Ei = i),
									(ea = "value" in Ei ? Ei.value : Ei.textContent),
									(go = !0))),
						(v = e6(r, b)),
						0 < v.length &&
							((b = new ba(b, e, null, n, i)),
							s.push({ event: b, listeners: v }),
							(y || (y = ho(n)) !== null) && (b.data = y))),
						(y = lo
							? ((e, t) => {
									switch (e) {
										case "compositionend":
											return ho(t);
										case "keypress":
											return t.which === 32 ? ((po = !0), fo) : null;
										case "textInput":
											return (e = t.data) === fo && po ? null : e;
										default:
											return null;
									}
								})(e, n)
							: ((e, t) => {
									if (go)
										return e === "compositionend" || (!so && mo(e, t))
											? ((e = na()), (ta = ea = Ei = null), (go = !1), e)
											: null;
									switch (e) {
										case "paste":
											return null;
										case "keypress":
											if (
												!(t.ctrlKey || t.altKey || t.metaKey) ||
												(t.ctrlKey && t.altKey)
											) {
												if (t.char && 1 < t.char.length) return t.char;
												if (t.which) return String.fromCharCode(t.which);
											}
											return null;
										case "compositionend":
											return uo && t.locale !== "ko" ? null : t.data;
										default:
											return null;
									}
								})(e, n)) &&
							((b = e6(r, "onBeforeInput")),
							0 < b.length &&
								((v = new ba("onBeforeInput", "beforeinput", null, n, i)),
								s.push({ event: v, listeners: b }),
								(v.data = y))),
						((e, t, n, r, i) => {
							if (t === "submit" && n && n.stateNode === i) {
								var a = h3((i[Sn] || null).action),
									o = r.submitter;
								o &&
									(t = (t = o[Sn] || null)
										? h3(t.formAction)
										: o.getAttribute("formAction")) !== null &&
									((a = t), (o = null));
								var s = new ca("action", "action", null, r, i);
								e.push({
									event: s,
									listeners: [
										{
											instance: null,
											listener: () => {
												if (r.defaultPrevented) {
													if (o3 !== 0) {
														var e = new FormData(i, o);
														_h(
															n,
															{
																pending: !0,
																data: e,
																method: i.method,
																action: a,
															},
															null,
															e,
														);
													}
												} else
													typeof a == "function" &&
														(s.preventDefault(),
														(e = new FormData(i, o)),
														_h(
															n,
															{
																pending: !0,
																data: e,
																method: i.method,
																action: a,
															},
															a,
															e,
														));
											},
											currentTarget: i,
										},
									],
								});
							}
						})(s, e, r, n, i);
				}
				b3(s, t);
			});
		}
		function E3(e, t, n) {
			return { instance: e, listener: t, currentTarget: n };
		}
		function e6(e, t) {
			for (var n = t + "Capture", r = []; e !== null; ) {
				var i = e,
					a = i.stateNode;
				if (
					(((i = i.tag) !== 5 && i !== 26 && i !== 27) ||
						a === null ||
						((i = Si(e, n)) != null && r.unshift(E3(e, i, a)),
						(i = Si(e, t)) != null && r.push(E3(e, i, a))),
					e.tag === 3)
				)
					return r;
				e = e.return;
			}
			return [];
		}
		function t6(e) {
			if (e === null) return null;
			do e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function n6(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r; ) {
				var s = n,
					c = s.alternate,
					l = s.stateNode;
				if (((s = s.tag), c !== null && c === r)) break;
				(s !== 5 && s !== 26 && s !== 27) ||
					l === null ||
					((c = l),
					i
						? (l = Si(n, a)) != null && o.unshift(E3(n, l, c))
						: i || ((l = Si(n, a)) != null && o.push(E3(n, l, c)))),
					(n = n.return);
			}
			o.length !== 0 && e.push({ event: t, listeners: o });
		}
		var r6 = /\r\n?/g,
			i6 = /\u0000|\uFFFD/g;
		function a6(e) {
			return (typeof e == "string" ? e : "" + e)
				.replace(
					r6,
					`
`,
				)
				.replace(i6, "");
		}
		function o6(e, t) {
			return ((t = a6(t)), a6(e) === t);
		}
		function s6(e, t, n, r, a, o) {
			switch (n) {
				case "children":
					if (typeof r == "string")
						t === "body" || (t === "textarea" && r === "") || oi(e, r);
					else if (typeof r == "number" || typeof r == "bigint")
						t !== "body" && oi(e, "" + r);
					else return;
					break;
				case "className":
					yr(e, "class", r);
					break;
				case "tabIndex":
					yr(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					yr(e, n, r);
					break;
				case "style":
					li(e, r, o);
					return;
				case "data":
					if (t !== "object") {
						yr(e, "data", r);
						break;
					}
				case "src":
				case "href":
					if (
						(r === "" && (t !== "a" || n !== "href")) ||
						r == null ||
						typeof r == "function" ||
						typeof r == "symbol" ||
						typeof r == "boolean"
					) {
						e.removeAttribute(n);
						break;
					}
					(r = pi(r)), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (typeof r == "function") {
						e.setAttribute(
							n,
							`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
						);
						break;
					}
					if (
						(typeof o == "function" &&
							(n === "formAction"
								? (t !== "input" && s6(e, t, "name", a.name, a, null),
									s6(e, t, "formEncType", a.formEncType, a, null),
									s6(e, t, "formMethod", a.formMethod, a, null),
									s6(e, t, "formTarget", a.formTarget, a, null))
								: (s6(e, t, "encType", a.encType, a, null),
									s6(e, t, "method", a.method, a, null),
									s6(e, t, "target", a.target, a, null))),
						r == null || typeof r == "symbol" || typeof r == "boolean")
					) {
						e.removeAttribute(n);
						break;
					}
					(r = pi(r)), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (e.onclick = mi);
					return;
				case "onScroll":
					r != null && $("scroll", e);
					return;
				case "onScrollEnd":
					r != null && $("scrollend", e);
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
						if ((n = r.__html) != null) {
							if (a.children != null) throw Error(i(60));
							o?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "multiple":
					e.multiple = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "muted":
					e.muted = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "autoFocus":
					break;
				case "xlinkHref":
					if (
						r == null ||
						typeof r == "function" ||
						typeof r == "boolean" ||
						typeof r == "symbol"
					) {
						e.removeAttribute("xlink:href");
						break;
					}
					(n = pi(r)),
						e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol"
						? e.setAttribute(n, r)
						: e.removeAttribute(n);
					break;
				case "inert":
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "credentialless":
				case "default":
				case "defer":
				case "disabled":
				case "disablePictureInPicture":
				case "disableRemotePlayback":
				case "formNoValidate":
				case "hidden":
				case "loop":
				case "noModule":
				case "noValidate":
				case "open":
				case "playsInline":
				case "readOnly":
				case "required":
				case "reversed":
				case "scoped":
				case "seamless":
				case "itemScope":
					r && typeof r != "function" && typeof r != "symbol"
						? e.setAttribute(n, "")
						: e.removeAttribute(n);
					break;
				case "capture":
				case "download":
					!0 === r
						? e.setAttribute(n, "")
						: !1 !== r &&
								r != null &&
								typeof r != "function" &&
								typeof r != "symbol"
							? e.setAttribute(n, r)
							: e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null &&
					typeof r != "function" &&
					typeof r != "symbol" &&
					!isNaN(r) &&
					1 <= r
						? e.setAttribute(n, r)
						: e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null ||
					typeof r == "function" ||
					typeof r == "symbol" ||
					isNaN(r)
						? e.removeAttribute(n)
						: e.setAttribute(n, r);
					break;
				case "popover":
					$("beforetoggle", e), $("toggle", e), vr(e, "popover", r);
					break;
				case "xlinkActuate":
					br(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					br(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
					break;
				case "xlinkRole":
					br(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
					break;
				case "xlinkShow":
					br(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
					break;
				case "xlinkTitle":
					br(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
					break;
				case "xlinkType":
					br(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
					break;
				case "xmlBase":
					br(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
					break;
				case "xmlLang":
					br(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
					break;
				case "xmlSpace":
					br(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
					break;
				case "is":
					vr(e, "is", r);
					break;
				case "innerText":
				case "textContent":
					return;
				default:
					if (
						!(2 < n.length) ||
						(n[0] !== "o" && n[0] !== "O") ||
						(n[1] !== "n" && n[1] !== "N")
					)
						(n = di.get(n) || n), vr(e, n, r);
					else return;
			}
			L = !0;
		}
		function c6(e, t, n, r, a, o) {
			switch (n) {
				case "style":
					li(e, r, o);
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
						if ((n = r.__html) != null) {
							if (a.children != null) throw Error(i(60));
							o?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "children":
					if (typeof r == "string") oi(e, r);
					else if (typeof r == "number" || typeof r == "bigint") oi(e, "" + r);
					else return;
					break;
				case "onScroll":
					r != null && $("scroll", e);
					return;
				case "onScrollEnd":
					r != null && $("scrollend", e);
					return;
				case "onClick":
					r != null && (e.onclick = mi);
					return;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent":
					return;
				default:
					if (!Object.hasOwn(dr, n))
						e: {
							if (
								n[0] === "o" &&
								n[1] === "n" &&
								((a = n.endsWith("Capture")),
								(o = n.slice(2, a ? n.length - 7 : void 0)),
								(t = e[Sn] || null),
								typeof (t = t == null ? null : t[n]) == "function" &&
									e.removeEventListener(o, t, a),
								typeof r == "function")
							) {
								typeof t != "function" &&
									t !== null &&
									(n in e
										? (e[n] = null)
										: e.hasAttribute(n) && e.removeAttribute(n)),
									e.addEventListener(o, r, a);
								break e;
							}
							(L = !0),
								n in e
									? (e[n] = r)
									: !0 === r
										? e.setAttribute(n, "")
										: vr(e, n, r);
						}
					return;
			}
			L = !0;
		}
		function l6(e, t, n) {
			switch (t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li":
					break;
				case "img":
					$("error", e), $("load", e);
					var r = !1,
						a = !1,
						o;
					for (o in n)
						if (Object.hasOwn(n, o)) {
							var s = n[o];
							if (s != null)
								switch (o) {
									case "src":
										r = !0;
										break;
									case "srcSet":
										a = !0;
										break;
									case "children":
									case "dangerouslySetInnerHTML":
										throw Error(i(137, t));
									default:
										s6(e, t, o, s, n, null);
								}
						}
					a && s6(e, t, "srcSet", n.srcSet, n, null),
						r && s6(e, t, "src", n.src, n, null);
					return;
				case "input":
					$("invalid", e);
					var c = (o = s = a = null),
						l = null,
						u = null;
					for (r in n)
						if (Object.hasOwn(n, r)) {
							var d = n[r];
							if (d != null)
								switch (r) {
									case "name":
										a = d;
										break;
									case "type":
										s = d;
										break;
									case "checked":
										l = d;
										break;
									case "defaultChecked":
										u = d;
										break;
									case "value":
										o = d;
										break;
									case "defaultValue":
										c = d;
										break;
									case "children":
									case "dangerouslySetInnerHTML":
										if (d != null) throw Error(i(137, t));
										break;
									default:
										s6(e, t, r, d, n, null);
								}
						}
					ti(e, o, c, l, u, s, a, !1);
					return;
				case "select":
					for (a in ($("invalid", e), (r = s = o = null), n))
						if (Object.hasOwn(n, a) && (c = n[a]) != null)
							switch (a) {
								case "value":
									o = c;
									break;
								case "defaultValue":
									s = c;
									break;
								case "multiple":
									r = c;
								default:
									s6(e, t, a, c, n, null);
							}
					(t = o),
						(n = s),
						(e.multiple = !!r),
						t == null ? n != null && ri(e, !!r, n, !0) : ri(e, !!r, t, !1);
					return;
				case "textarea":
					for (s in ($("invalid", e), (o = a = r = null), n))
						if (Object.hasOwn(n, s) && (c = n[s]) != null)
							switch (s) {
								case "value":
									r = c;
									break;
								case "defaultValue":
									a = c;
									break;
								case "children":
									o = c;
									break;
								case "dangerouslySetInnerHTML":
									if (c != null) throw Error(i(91));
									break;
								default:
									s6(e, t, s, c, n, null);
							}
					ai(e, r, a, o);
					return;
				case "option":
					for (l in n)
						Object.hasOwn(n, l) &&
							(r = n[l]) != null &&
							(l === "selected"
								? (e.selected =
										r && typeof r != "function" && typeof r != "symbol")
								: s6(e, t, l, r, n, null));
					return;
				case "dialog":
					$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
					break;
				case "iframe":
				case "object":
					$("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < v3.length; r++) $(v3[r], e);
					break;
				case "image":
					$("error", e), $("load", e);
					break;
				case "details":
					$("toggle", e);
					break;
				case "embed":
				case "source":
				case "link":
					$("error", e), $("load", e);
				case "area":
				case "base":
				case "br":
				case "col":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "track":
				case "wbr":
				case "menuitem":
					for (u in n)
						if (Object.hasOwn(n, u) && (r = n[u]) != null)
							switch (u) {
								case "children":
								case "dangerouslySetInnerHTML":
									throw Error(i(137, t));
								default:
									s6(e, t, u, r, n, null);
							}
					return;
				default:
					if (ui(t)) {
						for (d in n)
							Object.hasOwn(n, d) &&
								(r = n[d]) !== void 0 &&
								c6(e, t, d, r, n, void 0);
						return;
					}
			}
			for (c in n)
				Object.hasOwn(n, c) && (r = n[c]) != null && s6(e, t, c, r, n, null);
		}
		var u6 = {};
		function d6(e, t, n, r) {
			switch (t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li":
					break;
				case "input":
					var a = null,
						o = null,
						s = null,
						c = null,
						l = null,
						u = null,
						d = null;
					for (m in n) {
						var f = n[m];
						if (Object.hasOwn(n, m) && f != null)
							switch (m) {
								case "checked":
								case "value":
									break;
								case "defaultValue":
									l = f;
								default:
									Object.hasOwn(r, m) || s6(e, t, m, null, r, f);
							}
					}
					for (var p in r) {
						var m = r[p];
						if (((f = n[p]), Object.hasOwn(r, p) && (m != null || f != null)))
							switch (p) {
								case "type":
									m !== f && (L = !0), (o = m);
									break;
								case "name":
									m !== f && (L = !0), (a = m);
									break;
								case "checked":
									m !== f && (L = !0), (u = m);
									break;
								case "defaultChecked":
									m !== f && (L = !0), (d = m);
									break;
								case "value":
									m !== f && (L = !0), (s = m);
									break;
								case "defaultValue":
									m !== f && (L = !0), (c = m);
									break;
								case "children":
								case "dangerouslySetInnerHTML":
									if (m != null) throw Error(i(137, t));
									break;
								default:
									m !== f && s6(e, t, p, m, r, f);
							}
					}
					ei(e, s, c, l, u, d, o, a);
					return;
				case "select":
					for (o in ((m = s = c = p = null), n))
						if (((l = n[o]), Object.hasOwn(n, o) && l != null))
							switch (o) {
								case "value":
									break;
								case "multiple":
									m = l;
								default:
									Object.hasOwn(r, o) || s6(e, t, o, null, r, l);
							}
					for (a in r)
						if (
							((o = r[a]),
							(l = n[a]),
							Object.hasOwn(r, a) && (o != null || l != null))
						)
							switch (a) {
								case "value":
									o !== l && (L = !0), (p = o);
									break;
								case "defaultValue":
									o !== l && (L = !0), (c = o);
									break;
								case "multiple":
									o !== l && (L = !0), (s = o);
								default:
									o !== l && s6(e, t, a, o, r, l);
							}
					(t = c),
						(n = s),
						(r = m),
						p == null
							? !!r != !!n &&
								(t == null ? ri(e, !!n, n ? [] : "", !1) : ri(e, !!n, t, !0))
							: ri(e, !!n, p, !1);
					return;
				case "textarea":
					for (c in ((m = p = null), n))
						if (
							((a = n[c]),
							Object.hasOwn(n, c) && a != null && !Object.hasOwn(r, c))
						)
							switch (c) {
								case "value":
								case "children":
									break;
								default:
									s6(e, t, c, null, r, a);
							}
					for (s in r)
						if (
							((a = r[s]),
							(o = n[s]),
							Object.hasOwn(r, s) && (a != null || o != null))
						)
							switch (s) {
								case "value":
									a !== o && (L = !0), (p = a);
									break;
								case "defaultValue":
									a !== o && (L = !0), (m = a);
									break;
								case "children":
									break;
								case "dangerouslySetInnerHTML":
									if (a != null) throw Error(i(91));
									break;
								default:
									a !== o && s6(e, t, s, a, r, o);
							}
					ii(e, p, m);
					return;
				case "option":
					for (var h in n)
						(p = n[h]),
							Object.hasOwn(n, h) &&
								p != null &&
								!Object.hasOwn(r, h) &&
								(h === "selected"
									? (e.selected = !1)
									: s6(e, t, h, null, r, p));
					for (l in r)
						(p = r[l]),
							(m = n[l]),
							Object.hasOwn(r, l) &&
								p !== m &&
								(p != null || m != null) &&
								(l === "selected"
									? (p !== m && (L = !0),
										(e.selected =
											p && typeof p != "function" && typeof p != "symbol"))
									: s6(e, t, l, p, r, m));
					return;
				case "img":
				case "link":
				case "area":
				case "base":
				case "br":
				case "col":
				case "embed":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "source":
				case "track":
				case "wbr":
				case "menuitem":
					for (var g in n)
						(p = n[g]),
							Object.hasOwn(n, g) &&
								p != null &&
								!Object.hasOwn(r, g) &&
								s6(e, t, g, null, r, p);
					for (u in r)
						if (
							((p = r[u]),
							(m = n[u]),
							Object.hasOwn(r, u) && p !== m && (p != null || m != null))
						)
							switch (u) {
								case "children":
								case "dangerouslySetInnerHTML":
									if (p != null) throw Error(i(137, t));
									break;
								default:
									s6(e, t, u, p, r, m);
							}
					return;
				default:
					if (ui(t)) {
						for (var _ in n)
							(p = n[_]),
								Object.hasOwn(n, _) &&
									p !== void 0 &&
									!Object.hasOwn(r, _) &&
									c6(e, t, _, void 0, r, p);
						for (d in r)
							(p = r[d]),
								(m = n[d]),
								!Object.hasOwn(r, d) ||
									p === m ||
									(p === void 0 && m === void 0) ||
									c6(e, t, d, p, r, m);
						return;
					}
			}
			for (var v in n)
				(p = n[v]),
					Object.hasOwn(n, v) &&
						p != null &&
						!Object.hasOwn(r, v) &&
						s6(e, t, v, null, r, p);
			for (f in r)
				(p = r[f]),
					(m = n[f]),
					!Object.hasOwn(r, f) ||
						p === m ||
						(p == null && m == null) ||
						s6(e, t, f, p, r, m);
		}
		function f6(e) {
			switch (e) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link":
					return !0;
				default:
					return !1;
			}
		}
		var p6 = null,
			m6 = null;
		function h6(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function g6(e) {
			switch (e) {
				case "http://www.w3.org/2000/svg":
					return 1;
				case "http://www.w3.org/1998/Math/MathML":
					return 2;
				default:
					return 0;
			}
		}
		function _6(e, t) {
			if (e === 0)
				switch (t) {
					case "svg":
						return 1;
					case "math":
						return 2;
					default:
						return 0;
				}
			return e === 1 && t === "foreignObject" ? 0 : e;
		}
		function v6(e, t, n, r) {
			return (
				(n = h6(n).createElement(e)),
				(n[xn] = r),
				(n[Sn] = t),
				l6(n, e, t),
				cr(n),
				n
			);
		}
		function y6(e, t) {
			return (
				e === "textarea" ||
				e === "noscript" ||
				typeof t.children == "string" ||
				typeof t.children == "number" ||
				typeof t.children == "bigint" ||
				(typeof t.dangerouslySetInnerHTML == "object" &&
					t.dangerouslySetInnerHTML !== null &&
					t.dangerouslySetInnerHTML.__html != null)
			);
		}
		var b6 = null,
			x6 = typeof setTimeout == "function" ? setTimeout : void 0,
			S6 = typeof clearTimeout == "function" ? clearTimeout : void 0,
			C6 = typeof Promise == "function" ? Promise : void 0,
			w6 =
				typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6,
			T6 =
				typeof queueMicrotask == "function"
					? queueMicrotask
					: C6 === void 0
						? x6
						: (e) => C6.resolve(null).then(e).catch(E6);
		function E6(e) {
			setTimeout(() => {
				throw e;
			});
		}
		function eb(e) {
			return e === "head";
		}
		function tb(e, t) {
			var n = t,
				r = 0;
			do {
				var i = n.nextSibling;
				if ((e.removeChild(n), i && i.nodeType === 8)) {
					if ((n = i.data) === "/$" || n === "/&") {
						if (r === 0) {
							e.removeChild(i), n7(t);
							return;
						}
						r--;
					} else if (
						n === "$" ||
						n === "$?" ||
						n === "$~" ||
						n === "$!" ||
						n === "&"
					)
						r++;
					else if (n === "html") _8(e.ownerDocument.documentElement);
					else if (n === "head") {
						(n = e.ownerDocument.head), _8(n);
						for (var a = n.firstChild; a; ) {
							var o = a.nextSibling,
								s = a.nodeName;
							a[tr] ||
								s === "SCRIPT" ||
								s === "STYLE" ||
								(s === "LINK" && a.rel.toLowerCase() === "stylesheet") ||
								n.removeChild(a),
								(a = o);
						}
					} else n === "body" && _8(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			n7(t);
		}
		function nb(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (
					(n.nodeType === 1
						? t
							? ((n._stashedDisplay = n.style.display),
								(n.style.display = "none"))
							: ((n.style.display = n._stashedDisplay || ""),
								n.getAttribute("style") === "" && n.removeAttribute("style"))
						: n.nodeType === 3 &&
							(t
								? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
								: (n.nodeValue = n._stashedText || "")),
					r && r.nodeType === 8)
				) {
					if ((n = r.data) === "/$") {
						if (e === 0) break;
						e--;
					} else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || e++;
				}
				n = r;
			} while (n);
		}
		function rb(e, t, n) {
			if (
				((t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, "")),
				(e.style.viewTransitionName = t),
				n != null && (e.style.viewTransitionClass = n),
				(n = getComputedStyle(e)).display === "inline")
			) {
				if ((t = e.getClientRects()).length === 1) var r = 1;
				else
					for (var i = (r = 0); i < t.length; i++) {
						var a = t[i];
						0 < a.width && 0 < a.height && r++;
					}
				r === 1 &&
					((e = e.style),
					(e.display = t.length === 1 ? "inline-block" : "block"),
					(e.marginTop = "-" + n.paddingTop),
					(e.marginBottom = "-" + n.paddingBottom));
			}
		}
		function ib(e, t) {
			(e = e.style), (t = t.style);
			var n =
				t == null
					? null
					: Object.hasOwn(t, "viewTransitionName")
						? t.viewTransitionName
						: Object.hasOwn(t, "view-transition-name")
							? t["view-transition-name"]
							: null;
			(e.viewTransitionName =
				n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
				(n =
					t == null
						? null
						: Object.hasOwn(t, "viewTransitionClass")
							? t.viewTransitionClass
							: Object.hasOwn(t, "view-transition-class")
								? t["view-transition-class"]
								: null),
				(e.viewTransitionClass =
					n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
				e.display === "inline-block" &&
					(t == null
						? (e.display = e.margin = "")
						: ((n = t.display),
							(e.display = n == null || typeof n == "boolean" ? "" : n),
							(n = t.margin) == null
								? ((n = Object.hasOwn(t, "marginTop")
										? t.marginTop
										: t["margin-top"]),
									(e.marginTop = n == null || typeof n == "boolean" ? "" : n),
									(t = Object.hasOwn(t, "marginBottom")
										? t.marginBottom
										: t["margin-bottom"]),
									(e.marginBottom =
										t == null || typeof t == "boolean" ? "" : t))
								: (e.margin = n)));
		}
		function ab(e, t, n) {
			return (
				(n = n.ownerDocument.defaultView),
				{
					rect: e,
					abs: t.position === "absolute" || t.position === "fixed",
					clip:
						t.clipPath !== "none" ||
						t.overflow !== "visible" ||
						t.filter !== "none" ||
						t.mask !== "none" ||
						t.mask !== "none" ||
						t.borderRadius !== "0px",
					view:
						0 <= e.bottom &&
						0 <= e.right &&
						e.top <= n.innerHeight &&
						e.left <= n.innerWidth,
				}
			);
		}
		function ob(e) {
			return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
		}
		function sb(e) {
			var t = e.getBoundingClientRect();
			t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
			var n = getComputedStyle(e);
			return ab(t, n, e);
		}
		function cb(e) {
			return e.documentElement.clientHeight;
		}
		function lb(e) {
			this.addEventListener("load", e), this.addEventListener("error", e);
		}
		function ub(e, t) {
			(this._scope = document.documentElement),
				(this._selector = "::view-transition-" + e + "(" + t + ")");
		}
		function db(e) {
			return {
				name: e,
				group: new ub("group", e),
				imagePair: new ub("image-pair", e),
				old: new ub("old", e),
				new: new ub("new", e),
			};
		}
		function fb(e) {
			(this._fragmentFiber = e),
				(this._observers = this._eventListeners = null);
		}
		function pb(e, t, n, r) {
			return (v(e).addEventListener(t, n, r), !1);
		}
		function mb(e, t, n, r) {
			return (v(e).removeEventListener(t, n, r), !1);
		}
		function hb(e) {
			return e != null &&
				typeof e != "boolean" &&
				(!0 === e.once || e.signal instanceof AbortSignal)
				? { capture: e.capture, passive: e.passive }
				: e;
		}
		function gb(e) {
			return e == null
				? "c=0"
				: typeof e == "boolean"
					? "c=" + (e ? "1" : "0")
					: "c=" + (e.capture ? "1" : "0");
		}
		function _b(e, t, n, r) {
			if (e.length === 0) return -1;
			r = gb(r);
			for (var i = 0; i < e.length; i++) {
				var a = e[i];
				if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r)
					return i;
			}
			return -1;
		}
		function vb(e, t) {
			return (
				e.tag !== 6 &&
				((e = v(e)),
				((e, t) => {
					function n() {
						r = !0;
					}
					if (e.ownerDocument.activeElement === e) return !0;
					var r = !1;
					try {
						e.ownerDocument.addEventListener("focus", n, !0),
							(e.focus || HTMLElement.prototype.focus).call(e, t);
					} finally {
						e.ownerDocument.removeEventListener("focus", n, !0);
					}
					return r;
				})(e, t))
			);
		}
		function yb(e, t) {
			return (t.push(e), !1);
		}
		function bb(e, t) {
			return e.tag === 6
				? !1
				: (e = v(e)) === t || e.contains(t)
					? (t.blur(), !0)
					: !1;
		}
		function xb(e, t) {
			return (e.tag === 6 || ((e = v(e)), t.observe(e)), !1);
		}
		(ub.prototype.animate = function (e, t) {
			return (
				(t = typeof t == "number" ? { duration: t } : T({}, t)),
				(t.pseudoElement = this._selector),
				this._scope.animate(e, t)
			);
		}),
			(ub.prototype.getAnimations = function () {
				for (
					var e = this._scope,
						t = this._selector,
						n = e.getAnimations({ subtree: !0 }),
						r = [],
						i = 0;
					i < n.length;
					i++
				) {
					var a = n[i].effect;
					a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
				}
				return r;
			}),
			(ub.prototype.getComputedStyle = function () {
				return getComputedStyle(this._scope, this._selector);
			}),
			(fb.prototype.addEventListener = function (e, t, n) {
				var r = null,
					i = null;
				if (
					!(
						n != null &&
						typeof n != "boolean" &&
						(r = n.signal || null) !== null &&
						r.aborted
					)
				) {
					this._eventListeners === null && (this._eventListeners = []);
					var a = this._eventListeners;
					if (_b(a, e, t, n) === -1) {
						var o = this,
							s = t;
						n != null &&
							typeof n != "boolean" &&
							!0 === n.once &&
							(s = function (r) {
								o.removeEventListener(e, t, n),
									typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
							}),
							r !== null &&
								((i = o.removeEventListener.bind(o, e, t, n)),
								r.addEventListener("abort", i, { once: !0 }),
								(i = r.removeEventListener.bind(r, "abort", i))),
							(r = hb(n)),
							a.push({
								type: e,
								listener: t,
								optionsOrUseCapture: n,
								attachedListener: s,
								cleanup: i,
							}),
							d(this._fragmentFiber.child, !1, pb, e, s, r);
					}
					this._eventListeners = a;
				}
			}),
			(fb.prototype.removeEventListener = function (e, t, n) {
				var r = this._eventListeners;
				if (r !== null && (t = _b(r, e, t, n)) !== -1) {
					var i = r[t];
					n = i.attachedListener;
					var a = i.cleanup;
					(i = hb(i.optionsOrUseCapture)),
						d(this._fragmentFiber.child, !1, mb, e, n, i),
						r.splice(t, 1),
						a !== null && a();
				}
			}),
			(fb.prototype.dispatchEvent = function (e) {
				var t = p(this._fragmentFiber);
				if (t === null) return !0;
				t = v(t);
				var n = this._eventListeners;
				if ((n !== null && 0 < n.length) || !e.bubbles) {
					var r =
						t.nodeType === 9
							? t.createComment("")
							: document.createTextNode("");
					if (n)
						for (var i = 0; i < n.length; i++) {
							var a = n[i];
							r.addEventListener(
								a.type,
								a.attachedListener,
								hb(a.optionsOrUseCapture),
							);
						}
					if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
						for (i = 0; i < n.length; i++)
							(a = n[i]),
								r.removeEventListener(
									a.type,
									a.attachedListener,
									hb(a.optionsOrUseCapture),
								);
					return (t.removeChild(r), e);
				}
				return t.dispatchEvent(e);
			}),
			(fb.prototype.focus = function (e) {
				d(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
			}),
			(fb.prototype.focusLast = function (e) {
				var t = [];
				d(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
				for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
			}),
			(fb.prototype.blur = function () {
				var e = p(this._fragmentFiber);
				e !== null &&
					((e = v(e)),
					(e = h6(e).activeElement) !== null &&
						d(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
			}),
			(fb.prototype.observeUsing = function (e) {
				this._observers === null && (this._observers = new Set()),
					this._observers.add(e),
					d(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
			}),
			(fb.prototype.unobserveUsing = function (e) {
				var t = this._observers;
				if (t !== null && t.has(e)) {
					t.delete(e), d(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
					for (var n = (t = 0); n < Cb.length; n++) {
						var r = Cb[n];
						r.fragmentInstance === this && r.observer === e
							? e.unobserve(r.instance)
							: (Cb[t++] = r);
					}
					Cb.length = t;
				}
			});
		function Sb(e, t) {
			return (e.tag === 6 || ((e = v(e)), t.unobserve(e)), !1);
		}
		var Cb = [],
			wb = !1;
		function Tb(e, t) {
			if (e.tag === 6) {
				e = e.stateNode;
				var n = e.ownerDocument.createRange();
				n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
			} else (e = v(e)), t.push.apply(t, e.getClientRects());
			return !1;
		}
		function Eb(e, t) {
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e),
				(e = n.getBoundingClientRect()),
				window.scrollTo(
					window.scrollX + e.left,
					t
						? window.scrollY + e.top
						: window.scrollY + e.bottom - window.innerHeight,
				);
		}
		(fb.prototype.getClientRects = function () {
			var e = [];
			return (d(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e);
		}),
			(fb.prototype.getRootNode = function (e) {
				var t = p(this._fragmentFiber);
				return t === null ? this : v(t).getRootNode(e);
			}),
			(fb.prototype.compareDocumentPosition = function (e) {
				var t = p(this._fragmentFiber);
				if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
				var n = [];
				d(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
				var r = v(t);
				if (n.length === 0) {
					if (((n = r), h(this._fragmentFiber))) {
						e: {
							for (t = this._fragmentFiber.return; t !== null; ) {
								if (t.tag === 4) {
									t = t.stateNode.containerInfo;
									break e;
								}
								if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
								t = t.return;
							}
							t = null;
						}
						t != null && (n = t);
					}
					t = this._fragmentFiber;
					var i = (r = n.compareDocumentPosition(e));
					return (
						n === e
							? (i = Node.DOCUMENT_POSITION_CONTAINS)
							: r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
								((n = g(t)[1]) === null
									? (i = Node.DOCUMENT_POSITION_PRECEDING)
									: ((e = v(n).compareDocumentPosition(e)),
										(i =
											e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
												? Node.DOCUMENT_POSITION_FOLLOWING
												: Node.DOCUMENT_POSITION_PRECEDING))),
						(i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
					);
				}
				(t = v(n[0])), (i = v(n[n.length - 1]));
				var a = h(this._fragmentFiber) ? t.parentElement : r;
				if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
				(r =
					a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
					(a =
						a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY);
				var o = t.compareDocumentPosition(e),
					s = i.compareDocumentPosition(e),
					c =
						o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
						s & Node.DOCUMENT_POSITION_CONTAINED_BY;
				return (
					(s =
						r &&
						a &&
						o & Node.DOCUMENT_POSITION_FOLLOWING &&
						s & Node.DOCUMENT_POSITION_PRECEDING),
					(t =
						(r && t === e) || (a && i === e) || c || s
							? Node.DOCUMENT_POSITION_CONTAINED_BY
							: (!r && t === e) || (!a && i === e)
								? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
								: o) & Node.DOCUMENT_POSITION_DISCONNECTED ||
					t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
					((e, t, n, r, i) => {
						var a = ir(i);
						if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
							if ((n = !!a))
								e: {
									for (; a !== null; ) {
										if (a.tag === 7 && (a === t || a.alternate === t)) {
											n = !0;
											break e;
										}
										a = a.return;
									}
									n = !1;
								}
							return n;
						}
						if (e & Node.DOCUMENT_POSITION_CONTAINS) {
							if (a === null)
								return (
									(a = i.ownerDocument),
									i === a || i === a.documentElement || i === a.body
								);
							e: {
								for (a = t, t = p(t); a !== null; ) {
									if (
										!(
											(a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
											(a !== t && a.alternate !== t)
										)
									) {
										a = !0;
										break e;
									}
									a = a.return;
								}
								a = !1;
							}
							return a;
						}
						return e & Node.DOCUMENT_POSITION_PRECEDING
							? ((t = !!a) &&
									!(t = a === n) &&
									((t = w(n, a, C)) === null
										? (t = !1)
										: (d(t, !0, x, a, n),
											(a = y),
											(y = null),
											(t = a !== null))),
								t)
							: e & Node.DOCUMENT_POSITION_FOLLOWING
								? ((t = !!a) &&
										!(t = a === r) &&
										((t = w(r, a, C)) === null
											? (t = !1)
											: (d(t, !0, S, a, r),
												(a = y),
												(b = y = null),
												(t = a !== null))),
									t)
								: !1;
					})(t, this._fragmentFiber, n[0], n[n.length - 1], e)
						? t
						: Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
				);
			}),
			(fb.prototype.scrollIntoView = function (e) {
				if (typeof e == "object") throw Error(i(566));
				var t = [];
				d(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
				var n = !1 !== e;
				if (t.length === 0) {
					var r = g(this._fragmentFiber);
					if (
						(r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1]) ===
						null
					)
						return;
					if (r.tag === 6) {
						(e = v(r)), Eb(e, n);
						return;
					}
					if ((r = v(r)).nodeType !== 9) {
						if (r.nodeType === 11) {
							(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
							return;
						}
						r.scrollIntoView(e);
					}
				}
				for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length); ) {
					var a = t[r];
					a.tag === 6 ? ((a = v(a)), Eb(a, n)) : v(a).scrollIntoView(e),
						(r += n ? -1 : 1);
				}
			});
		function e8(e, t) {
			return ((e = v(e)), t8(e, t), !1);
		}
		function t8(e, t) {
			(e.reactFragments ??= new Set()), e.reactFragments.add(t);
		}
		function n8(e, t) {
			var n = t._eventListeners;
			if (n !== null)
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					e.addEventListener(
						i.type,
						i.attachedListener,
						hb(i.optionsOrUseCapture),
					);
				}
			e.nodeType !== 3 &&
				((n = t._observers) !== null &&
					n.forEach((n) => {
						for (var r = 0, i = 0; i < Cb.length; i++) {
							var a = Cb[i];
							(a.fragmentInstance !== t ||
								a.observer !== n ||
								a.instance !== e) &&
								(Cb[r++] = a);
						}
						(Cb.length = r), n.observe(e);
					}),
				t8(e, t));
		}
		function r8(e, t) {
			var n = t._eventListeners;
			if (n !== null)
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					e.removeEventListener(
						i.type,
						i.attachedListener,
						hb(i.optionsOrUseCapture),
					);
				}
			e.nodeType !== 3 &&
				((n = t._observers) !== null &&
					n.forEach((n) => {
						typeof n.rootMargin == "string"
							? ((e, t, n) => {
									Cb.push({ fragmentInstance: e, observer: t, instance: n }),
										wb ||
											((wb = !0),
											((e) => {
												w6(() => {
													w6((t) => e(t));
												});
											})(() => {
												wb = !1;
												var e = Cb;
												Cb = [];
												for (var t = 0; t < e.length; t++) {
													var n = e[t];
													n.observer.unobserve(n.instance);
												}
											}));
								})(t, n, e)
							: n.unobserve(e);
					}),
				e.reactFragments != null && e.reactFragments.delete(t));
		}
		function i8(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
				var n = t;
				switch (((t = t.nextSibling), n.nodeName)) {
					case "HTML":
					case "HEAD":
					case "BODY":
						i8(n), rr(n);
						continue;
					case "SCRIPT":
					case "STYLE":
						continue;
					case "LINK":
						if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function a8(e, t, n, r) {
			for (; e.nodeType === 1; ) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						var a = i.name == null ? null : "" + i.name;
						if (i.type === "hidden" && e.getAttribute("name") === a) return e;
					} else return e;
				} else if (!e[tr])
					switch (t) {
						case "meta":
							if (!e.hasAttribute("itemprop")) break;
							return e;
						case "link":
							if (
								((a = e.getAttribute("rel")) === "stylesheet" &&
									e.hasAttribute("data-precedence")) ||
								a !== i.rel ||
								e.getAttribute("href") !==
									(i.href == null || i.href === "" ? null : i.href) ||
								e.getAttribute("crossorigin") !==
									(i.crossOrigin == null ? null : i.crossOrigin) ||
								e.getAttribute("title") !== (i.title == null ? null : i.title)
							)
								break;
							return e;
						case "style":
							if (e.hasAttribute("data-precedence")) break;
							return e;
						case "script":
							if (
								((a = e.getAttribute("src")) !==
									(i.src == null ? null : i.src) ||
									e.getAttribute("type") !== (i.type == null ? null : i.type) ||
									e.getAttribute("crossorigin") !==
										(i.crossOrigin == null ? null : i.crossOrigin)) &&
								a &&
								e.hasAttribute("async") &&
								!e.hasAttribute("itemprop")
							)
								break;
							return e;
						default:
							return e;
					}
				if ((e = d8(e.nextSibling)) === null) break;
			}
			return null;
		}
		function o8(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3; )
				if (
					((e.nodeType !== 1 ||
						e.nodeName !== "INPUT" ||
						e.type !== "hidden") &&
						!n) ||
					(e = d8(e.nextSibling)) === null
				)
					return null;
			return e;
		}
		function s8(e, t) {
			for (; e.nodeType !== 8; )
				if (
					((e.nodeType !== 1 ||
						e.nodeName !== "INPUT" ||
						e.type !== "hidden") &&
						!t) ||
					(e = d8(e.nextSibling)) === null
				)
					return null;
			return e;
		}
		function c8(e) {
			return e.data === "$?" || e.data === "$~";
		}
		function l8(e) {
			return (
				e.data === "$!" ||
				(e.data === "$?" && e.ownerDocument.readyState !== "loading")
			);
		}
		function u8(e, t) {
			var n = e.ownerDocument;
			if (e.data === "$~") e._reactRetry = t;
			else if (e.data !== "$?" || n.readyState !== "loading") t();
			else {
				var r = () => {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), (e._reactRetry = r);
			}
		}
		function d8(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (
						(t = e.data) === "$" ||
						t === "$!" ||
						t === "$?" ||
						t === "$~" ||
						t === "&" ||
						t === "F!" ||
						t === "F"
					)
						break;
					if (t === "/$" || t === "/&") return null;
				}
			}
			return e;
		}
		var f8 = null;
		function p8(e) {
			e = e.nextSibling;
			for (var t = 0; e; ) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === "/$" || n === "/&") {
						if (t === 0) return d8(e.nextSibling);
						t--;
					} else
						(n !== "$" &&
							n !== "$!" &&
							n !== "$?" &&
							n !== "$~" &&
							n !== "&") ||
							t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function m8(e) {
			e = e.previousSibling;
			for (var t = 0; e; ) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (
						n === "$" ||
						n === "$!" ||
						n === "$?" ||
						n === "$~" ||
						n === "&"
					) {
						if (t === 0) return e;
						t--;
					} else (n !== "/$" && n !== "/&") || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function h8(e, t, n) {
			switch (((t = h6(n)), e)) {
				case "html":
					if (!(e = t.documentElement)) throw Error(i(452));
					return e;
				case "head":
					if (!(e = t.head)) throw Error(i(453));
					return e;
				case "body":
					if (!(e = t.body)) throw Error(i(454));
					return e;
				default:
					throw Error(i(451));
			}
		}
		function g8(e, t, n) {
			for (var r in n) {
				var i = n[r];
				Object.hasOwn(n, r) && i != null && s6(e, t, r, null, u6, i);
			}
			n.dangerouslySetInnerHTML != null && (e.textContent = ""),
				e.onclick === mi && (e.onclick = null),
				rr(e);
		}
		function _8(e) {
			for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
			rr(e);
		}
		var v8 = new Map(),
			y8 = new Set();
		function b8(e) {
			if (typeof e.getRootNode == "function") {
				var t = e.getRootNode();
				if (t.nodeType === 9 || t.nodeType === 11) return t;
			}
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		var x8 = F.d;
		F.d = {
			f: () => {
				var e = x8.f(),
					t = w2();
				return e || t;
			},
			r: (e) => {
				var t = ar(e);
				t !== null && t.tag === 5 && t.type === "form" ? yh(t) : x8.r(e);
			},
			D: (e) => {
				x8.D(e), C8("dns-prefetch", e, null);
			},
			C: (e, t) => {
				x8.C(e, t), C8("preconnect", e, t);
			},
			L: (e, t, n) => {
				x8.L(e, t, n);
				var r = S8;
				if (r && e && t) {
					var i = `link[rel="preload"][as="` + Er(t) + `"]`;
					t === "image" && n && n.imageSrcSet
						? ((i += `[imagesrcset="` + Er(n.imageSrcSet) + `"]`),
							typeof n.imageSizes == "string" &&
								(i += `[imagesizes="` + Er(n.imageSizes) + `"]`))
						: (i += `[href="` + Er(e) + `"]`);
					var a = i;
					switch (t) {
						case "style":
							a = T8(e);
							break;
						case "script":
							a = nx(e);
					}
					if (
						!(
							v8.has(a) ||
							((e = T(
								{
									rel: "preload",
									href: t === "image" && n && n.imageSrcSet ? void 0 : e,
									as: t,
								},
								n,
							)),
							v8.set(a, e),
							r.querySelector(i) !== null ||
								(t === "style" && r.querySelector(E8(a))) ||
								(t === "script" && r.querySelector(rx(a))))
						)
					) {
						var o = r.createElement("link");
						l6(o, "link", e),
							t === "style" &&
								((o[nr] = !0),
								(o.onload = o.onerror =
									() => {
										lr(o);
									})),
							cr(o),
							r.head.appendChild(o);
					}
				}
			},
			m: (e, t) => {
				x8.m(e, t);
				var n = S8;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script",
						i =
							`link[rel="modulepreload"][as="` +
							Er(r) +
							`"][href="` +
							Er(e) +
							`"]`,
						a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script":
							a = nx(e);
					}
					if (
						!v8.has(a) &&
						((e = T({ rel: "modulepreload", href: e }, t)),
						v8.set(a, e),
						n.querySelector(i) === null)
					) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script":
								if (n.querySelector(rx(a))) return;
						}
						(r = n.createElement("link")),
							l6(r, "link", e),
							cr(r),
							n.head.appendChild(r);
					}
				}
			},
			X: (e, t) => {
				x8.X(e, t);
				var n = S8;
				if (n && e) {
					var r = sr(n).hoistableScripts,
						i = nx(e),
						a = r.get(i);
					a ||
						((a = n.querySelector(rx(i))) ||
							((e = T({ src: e, async: !0 }, t)),
							(t = v8.get(i)) && sx(e, t),
							(a = n.createElement("script")),
							cr(a),
							l6(a, "link", e),
							n.head.appendChild(a)),
						(a = { type: "script", instance: a, count: 1, state: null }),
						r.set(i, a));
				}
			},
			S: (e, t, n) => {
				x8.S(e, t, n);
				var r = S8;
				if (r && e) {
					var i = sr(r).hoistableStyles,
						a = T8(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = { loading: 0, preload: null };
						if ((o = r.querySelector(E8(a)))) s.loading = 5;
						else {
							(e = T({ rel: "stylesheet", href: e, "data-precedence": t }, n)),
								(n = v8.get(a)) && ox(e, n);
							var c = (o = r.createElement("link"));
							cr(c),
								l6(c, "link", e),
								(c._p = new Promise((e, t) => {
									(c.onload = e), (c.onerror = t);
								})),
								c.addEventListener("load", () => {
									s.loading |= 1;
								}),
								c.addEventListener("error", () => {
									s.loading |= 2;
								}),
								(s.loading |= 4),
								ax(o, t, r);
						}
						(o = { type: "stylesheet", instance: o, count: 1, state: s }),
							i.set(a, o);
					}
				}
			},
			M: (e, t) => {
				x8.M(e, t);
				var n = S8;
				if (n && e) {
					var r = sr(n).hoistableScripts,
						i = nx(e),
						a = r.get(i);
					a ||
						((a = n.querySelector(rx(i))) ||
							((e = T({ src: e, async: !0, type: "module" }, t)),
							(t = v8.get(i)) && sx(e, t),
							(a = n.createElement("script")),
							cr(a),
							l6(a, "link", e),
							n.head.appendChild(a)),
						(a = { type: "script", instance: a, count: 1, state: null }),
						r.set(i, a));
				}
			},
		};
		var S8 = typeof document > "u" ? null : document;
		function C8(e, t, n) {
			var r = S8;
			if (r && typeof t == "string" && t) {
				var i = Er(t);
				(i = `link[rel="` + e + `"][href="` + i + `"]`),
					typeof n == "string" && (i += `[crossorigin="` + n + `"]`),
					y8.has(i) ||
						(y8.add(i),
						(e = { rel: e, crossOrigin: n, href: t }),
						r.querySelector(i) === null &&
							((t = r.createElement("link")),
							l6(t, "link", e),
							cr(t),
							r.head.appendChild(t)));
			}
		}
		function w8(e, t, n, r) {
			var a = (a = Se.current) ? b8(a) : null;
			if (!a) throw Error(i(446));
			switch (e) {
				case "meta":
				case "title":
					return null;
				case "style":
					return typeof n.precedence == "string" && typeof n.href == "string"
						? ((n = T8(n.href)),
							(t = sr(a).hoistableStyles),
							(r = t.get(n)) ||
								((r = { type: "style", instance: null, count: 0, state: null }),
								t.set(n, r)),
							r)
						: { type: "void", instance: null, count: 0, state: null };
				case "link":
					if (
						n.rel === "stylesheet" &&
						typeof n.href == "string" &&
						typeof n.precedence == "string"
					) {
						e = T8(n.href);
						var o = sr(a).hoistableStyles,
							s = o.get(e);
						if (
							(s ||
								((a = a.ownerDocument || a),
								(s = {
									type: "stylesheet",
									instance: null,
									count: 0,
									state: { loading: 0, preload: null },
								}),
								o.set(e, s),
								(o = a.querySelector(E8(e)))
									? o._p || ((s.instance = o), (s.state.loading = 5))
									: ((o = v8.get(e)) ||
											((o = {
												rel: "preload",
												as: "style",
												href: n.href,
												crossOrigin: n.crossOrigin,
												integrity: n.integrity,
												media: n.media,
												hrefLang: n.hrefLang,
												referrerPolicy: n.referrerPolicy,
											}),
											v8.set(e, o)),
										tx(a, e, o, s.state))),
							t && r === null)
						)
							throw Error(i(528, ""));
						return s;
					}
					if (t && r !== null) throw Error(i(529, ""));
					return null;
				case "script":
					return (
						(t = n.async),
						typeof (n = n.src) == "string" &&
						t &&
						typeof t != "function" &&
						typeof t != "symbol"
							? ((n = nx(n)),
								(t = sr(a).hoistableScripts),
								(r = t.get(n)) ||
									((r = {
										type: "script",
										instance: null,
										count: 0,
										state: null,
									}),
									t.set(n, r)),
								r)
							: { type: "void", instance: null, count: 0, state: null }
					);
				default:
					throw Error(i(444, e));
			}
		}
		function T8(e) {
			return `href="` + Er(e) + `"`;
		}
		function E8(e) {
			return `link[rel="stylesheet"][` + e + "]";
		}
		function ex(e) {
			return T({}, e, { "data-precedence": e.precedence, precedence: null });
		}
		function tx(e, t, n, r) {
			if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + "]"))) {
				if (!0 !== t[nr]) {
					r.loading = 1;
					return;
				}
			} else
				(t = e.createElement("link")),
					(t[nr] = !0),
					(t.onload = t.onerror = lr.bind(null, t)),
					l6(t, "link", n),
					cr(t),
					e.head.appendChild(t);
			(r.preload = t),
				t.addEventListener("load", () => (r.loading |= 1)),
				t.addEventListener("error", () => (r.loading |= 2));
		}
		function nx(e) {
			return `[src="` + Er(e) + `"]`;
		}
		function rx(e) {
			return "script[async]" + e;
		}
		function ix(e, t, n) {
			if ((t.count++, t.instance === null))
				switch (t.type) {
					case "style":
						var r = e.querySelector(`style[data-href~="` + Er(n.href) + `"]`);
						if (r) return ((t.instance = r), cr(r), r);
						var a = T({}, n, {
							"data-href": n.href,
							"data-precedence": n.precedence,
							href: null,
							precedence: null,
						});
						return (
							(r = (e.ownerDocument || e).createElement("style")),
							cr(r),
							l6(r, "style", a),
							ax(r, n.precedence, e),
							(t.instance = r)
						);
					case "stylesheet":
						a = T8(n.href);
						var o = e.querySelector(E8(a));
						if (o) return ((t.state.loading |= 4), (t.instance = o), cr(o), o);
						(r = ex(n)),
							(a = v8.get(a)) && ox(r, a),
							(o = (e.ownerDocument || e).createElement("link")),
							cr(o);
						var s = o;
						return (
							(s._p = new Promise((e, t) => {
								(s.onload = e), (s.onerror = t);
							})),
							l6(o, "link", r),
							(t.state.loading |= 4),
							ax(o, n.precedence, e),
							(t.instance = o)
						);
					case "script":
						return (
							(o = nx(n.src)),
							(a = e.querySelector(rx(o)))
								? ((t.instance = a), cr(a), a)
								: ((r = n),
									(a = v8.get(o)) && ((r = T({}, n)), sx(r, a)),
									(e = e.ownerDocument || e),
									(a = e.createElement("script")),
									cr(a),
									l6(a, "link", r),
									e.head.appendChild(a),
									(t.instance = a))
						);
					case "void":
						return null;
					default:
						throw Error(i(443, t.type));
				}
			t.type === "stylesheet" &&
				!(t.state.loading & 4) &&
				((r = t.instance), (t.state.loading |= 4), ax(r, n.precedence, e));
			return t.instance;
		}
		function ax(e, t, n) {
			for (
				var r = n.querySelectorAll(
						`link[rel="stylesheet"][data-precedence],style[data-precedence]`,
					),
					i = r.length ? r[r.length - 1] : null,
					a = i,
					o = 0;
				o < r.length;
				o++
			) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a
				? a.parentNode.insertBefore(e, a.nextSibling)
				: (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
		}
		function ox(e, t) {
			(e.crossOrigin ??= t.crossOrigin),
				(e.referrerPolicy ??= t.referrerPolicy),
				(e.title ??= t.title);
		}
		function sx(e, t) {
			(e.crossOrigin ??= t.crossOrigin),
				(e.referrerPolicy ??= t.referrerPolicy),
				(e.integrity ??= t.integrity);
		}
		var cx = null;
		function lx(e, t, n) {
			if (cx === null) {
				var r = new Map(),
					i = (cx = new Map());
				i.set(n, r);
			} else (i = cx), (r = i.get(n)) || ((r = new Map()), i.set(n, r));
			if (r.has(e)) return r;
			for (
				r.set(e, null), n = n.getElementsByTagName(e), i = 0;
				i < n.length;
				i++
			) {
				var a = n[i];
				if (
					!(
						a[tr] ||
						a[xn] ||
						(e === "link" && a.getAttribute("rel") === "stylesheet")
					) &&
					a.namespaceURI !== "http://www.w3.org/2000/svg"
				) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function ux(e, t, n) {
			(e = e.ownerDocument || e).head.insertBefore(
				n,
				t === "title" ? e.querySelector("head > title") : null,
			);
		}
		function dx(e, t) {
			return (
				e === "img" &&
				t.src != null &&
				t.src !== "" &&
				t.onLoad == null &&
				t.loading !== "lazy"
			);
		}
		function fx(e) {
			return !(e.type === "stylesheet" && !(e.state.loading & 3));
		}
		function px(e) {
			return (
				(e.width || 100) *
				(e.height || 100) *
				(typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
				0.25
			);
		}
		function mx(e, t) {
			typeof t.decode == "function" &&
				(e.imgCount++,
				t.complete || ((e.imgBytes += px(t)), e.suspenseyImages.push(t)),
				(e = yx.bind(e)),
				t.decode().then(e, e));
		}
		function hx(e, t, n, r) {
			if (
				n.type === "stylesheet" &&
				(typeof r.media != "string" || !1 !== matchMedia(r.media).matches) &&
				!(n.state.loading & 4)
			) {
				if (n.instance === null) {
					var i = T8(r.href),
						a = t.querySelector(E8(i));
					if (a) {
						typeof (t = a._p) == "object" &&
							t &&
							typeof t.then == "function" &&
							(e.count++, (e = vx.bind(e)), t.then(e, e)),
							(n.state.loading |= 4),
							(n.instance = a),
							cr(a);
						return;
					}
					(a = t.ownerDocument || t),
						(r = ex(r)),
						(i = v8.get(i)) && ox(r, i),
						(a = a.createElement("link")),
						cr(a);
					var o = a;
					(o._p = new Promise((e, t) => {
						(o.onload = e), (o.onerror = t);
					})),
						l6(a, "link", r),
						(n.instance = a);
				}
				e.stylesheets === null && (e.stylesheets = new Map()),
					e.stylesheets.set(n, t),
					(t = n.state.preload) &&
						!(n.state.loading & 3) &&
						(e.count++,
						(n = vx.bind(e)),
						t.addEventListener("load", n),
						t.addEventListener("error", n));
			}
		}
		var gx = 0;
		function _x(e) {
			if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
				if (e.stylesheets) xx(e, e.stylesheets);
				else if (e.unsuspend) {
					var t = e.unsuspend;
					(e.unsuspend = null), t();
				}
			}
		}
		function vx() {
			this.count--, _x(this);
		}
		function yx() {
			this.imgCount--, _x(this);
		}
		var bx = null;
		function xx(e, t) {
			(e.stylesheets = null),
				e.unsuspend !== null &&
					(e.count++,
					(bx = new Map()),
					t.forEach(Sx, e),
					(bx = null),
					vx.call(e));
		}
		function Sx(e, t) {
			if (!(t.state.loading & 4)) {
				var n = bx.get(e);
				if (n) var r = n.get(null);
				else {
					(n = new Map()), bx.set(e, n);
					for (
						var i = e.querySelectorAll(
								"link[data-precedence],style[data-precedence]",
							),
							a = 0;
						a < i.length;
						a++
					) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") &&
							(n.set(o.dataset.precedence, o), (r = o));
					}
					r && n.set(null, r);
				}
				(i = t.instance),
					(o = i.getAttribute("data-precedence")),
					(a = n.get(o) || r) === r && n.set(null, i),
					n.set(o, i),
					this.count++,
					(r = vx.bind(this)),
					i.addEventListener("load", r),
					i.addEventListener("error", r),
					a
						? a.parentNode.insertBefore(i, a.nextSibling)
						: (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild),
					(t.state.loading |= 4);
			}
		}
		var Cx = {
			$$typeof: j,
			Provider: null,
			Consumer: null,
			_currentValue: he,
			_currentValue2: he,
			_threadCount: 0,
		};
		function wx(e, t, n, r, i, a, o, s, c) {
			(this.tag = 1),
				(this.containerInfo = e),
				(this.pingCache = this.current = this.pendingChildren = null),
				(this.timeoutHandle = -1),
				(this.callbackNode =
					this.next =
					this.pendingContext =
					this.context =
					this.cancelPendingCommit =
						null),
				(this.callbackPriority = 0),
				(this.expirationTimes = dn(-1)),
				(this.entangledLanes =
					this.shellSuspendCounter =
					this.errorRecoveryDisabledLanes =
					this.expiredLanes =
					this.warmLanes =
					this.pingedLanes =
					this.suspendedLanes =
					this.pendingLanes =
						0),
				(this.entanglements = dn(0)),
				(this.hiddenUpdates = dn(null)),
				(this.identifierPrefix = r),
				(this.onUncaughtError = i),
				(this.onCaughtError = a),
				(this.onRecoverableError = o),
				(this.pooledCache = null),
				(this.pooledCacheLanes = 0),
				(this.formState = c),
				(this.transitionTypes = null),
				(this.incompleteTransitions = new Map());
		}
		function Tx(e) {
			return e ? (e = wc) : wc;
		}
		function Ex(e, t, n, r, i, a) {
			(i = Tx(i)),
				r.context === null ? (r.context = i) : (r.pendingContext = i),
				(r = cf(t)),
				(r.payload = { element: n }),
				(a = a === void 0 ? null : a) !== null && (r.callback = a),
				(n = lf(e, r, t)) !== null && (y2(n, e, t), uf(n, e, t));
		}
		function e5(e, t) {
			if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function t5(e, t) {
			e5(e, t), (e = e.alternate) && e5(e, t);
		}
		function n5(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = xc(e, 67108864);
				t !== null && y2(t, e, 67108864), t5(e, 67108864);
			}
		}
		function r5(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = g2();
				t = gn(t);
				var n = xc(e, t);
				n !== null && y2(n, e, t), t5(e, t);
			}
		}
		var i5 = !0;
		function a5(e, t, n, r) {
			var i = P.T;
			P.T = null;
			var a = F.p;
			try {
				(F.p = 2), s5(e, t, n, r);
			} finally {
				(F.p = a), (P.T = i);
			}
		}
		function o5(e, t, n, r) {
			var i = P.T;
			P.T = null;
			var a = F.p;
			try {
				(F.p = 8), s5(e, t, n, r);
			} finally {
				(F.p = a), (P.T = i);
			}
		}
		function s5(e, t, n, r) {
			if (i5) {
				var i = c5(r);
				if (i === null) T3(e, t, r, l5, n), b5(e, r);
				else if (
					((e, t, n, r, i) => {
						switch (t) {
							case "focusin":
								return ((p5 = x5(p5, e, t, n, r, i)), !0);
							case "dragenter":
								return ((m5 = x5(m5, e, t, n, r, i)), !0);
							case "mouseover":
								return ((h5 = x5(h5, e, t, n, r, i)), !0);
							case "pointerover":
								var a = i.pointerId;
								return (g5.set(a, x5(g5.get(a) || null, e, t, n, r, i)), !0);
							case "gotpointercapture":
								return (
									(a = i.pointerId),
									_5.set(a, x5(_5.get(a) || null, e, t, n, r, i)),
									!0
								);
						}
						return !1;
					})(i, e, t, n, r)
				)
					r.stopPropagation();
				else if ((b5(e, r), t & 4 && -1 < y5.indexOf(e))) {
					for (; i !== null; ) {
						var a = ar(i);
						if (a !== null)
							switch (a.tag) {
								case 3:
									if ((a = a.stateNode).current.memoizedState.isDehydrated) {
										var o = an(a.pendingLanes);
										if (o !== 0) {
											var s = a;
											for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
												var c = 1 << (31 - Tt(o));
												(s.entanglements[1] |= c), (o &= ~c);
											}
											s3(a), !(q & 6) && ((t2 = pt() + 500), c3(0, !1));
										}
									}
									break;
								case 31:
								case 13:
									(s = xc(a, 2)) !== null && y2(s, a, 2), w2(), t5(a, 2);
							}
						if (((a = c5(r)) === null && T3(e, t, r, l5, n), a === i)) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else T3(e, t, r, null, n);
			}
		}
		function c5(e) {
			return ((e = gi(e)), u5(e));
		}
		var l5 = null;
		function u5(e) {
			if (((l5 = null), (e = ir(e)) !== null)) {
				var t = a(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if ((e = o(t)) !== null) return e;
						e = null;
					} else if (n === 31) {
						if ((e = s(t)) !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated)
							return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return ((l5 = e), null);
		}
		function d5(e) {
			switch (e) {
				case "beforetoggle":
				case "cancel":
				case "click":
				case "close":
				case "contextmenu":
				case "copy":
				case "cut":
				case "auxclick":
				case "dblclick":
				case "dragend":
				case "dragstart":
				case "drop":
				case "focusin":
				case "focusout":
				case "input":
				case "invalid":
				case "keydown":
				case "keypress":
				case "keyup":
				case "mousedown":
				case "mouseup":
				case "paste":
				case "pause":
				case "play":
				case "pointercancel":
				case "pointerdown":
				case "pointerup":
				case "ratechange":
				case "reset":
				case "seeked":
				case "submit":
				case "toggle":
				case "touchcancel":
				case "touchend":
				case "touchstart":
				case "volumechange":
				case "change":
				case "selectionchange":
				case "textInput":
				case "compositionstart":
				case "compositionend":
				case "compositionupdate":
				case "beforeblur":
				case "afterblur":
				case "beforeinput":
				case "blur":
				case "fullscreenchange":
				case "fullscreenerror":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart":
					return 2;
				case "drag":
				case "dragenter":
				case "dragexit":
				case "dragleave":
				case "dragover":
				case "mousemove":
				case "mouseout":
				case "mouseover":
				case "pointermove":
				case "pointerout":
				case "pointerover":
				case "resize":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave":
					return 8;
				case "message":
					switch (mt()) {
						case ht:
							return 2;
						case gt:
							return 8;
						case _t:
						case vt:
							return 32;
						case yt:
							return 268435456;
						default:
							return 32;
					}
				default:
					return 32;
			}
		}
		var f5 = !1,
			p5 = null,
			m5 = null,
			h5 = null,
			g5 = new Map(),
			_5 = new Map(),
			v5 = [],
			y5 =
				"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
					" ",
				);
		function b5(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					p5 = null;
					break;
				case "dragenter":
				case "dragleave":
					m5 = null;
					break;
				case "mouseover":
				case "mouseout":
					h5 = null;
					break;
				case "pointerover":
				case "pointerout":
					g5.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture":
					_5.delete(t.pointerId);
			}
		}
		function x5(e, t, n, r, i, a) {
			return (
				e === null || e.nativeEvent !== a
					? ((e = {
							blockedOn: t,
							domEventName: n,
							eventSystemFlags: r,
							nativeEvent: a,
							targetContainers: [i],
						}),
						t !== null && (t = ar(t)) !== null && n5(t))
					: ((e.eventSystemFlags |= r),
						(t = e.targetContainers),
						i !== null && t.indexOf(i) === -1 && t.push(i)),
				e
			);
		}
		function S5(e) {
			var t = ir(e.target);
			if (t !== null) {
				var n = a(t);
				if (n !== null) {
					if ((t = n.tag) === 13) {
						if ((t = o(n)) !== null) {
							(e.blockedOn = t),
								yn(e.priority, () => {
									r5(n);
								});
							return;
						}
					} else if (t === 31) {
						if ((t = s(n)) !== null) {
							(e.blockedOn = t),
								yn(e.priority, () => {
									r5(n);
								});
							return;
						}
					} else if (
						t === 3 &&
						n.stateNode.current.memoizedState.isDehydrated
					) {
						e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
						return;
					}
				}
			}
			e.blockedOn = null;
		}
		function C5(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length; ) {
				var n = c5(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n);
					(hi = r), n.target.dispatchEvent(r), (hi = null);
				} else return ((t = ar(n)) !== null && n5(t), (e.blockedOn = n), !1);
				t.shift();
			}
			return !0;
		}
		function w5(e, t, n) {
			C5(e) && n.delete(t);
		}
		function T5() {
			(f5 = !1),
				p5 !== null && C5(p5) && (p5 = null),
				m5 !== null && C5(m5) && (m5 = null),
				h5 !== null && C5(h5) && (h5 = null),
				g5.forEach(w5),
				_5.forEach(w5);
		}
		function E5(e, n) {
			e.blockedOn === n &&
				((e.blockedOn = null),
				f5 ||
					((f5 = !0),
					t.unstable_scheduleCallback(t.unstable_NormalPriority, T5)));
		}
		var e7 = null;
		function t7(e) {
			e7 !== e &&
				((e7 = e),
				t.unstable_scheduleCallback(t.unstable_NormalPriority, () => {
					e7 === e && (e7 = null);
					for (var t = 0; t < e.length; t += 3) {
						var n = e[t],
							r = e[t + 1],
							i = e[t + 2];
						if (typeof r != "function") {
							if (u5(r || n) === null) continue;
							break;
						}
						var a = ar(n);
						a !== null &&
							(e.splice(t, 3),
							(t -= 3),
							_h(
								a,
								{ pending: !0, data: i, method: n.method, action: r },
								r,
								i,
							));
					}
				}));
		}
		function n7(e) {
			function t(t) {
				return E5(t, e);
			}
			p5 !== null && E5(p5, e),
				m5 !== null && E5(m5, e),
				h5 !== null && E5(h5, e),
				g5.forEach(t),
				_5.forEach(t);
			for (var n = 0; n < v5.length; n++) {
				var r = v5[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < v5.length && (n = v5[0]).blockedOn === null; )
				S5(n), n.blockedOn === null && v5.shift();
			if ((n = (e.ownerDocument || e).$$reactFormReplay) != null)
				for (r = 0; r < n.length; r += 3) {
					var i = n[r],
						a = n[r + 1],
						o = i[Sn] || null;
					if (typeof a == "function") o || t7(n);
					else if (o) {
						var s = null;
						if (a && a.hasAttribute("formAction")) {
							if (((i = a), (o = a[Sn] || null))) s = o.formAction;
							else if (u5(i) !== null) continue;
						} else s = o.action;
						typeof s == "function"
							? (n[r + 1] = s)
							: (n.splice(r, 3), (r -= 3)),
							t7(n);
					}
				}
		}
		function r7() {
			function e(e) {
				e.canIntercept &&
					e.info === "react-transition" &&
					e.intercept({
						handler: () => new Promise((e) => (i = e)),
						focusReset: "manual",
						scroll: "manual",
					});
			}
			function t() {
				i !== null && (i(), (i = null)), r || setTimeout(n, 20);
			}
			function n() {
				if (!r && !navigation.transition) {
					var e = navigation.currentEntry;
					e &&
						e.url != null &&
						navigation.navigate(e.url, {
							state: e.getState(),
							info: "react-transition",
							history: "replace",
						});
				}
			}
			if (typeof navigation == "object") {
				var r = !1,
					i = null;
				return (
					navigation.addEventListener("navigate", e),
					navigation.addEventListener("navigatesuccess", t),
					navigation.addEventListener("navigateerror", t),
					setTimeout(n, 100),
					() => {
						(r = !0),
							navigation.removeEventListener("navigate", e),
							navigation.removeEventListener("navigatesuccess", t),
							navigation.removeEventListener("navigateerror", t),
							i !== null && (i(), (i = null));
					}
				);
			}
		}
		function i7(e) {
			this._internalRoot = e;
		}
		function a7(e) {
			this._internalRoot = e;
		}
		(a7.prototype.render = i7.prototype.render =
			function (e) {
				var t = this._internalRoot;
				if (t === null) throw Error(i(409));
				Ex(t.current, g2(), e, t, null, null);
			}),
			(a7.prototype.unmount = i7.prototype.unmount =
				function () {
					var e = this._internalRoot;
					if (e !== null) {
						this._internalRoot = null;
						var t = e.containerInfo;
						Ex(e.current, 2, null, e, null, null), w2(), (t[Cn] = null);
					}
				}),
			(a7.prototype.unstable_scheduleHydration = (e) => {
				if (e) {
					var t = vn();
					e = { blockedOn: null, target: e, priority: t };
					for (var n = 0; n < v5.length && t !== 0 && t < v5[n].priority; n++);
					v5.splice(n, 0, e), n === 0 && S5(e);
				}
			});
		var o7 = n.version;
		if (o7 !== "19.3.1") throw Error(i(527, o7, "19.3.1"));
		F.findDOMNode = (e) => {
			var t = e._reactInternals;
			if (t === void 0)
				throw typeof e.render == "function"
					? Error(i(188))
					: ((e = Object.keys(e).join(",")), Error(i(268, e)));
			return (
				(e = ((e) => {
					var t = e.alternate;
					if (!t) {
						if ((t = a(e)) === null) throw Error(i(188));
						return t === e ? e : null;
					}
					for (var n = e, r = t; ; ) {
						var o = n.return;
						if (o === null) break;
						var s = o.alternate;
						if (s === null) {
							if ((r = o.return) !== null) {
								n = r;
								continue;
							}
							break;
						}
						if (o.child === s.child) {
							for (s = o.child; s; ) {
								if (s === n) return (c(o), e);
								if (s === r) return (c(o), t);
								s = s.sibling;
							}
							throw Error(i(188));
						}
						if (n.return !== r.return) (n = o), (r = s);
						else {
							for (var l = !1, u = o.child; u; ) {
								if (u === n) {
									(l = !0), (n = o), (r = s);
									break;
								}
								if (u === r) {
									(l = !0), (r = o), (n = s);
									break;
								}
								u = u.sibling;
							}
							if (!l) {
								for (u = s.child; u; ) {
									if (u === n) {
										(l = !0), (n = s), (r = o);
										break;
									}
									if (u === r) {
										(l = !0), (r = s), (n = o);
										break;
									}
									u = u.sibling;
								}
								if (!l) throw Error(i(189));
							}
						}
						if (n.alternate !== r) throw Error(i(190));
					}
					if (n.tag !== 3) throw Error(i(188));
					return n.stateNode.current === n ? e : t;
				})(t)),
				(e = e === null ? null : l(e)),
				(e = e === null ? null : e.stateNode)
			);
		};
		var s7 = {
			bundleType: 0,
			version: "19.3.1",
			rendererPackageName: "react-dom",
			currentDispatcherRef: P,
			reconcilerVersion: "19.3.1",
		};
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
			var c7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (!c7.isDisabled && c7.supportsFiber)
				try {
					(St = c7.inject(s7)), (Ct = c7);
				} catch {}
		}
		e.hydrateRoot = (e, t, n) => {
			if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
				throw Error(i(299));
			var r = !1,
				a = "",
				o = pg,
				s = mg,
				c = hg,
				l = null;
			return (
				n != null &&
					(!0 === n.unstable_strictMode && (r = !0),
					n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
					n.onUncaughtError !== void 0 && (o = n.onUncaughtError),
					n.onCaughtError !== void 0 && (s = n.onCaughtError),
					n.onRecoverableError !== void 0 && (c = n.onRecoverableError),
					n.formState !== void 0 && (l = n.formState)),
				(t = ((e, t, n, r, i, a, o, s, c, l, u, d) => (
					(e = new wx(e, t, n, o, c, l, u, d, s)),
					(t = 1),
					!0 === a && (t |= 24),
					(a = Ec(3, null, null, t)),
					(e.current = a),
					(a.stateNode = e),
					(t = Tu()),
					t.refCount++,
					(e.pooledCache = t),
					t.refCount++,
					(a.memoizedState = { element: r, isDehydrated: n, cache: t }),
					of(a),
					e
				))(e, 1, !0, t, n ?? null, r, a, l, o, s, c, r7)),
				(t.context = Tx(null)),
				(n = t.current),
				(r = g2()),
				(r = gn(r)),
				(a = cf(r)),
				(a.callback = null),
				lf(n, a, r),
				(n = r),
				(t.current.lanes = n),
				fn(t, n),
				s3(t),
				(e[Cn] = t.current),
				C3(e),
				new a7(t)
			);
		};
	}),
	n = e((e, t) => {
		function n() {
			if (
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function"
			)
				try {
					__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
				} catch (e) {
					console.error(e);
				}
		}
		n(), (t.exports = h());
	}),
	_ = "__TSR_index",
	v = "popstate",
	y = "beforeunload",
	b = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function x(e) {
	const t = b.exec(e);
	return t ? "/" + e.slice(t[0].length) : e;
}
function S(e) {
	return (
		/[\x00-\x1f\x7f]/.test(e) &&
			(e = e.replace(/[\x00-\x1f\x7f]/g, (e) =>
				`	
\r`.includes(e)
					? ""
					: encodeURIComponent(e),
			)),
		x(e)
	);
}
function C(e, t) {
	const n = T();
	return { ...t, key: n, __TSR_key: n, [_]: e };
}
function w(e, t) {
	const n = S(e),
		r = n.indexOf("#"),
		i = n.indexOf("?");
	if (!t) {
		const e = T();
		t = { [_]: 0, key: e, __TSR_key: e };
	}
	return {
		href: n,
		pathname: n.slice(
			0,
			r > -1 ? (i > -1 ? Math.min(r, i) : r) : i > -1 ? i : n.length,
		),
		hash: r > -1 ? n.slice(r) : "",
		search: i > -1 ? n.slice(i, r === -1 ? void 0 : r) : "",
		state: t,
	};
}
function T() {
	return (Math.random() + 1).toString(36).slice(7);
}
function E(e) {
	return e[e.length - 1];
}
function ee(e, t) {
	return typeof e == "function" ? e(t) : e;
}
var D = Object.prototype.hasOwnProperty;
function O(e) {
	for (const t in e) if (D.call(e, t)) return !0;
	return !1;
}
var k = () => Object.create(null),
	te = (e, t) => A(e, t, !0);
function A(e, t, n, r = 0) {
	if (e === t) return e;
	if (r++ > 500) return t;
	const i = Array.isArray(e) && Array.isArray(t);
	if (!i && !(j(e) && j(t))) return t;
	const a = Object.keys(e),
		o = a.length,
		s = Object.keys(t),
		c = s.length;
	if (
		i
			? o !== e.length ||
				c !== t.length ||
				(o && E(a) !== `${o - 1}`) ||
				(c && E(s) !== `${c - 1}`)
			: o !== Object.getOwnPropertyNames(e).length ||
				c !== Object.getOwnPropertyNames(t).length ||
				Object.getOwnPropertySymbols(t).length
	)
		return t;
	let l = 0,
		u,
		d,
		f;
	if (i) {
		for (
			;
			l < c &&
			((f = l),
			(d = e[f]),
			(u = t[f]),
			(u = d === u ? d : typeof d == "object" ? A(d, u, n, r) : u) === d);
			l++
		);
		if (l === c && o === c) return e;
	} else {
		let i = o === c,
			p = !0;
		for (; l < c; l++) {
			(f = s[l]), (d = e[f]);
			const o = t[f];
			(u = d === o ? d : typeof d == "object" ? A(d, o, n, r) : o),
				(i &&= u === d && (a[l] === f || D.call(e, f))),
				(p &&= Object.is(u, o)),
				(a[l] = u);
		}
		if (i) return Object.getOwnPropertySymbols(e).length ? t : e;
		if (p) return t;
	}
	const p = i ? s.fill(0) : n ? k() : {};
	for (let o = 0; o < c; o++)
		(f = i ? o : s[o]),
			i
				? ((d = e[f]),
					o > l &&
						((u = t[f]),
						(u = d === u ? d : typeof d == "object" ? A(d, u, n, r) : u)),
					(p[f] = o < l ? d : u))
				: (p[f] = a[o]);
	return p;
}
function j(e) {
	return !e || typeof e != "object"
		? !1
		: (Object.getPrototypeOf(e)?.constructor ?? Object) === Object;
}
function M(e, t, n, r) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let i = 0, a = e.length; i < a; i++) {
			const a = e[i],
				o = t[i];
			if (a !== o && !M(a, o, n, r)) return !1;
		}
		return !0;
	}
	if (j(e) && j(t)) {
		if (n) {
			for (const i in t)
				if ((r || t[i] !== void 0) && !M(e[i], t[i], n, r)) return !1;
			return !0;
		}
		let i = 0;
		if (r) i = Object.keys(e).length;
		else for (const t in e) e[t] !== void 0 && i++;
		for (const a in t)
			if (r || t[a] !== void 0) {
				if (i-- === 0) return !1;
				const o = e[a];
				if (!M(o, t[a], n, r) || (o === void 0 && r && !(a in e))) return !1;
			}
		return i === 0;
	}
	return !1;
}
function ne(e) {
	return !!(e && typeof e == "object" && typeof e.then == "function");
}
var N = /[\x00-\x1f\x7f"<>`{}]/g;
function re(e) {
	let t;
	try {
		t = decodeURI(e);
	} catch {
		t = e.replaceAll(/%[0-9A-F]{2}/gi, (e) => {
			try {
				return decodeURI(e);
			} catch {
				return e;
			}
		});
	}
	return t.replace(
		N,
		(e) => "%" + e.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"),
	);
}
var ie = ["http:", "https:", "mailto:", "tel:"];
function ae(e) {
	if (e[0] !== "/" && e.includes(":"))
		return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i
			.exec(e)?.[1]
			?.replace(/[\t\n\r]/g, "")
			.toLowerCase();
}
var oe = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
function se(e, t) {
	if (!e) return !1;
	if (oe.test(e)) return !0;
	const n = ae(e);
	return n ? !t.has(n) : !1;
}
var ce = {
		"&": "\\u0026",
		">": "\\u003e",
		"<": "\\u003c",
		"\u2028": "\\u2028",
		"\u2029": "\\u2029",
	},
	le = /[&><\u2028\u2029]/g;
function ue(e) {
	return e.replace(le, (e) => ce[e]);
}
function de(e) {
	if (!e) return e;
	let t = e;
	if (/[%\\\x00-\x1f\x7f]/.test(e)) {
		let n = /%25|%5C/gi,
			r = 0,
			i;
		for (t = ""; (i = n.exec(e)) !== null; )
			(t += re(e.slice(r, i.index)) + i[0]), (r = n.lastIndex);
		t += re(r ? e.slice(r) : e);
	}
	return t;
}
function fe() {
	throw Error("Invariant failed");
}
function pe(e) {
	return e.replace(/\/{2,}/g, "/");
}
function me(e) {
	return e === "/" ? e : e.replace(/^\/+/, "");
}
function P(e) {
	const t = e.length;
	return t > 1 && e[t - 1] === "/" ? e.replace(/\/+$/, "") : e;
}
function F(e) {
	return P(me(e));
}
function he(e, t) {
	return e?.endsWith("/") && e !== "/" && e !== `${t}/` ? e.slice(0, -1) : e;
}
function ge(e, t, n = "never", r) {
	if ((t.includes("//") && (t = pe(t)), t.startsWith("/")))
		return t.length === 1 || n === "preserve"
			? t
			: n === "always"
				? t.endsWith("/")
					? t
					: `${t}/`
				: t.endsWith("/")
					? t.slice(0, -1)
					: t;
	let i = t === ".",
		a,
		o;
	if (r) {
		a = i ? e : e + "\0" + t;
		const n = r.get(a);
		if (n) return n;
	}
	if (i) o = e.split("/");
	else {
		for (
			e.includes("//") && (e = pe(e)), o = e.split("/");
			o.length > 1 && E(o) === "";
		)
			o.pop();
		const n = t.split("/");
		for (let e = 0, t = n.length; e < t; e++) {
			const r = n[e];
			r === ""
				? e
					? e === t - 1 && o.push(r)
					: (o = [r])
				: r === ".."
					? o.length > 1
						? o.pop()
						: (o = [""])
					: r === "." || o.push(r);
		}
	}
	o.length > 1 &&
		(E(o) === "" ? n === "never" && o.pop() : n === "always" && o.push(""));
	const s = o.join("/"),
		c = (i ? pe(s) : s) || "/";
	return (a && r && r.set(a, c), c);
}
function _e(e) {
	return e == null || e === "";
}
function ve(e, t, n) {
	if (typeof t != "string") return "" + (t ?? void 0);
	const r = e === "_splat";
	if (r && (!t || /^[a-zA-Z0-9\-._~!/]*$/.test(t))) return t;
	let i = encodeURIComponent(t);
	return (r && (i = i.replaceAll("%2F", "/")), n ? n(i) : i);
}
function ye(e, t, n, r, i) {
	let a = e.endsWith("/") ? "/" : "",
		o = "";
	for (const e of t) {
		if (typeof e == "string") {
			o += e;
			continue;
		}
		let [t, s, c, l] = e,
			u = t === 2,
			d = u && l !== void 0 ? l + a : l,
			f = n[s];
		if (t !== 3 || f != null) {
			if ((i && ((i[s] = f), u && (i["*"] = f)), u && _e(f))) {
				if (c === "/" && !d) continue;
				f = "";
			}
			o += c + ve(s, f, r) + (d || "");
		}
	}
	return o + a || "/";
}
function I(e) {
	let t = new Map(),
		n,
		r;
	return {
		get(e) {
			const n = t.get(e);
			if (n) return ((n.visited = !0), n.value);
		},
		set(i, a) {
			const o = t.get(i);
			if (o) {
				o.value = a;
				return;
			}
			if (t.size >= e) {
				let e = n?.next().value;
				for (; !e || e.visited; )
					e ? (e.visited = !1) : (n = t.values()), (e = n.next().value);
				e === r && (n = void 0), t.delete(e.key);
			}
			const s = { key: i, value: a, visited: !1 };
			(r = s), t.set(i, s);
		},
		clear() {
			t.clear(), (n = void 0), (r = void 0);
		},
	};
}
var be = 4,
	xe = 5;
function Se(e, t, n) {
	const r = e.slice(t, n);
	if (r[0] === "$")
		return r.length === 1 ? [2, "_splat", "", void 0] : [1, r.slice(1), "", ""];
	const i = r.indexOf("{");
	if (i >= 0) {
		const a = r.indexOf("}", i),
			o = r[i + 1] === "-",
			s = i + (o ? 3 : 2);
		if (a >= 0 && r[s - 1] === "$" && (!o || s < a)) {
			const c = r.slice(s, a);
			return [
				o ? 3 : c ? 1 : 2,
				c || "_splat",
				r.slice(0, i),
				e.slice(t + a + 1, c ? n : e.length),
			];
		}
	}
	return r;
}
function Ce(e, t, n, r, i, a) {
	let o = n,
		s = t.fullPath ?? t.from,
		c = t.options,
		l = s.length,
		u = s.endsWith("/") ? l - 1 : l,
		d = c?.caseSensitive ?? e,
		f = c?.params?.parse ?? c?.parseParams,
		p = !r || s.includes("$") ? (a?.slice() ?? []) : void 0,
		m = a ? n - 1 : 0,
		h = a && E(a);
	if (p && h && typeof h != "string" && h[0] === 2) {
		const e = [...h];
		e[3] !== void 0 && (e[3] += s.substring(n - (s[n - 2] === "/" ? 2 : 1), u)),
			(p[p.length - 1] = e),
			(m = l);
	}
	for (; o < l; ) {
		let e = o,
			t = s.indexOf("/", e),
			n = t === -1 ? l : t,
			a = Se(s, e, n);
		if (((o = n + 1), typeof a == "string")) {
			if (r) {
				let e = d
						? (r.static ??= new Map())
						: (r.staticInsensitive ??= new Map()),
					t = d ? a : a.toLowerCase(),
					n = e.get(t);
				n || ((n = Te(r)), e.set(t, n)), (r = n);
			}
			continue;
		}
		const [c, , h, g = ""] = a;
		if (
			(c === 2 && ((n = l), (o = n + 1)),
			p &&
				m < n &&
				(m < e - 1 && p.push(s.slice(m, e - 1)),
				(a[2] = "/" + h),
				c === 2 && a[3] !== void 0 && u < l && (a[3] = g.slice(0, -1)),
				p.push(a),
				(m = n)),
			r)
		) {
			let e = d && !!(h || g),
				t = e ? h : h.toLowerCase(),
				n = e ? g : g.toLowerCase(),
				a =
					c === 1
						? (r.dynamic ??= [])
						: c === 3
							? (r.optional ??= [])
							: (r.wildcard ??= []),
				o;
			if (!f && c !== 2) {
				for (const r of a)
					if (
						!r.parse &&
						r.caseSensitive === e &&
						r.prefix === t &&
						r.suffix === n
					) {
						o = r;
						break;
					}
			}
			o || ((o = Te(r, c, e, t, n)), a.push(o), a.length === 2 && i?.push(a)),
				(r = o);
		}
	}
	p && m < u && p.push(s.slice(m, u));
	const g = p?.slice();
	if (!r) return g;
	if (
		f &&
		t.children &&
		!t.isRoot &&
		t.id &&
		t.id[t.id.lastIndexOf("/") + 1] === "_"
	) {
		const e = Te(r, xe);
		(r.pathless ??= []).push(e), (r = e);
	}
	const _ = (t.path || !t.children) && !t.isRoot;
	return (
		_ && u < l && (r = r.index = Te(r, be)),
		(r.parse = f ?? null),
		(r.priority = c?.params?.priority ?? 0),
		r.route || ((r.data = g), _ && (r.route = t)),
		[r, o, g]
	);
}
function we(e, t) {
	if (!!e.parse != !!t.parse) return e.parse ? -1 : 1;
	if (e.parse && (e.priority || t.priority)) return t.priority - e.priority;
	const { prefix: n, suffix: r } = e,
		{ prefix: i, suffix: a } = t;
	return (
		(n && i && Number(i.startsWith(n)) - Number(n.startsWith(i))) ||
		(r && a && Number(a.endsWith(r)) - Number(r.endsWith(a))) ||
		Number(!!i) - Number(!!n) ||
		Number(!!a) - Number(!!r) ||
		Number(t.caseSensitive) - Number(e.caseSensitive)
	);
}
function Te(e, t = 0, n, r, i) {
	return {
		kind: t,
		depth: e ? e.depth + 1 : 0,
		pathless: null,
		index: null,
		static: null,
		staticInsensitive: null,
		dynamic: null,
		optional: null,
		wildcard: null,
		route: null,
		data: void 0,
		parent: e,
		parse: null,
		priority: 0,
		caseSensitive: n,
		prefix: r,
		suffix: i,
	};
}
function Ee(e, t, n) {
	const r = Te(),
		i = [];
	function a(e, r, o, s) {
		n?.(e);
		const [c, l, u] = Ce(t, e, r, o, i, s);
		if ((n && (e._interpolation = u), e.children))
			for (const t of e.children) a(t, l, c, u);
	}
	for (const t of e) a(t, 1, r);
	for (const e of i) e.sort(we);
	return r;
}
function et(e, t, n = !1) {
	let r = n ? e : `nofuzz\0${e}`,
		i = t.matchCache,
		a = i.get(r),
		o;
	if (a !== void 0) return a;
	e ||= "/";
	try {
		o = it(e, t.segmentTree, n);
	} catch (e) {
		if (e instanceof URIError) o = null;
		else throw e;
	}
	return (i.set(r, o), o);
}
function tt(e, t = !1) {
	let n = {},
		r = {},
		i = 0;
	return {
		processedTree: {
			segmentTree: Ee([e], t, (e) => {
				e.init(i);
				const { id: t, fullPath: a } = e;
				if ((t in n && fe(), (n[t] = e), i !== 0 && e.path)) {
					const t = P(a);
					(!r[t] || a.endsWith("/")) && (r[t] = e);
				}
				i++;
			}),
			singleCache: I(1e3),
			matchCache: I(1e3),
			flatCache: null,
			masksTree: null,
		},
		routesById: n,
		routesByPath: r,
	};
}
function nt(e) {
	const t = [e];
	for (; e.parentRoute; ) (e = e.parentRoute), t.push(e);
	return t.reverse();
}
function rt(e, t) {
	let n = !1;
	for (
		let r = e;
		r &&
		!(
			r.pathless ||
			r.wildcard ||
			(r !== e && r.route && r.index !== e) ||
			(r.dynamic?.length ?? 0) +
				(r.optional?.length ?? 0) +
				(r.static?.size ?? 0) +
				(r.staticInsensitive?.size ?? 0) +
				Number(!!r.index) !==
				Number(r !== e)
		);
		r = r.parent
	)
		if (r.kind === 3) (n = !0), E(t)?.node === r && t.pop();
		else if (n || r.kind === 2) break;
}
function it(e, t, n = !1) {
	if (e === "/" && t.index) return { route: t.index.route, rawParams: k() };
	let r = e.split("/"),
		i = !E(r),
		a = r.length - Number(i),
		o = {
			node: t,
			skip: !1,
			index: 1,
			skipped: 0,
			statics: 0,
			dynamics: 0,
			optionals: 0,
			capture: void 0,
		},
		s = [],
		c = o,
		l,
		u = !1,
		d,
		f;
	function p(e, t = !1) {
		c && s.push(c),
			(c || o === l) && (o = { ...o }),
			(o.node = e),
			(o.skip = t),
			(c = o);
	}
	function m(t, n = !1) {
		const { index: i } = o,
			s = r[i];
		for (let r = t.length - 1; r >= 0; r--) {
			const o = t[r],
				{ prefix: c, suffix: l, caseSensitive: u } = o;
			if (!n && (c || l)) {
				if (i === a) continue;
				const t = o.kind === 2,
					n = u || (t && !c) ? s : (f ??= s.toLowerCase());
				if (c && !n.startsWith(c)) continue;
				if (l) {
					if (t) {
						const t = e.slice(-l.length);
						if (
							(u ? t : t.toLowerCase()) !== l ||
							e.length - _(i) < c.length + l.length
						)
							continue;
					} else if (n.indexOf(l, n.length - l.length) < c.length) continue;
				}
			}
			p(o, n);
		}
	}
	let h = 0,
		g = 0;
	function _(e) {
		for (; h < e; ) g += r[h++].length + 1;
		for (; h > e; ) g -= r[--h].length + 1;
		return g;
	}
	function v(t, n = !1) {
		let { node: i, skipped: a, capture: o } = t,
			s = Object.setPrototypeOf({}, null),
			c = o?.depth ?? 1,
			l = o?.part ?? 1,
			u = o?.param ?? 0,
			f = o?.splat;
		if (i.data && c <= i.depth) {
			const t = ((e) => {
				const t = e.names;
				if (t) return t;
				const n = [];
				for (const t of e) typeof t != "string" && n.push(t[1]);
				return (e.names = n);
			})(i.data);
			if (!d || E(d) !== i) {
				d = Array(i.depth + 1);
				for (let e = i; e.parent; e = e.parent) d[e.depth] = e;
			}
			for (; c <= i.depth; c++) {
				const n = d[c],
					{ kind: i } = n;
				if (i === 2) {
					const t = f ?? _(l);
					f = t + (r[l]?.length ?? 0);
					const i = decodeURIComponent(
						e.substring(t + n.prefix.length, e.length - n.suffix.length),
					);
					(s["*"] = i), (s._splat = i);
					break;
				}
				if (i === 1 || i === 3) {
					const e = t[u++];
					if (i === 3 && a & (1 << c)) continue;
					const o = r[l],
						d =
							n.prefix || n.suffix
								? o.substring(n.prefix.length, o.length - n.suffix.length)
								: o;
					(d || i === 1) &&
						(s[e] = d.includes("%") ? decodeURIComponent(d) : d);
				}
				i !== xe && i !== be && l++;
			}
		}
		return (
			o && Object.assign(s, o.params),
			n && (t.capture = { params: s, depth: c, part: l, param: u, splat: f }),
			s
		);
	}
	function y(e) {
		let t;
		try {
			t = v(e, !0);
		} catch {
			return !1;
		}
		try {
			return e.node.parse(t) !== !1;
		} catch {
			return !0;
		}
	}
	function b(e, t) {
		return (
			(e.statics - t.statics ||
				e.dynamics - t.dynamics ||
				e.optionals - t.optionals ||
				Number(e.node.kind === be) - Number(t.node.kind === be) ||
				e.node.depth - t.node.depth) > 0
		);
	}
	for (; c || s.length; ) {
		(o = c ?? s.pop()), (c = void 0);
		const { node: t } = o,
			{ kind: d } = t,
			h = d === 2;
		if (o.skip) o.skipped |= 1 << t.depth;
		else if (h) o.index = a;
		else if (t.parent && d !== xe) {
			const e = at(a - ++o.index);
			d === 0
				? (o.statics += e)
				: d === 1
					? (o.dynamics += e)
					: (o.optionals += e);
		}
		const { index: g, statics: _, dynamics: v, optionals: x } = o,
			S = g === a;
		if (
			(u &&
				l &&
				(h && t.route
					? !b(o, l)
					: l.statics > _ && l.statics > _ + (at(a - g) - 1))) ||
			(t.parse && !y(o))
		)
			continue;
		let C = o;
		if (S && t.index) {
			const e = { ...o, node: t.index };
			if (!t.index.parse || y(e)) {
				if (!v && !x && !o.skipped && _ === at(a - 1) - 1) {
					(l = e), (u = !0);
					break;
				}
				C = e;
			}
		}
		const w = S && (!i || e === "/" || C !== o || h);
		if (
			(C.node.route &&
				(w || (n && !u)) &&
				((!l || (w && !u) || b(C, l)) && ((l = C), (u = w)),
				w && x && s.length && rt(C.node, s)),
			(f = void 0),
			t.wildcard && m(t.wildcard),
			t.optional && (m(t.optional, !0), S || m(t.optional)),
			!S)
		) {
			const e = r[g];
			e && t.dynamic && m(t.dynamic);
			const n = t.staticInsensitive?.get(f ?? e.toLowerCase());
			n && p(n);
			const i = t.static?.get(e);
			i && p(i);
		}
		t.pathless && m(t.pathless);
	}
	if (!l) return null;
	const x = v(l);
	if (!u) {
		const t = _(l.index);
		x["**"] = decodeURIComponent(t === e.length ? "/" : e.slice(t));
	}
	return { route: l.node.route, rawParams: x };
}
function at(e) {
	return e < 31 ? 1 << e : 2 ** e;
}
function ot(e) {
	return e?.isNotFound === !0;
}
var st = "tsr-scroll-restoration-v1_3",
	ct = (() => {
		try {
			return sessionStorage;
		} catch {}
	})(),
	lt = (() => {
		try {
			return Object.setPrototypeOf(
				JSON.parse(ct?.getItem("tsr-scroll-restoration-v1_3") || "{}"),
				null,
			);
		} catch {
			return k();
		}
	})(),
	ut = "data-scroll-restoration-id",
	dt = (e) => e.state.__TSR_key || e.href;
function ft(e) {
	const t = e.getAttribute(ut);
	if (t) return `[${ut}="${t}"]`;
	let n = "",
		r = e,
		i;
	for (; (i = r.parentNode); ) {
		let e = 1,
			t = r;
		for (; (t = t.previousElementSibling); ) e++;
		const a = `${r.localName}:nth-child(${e})`;
		(n = n ? `${a} > ${n}` : a), (r = i);
	}
	return n;
}
var pt = !1,
	mt = "window";
function ht(e) {
	try {
		return typeof e == "function" ? e() : document.querySelector(e);
	} catch {}
}
function gt(e) {
	const t = new Set();
	for (const n of e) {
		if (n === mt) continue;
		const e = ht(n);
		e && t.add(e);
	}
	return t;
}
function _t(e, t = String) {
	let n;
	for (const r in e) {
		const i = e[r];
		i !== void 0 && (n ||= new URLSearchParams()).set(r, t(i));
	}
	return n ? n.toString() : "";
}
function vt(e) {
	return e
		? e === "false"
			? !1
			: e === "true"
				? !0
				: e * 0 == 0 && +e + "" === e
					? +e
					: e
		: "";
}
var yt = /^(?:\s|["[{\d-]|fa|nu|tr)/,
	bt = ((e) => {
		const t = e === JSON.parse;
		return (n) => {
			n[0] === "?" && (n = n.slice(1));
			const r = ((e) => {
				const t = k();
				if (e === "") return t;
				for (const [n, r] of new URLSearchParams(e)) {
					const e = t[n],
						i = vt(r);
					e == null
						? (t[n] = i)
						: Array.isArray(e)
							? e.push(i)
							: (t[n] = [e, i]);
				}
				return t;
			})(n);
			for (const n in r) {
				const i = r[n];
				if (typeof i == "string") {
					if (t && !yt.test(i)) continue;
					try {
						r[n] = e(i);
					} catch {}
				}
			}
			return r;
		};
	})(JSON.parse),
	xt = ((e, t) => {
		const n = t === JSON.parse;
		function r(r) {
			if (r && typeof r == "object")
				try {
					return e(r);
				} catch {}
			else if (t && typeof r == "string") {
				if (n && !yt.test(r)) return r;
				try {
					return (t(r), e(r));
				} catch {}
			}
			return r;
		}
		return (e) => {
			const t = _t(e, r);
			return t ? `?${t}` : "";
		};
	})(JSON.stringify, JSON.parse),
	St = "__root__";
function Ct(e) {
	e.statusCode = e.statusCode || e.code || 307;
	const t = new Headers(e.headers);
	e.href && t.get("Location") === null && t.set("Location", e.href);
	const n = new Response(null, { status: e.statusCode, headers: t });
	if (((n.options = e), e.throw)) throw n;
	return n;
}
function wt(e) {
	return e instanceof Response && !!e.options;
}
function Tt(e) {
	if (typeof e == "object" && e && e.isSerializedRedirect) return Ct(e);
}
function Et(e) {
	return e.replaceAll("/", "#");
}
function en(e, t) {
	return e.options[t]?.preload?.();
}
function tn(e, t, n) {
	const r = () =>
			t === !1
				? void 0
				: t
					? en(e, t)
					: ((e, t) => {
							let n = en(e, "component"),
								r = en(e, "pendingComponent");
							return (
								t && (r ? (r = r.then(t)) : t()),
								n && r ? Promise.all([n, r]).then(() => {}) : (n ?? r)
							);
						})(e, n),
		i = e._lazy;
	if (i) return i === !0 ? r() : i.then(r);
	if (!e.lazyFn) return r();
	const a = e.lazyFn().then(
		(t) => {
			{
				const { id: n, ...r } = t.options;
				Object.assign(e.options, r), (e._lazy = !0);
			}
		},
		(t) => {
			throw ((e._lazy = void 0), t);
		},
	);
	return ((e._lazy = a), a.then(r));
}
function nn(e) {
	const t = e.findIndex((e) => e.status !== "success" || e._notFound) + 1;
	return t && t < e.length ? e.slice(0, t) : e;
}
function rn(e) {
	let t = e.length;
	for (let n = 0; n < t; n++) {
		const r = e[n];
		if (r._assetEnd !== void 0) t = Math.min(t, Math.max(n + 1, r._assetEnd));
		else if (r.status !== "success" || r._notFound) {
			t = n + 1;
			break;
		}
	}
	return t < e.length ? e.slice(0, t) : e;
}
var an = 0,
	on = 1,
	sn = 2,
	cn = 3,
	ln = [4];
function un(e) {
	return typeof e[0] == "number";
}
function dn(e, t) {
	return t.aborted
		? Promise.race([Promise.reject(t), e])
		: new Promise((n, r) => {
				const i = () => r(t);
				t.addEventListener("abort", i, { once: !0 }),
					Promise.resolve(e)
						.then(n, r)
						.then(() => t.removeEventListener("abort", i));
			});
}
function fn(e, t) {
	return e.routesById[t.routeId];
}
function pn(e, t, n) {
	return wt(e)
		? [cn, e]
		: ot(e)
			? ((e.routeId ||= n), [sn, e])
			: t
				? (ne(e) && (e = Error("A Promise was thrown", { cause: e })), [on, e])
				: [an, e];
}
function mn(e, t) {
	let n = pn(t, !0, e.id);
	if (n[0] !== on) return n;
	try {
		e.options.onError?.(n[1]);
	} catch (t) {
		n = pn(t, !0, e.id);
	}
	return n;
}
function hn(e, t, n, r, i) {
	return i[0].signal.aborted ? ln : ir(e, t, n, mn(n, r), i);
}
async function gn(e, t, n, r, i, a) {
	const [o, s] = t,
		c = n[0],
		l = c.signal,
		u = !!n[3];
	for (let i = n[6] ?? 0; i < r; i++) {
		const r = s[i],
			d = fn(e, r);
		r.abortController = c;
		const f = s[i - 1]?.context ?? e.options.context ?? {},
			p = {
				params: r.params,
				location: o,
				navigate: (t) => e.navigate({ ...t, _fromLocation: o }),
				buildLocation: e.buildLocation,
				cause: u ? "preload" : r.cause,
				abortController: c,
				preload: u,
				matches: s,
				routeId: d.id,
			};
		try {
			const e = (r._ctx ||= d.options.context
				? d.options.context({ ...p, deps: r.loaderDeps, context: f }) || {}
				: void 0);
			r.context = { ...f, ...e };
		} catch (a) {
			return (vn(e, r), [i, hn(e, t, d, a, n)]);
		}
		if (l.aborted) return [i, ln];
		const m = r.paramsError ?? r.searchError;
		if (m !== void 0) return (vn(e, r), [i, hn(e, t, d, m, n)]);
		const h = d.options.beforeLoad;
		if (!h) continue;
		const g = r.status;
		i >= a && ((r.status = "pending"), n[7]?.());
		try {
			let a = h({
				...p,
				search: r.search,
				context: r.context,
				...e.options.additionalContext,
			});
			ne(a) && (xn(e, r, "beforeLoad", c), (a = dn(a, l)));
			const o = await a;
			if (l.aborted) return [i, ln];
			const s = ir(e, t, d, pn(o, !1, d.id), n);
			if (s[0] !== an) return (vn(e, r), [i, s]);
			r.context = { ...r.context, ...o };
		} catch (a) {
			return (vn(e, r), [i, hn(e, t, d, a, n)]);
		} finally {
			(r.status = g), r.isFetching && xn(e, r, !1, c);
		}
	}
	i();
}
function _n(e, t, n, r) {
	if (!(!n || --n[2])) {
		if (e._flights?.get(t.id) === n) {
			const n = e._tx;
			if (
				n &&
				(r === n[3] || n[7]) &&
				!n[0].signal.aborted &&
				n[3].some((e) => e !== t && e.id === t.id)
			)
				return;
			e._flights.delete(t.id);
		}
		return n[1];
	}
}
function vn(e, t) {
	const n = t._flight;
	(t._flight = void 0), _n(e, t, n)?.abort();
}
function yn(e, t, n, r) {
	const i = [];
	for (const a of t) {
		const t = a._flight;
		if (t && r?.get(a.id) !== a && !n?.includes(a)) {
			a._flight = void 0;
			const r = _n(e, a, t, n);
			r && i.push(r);
		}
	}
	for (const e of i) e.abort();
}
function bn(e) {
	for (const t of e) {
		const e = t._flight;
		e && e[2]++;
	}
}
function xn(e, t, n, r) {
	if (r) {
		t.isFetching = n;
		const i = e._tx;
		if (i?.[0] !== r) return;
		const a = i[3][t.index];
		a && a !== t && (a.isFetching = n);
	}
	const i = e.stores.byRoute.get(t.routeId),
		a = i?.get();
	a?.id === t.id && a.isFetching !== n && i.set({ ...a, isFetching: n });
}
function Sn(e, t, n, r, i, a, o) {
	const s = t[0];
	return {
		params: n.params,
		location: s,
		navigate: (t) => e.navigate({ ...t, _fromLocation: s }),
		cause: o ? "preload" : n.cause,
		abortController: i,
		preload: o,
		deps: n.loaderDeps,
		parentMatchPromise: a,
		context: n.context,
		route: r,
		...e.options.additionalContext,
	};
}
async function Cn(e, t, n, r, i, a, o) {
	const s = o[0],
		c = s.signal;
	if (c.aborted) return ln;
	if (!i) return [an, void 0];
	let l = n._flight;
	xn(e, n, "loader", s);
	try {
		if (!l) {
			const s = new AbortController();
			(l = [
				Promise.resolve()
					.then(() => i(Sn(e, t, n, r, s, a, !!o[3])))
					.then(
						(e) => pn(e, !1, r.id),
						(e) => pn(e, !0, r.id),
					)
					.then(
						(t) => (
							t[0] !== an &&
								e._flights?.get(n.id) === l &&
								(e._flights.delete(n.id), l[2] || s.abort()),
							t[0] === on && l[2] ? mn(r, t[1]) : t
						),
					),
				s,
				1,
			]),
				(e._flights ??= new Map()).set(n.id, l);
		}
		return (
			(n._flight = l),
			(n.abortController = l[1]),
			ir(e, t, r, await dn(l[0], c), o)
		);
	} catch (t) {
		if (t !== c || !c.aborted) throw t;
		return (vn(e, n), ln);
	} finally {
		xn(e, n, !1, s);
	}
}
function wn(e, t, n) {
	t[0] !== cn &&
		((e.status = "success"),
		(e.error = void 0),
		t[0] === an
			? ((e.loaderData = t[1]),
				(e.invalid = !1),
				(e.updatedAt = Date.now()),
				(e.preload = n))
			: (e.invalid = !0));
}
function Tn(e, t, n) {
	const r = e._cache.get(t.id);
	if (
		r !== n ||
		e._committed.some((e) => e.id === t.id && e._flight === t._flight)
	)
		return;
	const i = { ...t, _notFound: void 0, context: {} };
	i._flight && i._flight[2]++, e._cache.set(t.id, i), r && vn(e, r);
}
function En(e, t) {
	return t[0] === on || t[0] === sn
		? {
				...e,
				status: t[0] === on ? "error" : "notFound",
				error: t[1],
				_flight: void 0,
			}
		: e;
}
function er(e, t, n, r, i, a, o) {
	let s = t[1][n],
		c = fn(e, s),
		l = !!a[3],
		u = e._cache.get(s.id),
		d,
		f = !1,
		p;
	try {
		if (
			(s.status === "success" &&
				(typeof (d = c.options.shouldReload) == "function" &&
					(d = d(Sn(e, t, s, c, a[0], i, l))),
				a[0].signal.aborted && (p = ln)),
			!p)
		) {
			if (s.status !== "success") f = !0;
			else {
				const t =
					l || s.preload
						? (c.options.preloadStaleTime ??
							e.options.defaultPreloadStaleTime ??
							3e4)
						: (c.options.staleTime ?? e.options.defaultStaleTime ?? 0);
				f = !!(
					s.invalid ||
					d ||
					(d === void 0 &&
						Date.now() - s.updatedAt >= t &&
						(a[5] ||
							s.cause === "enter" ||
							a[2].some((e) => e.routeId === s.routeId && e.id !== s.id)))
				);
			}
		}
	} catch (n) {
		(s.invalid = !0), vn(e, s), (p = hn(e, t, c, n, a));
	}
	let m = c.options.loader,
		h = typeof m == "function",
		g = h ? m : m?.handler,
		_ = !l || c.options.preload !== !1,
		v = _ && m ? e._flights?.get(s.id) : void 0;
	v === s._flight || p
		? (v = void 0)
		: v && !f && !l && d === void 0
			? (f = !0)
			: f || (v = void 0);
	const y = !(
			!m ||
			!f ||
			s.status !== "success" ||
			l ||
			a[4] ||
			((h ? void 0 : m.staleReloadMode) ?? e.options.defaultStaleReloadMode) ===
				"blocking"
		),
		b = f && _,
		x = b && !y && (s.status !== "success" || !!m),
		S = n >= o ? a[7] : void 0,
		C = c.lazyFn && c._lazy !== !0 ? S : void 0;
	if (
		(b && !m && ((s.invalid = !1), (s.updatedAt = Date.now())), v && v[2]++, x)
	) {
		const t = s._flight;
		(s._flight = v),
			_n(e, s, t)?.abort(),
			n >= o && (s.status = "pending"),
			S?.();
	}
	const w =
			!p && x
				? Cn(e, t, s, c, g, i, a).then(
						(t) => (
							wn(s, t, l),
							t[0] === an &&
								(m && !a[0].signal.aborted && Tn(e, s, u),
								n >= o && (s.status = "pending")),
							t
						),
					)
				: Promise.resolve(p ?? [an, s.loaderData]),
		T = (async () => {
			try {
				const e = tn(c, void 0, C);
				e && (await dn(e, a[0].signal));
			} catch (r) {
				if (
					!t[1].some(
						(e, t) =>
							t <= n &&
							(e.status === "error" || e.status === "notFound" || e._notFound),
					)
				)
					return [n, hn(e, t, c, r, a)];
			}
			const r = await w;
			x &&
				r[0] === an &&
				s.status === "pending" &&
				!a[0].signal.aborted &&
				((s.status = "success"), S?.());
		})();
	if ((r.push([n, w, T]), !y)) return w.then((e) => En(s, e));
	const E = { ...s, status: "pending", preload: !1, _flight: v };
	s.invalid = !1;
	const ee = Cn(e, t, E, c, g, i, a).then((e) => (wn(E, e, !1), e));
	return ((t[2] ??= []).push([n, ee, T, E]), ee.then((e) => En(E, e)));
}
async function tr(e, t, n, r, i = 0) {
	let a = n?.[1][1],
		o = a?.routeId
			? t.findIndex((e) => e.routeId === a.routeId)
			: (n?.[0] ?? t.length - 1);
	o < 0 && (o = 0);
	for (let n = o; n >= 0; n--) {
		const i = fn(e, t[n]);
		try {
			const e = tn(i, !1);
			e && (await dn(e, r));
		} catch (e) {
			if (e === r && r.aborted) throw e;
		}
		if (i.options.notFoundComponent) return n;
	}
	return a?.routeId ? o : i;
}
function nr(e, t) {
	t[2] &&=
		(yn(
			e,
			t[2].map((e) => e[3]),
		),
		void 0);
}
async function rr(e, t, n, r) {
	let i;
	try {
		await Promise.all(
			e.map((e) =>
				e[1].then(async (t) => {
					const a = e[0];
					if (!(r && a >= (await r))) {
						if (t[0] >= cn) throw [a, t];
						!i &&
							t[0] !== an &&
							((i = [a, t]),
							await Promise.all(
								(n ?? []).map((e) => {
									if (!(e[0] <= a))
										return e[1].then((t) => {
											if (t[0] === cn) throw [e[0], t];
										});
								}),
							));
					}
				}),
			),
		);
	} catch (e) {
		return e;
	}
	return t ?? i;
}
function ir(e, t, n, r, i, a) {
	for (; r[0] === cn; ) {
		const o = r[1],
			s = o.options;
		try {
			if (
				((s.href || o.headers.has("Location")) &&
					(e.resolveRedirect(o), s.reloadDocument)) ||
				(s.reloadDocument ? i[3] : i[1] >= 20)
			)
				return r;
			const n = e.buildLocation({
					...s,
					_fromLocation: t[0],
					_includeValidateSearch: !0,
				}),
				a = n.maskedLocation ?? n;
			if (a.external) {
				const t = o.clone();
				return (
					(t.options = { ...s }),
					t.headers.set("Location", a.publicHref),
					e.resolveRedirect(t),
					i[3] ? [cn, t] : [cn, t, a]
				);
			}
			return [cn, o, n];
		} catch (e) {
			(r = a ? [on, e] : mn(n, e)), (a = !0);
		}
	}
	return r;
}
async function ar(e, t, n, r, i, a) {
	let o = t[1],
		s = await i,
		c = !1,
		l = o.findIndex((e) => e._notFound),
		u = (t) => (t[1][0] === sn ? tr(e, o, t, r.signal) : t[0]),
		d = l < 0 ? o.length : l;
	if ((s?.[1][0] ?? 0) >= cn) d = 0;
	else if (s) {
		d = s[2] ??= await u(s);
		for (const e of n) {
			if (e[0] >= d) break;
			const t = await e[1];
			if (t[0] !== an && t[0] < cn && !("loaderData" in o[e[0]])) {
				(s = [e[0], t]), (d = s[2] = await u(s));
				break;
			}
		}
	}
	for (const e of n) {
		if (e[0] >= d) break;
		const t = await e[2];
		if (t) {
			s = t;
			break;
		}
	}
	if ((s?.[1][0] ?? 0) >= cn) {
		const n = s[1];
		if (n[0] !== cn || n[1].options.reloadDocument || n[2])
			return (nr(e, t), n);
		(c = !0), (s = [0, [on, Error("Too many redirects")]]);
	}
	const f = s ? (s[2] ?? (await u(s))) : l;
	if (f >= 0) {
		const i = s?.[1],
			l = i?.[0],
			u = o[f],
			d = i?.[1],
			p = () => {
				i &&
					((u._notFound = void 0),
					l === on
						? (u.status = "error")
						: ((d.routeId = u.routeId),
							u.routeId === e.routeTree.id
								? ((u.status = "success"), (u._notFound = !0))
								: (u.status = "notFound")),
					(u.error = d),
					(u.isFetching = !1));
			};
		p(), i || a?.();
		const m = fn(e, u);
		try {
			await dn(
				i
					? Promise.resolve().then(() =>
							tn(m, l === on ? "errorComponent" : "notFoundComponent"),
						)
					: Promise.all([tn(m), tn(m, "notFoundComponent")]),
				r.signal,
			);
		} catch (n) {
			if (n === r.signal && r.signal.aborted) return (nr(e, t), ln);
		}
		i
			? c &&
				(r.abort(),
				await Promise.all([
					...n.map((e) => e[1]),
					...n.map((e) => e[2]),
					...(t[2] ?? []).map((e) => e[1]),
				]),
				nr(e, t),
				yn(e, o),
				p())
			: (u.status = "success");
	}
	return t;
}
async function or(e, t, n, r = 0, i = t[1].length) {
	const a = t[1];
	for (let t = r; t < i; t++) {
		const r = a[t],
			i = fn(e, r).options;
		if (i.head || i.scripts)
			try {
				const t = {
						ssr: e.options.ssr,
						matches: a,
						match: r,
						params: r.params,
						loaderData: r.loaderData,
					},
					[o, s] = await dn(Promise.all([i.head?.(t), i.scripts?.(t)]), n);
				(r.meta = o?.meta),
					(r.links = o?.links),
					(r.headScripts = o?.scripts),
					(r.styles = o?.styles),
					(r.scripts = s);
			} catch (e) {
				if (e === n && n.aborted) break;
				console.error(e);
			}
		if (r.status !== "success" || r._notFound) break;
	}
	return t;
}
async function sr(e, t, n, r, i) {
	let a = [t, n],
		o = r[0].signal,
		s;
	try {
		let t = e.stores.published.get(),
			c = n.findIndex((e) => e._notFound);
		if (e.options.notFoundMode !== "root" && c >= 0) {
			const t = await tr(e, n, void 0, o, c);
			(n[c]._notFound = void 0), (n[t]._notFound = !0), (c = t);
		}
		let l = c < 0 ? n.length : c + 1,
			u = 0;
		for (; u < l && u !== c; ) {
			const e = n[u],
				i = r[2][u],
				a = t[u];
			if (
				i?.id !== e.id ||
				i.status !== "success" ||
				e.preload ||
				a?.id !== e.id ||
				a.status !== "success" ||
				(u++, i._notFound || a._notFound)
			)
				break;
		}
		let d = [],
			f = r[6] ?? 0,
			p = f ? Promise.resolve(n[f - 1]) : void 0,
			m = () => {
				i && (i[7] = !1);
				for (let t = f; t < l && !o.aborted; t++) p = er(e, a, t, d, p, r, u);
			};
		i && (i[7] = !0);
		const h = await gn(e, a, r, l, m, u);
		if (h) {
			if (((r[4] = !0), (l = h[0]), h[1][0] === sn)) {
				const t = await tr(e, n, h, o);
				(h[2] = t), (l = Math.min(l, t + 1));
			} else h[1][0] >= cn && (l = 0);
			m();
		}
		if (!o.aborted && !r[3]) {
			const t = [];
			for (const [n, r] of e._flights ?? [])
				r[2] || (e._flights.delete(n), t.push(r[1]));
			for (const e of t) e.abort();
		}
		const g = ar(e, a, d, r[0], rr(d, h, a[2]), r[7]);
		a[2]?.length &&
			(a[3] = rr(
				a[2],
				void 0,
				void 0,
				g.then(
					(e) => (un(e) ? 0 : nn(n).length),
					() => 0,
				),
			)),
			(s = await g);
	} catch (t) {
		if ((nr(e, a), t === o && o.aborted)) return ln;
		throw t;
	}
	return un(s) ? s : or(e, s, o, r[6] === n.length ? r[6] : 0);
}
function cr(e, t) {
	if (e._tx !== t) return;
	let n = t[3],
		r = e.stores.published.get(),
		i = e._pending;
	for (let a = 0; a < n.length; a++) {
		const o = n[a],
			s = o.status === "success" && !o._notFound,
			c = r[a]?.id === o.id && r[a]?.status === "pending";
		if (s && !c) continue;
		const l = fn(e, o),
			u =
				s || o.invalid
					? 0
					: (l.options.pendingMs ?? e.options.defaultPendingMs),
			d = l.options.pendingComponent ?? e.options.defaultPendingComponent;
		if (!d || typeof u != "number" || u === 1 / 0) {
			i && ((i[0] = t), (i[2] = 0), (i[4] = !0));
			return;
		}
		let f = l.options.pendingMinMs ?? e.options.defaultPendingMinMs ?? 0,
			p = !1;
		if (
			(i?.[1] === o.id
				? ((p = i[0] !== t), (i[0] = t))
				: (clearTimeout(i?.[3]), (e._pending = i = void 0)),
			i ||
				(e._pending = i =
					[t, o.id, c ? Date.now() + f : t[4] + u, void 0, c || void 0, d]),
			i[4] && !p && i[5] === d)
		)
			return;
		if (((i[5] = d), !i[4])) {
			clearTimeout(i[3]);
			const n = i[2] - Date.now();
			if (n > 0) {
				i[3] = setTimeout(() => cr(e, t), n);
				return;
			}
			i[2] = 0;
		}
		const m = [],
			h = (i[4] = e
				.startTransition(() => {
					if (e._tx === t) {
						for (const e of n) m.push({ ...e, _flight: void 0 });
						(m[a].status = "pending"), e.stores.setMatches(m);
					}
				}, m)
				.then(
					(t) => (
						t &&
							e.stores.published.get() === m &&
							e._pending === i &&
							i[4] === h &&
							!i[2] &&
							(i[2] = Date.now() + f),
						t
					),
				));
		return;
	}
}
function lr(e, t) {
	const n = e._pending;
	(e._tx !== t && e._tx?.[3].some((e) => e.id === n?.[1])) ||
		(clearTimeout(n?.[3]), (e._pending = void 0));
}
async function ur(e, t) {
	const n = e._pending;
	if (!n) return;
	clearTimeout(n[3]);
	const r = n[2] - Date.now();
	if (!n[4] || r <= 0 || !nn(t[3]).some((e) => e.id === n[1])) return;
	let i;
	try {
		await dn(
			new Promise((e) => {
				i = setTimeout(e, r);
			}),
			t[0].signal,
		);
	} catch {}
	clearTimeout(i);
}
function dr(e, t) {
	(e._committed = t), e.stores.setMatches(t);
}
async function fr(e, t) {
	let n = e._tx;
	for (; n && n !== t; ) (t = n), await n[5], (n = e._tx);
}
function pr(e, t, n) {
	const r = n[1].options,
		i = n[2];
	if (!i) return e.navigate({ ...r, replace: !0, ignoreBlocker: !0 });
	if (r.reloadDocument)
		return e.navigate({
			href: (i.maskedLocation ?? i).publicHref,
			reloadDocument: !0,
			replace: !0,
			ignoreBlocker: !0,
		});
	(i._redirects = t[1] + 1), (e._pendingLocation = i);
	const a = e.commitLocation({
		...i,
		viewTransition: r.viewTransition,
		replace: !0,
		resetScroll: r.resetScroll,
		hashScrollIntoView: r.hashScrollIntoView,
		ignoreBlocker: !0,
	});
	return (
		queueMicrotask(() => {
			e._pendingLocation === i && (e._pendingLocation = void 0);
		}),
		a
	);
}
async function mr(e, t, n, r, i) {
	const a = n.map((e) => ({ ...e }));
	bn(a);
	for (const t of r) vn(e, a[t[0]]), (a[t[0]] = t[3]);
	let o = [t[2], a],
		s;
	try {
		s = await ar(e, o, r, t[0], i);
	} catch (t) {
		throw (yn(e, a), t);
	}
	if (un(s))
		yn(e, a),
			s[0] === cn && e._tx === t && e._committed === n && (await pr(e, t, s));
	else if ((await or(e, s, t[0].signal), e._tx !== t || e._committed !== n))
		yn(e, a);
	else {
		for (const t of a) {
			const n = e._cache.get(t.id);
			n?._flight &&
				n._flight === t._flight &&
				(e._cache.delete(t.id), vn(e, n));
		}
		dr(e, a), yn(e, n, a);
	}
}
async function hr(e, t, n, r, i, a) {
	const o = await sr(
		e,
		t[2],
		t[3],
		[t[0], t[1], e._committed, void 0, i, n, a, r],
		t,
	);
	if (un(o)) {
		const n = o[0] === cn && e._tx === t;
		if (
			((!n || o[1].options.reloadDocument) && lr(e, t),
			yn(e, t[3]),
			(t[3] = []),
			!n)
		)
			return;
		if (e._tx !== t) {
			lr(e, t);
			return;
		}
		await pr(e, t, o);
		return;
	}
	const s = o[1];
	if ((e._tx === t && (await ur(e, t)), e._tx !== t)) {
		lr(e, t), yn(e, s), nr(e, o);
		return;
	}
	const c = t[2],
		l = Cr(c, e.stores.resolvedLocation.get()),
		u = o[2];
	await e.startViewTransition(async () => {
		if ((e._tx === t && (await ur(e, t)), e._tx !== t)) {
			lr(e, t), yn(e, s), nr(e, o);
			return;
		}
		const n = await e.startTransition(() => {
			lr(e, t),
				((e, t, n, r) => {
					const i = e._committed,
						a = e._lifecycleEnd,
						o = e._cache;
					for (const e of n) (e.preload = !1), r && (e._assetEnd = void 0);
					const s = nn(n).length,
						c = new Map();
					{
						const t = Date.now(),
							r = new Set();
						for (let e = 0; e < n.length; e++) {
							const t = n[e];
							(e < s || t.status === "success") && r.add(t.id);
						}
						for (const n of [...i, ...o.values()]) {
							if (n.status !== "success" || r.has(n.id)) continue;
							const i = fn(e, n);
							!i.options.loader ||
								t - n.updatedAt >=
									(n.preload
										? (i.options.preloadGcTime ??
											e.options.defaultPreloadGcTime ??
											3e5)
										: (i.options.gcTime ?? e.options.defaultGcTime ?? 3e5)) ||
								c.set(
									n.id,
									o.get(n.id) === n
										? n
										: { ...n, _flight: void 0, isFetching: !1, context: {} },
								);
						}
					}
					(t[3] = []), (e._cache = c);
					const l = (e._lifecycleEnd = Tr(n));
					dr(e, n),
						yn(e, [...o.values(), ...i], n, c),
						((e, t, n, r, i, a) => {
							r && (t = t.slice(0, r)), i && (n = n.slice(0, i));
							for (const r of t) {
								if (a && e._tx !== a) return;
								n.some((e) => e.routeId === r.routeId) ||
									e.routesById[r.routeId].options.onLeave?.(Er(e, r));
							}
							for (const r of n) {
								if (a && e._tx !== a) return;
								e.routesById[r.routeId].options[
									t.some((e) => e.routeId === r.routeId) ? "onStay" : "onEnter"
								]?.(r);
							}
						})(e, i, n, a, l, t);
				})(e, t, s, a),
				e._tx === t &&
					(e.emit({ type: "onLoad", ...l }),
					e._tx === t && e.emit({ type: "onBeforeRouteMount", ...l }));
		}, s);
		e._tx === t
			? (u?.length && mr(e, t, s, u, o[3]).catch(console.error),
				e.batch(() => {
					e.stores.resolvedLocation.set(c),
						e.stores.status.set("idle"),
						e._tx === t && e.emit({ type: "onResolved", ...l }),
						n && e._tx === t && e.emit({ type: "onRendered", ...l });
				}),
				e._tx === t &&
					(e._commitPromise?.resolve(), (e._commitPromise = void 0)))
			: nr(e, o);
	});
}
async function gr(e, t) {
	const n = e._tx,
		r = e.stores.resolvedLocation.get(),
		i = r ?? e.stores.location.get(),
		a = e.latestLocation,
		o = e._pendingLocation,
		s = o?.href === a.href ? (o._redirects ?? 0) : 0,
		c = e._handoff,
		l = c?.[0](),
		u = new AbortController(),
		d = e._preflight;
	if (((e._preflight = u), l || c?.[1](), d?.abort(), !u.signal.aborted)) {
		const t = Cr(a, r);
		e.emit({ type: "onBeforeNavigate", ...t }),
			u.signal.aborted || e.emit({ type: "onBeforeLoad", ...t });
	}
	if (u.signal.aborted) {
		await fr(e, n);
		return;
	}
	let f = i.href === a.href,
		p = u,
		m = e.matchRoutes(a, { _controller: u });
	bn(m);
	const h = l ? c[1](m) : void 0;
	if ((h ? (p = l) : l?.abort(), u.signal.aborted)) {
		yn(e, m), await fr(e, n);
		return;
	}
	e._preflight = void 0;
	let g,
		_ = () => hr(e, y, f, () => cr(e, y), t?.sync, h),
		v = t?.sync ? new Promise((e) => (g = e)) : Promise.resolve().then(_),
		y = [p, s, a, m, Date.now(), v.then(() => fr(e, y)), void 0, !1];
	if (((e._tx = y), n)) {
		for (const t of e.stores.matches.get()) {
			if (e._tx !== y) break;
			t.isFetching && xn(e, t, !1);
		}
		n[0].abort(), yn(e, n[3], e._tx[3]);
	}
	e._tx === y
		? (e.batch(() => {
				e.stores.status.set("pending"), e.stores.location.set(a);
			}),
			(h ||
				(!e._committed.length &&
					m[0]?.status !== "success" &&
					!m.some((e) => e._notFound))) &&
				cr(e, y),
			g?.(_()),
			await y[5])
		: (yn(e, y[3]), (y[3] = []), g?.(), await fr(e, y));
}
async function L(e, t) {
	let n = e.buildLocation(t);
	for (let t = 0; ; t++) {
		let r = e._committed,
			i = new AbortController(),
			a,
			o,
			s;
		try {
			try {
				(a = e.matchRoutes(n, { _controller: i })),
					bn(a),
					(o = (e._preloads ??= new Map()).set(i, a)),
					(s = await sr(e, n, a, [i, t, r, !0]));
			} finally {
				o && ((o = o.delete(i)), yn(e, a)), i.abort();
			}
			if (!un(s)) return s[1];
			if (!o || s.length < 3) return;
			n = s[2];
		} catch (e) {
			ot(e) || console.error(e);
			return;
		}
	}
}
async function _r(e) {
	const t = window.$_TSR,
		n = e.options.serializationAdapters;
	n?.length &&
		((t.t = new Map(n.map((e) => [e.key, e.fromSerializable]))),
		t.buffer.forEach((e) => e())),
		(t.initialized = !0);
	const r = t.router;
	(e.ssr = { manifest: r.manifest }),
		(e.options.ssr = {
			nonce: document.querySelector(`meta[property="csp-nonce"]`)?.content,
		});
	const i = r.matches,
		a = new AbortController(),
		o = e._preflight;
	(e._preflight = a), o?.abort();
	let s = () => e._preflight === a,
		c,
		l,
		u,
		d;
	try {
		if ((await dn(e.options.hydrate?.(r.dehydratedData), a.signal), !s()))
			return;
		const t = e.history.location;
		(u = t.href),
			(d = t.state),
			e.updateLatestLocation(),
			(c = e.latestLocation),
			e.stores.location.set(c),
			(l = e.matchRoutes(c, { _controller: a }));
	} catch (t) {
		if ((s() && (e._preflight = void 0), a.abort(t), t !== a.signal)) throw t;
	}
	if (!s()) return;
	let f = [],
		p,
		m = 0,
		h = (t) => {
			m = Math.min(m, t + 1);
			const n = f.splice(t);
			for (const t of n)
				fn(e, t).options.loader &&
					(t.status === "success" || (!t.invalid && "loaderData" in t)) &&
					Tn(
						e,
						{ ...t, status: "success", error: void 0, preload: !0 },
						e._cache.get(t.id),
					);
			yn(e, n);
		},
		g = i.length > l.length ? l.findIndex((e) => e._notFound) + 1 : i.length,
		_ = !1;
	for (let t = 0; t < g; t++) {
		const n = l[t],
			r = i[t];
		if (r.i !== Et(n.id)) {
			p ??= t;
			break;
		}
		m = t + 1;
		const a = fn(e, n);
		if (
			(("l" in r ||
				(r.s === "success" && r.e === void 0 && a.options.loader)) &&
				(n.loaderData = r.l),
			(n.status = r.s),
			(n.ssr = r.ssr),
			(a.options.ssr = n.ssr),
			(n.updatedAt = r.u),
			(n.error = r.e),
			(n._notFound ||= r.g),
			n.status === "error" || n.status === "notFound" || n._notFound)
		) {
			(_ = !0), f.push(n), (n.ssr === !1 || n.ssr === "data-only") && (p ??= t);
			break;
		}
		if (n.status === "pending") {
			p ??= t;
			break;
		}
		f.push(n), n.ssr === "data-only" && (p ??= t);
	}
	!_ && f.length === g && g < l.length && (p = g);
	let v = f.map(async (t) => {
			try {
				const n = fn(e, t);
				return (
					await (t._notFound
						? Promise.all([tn(n), tn(n, "notFoundComponent")])
						: tn(
								n,
								t.status === "error"
									? "errorComponent"
									: t.status === "notFound"
										? "notFoundComponent"
										: void 0,
							)),
					!0
				);
			} catch {
				return !1;
			}
		}),
		y = 0;
	try {
		for (; y < v.length && (await dn(v[y], a.signal)); ) y++;
	} catch {
		return;
	}
	if (!s()) return;
	y < f.length && h(y);
	const b = Math.max(
		p === f.length ? f.length + 1 : f.length,
		y < v.length ? y : m,
	);
	for (let t = 0; t < b; t++) {
		let n = l[t],
			r = fn(e, n),
			o = l[t - 1]?.context ?? e.options.context ?? {},
			u;
		if (r.options.context) {
			try {
				u = n._ctx =
					r.options.context({
						deps: n.loaderDeps,
						params: n.params,
						context: o,
						location: c,
						navigate: (t) => e.navigate({ ...t, _fromLocation: c }),
						buildLocation: e.buildLocation,
						cause: n.cause,
						abortController: a,
						preload: !1,
						matches: l,
						routeId: r.id,
					}) || {};
			} catch {
				if (!s()) return;
				if (n.status !== "error" && n.status !== "notFound" && !n._notFound) {
					(p = Math.min(p ?? t, t)), h(t);
					break;
				}
			}
			if (!s()) return;
		}
		n.context = { ...o, ...u, ...(f[t] && i[t].b) };
	}
	if ((await or(e, [c, l], a.signal, 0, m), !s())) return;
	let x = p !== void 0 || f.length < g,
		S = _ && f.length === g ? l : f,
		C = x ? l : S,
		w;
	if (x && p !== void 0) {
		const e = C[p];
		(w = e.ssr === "data-only" && m > p + 1 ? m : void 0),
			(C = C.slice()),
			(C[p] = {
				...e,
				status: "pending",
				ssr: e.ssr === "data-only" && "data-only",
				_assetEnd: w,
			});
	}
	const T = () => {
			const t = e.history.location;
			return x &&
				!e._tx &&
				t.href === u &&
				t.state === d &&
				e._committed === S &&
				S.length &&
				!a.signal.aborted
				? a
				: void 0;
		},
		E = [
			T,
			(t) => {
				if (e._handoff !== E) return;
				e._handoff = void 0;
				const n = S.length;
				if (!t || !T() || S.some((e, n) => e.id !== t[n]?.id)) {
					a.abort();
					return;
				}
				let r = w;
				if (r !== void 0) {
					for (let e = n; e < r; e++)
						if (l[e]?.id !== t[e]?.id) {
							r = e > p + 1 ? e : void 0;
							break;
						}
				}
				const i = S.map((e) => ({ ...e }));
				r !== void 0 && (i[p]._assetEnd = r), yn(e, t.splice(0, n, ...i));
				for (let e = n; e < t.length; e++) {
					const n = t[e],
						r = l[e];
					r?.id === n.id && r._ctx && (n._ctx = r._ctx),
						(n.abortController = a);
				}
				return n;
			},
		];
	(e._committed = S),
		(e._lifecycleEnd = Tr(S)),
		(e._handoff = E),
		(e._preflight = void 0),
		e.batch(() => {
			e.stores.setMatches(C),
				e.stores.status.set("idle"),
				x || e.stores.resolvedLocation.set(e.stores.location.get());
		});
}
function vr(e, t) {
	const n = e?.input?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
function yr(e, t) {
	const n = e?.output?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
function br(e, t) {
	return (
		(e.protocol !== "http:" && e.protocol !== "https:") ||
		e.origin !== t ||
		!!e.username ||
		!!e.password
	);
}
function xr(e) {
	return e.pathname + e.search + e.hash;
}
function Sr(e) {
	return (
		e.options.loader ||
		e.options.beforeLoad ||
		e.lazyFn ||
		e.options.component?.preload ||
		e.options.pendingComponent?.preload
	);
}
function Cr(e, t) {
	return {
		fromLocation: t,
		toLocation: e,
		pathChanged: t?.pathname !== e.pathname,
		hrefChanged: t?.href !== e.href,
		hashChanged: t?.hash !== e.hash,
	};
}
function wr({
	key: e,
	__TSR_key: t,
	__TSR_index: n,
	__hashScrollIntoViewOptions: r,
	...i
}) {
	return i;
}
function Tr(e) {
	return (
		e.findIndex(
			(e) => e.status === "error" || e.status === "notFound" || e._notFound,
		) + 1
	);
}
function Er(e, t) {
	return t.isFetching
		? e.stores.published.get()[t.index] === t
			? e.stores.matches.get()[t.index]
			: { ...t, isFetching: !1 }
		: t;
}
var ei = class {
	constructor(e, t) {
		(this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`),
			(this._scroll = { n: !0 }),
			(this.subscribers = new Set()),
			(this._cache = new Map()),
			(this._committed = []),
			(this.startTransition = async (e) => (e(), !1)),
			(this.update = (e) => {
				const t = this.options;
				(this.options = { ...t, ...e }),
					(this.isServer = this.options.isServer ?? !1),
					(this.staticLocations = new WeakMap()),
					(this.protocolAllowlist = new Set(this.options.protocolAllowlist)),
					(!this.history ||
						(this.options.history && this.options.history !== this.history)) &&
						(this.history = this.options.history
							? this.options.history
							: ((e) => {
									let t = typeof document < "u" ? window : void 0,
										n = t.history.pushState,
										r = t.history.replaceState,
										i = [],
										a = () => i,
										o = (e) => (i = e),
										s = (e) => S(e),
										c = () =>
											w(
												`${t.location.pathname}${t.location.search}${t.location.hash}`,
												t.history.state,
											);
									if (!t.history.state?.__TSR_key && !t.history.state?.key) {
										const e = T();
										t.history.replaceState(
											{ [_]: 0, key: e, __TSR_key: e },
											"",
										);
									}
									let l = c(),
										u,
										d = !1,
										f = !1,
										p = !1,
										m = !1,
										h = () => l,
										g,
										b = () => {
											g &&
												((O._ignoreSubscribers = !0),
												(g[2] ? t.history.pushState : t.history.replaceState)(
													g[1],
													"",
													g[0],
												),
												(O._ignoreSubscribers = !1),
												(g = void 0),
												(u = void 0));
										},
										x = (e, t, n) => {
											const r = !!g;
											r || (u = l),
												(l = w(t, n)),
												(g = [l.href, n, g?.[2] || e]),
												r || queueMicrotask(() => b());
										},
										E = (e) => {
											(l = c()), O.notify({ type: e });
										},
										ee = async () => {
											if (((m = !1), f)) {
												f = !1;
												return;
											}
											const e = c(),
												n = e.state[_] - l.state[_],
												r = n === 1,
												i = n === -1,
												o = (!r && !i) || d;
											d = !1;
											const s = o ? "GO" : i ? "BACK" : "FORWARD",
												u = o
													? { type: "GO", index: n }
													: { type: i ? "BACK" : "FORWARD" };
											if (p) p = !1;
											else {
												const r = a();
												if (typeof document < "u" && r.length) {
													for (const i of r)
														if (
															await i.blockerFn({
																currentLocation: l,
																nextLocation: e,
																action: s,
															})
														) {
															(f = !0), t.history.go(-n), O.notify(u);
															return;
														}
												}
											}
											(l = c()), O.notify(u);
										},
										D = (e) => {
											if (m) {
												m = !1;
												return;
											}
											let t = !1,
												n = a();
											if (typeof document < "u" && n.length)
												for (const e of n) {
													const n = e.enableBeforeUnload ?? !0;
													if (
														n === !0 ||
														(typeof n == "function" && n() === !0)
													) {
														t = !0;
														break;
													}
												}
											if (t) return (e.preventDefault(), (e.returnValue = ""));
										},
										O = ((e) => {
											let t = e.getLocation(),
												n = new Set(),
												r = (r) => {
													(t = e.getLocation()),
														n.forEach((e) => e({ location: t, action: r }));
												},
												i = (n) => {
													(e.notifyOnIndexChange ?? !0)
														? r(n)
														: (t = e.getLocation());
												},
												a = async (n) => {
													const r = n.navigateOpts?.ignoreBlocker
														? void 0
														: e.getBlockers?.();
													if (
														typeof document < "u" &&
														r?.length &&
														(n.type === "PUSH" || n.type === "REPLACE")
													)
														for (const i of r) {
															const r = w(n.path, n.state);
															if (
																await i.blockerFn({
																	currentLocation: t,
																	nextLocation: r,
																	action: n.type,
																})
															) {
																e.onBlocked?.();
																return;
															}
														}
													n.task();
												};
											return {
												get location() {
													return t;
												},
												get length() {
													return e.getLength();
												},
												subscribers: n,
												subscribe: (e) => (
													n.add(e),
													() => {
														n.delete(e);
													}
												),
												push: (n, i, o) => {
													(i = C(t.state[_] + 1, i)),
														a({
															task: () => {
																e.pushState(n, i), r({ type: "PUSH" });
															},
															navigateOpts: o,
															type: "PUSH",
															path: n,
															state: i,
														});
												},
												replace: (n, i, o) => {
													(i = C(t.state[_], i)),
														a({
															task: () => {
																e.replaceState(n, i), r({ type: "REPLACE" });
															},
															navigateOpts: o,
															type: "REPLACE",
															path: n,
															state: i,
														});
												},
												go: (t, n) => {
													a({
														task: () => {
															e.go(t, n?.ignoreBlocker ?? !1),
																i({ type: "GO", index: t });
														},
														navigateOpts: n,
														type: "GO",
													});
												},
												back: (t) => {
													a({
														task: () => {
															e.back(t?.ignoreBlocker ?? !1),
																i({ type: "BACK" });
														},
														navigateOpts: t,
														type: "BACK",
													});
												},
												forward: (t) => {
													a({
														task: () => {
															e.forward(t?.ignoreBlocker ?? !1),
																i({ type: "FORWARD" });
														},
														navigateOpts: t,
														type: "FORWARD",
													});
												},
												canGoBack: () => t.state[_] !== 0,
												createHref: (t) => e.createHref(t),
												block: (t) => {
													if (!e.setBlockers) return () => {};
													const n = e.getBlockers?.() ?? [];
													return (
														e.setBlockers([...n, t]),
														() => {
															const n = e.getBlockers?.() ?? [];
															e.setBlockers?.(n.filter((e) => e !== t));
														}
													);
												},
												flush: () => e.flush?.(),
												destroy: () => e.destroy?.(),
												notify: r,
												_getBlockers: () => e.getBlockers?.() ?? [],
											};
										})({
											getLocation: h,
											getLength: () => t.history.length,
											pushState: (e, t) => x(!0, e, t),
											replaceState: (e, t) => x(!1, e, t),
											back: (e) => (
												e && ((p = !0), (m = !0)), t.history.back()
											),
											forward: (e) => {
												e && ((p = !0), (m = !0)), t.history.forward();
											},
											go: (e, n) => {
												(d = !0), n && ((p = !0), (m = !0)), t.history.go(e);
											},
											createHref: s,
											flush: b,
											destroy: () => {
												(t.history.pushState = n),
													(t.history.replaceState = r),
													t.removeEventListener(y, D, { capture: !0 }),
													t.removeEventListener(v, ee);
											},
											onBlocked: () => {
												u && l !== u && (l = u);
											},
											getBlockers: a,
											setBlockers: o,
											notifyOnIndexChange: !1,
										});
									return (
										(O._ignoreNextBeforeUnload = (e) => {
											m = !1;
											try {
												(e = new URL(e, t.document.baseURI).href),
													(m =
														/^https?:/.test(e) &&
														(!e.includes("#") ||
															e.split("#")[0] !==
																t.location.href.split("#")[0]));
											} catch {}
										}),
										t.addEventListener(y, D, { capture: !0 }),
										t.addEventListener(v, ee),
										(t.history.pushState = (...e) => {
											const r = n.apply(t.history, e);
											return (O._ignoreSubscribers || E("PUSH"), r);
										}),
										(t.history.replaceState = (...e) => {
											const n = r.apply(t.history, e);
											return (O._ignoreSubscribers || E("REPLACE"), n);
										}),
										O
									);
								})()),
					(this.origin = this.options.origin),
					(this.origin ||=
						window?.origin && window.origin !== "null"
							? window.origin
							: "http://localhost");
				const n = this.options.basepath ?? "/",
					r = this.options.rewrite,
					i =
						this.basepath !== n ||
						t?.rewrite !== r ||
						t?.caseSensitive !== this.options.caseSensitive;
				if (
					(i &&
						((this.basepath = n),
						(this.rewrite =
							n !== "/" && F(n)
								? ((e, t, n) => {
										const r = F(e),
											i = `/${r}`,
											a = t ? i : i.toLowerCase(),
											o = `${a}/`,
											s = {
												input: ({ url: e }) => {
													const n = t ? e.pathname : e.pathname.toLowerCase();
													return (
														n === a
															? (e.pathname = "/")
															: n.startsWith(o) &&
																(e.pathname = e.pathname.slice(i.length)),
														e
													);
												},
												output: ({ url: e }) => (
													(e.pathname = pe(`/${r}${e.pathname}`)), e
												),
											};
										return n
											? {
													input: ({ url: e }) => vr(n, s.input({ url: e })),
													output: ({ url: e }) => s.output({ url: yr(n, e) }),
												}
											: s;
									})(n, this.options.caseSensitive, r)
								: r)),
					this.history && this.updateLatestLocation(),
					this.options.routeTree !== this.routeTree)
				) {
					this.routeTree = this.options.routeTree;
					let e;
					(e = this.buildRouteTree()), this.setRoutes(e);
				}
				if (this.stores) i && this.stores.location.set(this.latestLocation);
				else if (this.latestLocation) {
					const e = this.getStoreConfig(this);
					(this.batch = e.batch),
						(this.stores = ((e, t) => {
							const {
									createMutableStore: n,
									createReadonlyStore: r,
									batch: i,
								} = t,
								a = new Map(),
								o = n("idle"),
								s = n(e),
								c = n(void 0),
								l = n([]),
								u = n([]),
								d = r(() => l.get().map((e) => a.get(e).get()));
							function f(e) {
								let t = a.get(e);
								return (t || ((t = n(void 0)), a.set(e, t)), t);
							}
							return {
								status: o,
								location: s,
								resolvedLocation: c,
								ids: l,
								matches: d,
								published: u,
								byRoute: a,
								__store: r(() => ({
									status: o.get(),
									isLoading: o.get() === "pending",
									matches: d.get(),
									location: s.get(),
									resolvedLocation: c.get(),
								})),
								getMatchStore: f,
								setMatches: (e) => {
									i(() => {
										const t = l.get();
										if (
											t.length !== e.length ||
											e.some((e, n) => e.routeId !== t[n])
										) {
											const n = e.map((e) => e.routeId);
											l.set(n);
											for (const e of t)
												n.includes(e) || a.get(e).set(() => void 0);
										}
										for (const t of e) f(t.routeId).set(t);
										u.set(e);
									});
								},
							};
						})(this.latestLocation, e)),
						((e, t) => {
							const n = e.options.scrollRestoration,
								r = e._scroll;
							n && (r.e = !0);
							const i = e.options.getScrollRestorationKey || dt,
								a = new Set(),
								o = (e) => {
									const t = (lt[e] ||= {});
									for (const e of a)
										e === document
											? (t[mt] = { scrollX, scrollY })
											: e.isConnected &&
												(t[ft(e)] = {
													scrollX: e.scrollLeft,
													scrollY: e.scrollTop,
												});
								};
							n &&
								!r.s &&
								((r.s = !0),
								(pt = !1),
								(history.scrollRestoration = "manual"),
								document.addEventListener(
									"scroll",
									(e) => {
										pt || a.add(e.target);
									},
									!0,
								),
								e.subscribe("onBeforeLoad", (e) => {
									e.fromLocation && o(i(e.fromLocation)), a.clear();
								}),
								addEventListener("pagehide", () => {
									(history.scrollRestoration = "auto"),
										o(
											i(
												e.stores.resolvedLocation.get() ??
													e.stores.location.get(),
											),
										);
									try {
										ct?.setItem(st, JSON.stringify(lt));
									} catch {}
								}),
								addEventListener("pageshow", (e) => {
									e.persisted && (history.scrollRestoration = "manual");
								})),
								r.r ||
									((r.r = !0),
									e.subscribe("onRendered", (t) => {
										let n = e.options.scrollRestorationBehavior,
											o = e.options.scrollToTopSelectors,
											s = r.n,
											c = r.h,
											l;
										if (
											(a.clear(),
											(r.n = !0),
											(r.h = !1),
											typeof e.options.scrollRestoration == "function" &&
												!e.options.scrollRestoration({
													location: e.latestLocation,
												}))
										)
											return;
										const u = i(t.toLocation),
											d = t.fromLocation && i(t.fromLocation);
										if (r.e && d && d !== u) {
											const e = lt[d];
											if (e) {
												let t = lt[u];
												for (const n in e) {
													if (n === mt) {
														if (s) continue;
													} else {
														const e = ht(n);
														if (!e || (s && o && (l ??= gt(o)).has(e)))
															continue;
													}
													(t ||= lt[u] = {}), (t[n] ??= e[n]);
												}
											}
										}
										pt = !0;
										try {
											let e = t.toLocation.hash,
												i =
													t.toLocation.state.__hashScrollIntoViewOptions ?? !0,
												a = !1;
											if (s) {
												!e && o && (l ??= gt(o));
												const t = e && i && c,
													s = r.e ? lt[u] : void 0;
												if (s)
													for (const e in s) {
														const { scrollX: r, scrollY: i } = s[e];
														if (e === mt) {
															if (t) continue;
															scrollTo({ top: i, left: r, behavior: n }),
																(a = !0);
														} else {
															const t = ht(e);
															t &&
																((t.scrollLeft = r),
																(t.scrollTop = i),
																l?.delete(t));
														}
													}
												if (!e) {
													const e = { top: 0, left: 0, behavior: n };
													if ((a || scrollTo(e), l))
														for (const t of l) t.scrollTo(e);
												}
											}
											!a &&
												e &&
												i &&
												document.getElementById(e)?.scrollIntoView(i);
										} finally {
											pt = !1;
										}
									}));
						})(this);
				}
			}),
			(this.updateLatestLocation = () => {
				this.latestLocation = this.parseLocation(
					this.history.location,
					this.latestLocation,
				);
			}),
			(this.buildRouteTree = () => {
				const e = tt(this.routeTree, this.options.caseSensitive);
				return (
					this.options.routeMasks &&
						((e, t) => {
							(t.masksTree = Ee(e, !1)), (t.flatCache = I(1e3));
						})(this.options.routeMasks, e.processedTree),
					{ ...e, resolvePathCache: I(1e3) }
				);
			}),
			(this.subscribe = (e, t) => {
				const n = { eventType: e, fn: t };
				return (
					this.subscribers.add(n),
					() => {
						this.subscribers.delete(n);
					}
				);
			}),
			(this.emit = (e) => {
				for (const t of this.subscribers)
					if (t.eventType === e.type)
						try {
							t.fn(e);
						} catch (e) {
							console.error(e);
						}
			}),
			(this.parseLocation = (e, t) => {
				const n = ({ pathname: e, search: n, hash: r, href: i }, a) => {
						let o =
								!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)
									? void 0
									: vr(this.rewrite, new URL(i, this.origin)),
							s = this.options.parseSearch(o ? o.search : n),
							c = this.options.stringifySearch(s),
							l,
							u,
							d;
						return (
							o
								? ((o.search = c),
									(l = o.href.replace(o.origin, "")),
									(u = i),
									(d = x(o.pathname)))
								: ((l = u = e + c + r), (d = e)),
							{
								href: l,
								publicHref: u,
								pathname: de(d),
								external: !!this.rewrite && br(o, this.origin),
								searchStr: c,
								search: te(t?.search, s),
								hash: de((o ? o.hash : r).slice(1)),
								state: A(t?.state, a),
							}
						);
					},
					r = n(e, e.state),
					{ __tempLocation: i, __tempKey: a } = r.state;
				if (i && (!a || a === this.tempLocationKey)) {
					const e = n(i, {
						...i.state,
						__tempLocation: void 0,
						key: r.state.key,
						__TSR_key: r.state.__TSR_key,
					});
					return ((e.maskedLocation = r), e);
				}
				return r;
			}),
			(this.matchRoutes = (e, t, n) =>
				typeof e == "string"
					? this.matchRoutesInternal({ pathname: e, search: t }, n)
					: this.matchRoutesInternal(e, t)),
			(this.getMatchedRoutes = (e) => ai(this, e, !0)),
			(this.buildLocation = (e) => {
				{
					const t = this.staticLocations.get(e);
					if (t) return t;
				}
				let t = !1,
					n = (n = {}) => {
						if (n.href) {
							const e = w(n.href, {});
							n = {
								...n,
								to: vr(this.rewrite, new URL(e.pathname, this.origin)).pathname,
								search: this.options.parseSearch(e.search),
								hash: e.hash.slice(1),
							};
						}
						let r =
								e._fromLocation || this._pendingLocation || this.latestLocation,
							i,
							a = () => ((t = !0), r),
							o = () => (i ??= this.matchRoutesLightweight(a())),
							s = n.to ? `${n.to}` : ".",
							c = ge(
								s[0] === "/"
									? ""
									: n.unsafeRelative === "path"
										? a().pathname
										: (n.from ?? o()[1]),
								s,
								this.options.trailingSlash,
								this.resolvePathCache,
							),
							l = this.routesByPath[P(c)],
							u = c.includes("$"),
							d;
						if (l) d = l._branch ??= nt(l);
						else if (u) d = [];
						else {
							const [e, t, n] = ai(this, c);
							(d = e),
								this.options.notFoundRoute &&
									(!n || (n.path !== "/" && t["**"])) &&
									(d = [...d, this.options.notFoundRoute]);
						}
						let f = u
								? (l?._interpolation ?? Ce(!1, { fullPath: c }, 0))
								: void 0,
							p;
						for (const e of d) {
							const t =
								e.options.params?.stringify ?? e.options.stringifyParams;
							if (t) {
								const e = o()[3];
								if (((p ??= si(n.params, e)), !O(p))) break;
								p === e && (p = oi(p));
								try {
									Object.assign(p, t(p));
								} catch {}
							}
						}
						p ??= si(
							n.params,
							((e, t) =>
								typeof e == "function"
									? !0
									: !t || e === !1 || e === null
										? !1
										: e === void 0 ||
											e === !0 ||
											t.some((t) => typeof t != "string" && !D.call(e, t[1])))(
								n.params,
								f,
							)
								? o()[3]
								: ci,
						);
						let m = e.leaveParams
								? c
								: x(de(f ? ye(c, f, p, this.pathParamsDecoder) : c)),
							h = ((e, t) => {
								const n = [];
								for (let r = 0; r < e.length; r++) {
									const i = e[r].options;
									"search" in i
										? i.search?.middlewares && n.push(...i.search.middlewares)
										: (i.preSearchFilters || i.postSearchFilters) &&
											n.push(({ search: e, next: t }) => {
												const n = t(
													i.preSearchFilters
														? i.preSearchFilters.reduce((e, t) => t(e), e)
														: e,
												);
												return i.postSearchFilters
													? i.postSearchFilters.reduce((e, t) => t(e), n)
													: n;
											});
									const a = i.validateSearch;
									t &&
										a &&
										n.push(({ search: e, next: t, meta: n }) => {
											const r = t(e);
											try {
												const e = ii(a, r);
												if (n && e)
													for (const t in e)
														t in r || (n.defaulted ||= new Map()).set(t, e[t]);
												return { ...r, ...e };
											} catch {}
											return r;
										});
								}
								return n;
							})(d, e._includeValidateSearch),
							g = () => {
								let t = o()[2];
								if (e._includeValidateSearch && this.options.search?.strict) {
									let e = {};
									for (const n of d) {
										const r = n.options.validateSearch;
										if (r)
											try {
												e = { ...e, ...ii(r, { ...e, ...t }) };
											} catch {}
									}
									t = e;
								}
								return t;
							},
							_ = (e, t, n) =>
								e === !0
									? t
										? a()[t]
										: g()
									: typeof e == "function"
										? e(t ? a()[t] : g())
										: e || n,
							v = h.length
								? ((e, t, n) => {
										const r = (t, i, a) => {
											if (t >= e.length) {
												if (!n.search) return {};
												if (n.search === !0) return i;
												const e = ee(n.search, i);
												return (a && (a.explicit = e), e);
											}
											return e[t]({
												search: i,
												next: (e, n) => {
													if (n) {
														const n = a || {};
														return { search: r(t + 1, e, n), meta: n };
													}
													return r(t + 1, e, a);
												},
												meta: a,
											});
										};
										return r(0, t);
									})(h, g(), n)
								: _(n.search, void 0, ci),
							y = this.options.stringifySearch(v),
							b = _(n.hash, "hash"),
							S = b ? `#${b}` : "",
							C = _(n.state, "state", ci),
							T = `${m}${y}${S}`,
							E,
							k,
							te = !1;
						if (this.rewrite) {
							const e = new URL(T, this.origin),
								t = e.origin,
								n = yr(this.rewrite, e);
							(E = xr(e)),
								br(n, t) ? ((k = n.href), (te = !0)) : (k = x(xr(n)));
						} else
							k = E = /[\s\u0080-\uFFFF]/.test(T)
								? T.replace(/[\s\u0080-\uFFFF]+/g, encodeURIComponent)
								: T;
						return {
							publicHref: k,
							href: E,
							pathname: m,
							search: v,
							searchStr: y,
							state: C,
							hash: b ?? "",
							external: te,
							unmaskOnReload: n.unmaskOnReload,
						};
					},
					r = n(e);
				if (e.mask) r.maskedLocation = n({ from: e.from, ...e.mask });
				else if (this.options.routeMasks) {
					const t = ((e, t) => {
						e ||= "/";
						const n = t.flatCache,
							r = n.get(e);
						if (r !== void 0) return r;
						const i = it(e, t.masksTree);
						return (n.set(e, i), i);
					})(r.pathname, this.processedTree);
					if (t) {
						const i = oi(t.rawParams),
							{ from: a, params: o, ...s } = t.route,
							c = si(o, i);
						r.maskedLocation = n({ from: e.from, ...s, params: c });
					}
				}
				return (!t && e._fromLocation && this.staticLocations.set(e, r), r);
			}),
			(this.commitLocation = async ({
				viewTransition: e,
				ignoreBlocker: t,
				...n
			}) => {
				const r = n.maskedLocation ?? n;
				if (r.external)
					return ti(this, r.publicHref, {
						replace: n.replace,
						ignoreBlocker: t,
					});
				let i,
					a =
						P(this.latestLocation.href) === P(n.href) &&
						M(wr(n.state), wr(this.latestLocation.state)),
					o = this._commitPromise,
					s,
					c = new Promise((e) => {
						s = e;
					});
				if (
					((c.resolve = () => {
						s(), o?.resolve();
					}),
					(this._commitPromise = c),
					a)
				)
					this.load();
				else {
					let { maskedLocation: r, hashScrollIntoView: a, ...o } = n;
					r &&
						((o = {
							...r,
							state: {
								...r.state,
								__tempKey: void 0,
								__tempLocation: {
									...o,
									search: o.searchStr,
									state: {
										...o.state,
										__tempKey: void 0,
										__tempLocation: void 0,
										__TSR_key: void 0,
										key: void 0,
									},
								},
							},
						}),
						o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) &&
						(o.state.__tempKey = this.tempLocationKey),
						(o.state = {
							...o.state,
							__hashScrollIntoViewOptions:
								a ?? this.options.defaultHashScrollIntoView ?? !0,
						}),
						(this.shouldViewTransition = e),
						(i = n.replace ? "REPLACE" : "PUSH"),
						this.history[i === "REPLACE" ? "replace" : "push"](
							o.publicHref,
							o.state,
							{ ignoreBlocker: t },
						),
						this.history.subscribers.size || this.load({ action: { type: i } });
				}
				return ((this._scroll.n = n.resetScroll ?? !0), this._commitPromise);
			}),
			(this.buildAndCommitLocation = ({
				replace: e,
				resetScroll: t,
				hashScrollIntoView: n,
				viewTransition: r,
				ignoreBlocker: i,
				...a
			} = {}) => {
				const o = this.buildLocation({ ...a, _includeValidateSearch: !0 });
				this._pendingLocation = o;
				const s = this.commitLocation({
					...o,
					viewTransition: r,
					replace: e,
					resetScroll: t,
					hashScrollIntoView: n,
					ignoreBlocker: i,
				});
				return (
					queueMicrotask(() => {
						this._pendingLocation === o && (this._pendingLocation = void 0);
					}),
					s
				);
			}),
			(this.navigate = async ({
				to: e,
				reloadDocument: t,
				href: n,
				publicHref: r,
				...i
			}) => {
				const a = n ? ae(n) : void 0;
				if (a || t) {
					if (e !== void 0 || !n) {
						const t = this.buildLocation({ to: e, ...i }),
							a = t.maskedLocation ?? t;
						(n ??= a.publicHref), (r ??= a.publicHref);
					}
					const t = !a && r ? r : n;
					return ti(this, t, i);
				}
				return this.buildAndCommitLocation({
					...i,
					href: n,
					to: e,
					_isNavigate: !0,
				});
			}),
			(this.load = async (e) => {
				this.updateLatestLocation(),
					e?.action &&
						(this._scroll.h =
							e.action.type === "PUSH" || e.action.type === "REPLACE"),
					await gr(this, e);
			}),
			(this.startViewTransition = (e) => {
				const t =
					this.shouldViewTransition ?? this.options.defaultViewTransition;
				if (
					((this.shouldViewTransition = void 0),
					t && typeof document.startViewTransition == "function")
				) {
					let n;
					if (
						typeof t == "object" &&
						window.CSS?.supports?.("selector(:active-view-transition-type(a))")
					) {
						const r = this.latestLocation,
							i = this.stores.resolvedLocation.get(),
							a = typeof t.types == "function" ? t.types(Cr(r, i)) : t.types;
						if (a === !1) return e();
						n = { update: e, types: a };
					} else n = e;
					return document.startViewTransition(n).updateCallbackDone;
				}
				return e();
			}),
			(this.invalidate = (e) => {
				const t = this._committed,
					n = e?.filter,
					r = this._preloads,
					i = new Set(),
					a = (e) => {
						(!n || n(e)) && i.add(e.id);
					};
				for (const e of t) a(n ? Er(this, e) : e);
				this._cache.forEach(a),
					r?.forEach((e) => e.forEach(a)),
					this._tx?.[3].forEach(a);
				const o = [];
				for (const [e, t] of r ?? [])
					t.some((e) => i.has(e.id)) && (r.delete(e), o.push(e));
				const s = (t) => {
					if (i.has(t.id)) {
						const n = this.routesById[t.routeId],
							r = {
								...t,
								invalid: !0,
								...((e?.forcePending ||
									t.status === "error" ||
									t.status === "notFound") &&
								Sr(n)
									? { status: "pending", error: void 0 }
									: void 0),
							};
						return ((t._flight = void 0), r);
					}
					return t;
				};
				this._committed = t.map(s);
				for (const [t, n] of this._cache)
					i.has(t) &&
						((n.invalid = !0), e?.forcePending && (n.status = "pending"));
				for (const e of i) {
					const t = this._flights?.get(e);
					this._flights?.delete(e), t && !t[2] && o.push(t[1]);
				}
				for (const e of o) e.abort();
				return ((this.shouldViewTransition = !1), this.load({ sync: e?.sync }));
			}),
			(this.resolveRedirect = (e) => {
				let t = e.options,
					n = e.headers.get("Location") || t.href,
					r;
				if (!n) {
					const e = this.buildLocation(t);
					n = (e.maskedLocation ?? e).publicHref || "/";
				}
				if (oe.test(n) || ((r = ae(n)) && !this.protocolAllowlist.has(r)))
					throw Error("Redirect blocked: unsafe protocol");
				if (r === "http:" || r === "https:") {
					const e = new URL(n);
					e.pathname.startsWith("//")
						? (n = e.href)
						: br(e, this.origin) || ((n = xr(e)), (r = void 0));
				}
				return (
					r && (t.reloadDocument = !0),
					(t.href = n),
					e.headers.set("Location", n),
					e
				);
			}),
			(this.clearCache = (e) => {
				const t = this._cache,
					n = this._preloads,
					r = e?.filter,
					i = [],
					a = [];
				for (const [e, n] of t) (!r || r(n)) && (a.push(e), i.push(n));
				const o = [];
				for (const [e, t] of n ?? [])
					(!r || t.some(r)) && (o.push(e), i.push(...t));
				for (const e of a) t.delete(e);
				for (const e of o) n.delete(e);
				for (const e of i) {
					const t = e._flight;
					(e._flight = void 0),
						t &&
							!--t[2] &&
							(this._flights?.get(e.id) === t && this._flights.delete(e.id),
							o.push(t[1]));
				}
				for (const e of o) e.abort();
			}),
			(this.loadRouteChunk = tn),
			(this.preloadRoute = (e) => L(this, e)),
			(this.matchRoute = (e, t) => {
				const n = {
						...e,
						to: e.to
							? ge(
									e.from || "",
									e.to,
									this.options.trailingSlash,
									this.resolvePathCache,
								)
							: void 0,
						params: e.params || {},
						leaveParams: !0,
					},
					r = this.buildLocation(n),
					i = this.stores.status.get() === "pending";
				if (t?.pending && !i) return !1;
				const a =
						(t?.pending ?? !i)
							? this.latestLocation
							: this.stores.resolvedLocation.get() ||
								this.stores.location.get(),
					o = ((e, t, n, r, i) => {
						(e ||= "/"), (r ||= "/");
						let a = t ? `case\0${e}` : e,
							o = i.singleCache,
							s = o.get(a);
						return (
							s || ((s = Ee([{ from: e }], t)), o.set(a, s)), it(r, s, n)
						);
					})(
						r.pathname,
						t?.caseSensitive ?? !1,
						t?.fuzzy ?? !1,
						a.pathname,
						this.processedTree,
					);
				return !o || (e.params && !M(o.rawParams, e.params, !0))
					? !1
					: (t?.includeSearch ?? !0)
						? M(a.search, r.search, !0)
							? o.rawParams
							: !1
						: o.rawParams;
			}),
			(this.getStoreConfig = t),
			e.pathParamsAllowedCharacters?.length &&
				(this.pathParamsDecoder = ((e) => {
					const t = new Map(e.map((e) => [encodeURIComponent(e), e])),
						n = new RegExp(
							[...t.keys()].join("|").replace(/[.*()]/g, "\\$&"),
							"g",
						);
					return (e) => e.replace(n, (e) => t.get(e) ?? e);
				})(e.pathParamsAllowedCharacters)),
			this.update({
				defaultPreloadDelay: 50,
				defaultPendingMs: 1e3,
				defaultPendingMinMs: 500,
				context: void 0,
				...e,
				caseSensitive: e.caseSensitive ?? !1,
				notFoundMode: e.notFoundMode ?? "fuzzy",
				stringifySearch: e.stringifySearch ?? xt,
				parseSearch: e.parseSearch ?? bt,
				protocolAllowlist: e.protocolAllowlist ?? ie,
			}),
			(self.__TSR_ROUTER__ = this);
	}
	isShell() {
		return !!this.options.isShell;
	}
	get state() {
		return this.stores.__store.get();
	}
	setRoutes(e) {
		Object.assign(this, e),
			(this.lightweightCache = new WeakMap()),
			(this.staticLocations = new WeakMap());
		const t = this.options.notFoundRoute;
		t &&
			(t.init(99999999999),
			this.routesById[t.id] !== t && (t._interpolation = Ce(!1, t, 0)),
			(this.routesById[t.id] = t));
	}
	matchRoutesInternal(e, t) {
		let [n, r, i] = ai(this, e.pathname),
			a = n,
			o = !1;
		(i ? i.path !== "/" && r["**"] : P(e.pathname)) &&
			(this.options.notFoundRoute
				? (a = [...a, this.options.notFoundRoute])
				: (o = !0));
		let s = o
				? ((e, t) => {
						if (e !== "root") {
							let e;
							for (let n = t.length - 1; n >= 0; n--) {
								const r = t[n];
								if (r.options.notFoundComponent) return r.id;
								e ||= r.children && r.id;
							}
							if (e) return e;
						}
						return St;
					})(this.options.notFoundMode, a)
				: void 0,
			c = Array(a.length),
			l = this._committed,
			u = (e, t) => {
				const n = l[t];
				return n?.routeId === e.id
					? n
					: e === this.options.notFoundRoute
						? l.find((t) => t.routeId === e.id)
						: void 0;
			},
			d;
		for (let n = 0; n < a.length; n++) {
			let i = a[n],
				o = c[n - 1],
				l,
				f,
				p;
			{
				const n = o?.search ?? e.search,
					r = o?._strictSearch ?? void 0;
				try {
					const e = ii(i.options.validateSearch, { ...n }) ?? void 0;
					(l = { ...n, ...e }), (f = { ...r, ...e });
				} catch (e) {
					let r = e;
					if (
						(e instanceof ni || (r = new ni(e.message, { cause: e })),
						t?.throwOnError)
					)
						throw r;
					(l = n), (f = {}), (p = r);
				}
			}
			let m = "",
				h = "";
			try {
				(m = i.options.loaderDeps?.({ search: l }) ?? ""),
					(h = (m && JSON.stringify(m)) || "");
			} catch (e) {
				if (t?.throwOnError) throw e;
				p ??= e;
			}
			let g = k(),
				_ = i._interpolation
					? ye(i.fullPath, i._interpolation, r, this.pathParamsDecoder, g)
					: i.fullPath,
				v = i.id + _ + h,
				y = u(i, n),
				b = this._cache.get(v) ?? (y?.id === v ? y : void 0),
				x;
			if (((d = b?._strictParams ?? Object.assign(g, d)), !b))
				try {
					li(i, d);
				} catch (e) {
					if (
						((x = ot(e) || wt(e) ? e : new ri(e.message, { cause: e })),
						t?.throwOnError)
					)
						throw x;
				}
			let S = y ? "stay" : "enter",
				C = y ? te(y.search, l) : b ? te(b.search, l) : l,
				w;
			if (b)
				(w = {
					...b,
					index: n,
					isFetching: !1,
					cause: S,
					search: C,
					_strictSearch: f,
					searchError: p,
				}),
					t?._controller && (w.context = {});
			else {
				const e = Sr(i) ? "pending" : "success";
				w = {
					id: v,
					ssr: i.options.ssr,
					index: n,
					routeId: i.id,
					params: y?.params ?? d,
					_strictParams: d,
					pathname: _,
					updatedAt: Date.now(),
					search: C,
					_strictSearch: f,
					searchError: p,
					status: e,
					isFetching: !1,
					error: void 0,
					paramsError: x,
					context: {},
					abortController: t?._controller ?? new AbortController(),
					cause: S,
					loaderDeps: y ? A(y.loaderDeps, m) : m,
					invalid: !1,
					preload: !1,
					staticData: i.options.staticData || {},
					fullPath: i.fullPath,
				};
			}
			const T = s === i.id;
			w._notFound && !T && (w.error = void 0), (w._notFound = T), (c[n] = w);
		}
		for (let e = 0; e < c.length; e++) {
			const t = c[e];
			t.params = t.cause === "stay" ? te(t.params, d) : d;
		}
		return c;
	}
	matchRoutesLightweight(e) {
		const t = E(this.stores.published.get()),
			n = t?.id,
			r = this.lightweightCache.get(e);
		if (r && r[0] === n) return r[1];
		let [i, a] = ai(this, e.pathname),
			o = E(i),
			s = { ...e.search };
		for (const e of i) {
			const t = e.options.validateSearch;
			if (t)
				try {
					s = { ...s, ...ii(t, s) };
				} catch {}
		}
		let c = t && t.routeId === o.id && t.pathname === e.pathname,
			l;
		if (c) l = t.params;
		else {
			const e = oi(a);
			for (const t of i)
				try {
					li(t, e);
				} catch {}
			l = e;
		}
		const u = [i, o.fullPath, s, l];
		return (this.lightweightCache.set(e, [n, u]), u);
	}
};
async function ti(e, t, { replace: n, ignoreBlocker: r }) {
	if (!se(t, e.protocolAllowlist)) {
		if (!r) {
			const t = e.history._getBlockers();
			for (const r of t)
				if (
					r?.blockerFn &&
					(await r.blockerFn({
						currentLocation: e.history.location,
						nextLocation: e.history.location,
						action: n ? "REPLACE" : "PUSH",
					}))
				)
					return;
		}
		e.history._ignoreNextBeforeUnload?.(t),
			n ? window.location.replace(t) : (window.location.href = t);
	}
}
var ni = class extends Error {},
	ri = class extends Error {};
function ii(e, t) {
	if (e == null) return {};
	if ("~standard" in e) {
		const n = e["~standard"].validate(t);
		if (n instanceof Promise) throw new ni("Async validation not supported");
		if (n.issues)
			throw new ni(JSON.stringify(n.issues, void 0, 2), { cause: n });
		return n.value;
	}
	return "parse" in e ? e.parse(t) : typeof e == "function" ? e(t) : {};
}
function ai(e, t, n) {
	const r = et(P(t), e.processedTree, !0),
		i = r?.route ?? e.routesById.__root__,
		a = r?.rawParams;
	return [(i._branch ??= nt(i)), n || !a ? oi(a) : a, r?.route];
}
function oi(e) {
	return Object.assign(k(), e);
}
function si(e, t) {
	if (e === void 0 || e === !0) return t;
	if (e === !1 || e === null) return k();
	const n = oi(t);
	return Object.assign(n, typeof e == "function" ? e(n) : e);
}
var ci = Object.freeze({});
function li(e, t) {
	const n = e.options.params?.parse ?? e.options.parseParams;
	n && Object.assign(t, n(t));
}
var ui = Symbol.for("TSR_DEFERRED_PROMISE");
function di(e, t) {
	if (e) return typeof e == "string" ? e : e[t];
}
function fi(e, t, n) {
	const r = typeof t == "string",
		i = di(n, "script") ?? (r ? void 0 : t.crossOrigin),
		a = {
			...(e?.scriptFormat === "iife"
				? { rel: "preload", as: "script" }
				: { rel: "modulepreload" }),
			href: r ? t : t.href,
			fetchPriority: "low",
		};
	return (i && (a.crossOrigin = i), a);
}
function pi(e, t) {
	if (t.length === 0) return;
	if (t.length === 1) {
		e.push(t[0]);
		return;
	}
	const n = new Set();
	for (const r of t) {
		const t = JSON.stringify(r);
		n.has(t) || (n.add(t), e.push(r));
	}
}
function mi(e) {
	return typeof e == "string" ? { href: e, crossOrigin: void 0 } : e;
}
var hi = class {
		get to() {
			return this._to;
		}
		get id() {
			return this._id;
		}
		get path() {
			return this._path;
		}
		get fullPath() {
			return this._fullPath;
		}
		constructor(e) {
			if (
				((this.init = (e) => {
					(this.originalIndex = e), (this._branch = void 0);
					const t = this.options,
						n = !t?.path && !t?.id;
					(this.parentRoute = this.options.getParentRoute?.()),
						n ? (this._path = St) : this.parentRoute || fe();
					let r = n ? St : t?.path;
					r && r !== "/" && (r = me(r));
					const i = t?.id || r,
						a = n
							? St
							: pe(
									(this.parentRoute.id === "__root__"
										? ""
										: this.parentRoute.id) +
										"/" +
										(i ?? ""),
								);
					r === "__root__" && (r = "/");
					const o =
						a === "__root__"
							? "/"
							: r === void 0
								? this.parentRoute.fullPath
								: pe(this.parentRoute.fullPath + "/" + r);
					(this._path = r),
						(this._id = a),
						(this._fullPath = o),
						(this._to = P(o));
				}),
				(this.addChildren = (e) => this._addFileChildren(e)),
				(this._addFileChildren = (e) => (
					Array.isArray(e) && (this.children = e),
					typeof e == "object" && e && (this.children = Object.values(e)),
					this
				)),
				(this._addFileTypes = () => this),
				(this.updateLoader = (e) => (Object.assign(this.options, e), this)),
				(this.update = (e) => (Object.assign(this.options, e), this)),
				(this.lazy = (e) => ((this.lazyFn = e), this)),
				(this.redirect = (e) => Ct({ from: this.fullPath, ...e })),
				(this.options = e || {}),
				(this.isRoot = !e?.getParentRoute),
				e?.id && e?.path)
			)
				throw Error(`Route cannot have both an 'id' and a 'path' option.`);
		}
	},
	gi = class extends hi {
		constructor(e) {
			super(e);
		}
	},
	_i = () => {
		const e = { p: 0, s: 0, f: 0 };
		return (
			(e.p = new Promise((t, n) => {
				(e.s = t), (e.f = n);
			})),
			e
		);
	},
	vi = (e) => {
		const t = atob(e),
			n = t.length,
			r = new Uint8Array(n);
		for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
		return r.buffer;
	},
	yi = 64,
	bi = /["\\\n\r\b\t\f<\u2028\u2029]/,
	xi = /[\x00-\x07\x0b\x0e-\x1f\ud800-\udfff]/,
	Si = /</g,
	Ci = /\u2028/g,
	wi = /\u2029/g;
function Ti(e) {
	switch (e) {
		case 34:
			return `\\"`;
		case 92:
			return "\\\\";
		case 10:
			return "\\n";
		case 13:
			return "\\r";
		case 8:
			return "\\b";
		case 9:
			return "\\t";
		case 12:
			return "\\f";
		case 60:
			return "\\x3C";
		case 8232:
			return "\\u2028";
		case 8233:
			return "\\u2029";
	}
}
function Ei(e) {
	const t = "" + e;
	if (!bi.test(t)) return t;
	if (t.length >= yi && !xi.test(t)) {
		let e = JSON.stringify(t).slice(1, -1);
		return (
			e.includes("<") && (e = e.replace(Si, "\\x3C")),
			e.includes("\u2028") && (e = e.replace(Ci, "\\u2028")),
			e.includes("\u2029") && (e = e.replace(wi, "\\u2029")),
			e
		);
	}
	let n = "",
		r = 0,
		i;
	for (let e = 0, a = t.length; e < a; e++)
		(i = Ti(t.charCodeAt(e))) && ((n += t.slice(r, e) + i), (r = e + 1));
	return n + t.slice(r);
}
var ea = /^(?:[^"\\\x00-\x1f]|\\["\\nrbtf])*$/,
	ta = /(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g;
function na(e) {
	if (typeof e != "string") return e.replace(ta, na);
	let t = e.indexOf("\\");
	if (t === -1) return e;
	if (ea.test(e)) return JSON.parse(`"` + e + `"`);
	let n = "",
		r = 0,
		i = e.length - 1;
	for (; t !== -1 && t < i; ) {
		let i,
			a = 2;
		switch (e.charCodeAt(t + 1)) {
			case 92:
				i = "\\";
				break;
			case 34:
				i = `"`;
				break;
			case 110:
				i = `
`;
				break;
			case 114:
				i = "\r";
				break;
			case 98:
				i = "\b";
				break;
			case 116:
				i = "	";
				break;
			case 102:
				i = "\f";
				break;
			case 120:
				e.startsWith("3C", t + 2) && ((i = "<"), (a = 4));
				break;
			case 117:
				e.startsWith("2028", t + 2)
					? ((i = "\u2028"), (a = 6))
					: e.startsWith("2029", t + 2) && ((i = "\u2029"), (a = 6));
		}
		i
			? ((n += e.slice(r, t) + i), (r = t + a), (t = e.indexOf("\\", r)))
			: (t = e.indexOf("\\", t + 1));
	}
	return n + e.slice(r);
}
function ra(e, t) {
	return (
		"Seroval " +
		e +
		(t ? " (" + t + ")" : "") +
		": https://seroval.pages.dev/docs/errors/" +
		e
	);
}
var ia = {
		parsing: "parse",
		serialization: "serialize",
		deserialization: "deserialize",
	},
	aa = { parse: "SRV014", serialize: "SRV015", deserialize: "SRV016" };
function oa(e, t) {
	const n = ia[e];
	return n
		? t instanceof ca
			? {
					code: t.code,
					step: n,
					details: { cause: t },
					message: void 0,
					path: Array.isArray(t.path) ? t.path.slice() : void 0,
					nodeType: t.nodeType,
					nodeId: t.nodeId,
					tag: t.tag,
					limit: t.limit,
					detail: t.detail,
				}
			: { code: aa[n], step: n, details: { cause: t } }
		: { code: aa.parse, details: { cause: t }, message: void 0 };
}
function sa(e, t, n) {
	return { code: e, details: t, ...n };
}
var ca = class e extends Error {
		constructor(t, n, r) {
			const i = r ?? oa(t, n);
			super(ra(i.code, i.step), { cause: n }),
				(this.name = "SerovalError"),
				(this.cause = n),
				(this.code = i.code),
				i.step && (this.step = i.step),
				i.path && (this.path = i.path),
				i.nodeType !== void 0 && (this.nodeType = i.nodeType),
				i.nodeId !== void 0 && (this.nodeId = i.nodeId),
				i.tag !== void 0 && (this.tag = i.tag),
				i.limit !== void 0 && (this.limit = i.limit),
				i.detail !== void 0 && (this.detail = i.detail),
				!r &&
					n instanceof e &&
					n.step === void 0 &&
					Object.isExtensible(n) &&
					(n.step = i.step);
		}
	},
	la = class extends ca {
		constructor(e) {
			super("parsing", e), (this.name = "SerovalParserError");
		}
	},
	ua = class extends ca {
		constructor(e) {
			super("deserialization", e), (this.name = "SerovalDeserializationError");
		}
	},
	da = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV001", { value: e })),
				(this.value = e),
				(this.name = "SerovalUnsupportedTypeError");
		}
	},
	fa = class extends ca {
		constructor(e, t) {
			const n = { nodeType: e.t, detail: t };
			typeof e.i == "number" && (n.nodeId = e.i),
				super(
					"",
					void 0,
					sa("SRV002", { nodeType: e.t, nodeId: n.nodeId, detail: t }, n),
				),
				(this.name = "SerovalUnsupportedNodeError");
		}
	},
	pa = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV003", { tag: e }, { tag: e })),
				(this.name = "SerovalMissingPluginError");
		}
	},
	ma = class extends ca {
		constructor(e, t) {
			super("", void 0, sa("SRV013", { tag: e, field: t }, { tag: e })),
				(this.field = t),
				(this.name = "SerovalPluginValidationError");
		}
	},
	ha = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV004", { tag: e }, { tag: e })),
				(this.name = "SerovalMissingInstanceError");
		}
	},
	ga = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV006", { id: e })),
				(this.name = "SerovalMissingReferenceForIdError");
		}
	},
	_a = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV007", { name: e })),
				(this.name = "SerovalUnknownTypedArrayError");
		}
	},
	va = class extends ca {
		constructor(e, t) {
			const n = { detail: t };
			typeof e == "object" &&
				e &&
				typeof e.t == "number" &&
				((n.nodeType = e.t), typeof e.i == "number" && (n.nodeId = e.i)),
				super(
					"",
					void 0,
					sa(
						"SRV008",
						{ nodeType: n.nodeType, nodeId: n.nodeId, detail: t },
						n,
					),
				),
				(this.name = "SerovalMalformedNodeError");
		}
	},
	ya = class extends ca {
		constructor(e) {
			const t = e.i;
			super("", void 0, sa("SRV009", { nodeId: t }, { nodeId: t })),
				(this.name = "SerovalConflictedNodeIdError");
		}
	},
	ba = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV010", { limit: e }, { limit: e })),
				(this.name = "SerovalDepthLimitError");
		}
	},
	xa = class extends ca {
		constructor() {
			super("", void 0, sa("SRV017", {})),
				(this.name = "SerovalStreamConsumedError");
		}
	},
	Sa = class extends ca {
		constructor(e) {
			super("", void 0, sa("SRV020", { limit: e }, { limit: e })),
				(this.name = "SerovalBase64LimitError");
		}
	},
	Ca = Symbol.asyncIterator,
	r = Symbol.hasInstance,
	Ta = Symbol.isConcatSpreadable,
	Ea = Symbol.iterator,
	eo = Symbol.match,
	to = Symbol.matchAll,
	no = Symbol.replace,
	ro = Symbol.search,
	io = Symbol.species,
	ao = Symbol.split,
	oo = Symbol.toPrimitive,
	so = Symbol.toStringTag,
	co = Symbol.unscopables,
	lo = {
		0: "Instant",
		1: "Duration",
		2: "PlainDate",
		3: "PlainDateTime",
		4: "PlainMonthDay",
		5: "PlainTime",
		6: "PlainYearMonth",
		7: "ZonedDateTime",
	},
	uo = {
		0: Ca,
		1: r,
		2: Ta,
		3: Ea,
		4: eo,
		5: to,
		6: no,
		7: ro,
		8: io,
		9: ao,
		10: oo,
		11: so,
		12: co,
	},
	fo = (() => {
		const e = {};
		for (let t = 0; t <= 12; t++) e[uo[t]] = t;
		return e;
	})(),
	po = {
		2: !0,
		3: !1,
		1: void 0,
		0: null,
		4: -0,
		5: 1 / 0,
		6: -1 / 0,
		7: Number.NaN,
	},
	mo = {
		0: Error,
		1: EvalError,
		2: RangeError,
		3: ReferenceError,
		4: SyntaxError,
		5: TypeError,
		6: URIError,
	},
	ho = (() => {
		const e = {};
		for (let t = 0; t <= 6; t++) e[t] = mo[t].name;
		return e;
	})(),
	go = {
		8: Float32Array,
		9: Float64Array,
		2: Int16Array,
		3: Int32Array,
		1: Int8Array,
		5: Uint16Array,
		6: Uint32Array,
		4: Uint8Array,
		7: Uint8ClampedArray,
	},
	_o = { 1: BigInt64Array, 2: BigUint64Array },
	vo = new Map(),
	yo = new Map(),
	bo = class {
		constructor(e, t, n) {
			(this.v = e), (this.t = t), (this.d = n);
		}
	};
function xo(e) {
	return e instanceof bo;
}
function So(e, t, n) {
	return new bo(e, t, n);
}
function Co(e) {
	let t = [],
		n = -1,
		r = -1,
		i = e[Ea]();
	for (;;)
		try {
			const e = i.next();
			if ((t.push(e.value), e.done)) {
				r = t.length - 1;
				break;
			}
		} catch (e) {
			(r = n = t.length), t.push(e);
			break;
		}
	return So(t, n, r);
}
var wo = ((e) => (t) => () => {
		let n = 0,
			r = {
				[e]() {
					return r;
				},
				next() {
					if (n > t.d) return { done: !0, value: void 0 };
					const e = n++,
						r = t.v[e];
					if (e === t.t) throw r;
					return { done: e === t.d, value: r };
				},
			};
		return r;
	})(Ea),
	To = Symbol("LiveStream");
function Eo(e) {
	return e != null && e[To] === !0;
}
function es(e, t, n) {
	try {
		e[t](n);
	} catch (e) {
		return [e];
	}
}
var ts = class {
	constructor(e) {
		(this.buffer = []),
			(this.listeners = []),
			(this.queue = []),
			(this.alive = !0),
			(this.success = !1),
			(this.busy = !1),
			(this.dead = 0),
			(this.live = e);
	}
	pack() {
		let e = 0;
		for (let t = 0; t < this.listeners.length; t++) {
			const n = this.listeners[t];
			n.listener && (this.listeners[e++] = n);
		}
		(this.listeners.length = e), (this.dead = 0);
	}
	emit(e, t) {
		this.live > 1 || this.buffer.push(t);
		let n = this.listeners,
			r = n.length,
			i;
		if (
			(e !== "next" &&
				((this.alive = !1),
				(this.success = e === "return"),
				(this.listeners = []),
				(this.dead = 0)),
			this.busy)
		)
			this.queue.push([e, t, n, r]);
		else {
			for (this.busy = !0; ; ) {
				for (let a = 0; a < r; a++) {
					const r = n[a].listener;
					if (r) {
						const n = es(r, e, t);
						i ??= n;
					}
				}
				if (!this.queue.length) break;
				[e, t, n, r] = this.queue.shift();
			}
			if (((this.busy = !1), this.dead && this.pack(), i)) throw i[0];
		}
	}
	on(e) {
		if (this.live > 1) throw new xa();
		let t;
		for (let n = 0; n < this.buffer.length; n++) {
			let r = "next";
			!this.alive &&
				n === this.buffer.length - 1 &&
				(r = this.success ? "return" : "throw");
			const i = es(e, r, this.buffer[n]);
			t ??= i;
		}
		let n;
		if (
			(this.alive && ((n = { listener: e }), this.listeners.push(n)),
			this.live && ((this.live = 2), (this.buffer.length = 0)),
			t)
		)
			throw t[0];
		return () => {
			this.alive &&
				n?.listener &&
				((n.listener = void 0), this.dead++, this.busy || this.pack());
		};
	}
	endedEvents() {
		if (!(this.alive || this.live > 1))
			return { values: this.buffer.slice(), success: this.success };
	}
	next(e) {
		this.alive && this.emit("next", e);
	}
	throw(e) {
		this.alive && this.emit("throw", e);
	}
	return(e) {
		this.alive && this.emit("return", e);
	}
};
function ns(e) {
	return e instanceof ts || Eo(e);
}
var rs = ((e, t) => (n) => () => {
	let r = 0,
		i = -1,
		a = !1,
		o = [],
		s = [],
		c = {
			finalize(e = 0, t = s.length) {
				for (; e < t; e++) s[e].s({ done: !0, value: void 0 });
			},
		};
	n.on({
		next(e) {
			const t = s.shift();
			t && t.s({ done: !1, value: e }), o.push(e);
		},
		throw(e) {
			const t = s.shift();
			t && t.f(e), c.finalize(), (i = o.length), (a = !0), o.push(e);
		},
		return(e) {
			const t = s.shift();
			t && t.s({ done: !0, value: e }), c.finalize(), (i = o.length), o.push(e);
		},
	});
	const l = {
		[e]() {
			return l;
		},
		next() {
			if (i === -1) {
				const e = r++;
				if (e >= o.length) {
					const e = t();
					return (s.push(e), e.p);
				}
				return { done: !1, value: o[e] };
			}
			if (r > i) return { done: !0, value: void 0 };
			const e = r++,
				n = o[e];
			return e === i
				? a
					? Promise.reject(n)
					: { done: !0, value: n }
				: { done: !1, value: n };
		},
	};
	return l;
})(Ca, _i);
function is(e) {
	return e;
}
function as(e, t) {
	for (let n = 0, r = t.length; n < r; n++) {
		const r = t[n];
		e.has(r) || (e.add(r), r.extends && as(e, r.extends));
	}
}
var os = new WeakMap();
function ss(e, t, n) {
	for (let r = 0, i = t.length; r < i; r++) {
		const i = t[r];
		if (i === e[n]) {
			if ((n++, i.extends && (n = ss(e, i.extends, n)) === -1)) return -1;
		} else {
			const t = e.indexOf(i);
			if (t === -1 || t >= n) return -1;
		}
	}
	return n;
}
function cs(e) {
	if (e) {
		const t = os.get(e);
		if (t && ss(t, e, 0) === t.length) return t;
		const n = new Set();
		as(n, e);
		const r = [...n];
		return (os.set(e, r), r);
	}
}
var ls = class {
		constructor(e, t) {
			(this.value = e), (this.replacement = t);
		}
	},
	us = 512;
function ds(e) {
	const t = Number(e);
	return t >>> 0 === t && t !== 0xffffffff && String(t) === e;
}
function fs(e) {
	for (let t = 1; t <= 6; t++) if (e instanceof mo[t]) return t;
	return 0;
}
function ps(e) {
	const t = Error.stackTraceLimit;
	if (typeof t != "number") return e();
	Reflect.set(Error, "stackTraceLimit", 0);
	try {
		return e();
	} finally {
		Reflect.set(Error, "stackTraceLimit", t);
	}
}
function ms(e) {
	return (
		!!e &&
		(typeof e == "object" || typeof e == "function") &&
		"then" in e &&
		typeof e.then == "function"
	);
}
function hs(e) {
	return (
		ms(e) &&
		!(
			e instanceof Promise &&
			Object.getPrototypeOf(e) === Promise.prototype &&
			!Object.hasOwn(e, "then")
		)
	);
}
var gs = 2 ** 20;
function _s(e) {
	switch (e) {
		case Ca:
		case Ta:
		case so:
		case Ea:
			return !0;
		default:
			return !1;
	}
}
var vs = 1e6,
	ys = 1e4,
	bs = 2e4;
function xs(e, t) {
	switch (t) {
		case 3:
			return Object.freeze(e);
		case 1:
			return Object.preventExtensions(e);
		case 2:
			return Object.seal(e);
		default:
			return e;
	}
}
var Ss = 32,
	Cs = 1024,
	ws = /\\[pP]\{/g,
	Ts = /\\p\{RGI_Emoji/g,
	Es = () => {};
function ec(e, t, n) {
	((e, t) => {
		const n = { t: 4, i: t };
		if (t < 0 || !Number.isInteger(t))
			throw new va(n, "id must be a non-negative integer");
		if (!((e, t) => e < gs + 4 * t)(t, e.declaredIds))
			throw new va(n, "id is too far past the ids declared before it");
		if (e.refs.has(t)) throw new ya(n);
		e.declaredIds++;
	})(e.base, t),
		n instanceof Promise && n.catch(Es);
	const r = e.marked;
	return ((!r || r.has(t)) && e.base.refs.set(t, n), n);
}
function tc(e, t) {
	const n = e.base.refs;
	if (!n.has(t.i)) throw new va(t, "reference to an id that is not declared");
	return n.get(t.i);
}
function nc(e, t, n) {
	if (Object.hasOwn(t, n)) return t[n];
	throw new va(e, "value is not a known one");
}
function rc(e, t) {
	const n = ((e) => {
		if (((e) => yo.has(e))(e)) return yo.get(e);
		throw new ga(e);
	})(na(t.s));
	if (hs(n)) throw new va(t, "a reference cannot be a thenable");
	return ec(e, t.i, n);
}
function ic(e, t) {
	if (!Array.isArray(t)) throw new va(e, "expected a list");
}
function ac(e, t, n) {
	const r = n.a;
	ic(n, r);
	const i = r.length,
		a = ec(e, n.i, Array(i));
	for (let n = 0, o; n < i; n++) (o = r[n]) && (a[n] = dl(e, t, o));
	return (xc(e, t, n, a), xs(a, n.o), a);
}
function oc(e, t, n, r) {
	if (n === "then" && typeof r == "function")
		throw new va(e, "an object cannot have a then method");
	((e) => {
		switch (e) {
			case "constructor":
			case "__proto__":
			case "prototype":
			case "__defineGetter__":
			case "__defineSetter__":
			case "__lookupGetter__":
			case "__lookupSetter__":
				return !1;
			default:
				return !0;
		}
	})(n)
		? (t[n] = r)
		: Object.defineProperty(t, n, {
				value: r,
				configurable: !0,
				enumerable: !0,
				writable: !0,
			});
}
var sc = Symbol();
function cc(e, t) {
	if ((t.t === 28 && e !== Ea) || (t.t === 30 && e !== Ca)) throw new va(t);
}
function lc(e, t, n, r, i) {
	if (typeof r == "string") cc(sc, i), oc(i, n, na(r), dl(e, t, i));
	else {
		const a = dl(e, t, r);
		switch (typeof a) {
			case "string":
				cc(sc, i), oc(i, n, a, dl(e, t, i));
				break;
			case "symbol":
				_s(a) && (cc(a, i), (n[a] = dl(e, t, i)));
				break;
			default:
				throw new va(r, "property key must be a string or a symbol");
		}
	}
}
function uc(e, t, n) {
	e.base.refs.types.set(t, n);
}
function dc(e, t, n, r) {
	if (e.base.refs.types.get(n) !== r)
		throw new va(t, "the node it refers to has a different type");
}
function fc(e, t, n, r) {
	const i = n.k;
	ic(n, i), ic(n, n.v);
	const a = i.length;
	if (a > 0) for (let o = 0, s = n.v; o < a; o++) lc(e, t, r, i[o], s[o]);
	return r;
}
function pc(e, t, n) {
	const r = ec(e, n.i, n.t === 10 ? {} : Object.create(null));
	return (fc(e, t, n.p, r), xs(r, n.o), r);
}
function mc(e, t) {
	return ec(e, t.i, new Date(t.s));
}
function hc(e, t) {
	if (!(e.base.features & 64)) throw new fa(t, "Temporal is not enabled");
	const n = Temporal[nc(t, lo, t.c)];
	return ec(e, t.i, n.from(t.s));
}
function gc(e, t) {
	if (e.base.features & 32) {
		const n = na(t.c);
		if (n.length > bs) throw new va(t, "regexp source is too long");
		if (/[uv]/.test(String(t.m))) {
			const r = n.match(ws);
			if (r) {
				const i = n.match(Ts),
					a = r.length + (i ? i.length * 15 : 0);
				if (
					((e.base.regexpPropertyEscapes -= a),
					e.base.regexpPropertyEscapes < 0)
				)
					throw new va(t, "too many regexp property escapes");
				if (
					((e.base.refs.regexpEscapes += a),
					e.base.refs.regexpEscapes > e.base.maxSessionRegExpEscapes)
				)
					throw new va(
						t,
						"too many regexp property escapes across calls that share refs",
					);
			}
		}
		return ec(e, t.i, new RegExp(n, t.m));
	}
	throw new fa(t, "RegExp is not enabled");
}
function _c(e, t, n) {
	const r = ec(e, n.i, new Set());
	ic(n, n.a);
	for (let i = 0, a = n.a, o = a.length; i < o; i++) r.add(dl(e, t, a[i]));
	return (xs(r, n.o), r);
}
function vc(e, t, n) {
	const r = ec(e, n.i, new Map());
	ic(n, n.e.k), ic(n, n.e.v);
	for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++)
		r.set(dl(e, t, a[i]), dl(e, t, o[i]));
	return (xs(r, n.o), r);
}
function yc(e, t) {
	if (typeof t.s != "string") throw new va(t, "source must be a string");
	if (t.s.length > e.base.maxBase64Length) throw new Sa(e.base.maxBase64Length);
	const n = ((e) => {
		if (e.length < us || typeof Buffer > "u") return vi(e);
		const t = atob(e),
			n = new ArrayBuffer(t.length);
		return (Buffer.from(n).write(t, "latin1"), n);
	})(na(t.s));
	return ec(e, t.i, n);
}
function bc(e, t, n, r) {
	const i = dl(e, t, n.f);
	if (!(i instanceof ArrayBuffer))
		throw new va(n, "buffer must be an ArrayBuffer");
	const a = n.b ?? 0;
	if (a < 0 || a > i.byteLength) throw new va(n, "byte offset is out of range");
	return ec(e, n.i, r ? new r(i, a, n.l) : new DataView(i, a, n.l));
}
function xc(e, t, n, r) {
	if (n.p) {
		const i = fc(e, t, n.p, {});
		n.t === 9 &&
			((e, t) => {
				if (Object.getOwnPropertySymbols(t).length > 0)
					throw new va(e, "an array property cannot be a symbol");
				for (const n of Object.keys(t))
					if (n === "length" || ds(n))
						throw new va(e, "an array property cannot be an index or length");
			})(n, i),
			Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
	}
	return r;
}
function Sc(e, t, n) {
	const r = na(n.m);
	return xc(
		e,
		t,
		n,
		ec(
			e,
			n.i,
			ps(() => AggregateError([], r)),
		),
	);
}
function Cc(e, t, n) {
	const r = nc(n, mo, n.s),
		i = na(n.m);
	return xc(
		e,
		t,
		n,
		ec(
			e,
			n.i,
			ps(() => new r(i)),
		),
	);
}
function wc(e, t, n) {
	const r = _i(),
		i = ec(e, n.i, r.p);
	return (
		e.base.settlements.push({
			resolver: r,
			success: !!n.s,
			value: dl(e, t, n.f),
			node: n.f,
			id: void 0,
		}),
		i
	);
}
function Tc(e, t, n) {
	const r = dl(e, t, n.f);
	switch (typeof r) {
		case "boolean":
		case "number":
		case "string":
		case "bigint":
			return ec(e, n.i, Object(r));
		default:
			throw new va(
				n.f,
				"a boxed value must wrap a boolean, number, string or bigint",
			);
	}
}
function Ec(e, t) {
	const n = e.s;
	if (typeof n != "object" || !n)
		throw new va(e, "plugin payload must be an object");
	const r = [];
	for (const e of Object.keys(t)) {
		const i = t[e];
		i && r.push([Reflect.get(n, e), e, i]);
	}
	return r;
}
function el(e, t, n) {
	const r = e.base.plugins;
	if (r) {
		const i = na(n.c);
		for (let a = 0, o = r.length; a < o; a++) {
			const o = r[a];
			if (o.tag === i) {
				const r = o.validate ? Ec(n, o.validate) : void 0,
					a = o.deserialize(
						n.s,
						{
							deserialize: (n) => {
								const a = dl(e, t, n);
								if (r) {
									for (const [e, t, o] of r)
										if (e === n && !o(a)) throw new ma(i, t);
								}
								return a;
							},
						},
						{ id: n.i },
					);
				if (hs(a)) throw new va(n, "a plugin cannot return a thenable");
				return ec(e, n.i, a);
			}
		}
	}
	throw new pa(n.c);
}
function tl(e, t) {
	const n = ec(e, t.i, ec(e, t.s, _i()).p);
	return (uc(e, t.s, 22), e.base.pending?.add(t.s), n);
}
function nl(e, t, n) {
	const r = e.base.refs.get(n.i);
	if (r)
		dc(e, n, n.i, 22),
			e.base.settlements.push({
				resolver: r,
				success: n.t === 23,
				value: dl(e, t, n.a[1]),
				node: n.a[1],
				id: n.i,
			});
	else throw new ha("Promise");
}
function rl(e, t, n) {
	dl(e, t, n.a[0]);
	const r = dl(e, t, n.a[1]);
	if (!xo(r)) throw new va(n.a[1], "source must be a sequence");
	return ((e) => wo(e))(r);
}
function il(e, t, n) {
	dl(e, t, n.a[0]);
	const r = dl(e, t, n.a[1]);
	if (!ns(r)) throw new va(n.a[1], "source must be a stream");
	return ((e) => rs(e))(r);
}
function al(e, t, n) {
	const r = ec(e, n.i, new ts(n.l === 1 ? 1 : void 0));
	uc(e, n.i, 31), e.base.pending?.add(n.i);
	const i = n.a;
	ic(n, i);
	const a = i.length;
	if (a) for (let n = 0; n < a; n++) dl(e, t, i[n]);
	return r;
}
function ol(e, t, n, r) {
	const i = e.base.refs.get(n.i);
	if (i)
		dc(e, n, n.i, 31),
			i[r](dl(e, t, n.f)),
			r !== "next" && e.base.pending?.delete(n.i);
	else throw new ha("Stream");
}
function sl(e, t, n) {
	ec(e, n.i, void 0), dl(e, t, n.f);
}
function cl(e, t, n) {
	ec(e, n.i, void 0), dl(e, t, n.a[1]);
}
function ll(e, t) {
	return Number.isInteger(e) && e >= -1 && e < t;
}
function ul(e, t, n) {
	ic(n, n.a);
	const r = n.a.length;
	if (!(ll(n.s, r) && ll(n.l, r)))
		throw new va(n, "start and end must be integers within the list");
	const i = ec(e, n.i, So([], n.s, n.l));
	uc(e, n.i, 35);
	for (let a = 0; a < r; a++) i.v[a] = dl(e, t, n.a[a]);
	return i;
}
function dl(e, t, n) {
	if (t > e.base.depthLimit) throw new ba(e.base.depthLimit);
	switch (((t += 1), n.t)) {
		case 2:
			return nc(n, po, n.s);
		case 0:
			return Number(n.s);
		case 1:
			return na(String(n.s));
		case 3:
			if (String(n.s).length > ys) throw new va(n, "value is too long");
			return BigInt(n.s);
		case 4:
			return tc(e, n);
		case 18:
			return rc(e, n);
		case 9:
			return ac(e, t, n);
		case 10:
		case 11:
			return pc(e, t, n);
		case 5:
			return mc(e, n);
		case 6:
			return gc(e, n);
		case 7:
			return _c(e, t, n);
		case 8:
			return vc(e, t, n);
		case 19:
			return yc(e, n);
		case 16:
			return bc(e, t, n, nc(n, _o, n.s));
		case 15:
			return bc(e, t, n, nc(n, go, n.s));
		case 20:
			return bc(e, t, n);
		case 14:
			return Sc(e, t, n);
		case 13:
			return Cc(e, t, n);
		case 12:
			return wc(e, t, n);
		case 17:
			return ec(e, n.i, nc(n, uo, n.s));
		case 21:
			return Tc(e, t, n);
		case 25:
			return el(e, t, n);
		case 22:
			return tl(e, n);
		case 23:
		case 24:
			return nl(e, t, n);
		case 28:
			return rl(e, t, n);
		case 30:
			return il(e, t, n);
		case 31:
			return al(e, t, n);
		case 32:
			return ol(e, t, n, "next");
		case 33:
			return ol(e, t, n, "throw");
		case 34:
			return ol(e, t, n, "return");
		case 27:
			return sl(e, t, n);
		case 29:
			return cl(e, t, n);
		case 35:
			return ul(e, t, n);
		case 36:
			return hc(e, n);
		default:
			throw new fa(n, "unknown node type");
	}
}
function fl(e) {
	const t = e.base.settlements;
	for (const e of t)
		if (ms(e.value))
			throw new va(e.node, "a promise cannot resolve to a thenable");
	for (const n of t)
		n.success ? n.resolver.s(n.value) : n.resolver.f(n.value),
			n.id !== void 0 && e.base.pending?.delete(n.id);
}
function pl(e, t) {
	return ((e, t) => {
		(e.base.regexpPropertyEscapes = Ss), (e.base.settlements = []);
		try {
			const n = dl(e, 0, t);
			return (fl(e), n);
		} catch (e) {
			throw new ua(e);
		} finally {
			e.base.settlements = [];
		}
	})(
		((e) => ({
			base: ((e) => {
				const t = e.maxBase64Length ?? vs;
				if (!Number.isSafeInteger(t) || t < 0) {
					const e = RangeError(ra("SRV019"));
					throw Object.assign(e, { code: "SRV019" });
				}
				const n = e.maxSessionRegExpEscapes ?? Cs;
				if (!Number.isSafeInteger(n) || n < 0) {
					const e = RangeError(ra("SRV030"));
					throw Object.assign(e, { code: "SRV030" });
				}
				const r = e.refs ?? new Map();
				return (
					"types" in r ||
						Object.assign(r, { types: new Map(), regexpEscapes: 0 }),
					{
						plugins: e.plugins,
						refs: r,
						features: e.features ?? 127 ^ (e.disabledFeatures ?? 0),
						depthLimit: e.depthLimit || 64,
						maxBase64Length: t,
						maxSessionRegExpEscapes: n,
						regexpPropertyEscapes: Ss,
						settlements: [],
						declaredIds: r.size,
					}
				);
			})(e),
			marked: void 0,
		}))({
			maxBase64Length: t.maxBase64Length,
			maxSessionRegExpEscapes: t.maxSessionRegExpEscapes,
			plugins: cs(t.plugins),
			refs: t.refs,
			features: t.features,
			disabledFeatures: t.disabledFeatures,
			depthLimit: t.depthLimit,
		}),
		e,
	);
}
function R(e, t, n, r, i, a, o, s, c, l, u, d) {
	return r === void 0 &&
		i === void 0 &&
		a === void 0 &&
		o === void 0 &&
		s === void 0 &&
		c === void 0 &&
		l === void 0 &&
		u === void 0 &&
		d === void 0
		? { t: e, i: t, s: n }
		: {
				t: e,
				i: t,
				s: n,
				c: r,
				m: i,
				p: a,
				e: o,
				a: s,
				f: c,
				b: l,
				o: u,
				l: d,
			};
}
function ml(e) {
	return R(2, void 0, e);
}
var hl = ml(2),
	gl = ml(3),
	_l = ml(1),
	vl = ml(0),
	yl = ml(4),
	bl = ml(5),
	xl = ml(6),
	Sl = ml(7);
function Cl(e) {
	return Object.isExtensible(e)
		? 0
		: Object.isFrozen(e)
			? 3
			: Object.isSealed(e)
				? 2
				: 1;
}
function wl(e) {
	switch (e) {
		case 1 / 0:
			return bl;
		case -1 / 0:
			return xl;
	}
	return e === e ? (Object.is(e, -0) ? yl : R(0, void 0, e)) : Sl;
}
function z(e) {
	return R(1, void 0, Ei(e));
}
function Tl(e) {
	return R(3, void 0, "" + e);
}
var El = Date.prototype.getTime,
	eu = Date.prototype.toISOString;
function tu(e, t) {
	const n = El.call(t);
	return R(5, e, n === n ? eu.call(t) : "");
}
function nu(e, t, n, r) {
	return R(36, e, n.prototype.toString.call(r), t);
}
var ru = Object.getOwnPropertyDescriptor(RegExp.prototype, "source").get,
	iu = Object.getOwnPropertyDescriptor(RegExp.prototype, "flags").get;
function au(e, t) {
	return R(6, e, void 0, Ei(ru.call(t)), iu.call(t));
}
function ou(e, t, n) {
	return R(25, e, n, Ei(t));
}
function su(e, t) {
	return R(21, e, void 0, void 0, void 0, void 0, void 0, void 0, t);
}
var cu = 1e6;
function lu(e, t, n, r, i) {
	const a = e === 20,
		o = r.length;
	if (o > cu) throw new da(n);
	return R(
		e,
		t,
		a
			? void 0
			: e === 16
				? ((e) => {
						if (e instanceof BigInt64Array) return 1;
						if (e instanceof BigUint64Array) return 2;
						throw new _a();
					})(n)
				: ((e) => {
						if (e instanceof Int8Array) return 1;
						if (e instanceof Int16Array) return 2;
						if (e instanceof Int32Array) return 3;
						if (e instanceof Uint8Array) return 4;
						if (e instanceof Uint16Array) return 5;
						if (e instanceof Uint32Array) return 6;
						if (e instanceof Uint8ClampedArray) return 7;
						if (e instanceof Float32Array) return 8;
						if (e instanceof Float64Array) return 9;
						throw new _a();
					})(n),
		void 0,
		void 0,
		void 0,
		void 0,
		void 0,
		i,
		r.byteOffset,
		void 0,
		o,
	);
}
function uu(e, t, n) {
	return R(e, void 0, void 0, void 0, void 0, void 0, void 0, [t, n]);
}
function du(e, t, n, r) {
	return R(
		31,
		e,
		void 0,
		void 0,
		void 0,
		void 0,
		void 0,
		n,
		t,
		void 0,
		void 0,
		r,
	);
}
function fu(e, t, n) {
	return R(e, t, void 0, void 0, void 0, void 0, void 0, void 0, n);
}
var pu = {},
	mu = {},
	hu = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} },
	gu,
	_u;
function vu(e, t) {
	return Object.getOwnPropertyDescriptor(e, t).get;
}
function yu(e, t) {
	return {
		buffer: vu(e, "buffer"),
		byteOffset: vu(e, "byteOffset"),
		byteLength: vu(e, "byteLength"),
		length: vu(e, t),
	};
}
function bu(e, t) {
	const n = e.refs.size;
	return (e.refs.set(t, n), n);
}
function xu(e, t) {
	if (e.size > t) for (const [n, r] of e) r >= t && e.delete(n);
}
var Su = new WeakSet();
function Cu(e, t, n) {
	let r;
	return (
		e instanceof ca &&
		((e) => {
			if (!Object.isExtensible(e)) return !1;
			const t = e.path;
			return t === void 0 || (Array.isArray(t) && Object.isExtensible(t));
		})(e)
			? (r = e)
			: ((r = new la(e)), e instanceof ca || Su.add(r)),
		n === void 0
			? r.path
				? r.path.unshift(t)
				: (r.path = [t])
			: r.path
				? r.path.unshift(t, n)
				: (r.path = [t, n]),
		r
	);
}
function wu(e, t) {
	const n = e.refs.get(t);
	return n == null
		? bu(e, t)
		: (((e, t) => {
				e.sharedRefs++, e.marked.add(t);
			})(e, n),
			((e) => R(4, e))(n));
}
function Tu(e, t) {
	const n = wu(e, t);
	if (typeof n != "number") return n;
	const r = ((e) => vo.get(e))(t);
	return r === void 0 ? n : R(18, n, Ei(r));
}
function Eu(e, t) {
	const n = Tu(e, t);
	if (typeof n != "number") return n;
	if (t in fo) return R(17, n, fo[t]);
	throw new da(t);
}
function ed(e, t) {
	const n = wu(e, hu[t]);
	return typeof n == "number" ? R(26, n, t) : n;
}
function td(e) {
	switch (e) {
		case Temporal.Instant:
			return 0;
		case Temporal.Duration:
			return 1;
		case Temporal.PlainDate:
			return 2;
		case Temporal.PlainDateTime:
			return 3;
		case Temporal.PlainMonthDay:
			return 4;
		case Temporal.PlainTime:
			return 5;
		case Temporal.PlainYearMonth:
			return 6;
		case Temporal.ZonedDateTime:
			return 7;
	}
}
function nd(e, t, n) {
	return R(
		19,
		t,
		typeof Buffer < "u"
			? Buffer.from(n).toString("base64")
			: ((e) => {
					const t = new Uint8Array(e);
					if (typeof t.toBase64 == "function") return t.toBase64();
					let n = "";
					for (let e = 0, r = t.length; e < r; e++)
						n += String.fromCharCode(t[e]);
					return btoa(n);
				})(n),
		void 0,
		void 0,
		void 0,
		void 0,
		void 0,
		ed(e, 5),
	);
}
async function rd(e) {
	try {
		return [1, await e];
	} catch (e) {
		return [0, e];
	}
}
function id(e) {
	return typeof e == "object" && !!e && "t" in e && typeof e.t == "number";
}
function ad(e) {
	return e;
}
function od(e, t, n) {
	const r = ad(t);
	for (let i = 0; i < t.length; i++) fd(e, r, i, n);
}
function sd(e, t, n) {
	const r = t.k,
		i = ad(t.v),
		a = ad(r);
	for (let t = 0; t < r.length; t++)
		typeof r[t] != "string" && fd(e, a, t, n), fd(e, i, t, n);
}
function cd(e, t, n) {
	const r = ad(t.k),
		i = ad(t.v);
	for (let a = 0; a < t.k.length; a++) fd(e, r, a, n), fd(e, i, a, n);
}
function ld(e) {
	if (typeof e != "object" || !e) return !1;
	if (Array.isArray(e)) return !0;
	const t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function ud(e, t, n, r) {
	r.add(t);
	const i = ad(t);
	for (const a of Object.keys(t)) {
		const o = Object.getOwnPropertyDescriptor(t, a);
		if (!o || !("value" in o)) continue;
		const s = o.value;
		typeof s == "object" &&
			s &&
			(e.pluginNodes.has(s)
				? fd(e, i, a, n)
				: ld(s) && !r.has(s) && ud(e, s, n, r));
	}
}
function dd(e, t, n) {
	const r = t.s;
	typeof r == "object" &&
		r &&
		(e.pluginNodes.has(r)
			? fd(e, ad(t), "s", n)
			: ld(r) && ud(e, r, n, new Set()));
}
function fd(e, t, n, r) {
	var i;
	const a = t[n];
	if (!id(a)) return;
	let o = a,
		s = !1;
	if (o.t === 4) {
		if (e.indexing || e.seen.has(o.i)) return;
		const r = e.defs.get(o.i);
		if (!r) return;
		e.defs.delete(o.i);
		const i = r.holder[r.key];
		if (((r.holder[r.key] = o), (t[n] = i), !id(i))) return;
		(o = i), (s = !0);
	}
	if (
		((i = o).t !== 4 &&
			i.t !== 32 &&
			i.t !== 33 &&
			i.t !== 34 &&
			typeof i.i == "number" &&
			(e.indexing
				? e.defs.has(o.i) || e.defs.set(o.i, { holder: t, key: n })
				: e.seen.add(o.i)),
		s && e.moving++,
		e.moving > 0 && r > e.depthLimit)
	)
		throw new ba(e.depthLimit);
	((e, t, n) => {
		const r = n + 1;
		switch (t.t) {
			case 7:
			case 35:
			case 28:
			case 30:
			case 29:
				od(e, t.a, r);
				break;
			case 10:
			case 11:
				sd(e, t.p, r);
				break;
			case 9:
			case 13:
			case 14:
				t.t === 9 && od(e, t.a, r), t.p && sd(e, t.p, r);
				break;
			case 8:
				fd(e, ad(t), "f", n), cd(e, t.e, r);
				break;
			case 31:
				fd(e, ad(t), "f", n), od(e, t.a, r);
				break;
			case 19:
				fd(e, ad(t), "f", n);
				break;
			case 25:
				dd(e, t, r);
				break;
			case 12:
			case 21:
			case 15:
			case 16:
			case 20:
			case 32:
			case 33:
			case 34:
			case 27:
				fd(e, ad(t), "f", r);
		}
	})(e, o, r),
		s && e.moving--;
}
function pd(e, t, n) {
	const r = {
			indexing: !0,
			seen: new Set(),
			defs: new Map(),
			pluginNodes: t,
			depthLimit: n,
			moving: 0,
		},
		i = { root: e };
	fd(r, i, "root", 0), (r.indexing = !1), fd(r, i, "root", 0);
}
function md() {}
function hd(e) {
	for (const t of e)
		t instanceof Promise && Promise.prototype.then.call(t, void 0, md);
}
async function gd(e, t, n) {
	{
		const e = n.length;
		if (e > cu && e - Object.keys(n).length > cu) throw new da(n);
	}
	let r = n.length,
		i = Array(r),
		a = Array(r),
		o = Array(r),
		s = 0;
	try {
		for (; s < r; s++) (o[s] = s in n), o[s] && (a[s] = n[s]);
		for (hd(a), s = 0; s < r; s++) {
			let n;
			o[s]
				? ((n = uf(e, t, a[s])), (i[s] = n instanceof Promise ? await n : n))
				: (i[s] = 0);
		}
	} catch (e) {
		throw Cu(e, s);
	}
	return i;
}
async function _d(e, t, n, r) {
	const i = await gd(e, t, r),
		a = ((e) => {
			let t = Object.keys(e),
				n = t.length,
				r = n;
			for (; r > 0 && !ds(t[r - 1]); ) r--;
			if (r === n) return;
			const i = Object.create(null);
			for (let a; r < n; r++) (a = t[r]), (i[a] = Reflect.get(e, a));
			return i;
		})(r);
	return ((e, t, n, r) =>
		R(9, e, void 0, void 0, void 0, r, void 0, n, void 0, void 0, Cl(t)))(
		n,
		r,
		i,
		a ? await bd(e, t, a) : void 0,
	);
}
async function vd(e, t, n) {
	try {
		return await df(e, t, Co(n));
	} catch (e) {
		throw Cu(e, "Symbol.iterator");
	}
}
async function yd(e, t, n) {
	try {
		return await of(e, t, n);
	} catch (e) {
		throw Cu(e, "Symbol.asyncIterator");
	}
}
async function bd(e, t, n) {
	let r = Object.keys(n),
		i = r.length,
		a = Array(i),
		o = Array(i),
		s = Array(i),
		c = 0;
	try {
		for (; c < i; c++) s[c] = n[r[c]];
		for (hd(s), c = 0; c < i; c++) {
			a[c] = Ei(r[c]);
			const n = uf(e, t, s[c]);
			o[c] = n instanceof Promise ? await n : n;
		}
	} catch (e) {
		throw Cu(e, r[c]);
	}
	return (
		Ea in n &&
			(a.push(Eu(e.base, Ea)),
			o.push(
				uu(
					28,
					((e) => {
						const t = wu(e, pu);
						return typeof t == "number"
							? R(
									27,
									t,
									void 0,
									void 0,
									void 0,
									void 0,
									void 0,
									void 0,
									Eu(e, Ea),
								)
							: t;
					})(e.base),
					await vd(e, t, n),
				),
			)),
		Ca in n &&
			(a.push(Eu(e.base, Ca)),
			o.push(
				uu(
					30,
					((e) => {
						const t = wu(e, mu);
						return typeof t == "number"
							? R(29, t, void 0, void 0, void 0, void 0, void 0, [
									ed(e, 1),
									Eu(e, Ca),
								])
							: t;
					})(e.base),
					await yd(e, t, n),
				),
			)),
		so in n && (a.push(Eu(e.base, so)), o.push(z(n[so]))),
		Ta in n && (a.push(Eu(e.base, Ta)), o.push(n[Ta] ? hl : gl)),
		{ k: a, v: o }
	);
}
async function xd(e, t, n, r, i) {
	return ((e, t, n, r) =>
		R(
			n ? 11 : 10,
			e,
			void 0,
			void 0,
			void 0,
			r,
			void 0,
			void 0,
			void 0,
			void 0,
			Cl(t),
		))(n, r, i, await bd(e, t, r));
}
async function Sd(e, t, n, r) {
	try {
		const i = uf(e, t, r.valueOf());
		return su(n, i instanceof Promise ? await i : i);
	} catch (e) {
		throw Cu(e, "valueOf");
	}
}
async function Cd(e, t, n, r, i) {
	const a = ((e, t, n) => {
		const r = ((e, t) => {
			let n;
			return (
				(n = t
					? (_u ??= yu(DataView.prototype, "byteLength"))
					: (gu ??= yu(Object.getPrototypeOf(Int8Array.prototype), "length"))),
				{
					buffer: n.buffer.call(e),
					byteOffset: n.byteOffset.call(e),
					byteLength: n.byteLength.call(e),
					length: n.length.call(e),
				}
			);
		})(t, n);
		return !e.compactArrayBufferViews &&
			!((e, t) => {
				const n = Object.getPrototypeOf(e);
				return t
					? n !== DataView.prototype
					: n == null ||
							Object.getPrototypeOf(n) !==
								Object.getPrototypeOf(Int8Array.prototype);
			})(t, n)
			? r
			: {
					buffer: new Uint8Array(r.buffer, r.byteOffset, r.byteLength).slice()
						.buffer,
					byteOffset: 0,
					byteLength: r.byteLength,
					length: r.length,
				};
	})(e.base, i, n === 20);
	try {
		return lu(n, r, i, a, await df(e, t, a.buffer));
	} catch (e) {
		throw Cu(e, "buffer");
	}
}
async function wd(e, t, n, r, i) {
	const a = ((e, t, n) => {
		const r = Object.create(null),
			i = n ? "AggregateError" : ho[fs(e)];
		e.name === i
			? !Object.hasOwn(e, "name") &&
				e.constructor.name !== i &&
				(r.name = e.constructor.name)
			: (r.name = e.name);
		for (const n of Object.getOwnPropertyNames(e))
			n !== "name" &&
				n !== "message" &&
				(n !== "stack" || t & 4) &&
				(r[n] = e[n]);
		return r;
	})(i, e.base.features, n === 14);
	return ((e, t, n, r) => R(e, t, fs(n), void 0, Ei(n.message), r))(
		n,
		r,
		i,
		a ? await bd(e, t, a) : void 0,
	);
}
async function Td(e, t, n, r) {
	const i = ((e) => ed(e, 0))(e.base),
		a = [...r.entries()],
		o = Array(a.length),
		s = Array(a.length),
		c = Array(a.length),
		l = Array(a.length);
	for (let e = 0; e < a.length; e++) (c[e] = a[e][0]), (l[e] = a[e][1]);
	hd(c), hd(l);
	let u = 0;
	try {
		for (let n; u < a.length; u++)
			(n = uf(e, t, c[u])),
				(o[u] = n instanceof Promise ? await n : n),
				(n = uf(e, t, l[u])),
				(s[u] = n instanceof Promise ? await n : n);
	} catch (e) {
		throw Cu(e, u, u in o ? "value" : "key");
	}
	return ((e, t, n, r, i) =>
		R(
			8,
			e,
			void 0,
			void 0,
			void 0,
			void 0,
			{ k: r, v: i },
			void 0,
			n,
			void 0,
			Cl(t),
		))(n, r, i, o, s);
}
async function Ed(e, t, n, r) {
	const i = [...r.keys()],
		a = Array(i.length);
	hd(i);
	let o = 0;
	try {
		for (let n; o < i.length; o++)
			(n = uf(e, t, i[o])), (a[o] = n instanceof Promise ? await n : n);
	} catch (e) {
		throw Cu(e, o);
	}
	return R(
		7,
		n,
		void 0,
		void 0,
		void 0,
		void 0,
		void 0,
		a,
		void 0,
		void 0,
		Cl(r),
	);
}
function ef(e, t) {
	return (
		t.then((t) => {
			e.add(t);
		}, md),
		t
	);
}
async function tf(e, t, n, r, i) {
	if (i)
		for (let a = 0, o = i.length; a < o; a++) {
			const o = i[a];
			if (o.parse.async && o.test(r)) {
				const i = await o.parse.async(
					r,
					{
						parse: (n) => ef(e.pluginNodes, df(e, t, n)),
						parseStreamSource(n) {
							if (t >= e.base.depthLimit) throw new ba(e.base.depthLimit);
							return ef(e.pluginNodes, of(e, t + 1, n));
						},
					},
					{ id: n },
				);
				return ou(n, o.tag, i);
			}
		}
}
async function nf(e, t, n, r) {
	const [i, a] = await rd(r);
	return R(12, n, i, void 0, void 0, void 0, void 0, void 0, await df(e, t, a));
}
function rf(e, t, n, r, i) {
	let a = [],
		o = 0,
		s = !1,
		c = !1,
		l = (e) => {
			if (!c) {
				c = !0;
				try {
					f(e);
				} catch {}
				i(e);
			}
		},
		u = (n) => (u, d) => {
			if (c) return;
			this.base.marked.add(t), o > 0 && (this.overlapped = !0);
			const p = a.push(void 0) - 1;
			o++,
				n !== 32 && (s = !0),
				df(this, e, u).then((e) => {
					if (!c && ((a[p] = fu(n, t, e)), o--, d?.(), s && o === 0)) {
						c = !0;
						try {
							f();
						} catch (e) {
							i(e);
							return;
						}
						r(a);
					}
				}, l);
		},
		d = { next: u(32), throw: u(33), return: u(34) },
		f = Eo(n) ? n.pump(d) : n.on(d);
}
async function af(e, t, n, r) {
	return du(n, ed(e.base, 4), await new Promise(rf.bind(e, t, n, r)));
}
async function of(e, t, n) {
	const r = bu(e.base, {}),
		i = ed(e.base, 4),
		a = n[Ca](),
		o = [];
	for (;;) {
		let n, i;
		e.base.marked.add(r);
		try {
			n = await a.next();
		} catch (n) {
			o.push(fu(33, r, await df(e, t, n)));
			break;
		}
		try {
			i = await df(e, t, n.value);
		} catch (e) {
			throw (
				Promise.resolve()
					.then(() => a.return?.())
					.catch(() => {}),
				e
			);
		}
		if ((o.push(fu(n.done ? 34 : 32, r, i)), n.done)) break;
	}
	return du(r, i, o);
}
async function sf(e, t, n, r) {
	let i = r.v.length,
		a = Array(i),
		o = 0;
	try {
		for (let n; o < i; o++)
			(n = uf(e, t, r.v[o])), (a[o] = n instanceof Promise ? await n : n);
	} catch (e) {
		throw Cu(e, o);
	}
	return ((e, t, n, r) =>
		R(35, e, n, void 0, void 0, void 0, void 0, t, void 0, void 0, void 0, r))(
		n,
		a,
		r.t,
		r.d,
	);
}
async function cf(e, t, n, r) {
	if (Array.isArray(r)) return _d(e, t, n, r);
	if (ns(r)) return af(e, t, n, r);
	if (xo(r)) return sf(e, t, n, r);
	const i = ((e) => {
		const t = Object.getPrototypeOf(e);
		if (t === null) return;
		if (t === Object.prototype) return Object;
		const n = t.constructor;
		return typeof n != "function" || n === Object || n.prototype === t ? n : t;
	})(r);
	if (i === ls) return df(e, t, r.replacement);
	const a = await tf(
		e,
		t,
		n,
		r,
		((e, t, n) =>
			n === Object && Object.getPrototypeOf(t) === Object.prototype
				? e.plainObjectPlugins
				: e.plugins)(e.base, r, i),
	);
	if (a) return a;
	if (i === Object) return xd(e, t, n, r, !1);
	switch (
		((e, t, n) => {
			switch (t) {
				case Object:
					return 1;
				case void 0:
					return 2;
				case Date:
					return 3;
				case Error:
				case EvalError:
				case RangeError:
				case ReferenceError:
				case SyntaxError:
				case TypeError:
				case URIError:
					return 4;
				case Number:
				case Boolean:
				case String:
				case BigInt:
					return 6;
				case ArrayBuffer:
					return 7;
				case Int8Array:
				case Int16Array:
				case Int32Array:
				case Uint8Array:
				case Uint16Array:
				case Uint32Array:
				case Uint8ClampedArray:
				case Float32Array:
				case Float64Array:
					return 8;
				case DataView:
					return 10;
				case Map:
					return 11;
				case Set:
					return 12;
			}
			if (t === Promise || e instanceof Promise) return 13;
			if (n & 32 && t === RegExp) return 14;
			if (n & 16 && (t === BigInt64Array || t === BigUint64Array)) return 9;
			if (
				n & 1 &&
				typeof AggregateError < "u" &&
				(t === AggregateError || e instanceof AggregateError)
			)
				return 5;
			if (n & 64 && typeof Temporal < "u" && td(t) != null) return 15;
			if (ArrayBuffer.isView(e)) {
				if (e instanceof DataView) return 10;
				if (!(e instanceof BigInt64Array || e instanceof BigUint64Array))
					return 8;
				if (n & 16) return 9;
			}
			return e instanceof Error ? 4 : Ea in e || Ca in e ? 16 : 0;
		})(r, i, e.base.features)
	) {
		case 2:
			return xd(e, t, n, r, !0);
		case 3:
			return tu(n, r);
		case 4:
			return wd(e, t, 13, n, r);
		case 5:
			return wd(e, t, 14, n, r);
		case 6:
			return Sd(e, t, n, r);
		case 7:
			return nd(e.base, n, r);
		case 8:
			return Cd(e, t, 15, n, r);
		case 9:
			return Cd(e, t, 16, n, r);
		case 10:
			return Cd(e, t, 20, n, r);
		case 11:
			return Td(e, t, n, r);
		case 12:
			return Ed(e, t, n, r);
		case 13:
			return nf(e, t, n, r);
		case 14:
			return au(n, r);
		case 15:
			return nu(n, td(i), i, r);
		case 16:
			return xd(e, t, n, r, !!i);
		default:
			throw new da(r);
	}
}
async function lf(e, t, n) {
	const r = Tu(e.base, n);
	if (typeof r != "number") return r;
	const i = await tf(e, t, r, n, e.base.plugins);
	if (i) return i;
	throw new da(n);
}
function uf(e, t, n) {
	if (t >= e.base.depthLimit) throw new ba(e.base.depthLimit);
	switch (typeof n) {
		case "boolean":
			return n ? hl : gl;
		case "undefined":
			return _l;
		case "string":
			return z(n);
		case "number":
			return wl(n);
		case "bigint":
			return Tl(n);
		case "object":
			if (n) {
				const r = Tu(e.base, n);
				return typeof r == "number" ? cf(e, t + 1, r, n) : r;
			}
			return vl;
		case "symbol":
			return Eu(e.base, n);
		case "function":
			return lf(e, t, n);
		default:
			throw new da(n);
	}
}
async function df(e, t, n) {
	return await uf(e, t, n);
}
async function ff(e, t) {
	const n = e.base.refs,
		r = n.size;
	try {
		const n = await df(e, 0, t);
		return (
			e.overlapped &&
				e.base.sharedRefs > 0 &&
				pd(n, e.pluginNodes, e.base.depthLimit),
			n
		);
	} catch (e) {
		throw (xu(n, r), e instanceof la ? e : new la(e));
	}
}
async function pf(e, t = {}) {
	var n;
	const r = cs(t.plugins),
		i =
			((n = {
				compactArrayBufferViews: t.compactArrayBufferViews,
				depthLimit: t.depthLimit,
				plugins: r,
				disabledFeatures: t.disabledFeatures,
			}),
			{
				base: {
					plugins: n.plugins,
					plainObjectPlugins: ((e) => {
						if (e) {
							for (let t = 0, n = e.length; t < n; t++)
								if (e[t].skipPlainObjects) {
									const t = e.filter((e) => !e.skipPlainObjects);
									return t.length ? t : void 0;
								}
						}
						return e;
					})(n.plugins),
					marked: new Set(),
					sharedRefs: 0,
					features: 127 ^ (n.disabledFeatures ?? 0),
					refs: n.refs ?? new Map(),
					depthLimit: n.depthLimit || 64,
					compactArrayBufferViews: n.compactArrayBufferViews ?? !1,
				},
				overlapped: !1,
				pluginNodes: new WeakSet(),
			});
	return {
		t: await ff(i, e),
		f: i.base.features,
		m: Array.from(i.base.marked),
	};
}
function mf(e) {
	return is({
		tag: "$TSR/t/" + e.key,
		test: e.test,
		parse: {
			sync(t, n) {
				return { v: n.parse(e.toSerializable(t)) };
			},
			async async(t, n) {
				return { v: await n.parse(e.toSerializable(t)) };
			},
			stream(t, n) {
				return { v: n.parse(e.toSerializable(t)) };
			},
		},
		serialize: void 0,
		deserialize(t, n) {
			return e.fromSerializable(n.deserialize(t.v));
		},
	});
}
var hf = class {
		constructor(e, t) {
			(this.stream = e), (this.hint = t?.hint ?? "binary");
		}
	},
	B = t(u(), 1),
	gf = "use" in B ? B.use : void 0,
	_f =
		"use" in B
			? B.use
			: (e) => {
					if (e.status !== "fulfilled") throw e;
				},
	vf = B.useLayoutEffect,
	yf = e((e) => {
		var t = Symbol.for("react.transitional.element");
		function n(e, n, r) {
			var i = null;
			if (
				(r !== void 0 && (i = "" + r),
				n.key !== void 0 && (i = "" + n.key),
				"key" in n)
			)
				for (var a in ((r = {}), n)) a !== "key" && (r[a] = n[a]);
			else r = n;
			return (
				(n = r.ref),
				{ $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
			);
		}
		(e.Fragment = Symbol.for("react.fragment")), (e.jsx = n), (e.jsxs = n);
	}),
	bf = e((e, t) => {
		t.exports = yf();
	}),
	V = bf();
function xf({ promise: e }) {
	if (gf) return gf(e);
	const t = ((e, t) => {
		const n = e;
		return (
			n[ui] ||
				((n[ui] = { status: "pending" }),
				n
					.then((e) => {
						(n[ui].status = "success"), (n[ui].data = e);
					})
					.catch((e) => {
						(n[ui].status = "error"),
							(n[ui].error = {
								data:
									e instanceof Error
										? { name: e.name, message: e.message }
										: { data: e },
								__isServerError: !0,
							});
					})),
			n
		);
	})(e);
	if (t[ui].status === "pending") throw t;
	if (t[ui].status === "error") throw t[ui].error;
	return t[ui].data;
}
var Sf = class extends B.Component {
	constructor(...e) {
		super(...e),
			(this.state = { error: 0 }),
			(this.reset = () => {
				this.setState({ error: 0 });
			});
	}
	static getDerivedStateFromProps(e, t) {
		const n = e.getResetKey();
		return t.resetKey === n ? null : { resetKey: n, error: 0 };
	}
	static getDerivedStateFromError(e) {
		return { error: [e] };
	}
	componentDidCatch(e, t) {
		this.props.onCatch?.(e, t);
	}
	render() {
		const e = this.state.error;
		return e
			? B.createElement(this.props.errorComponent ?? Cf, {
					error: e[0],
					reset: this.reset,
				})
			: this.props.children;
	}
};
function Cf({ error: e }) {
	const [t, n] = B.useState(!1);
	return V.jsxs("div", {
		style: { padding: ".5rem", maxWidth: "100%" },
		children: [
			V.jsxs("div", {
				style: { display: "flex", alignItems: "center", gap: ".5rem" },
				children: [
					V.jsx("strong", {
						style: { fontSize: "1rem" },
						children: "Something went wrong!",
					}),
					V.jsx("button", {
						style: {
							appearance: "none",
							fontSize: ".6em",
							border: "1px solid currentColor",
							padding: ".1rem .2rem",
							fontWeight: "bold",
							borderRadius: ".25rem",
						},
						onClick: () => n((e) => !e),
						children: t ? "Hide Error" : "Show Error",
					}),
				],
			}),
			V.jsx("div", { style: { height: ".25rem" } }),
			t
				? V.jsx("div", {
						children: V.jsx("pre", {
							style: {
								fontSize: ".7em",
								border: "1px solid red",
								borderRadius: ".25rem",
								padding: ".3rem",
								color: "red",
								overflow: "auto",
							},
							children: e?.message
								? V.jsx("code", { children: e.message })
								: null,
						}),
					})
				: null,
		],
	});
}
var wf = () => !0,
	Tf = () => !1;
function Ef({ children: e, fallback: t = null }) {
	return V.jsx(B.Fragment, { children: ep() ? e : t });
}
function ep(e = !0) {
	return B.useSyncExternalStore(tp, wf, e ? Tf : wf);
}
function tp() {
	return () => {};
}
var np = [],
	rp = 0,
	{
		link: ip,
		unlink: H,
		propagate: ap,
		checkDirty: op,
		shallowPropagate: sp,
	} = (({ update: e, notify: t, unwatched: n }) => ({
		link: (e, t, n) => {
			const r = t.depsTail;
			if (r !== void 0 && r.dep === e) return;
			const i = r === void 0 ? t.deps : r.nextDep;
			if (i !== void 0 && i.dep === e) {
				(i.version = n), (t.depsTail = i);
				return;
			}
			const a = e.subsTail;
			if (a !== void 0 && a.version === n && a.sub === t) return;
			const o =
				(t.depsTail =
				e.subsTail =
					{
						version: n,
						dep: e,
						sub: t,
						prevDep: r,
						nextDep: i,
						prevSub: a,
						nextSub: void 0,
					});
			i !== void 0 && (i.prevDep = o),
				r === void 0 ? (t.deps = o) : (r.nextDep = o),
				a === void 0 ? (e.subs = o) : (a.nextSub = o);
		},
		unlink: (e, t = e.sub) => {
			const r = e.dep,
				i = e.prevDep,
				a = e.nextDep,
				o = e.nextSub,
				s = e.prevSub;
			return (
				a === void 0 ? (t.depsTail = i) : (a.prevDep = i),
				i === void 0 ? (t.deps = a) : (i.nextDep = a),
				o === void 0 ? (r.subsTail = s) : (o.prevSub = s),
				s === void 0 ? (r.subs = o) === void 0 && n(r) : (s.nextSub = o),
				a
			);
		},
		propagate: (e) => {
			let n = e.nextSub,
				r;
			e: do {
				let a = e.sub,
					o = a.flags;
				if (
					(o & 60
						? o & 12
							? o & 4
								? !(o & 48) && i(e, a)
									? ((a.flags = o | 40), (o &= 1))
									: (o = 0)
								: (a.flags = (o & -9) | 32)
							: (o = 0)
						: (a.flags = o | 32),
					o & 2 && t(a),
					o & 1)
				) {
					const t = a.subs;
					if (t !== void 0) {
						const i = (e = t).nextSub;
						i !== void 0 && ((r = { value: n, prev: r }), (n = i));
						continue;
					}
				}
				if ((e = n) !== void 0) n = e.nextSub;
				else {
					for (; r !== void 0; )
						if (((e = r.value), (r = r.prev), e !== void 0)) {
							n = e.nextSub;
							continue e;
						}
					break;
				}
			} while (1);
		},
		checkDirty: (t, n) => {
			let i,
				a = 0,
				o = !1;
			e: do {
				const s = t.dep,
					c = s.flags;
				if (n.flags & 16) o = !0;
				else if ((c & 17) == 17) {
					if (e(s)) {
						const e = s.subs;
						e.nextSub !== void 0 && r(e), (o = !0);
					}
				} else if ((c & 33) == 33) {
					(t.nextSub !== void 0 || t.prevSub !== void 0) &&
						(i = { value: t, prev: i }),
						(t = s.deps),
						(n = s),
						++a;
					continue;
				}
				if (!o) {
					const e = t.nextDep;
					if (e !== void 0) {
						t = e;
						continue;
					}
				}
				for (; a--; ) {
					const a = n.subs,
						s = a.nextSub !== void 0;
					if ((s ? ((t = i.value), (i = i.prev)) : (t = a), o)) {
						if (e(n)) {
							s && r(a), (n = t.sub);
							continue;
						}
						o = !1;
					} else n.flags &= -33;
					n = t.sub;
					const c = t.nextDep;
					if (c !== void 0) {
						t = c;
						continue e;
					}
				}
				return o;
			} while (1);
		},
		shallowPropagate: r,
	}))({
		update(e) {
			return e._update();
		},
		notify(e) {
			(np[lp++] = e), (e.flags &= -3);
		},
		unwatched(e) {
			e.depsTail !== void 0 && ((e.depsTail = void 0), (e.flags = 17), pp(e));
		},
	}),
	cp = 0,
	lp = 0,
	up,
	dp = 0;
function fp(e) {
	try {
		++dp, e();
	} finally {
		--dp || mp();
	}
}
function pp(e) {
	let t = e.depsTail,
		n = t === void 0 ? e.deps : t.nextDep;
	for (; n !== void 0; ) n = H(n, e);
}
function mp() {
	if (!(dp > 0)) {
		for (; cp < lp; ) {
			const e = np[cp];
			(np[cp++] = void 0), e.notify();
		}
		lp = cp = 0;
	}
}
function hp(e, t) {
	const n = typeof e == "function",
		r = e,
		i = {
			_snapshot: n ? void 0 : e,
			subs: void 0,
			subsTail: void 0,
			deps: void 0,
			depsTail: void 0,
			flags: +!n,
			get() {
				return (up !== void 0 && ip(i, up, rp), i._snapshot);
			},
			subscribe(e) {
				const t = ((e, t, n) => {
						const r = typeof e == "object",
							i = r ? e : void 0;
						return {
							next: (r ? e.next : e)?.bind(i),
							error: (r ? e.error : t)?.bind(i),
							complete: (r ? e.complete : n)?.bind(i),
						};
					})(e),
					n = { current: !1 },
					r = ((e) => {
						const t = () => {
								const t = up;
								(up = n), ++rp, (n.depsTail = void 0), (n.flags = 6);
								try {
									return e();
								} finally {
									(up = t), (n.flags &= -5), pp(n);
								}
							},
							n = {
								deps: void 0,
								depsTail: void 0,
								subs: void 0,
								subsTail: void 0,
								flags: 6,
								notify() {
									const e = this.flags;
									e & 16 || (e & 32 && op(this.deps, this))
										? t()
										: (this.flags = 2);
								},
								stop() {
									(this.flags = 0), (this.depsTail = void 0), pp(this);
								},
							};
						return (t(), n);
					})(() => {
						i.get(),
							n.current
								? ((up = void 0), t.next?.(i._snapshot))
								: (n.current = !0);
					});
				return {
					unsubscribe: () => {
						r.stop();
					},
				};
			},
			_update(e) {
				const a = up,
					o = t?.compare ?? Object.is;
				if (n) (up = i), ++rp, (i.depsTail = void 0);
				else if (e === void 0) return !1;
				n && (i.flags = 5);
				try {
					const t = i._snapshot,
						a = typeof e == "function" ? e(t) : e === void 0 && n ? r(t) : e;
					return t === void 0 || !o(t, a) ? ((i._snapshot = a), !0) : !1;
				} finally {
					(up = a), n && (i.flags &= -5), pp(i);
				}
			},
		};
	return (
		n
			? ((i.flags = 17),
				(i.get = () => {
					const e = i.flags;
					if (e & 16 || (e & 32 && op(i.deps, i))) {
						if (i._update()) {
							const e = i.subs;
							e !== void 0 && sp(e);
						}
					} else e & 32 && (i.flags = e & -33);
					return (up !== void 0 && ip(i, up, rp), i._snapshot);
				}))
			: (i.set = (e) => {
					if (i._update(e)) {
						const e = i.subs;
						e !== void 0 && (ap(e), sp(e), mp());
					}
				}),
		i
	);
}
var gp = e((e) => {
		var t = u(),
			n =
				typeof Object.is == "function"
					? Object.is
					: (e, t) =>
							(e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t),
			r = t.useState,
			i = t.useEffect,
			a = t.useLayoutEffect,
			o = t.useDebugValue;
		function s(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var r = t();
				return !n(e, r);
			} catch {
				return !0;
			}
		}
		var c =
			typeof window > "u" ||
			window.document === void 0 ||
			window.document.createElement === void 0
				? (e, t) => t()
				: (e, t) => {
						var n = t(),
							c = r({ inst: { value: n, getSnapshot: t } }),
							l = c[0].inst,
							u = c[1];
						return (
							a(() => {
								(l.value = n), (l.getSnapshot = t), s(l) && u({ inst: l });
							}, [e, n, t]),
							i(
								() => (
									s(l) && u({ inst: l }),
									e(() => {
										s(l) && u({ inst: l });
									})
								),
								[e],
							),
							o(n),
							n
						);
					};
		e.useSyncExternalStore =
			t.useSyncExternalStore === void 0 ? c : t.useSyncExternalStore;
	}),
	_p = e((e, t) => {
		t.exports = gp();
	}),
	vp = e((e) => {
		var t = u(),
			n = _p(),
			r =
				typeof Object.is == "function"
					? Object.is
					: (e, t) =>
							(e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t),
			i = n.useSyncExternalStore,
			a = t.useRef,
			o = t.useEffect,
			s = t.useMemo,
			c = t.useDebugValue;
		e.useSyncExternalStoreWithSelector = (e, t, n, l, u) => {
			var d = a(null);
			if (d.current === null) {
				var f = { hasValue: !1, value: null };
				d.current = f;
			} else f = d.current;
			d = s(() => {
				function e(e) {
					if (!i) {
						if (((i = !0), (a = e), (e = l(e)), u !== void 0 && f.hasValue)) {
							var t = f.value;
							if (u(t, e)) return (o = t);
						}
						return (o = e);
					}
					if (((t = o), r(a, e))) return t;
					var n = l(e);
					return u !== void 0 && u(t, n) ? ((a = e), t) : ((a = e), (o = n));
				}
				var i = !1,
					a,
					o,
					s = n === void 0 ? null : n;
				return [() => e(t()), s === null ? void 0 : () => e(s())];
			}, [t, n, l, u]);
			var p = i(e, d[0], d[1]);
			return (
				o(() => {
					(f.hasValue = !0), (f.value = p);
				}, [p]),
				c(p),
				p
			);
		};
	}),
	yp = e((e, t) => {
		t.exports = vp();
	}),
	bp = yp();
function xp(e, t) {
	return e === t;
}
function Sp(e, t = (e) => e, n) {
	const r = n?.compare ?? xp,
		i = B.useCallback(
			(t) => {
				const { unsubscribe: n } = e.subscribe(t);
				return n;
			},
			[e],
		),
		a = B.useCallback(() => e.get(), [e]);
	return bp.useSyncExternalStoreWithSelector(i, a, a, t, r);
}
var Cp = B.createContext(void 0),
	wp = B.createContext(void 0),
	Tp = B.createContext(null);
function Ep(e) {
	return B.useContext(Tp);
}
var em = {};
function tm(e) {
	return nm(e);
}
function nm(e, t) {
	const n = Ep(),
		r = B.useContext(e.from ? wp : Cp),
		i = e.from ?? r;
	{
		const r = t ? n.stores.published : n.stores.getMatchStore(i),
			a = ((e, t) => {
				const n = B.useRef();
				return (r) => {
					const i = e?.select ? e.select(r) : r;
					return (e?.structuralSharing ?? t.options.defaultStructuralSharing)
						? (n.current = A(n.current, i))
						: i;
				};
			})(e, n),
			o = Sp(r, (e) => {
				const n = Array.isArray(e) ? e.find((e) => e.routeId === i) : e;
				return n ? a(t ? n[t] : n) : em;
			});
		if (o !== em) return o;
	}
	(e.shouldThrow ?? !0) && fe();
}
function rm(e) {
	return nm(e, "loaderData");
}
function im(e) {
	return nm(e, "loaderDeps");
}
function am(e) {
	return nm(e, e.strict === !1 ? "params" : "_strictParams");
}
function om(e) {
	return nm(e, "search");
}
function sm(e) {
	const t = Ep();
	return B.useCallback(
		(n) => t.navigate({ ...n, from: n.from ?? e?.from }),
		[e?.from, t],
	);
}
function cm(e) {
	return nm(e, "context");
}
function lm(...e) {
	const t = B.useRef(e).current;
	return (
		e.forEach((e, n) => {
			M(t[n], e, !1, !0) || (t[n] = e);
		}),
		t
	);
}
function um(e, t, n, r) {
	const i = he(e.pathname, r),
		a = he(t.pathname, r);
	return (n?.exact
		? i !== a
		: !i.startsWith(a) || (i.length !== a.length && i[a.length] !== "/")) ||
		(n?.includeHash && e.hash !== t.hash)
		? !1
		: !(n?.includeSearch ?? !0) ||
				M(e.search, t.search, !n?.exact, n?.explicitUndefined);
}
var dm = () => {},
	fm = { className: "active" },
	pm = new Set([
		"to",
		"params",
		"search",
		"hash",
		"state",
		"mask",
		"from",
		"unsafeRelative",
		"reloadDocument",
		"preload",
		"preloadDelay",
		"hashScrollIntoView",
		"replace",
		"startTransition",
		"resetScroll",
		"viewTransition",
		"ignoreBlocker",
		"activeProps",
		"inactiveProps",
		"activeOptions",
	]),
	mm = (e, t) =>
		e ? (n) => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t;
function hm(e, t, n) {
	if (n) return;
	const r = e.maskedLocation ?? e,
		i = r.external ? r.publicHref : t.history.createHref(r.publicHref) || "/";
	if ((!r.external && i === r.publicHref) || !se(i, t.protocolAllowlist))
		return i;
}
function gm(e, t) {
	let n = 0;
	for (const r in t)
		if (
			(n++,
			!D.call(e, r) ||
				(e[r] !== t[r] &&
					(!pm.has(r) ||
						r === "state" ||
						r === "mask" ||
						!M(e[r], t[r], !1, !0))))
		)
			return !1;
	for (const t in e) n--;
	return n === 0;
}
var _m = ((e) =>
		B.memo(
			B.forwardRef((t, n) => {
				const r = ((e, t, n) => {
						const r = Ep(),
							i = B.useRef(null),
							a = B.useCallback(
								(e) => {
									if (((i.current = e), typeof t == "function")) return t(e);
									t && (t.current = e);
								},
								[t],
							),
							{
								activeOptions: o,
								to: s,
								preload: c,
								preloadDelay: l,
								disabled: u,
								target: d,
								onClick: f,
							} = e,
							[p, m, h] = lm(e.search, e.params, o),
							g = B.useContext(Cp),
							_ = ((r.stores._linkScopes ??= {})[g] ??= ((e, t) => {
								let n = e.stores.location,
									r = new Set(),
									i,
									a,
									o = (n) => {
										((e, t, n) => {
											const r = e._tx;
											return (
												t && r?.[2] === n && !r[3].some((e) => e.routeId === t)
											);
										})(e, t, n) || ((i = n), r.forEach((e) => e()));
									};
								return [
									() => i ?? n.get(),
									(e) => (
										r.size || ((i = n.get()), (a = n.subscribe(o).unsubscribe)),
										r.add(e),
										() => {
											r.delete(e), r.size || (a(), (i = void 0));
										}
									),
								];
							})(r, g)),
							[v, y, b] = B.useMemo(() => {
								const t = ((e, t) => {
									const n = typeof e == "string" && ae(e);
									if (n) return t.has(n) ? e : null;
								})(s, r.protocolAllowlist);
								if (t !== void 0) {
									const n = [t ?? void 0];
									return [e, () => n];
								}
								let n = { ...e },
									i,
									a,
									o,
									c = () => {
										const e = _[0]();
										if (e !== i) {
											n._fromLocation = e;
											const t = r.buildLocation(n),
												o = hm(t, r, u),
												s =
													u || (o && !ae(o)) ? um(e, t, h, r.basepath) : void 0;
											(a && a[0] === o && a[1] === s && a[2] === t.href) ||
												(a = [o, s, t.href]),
												(i = e);
										}
										return a;
									};
								return [
									n,
									c,
									h?.includeHash &&
										(() => {
											const e = c();
											return e[1] ? (o ??= [e[0], !1, e[2]]) : e;
										}),
								];
							}, [
								r,
								_,
								e.from,
								e.hash,
								e.href,
								s,
								p,
								m,
								e.state,
								e.mask,
								e.unsafeRelative,
								h,
								u,
							]),
							[x, S, C] = B.useSyncExternalStore(_[1], y, b || y),
							w = S === void 0 && x,
							T = u || x === void 0,
							E =
								e.reloadDocument || w || T
									? !1
									: (c ?? r.options.defaultPreload),
							D = l ?? r.options.defaultPreloadDelay ?? 0,
							O = () => {
								r.preloadRoute(v).catch((e) => {
									console.warn(e);
								});
							};
						B.useEffect(() => {
							i.preload = O;
						}, [r, v]);
						const k = () => {
								clearTimeout(i.t), (i.t = void 0);
							},
							te = () => {
								i.t ??= setTimeout(() => {
									(i.t = void 0), i.preload();
								}, D);
							};
						B.useEffect(() => {
							if (E === "render" && !i.r) (i.r = !0), O();
							else {
								if (
									E === "viewport" &&
									i.current &&
									typeof IntersectionObserver == "function"
								) {
									let e = !0,
										t = new IntersectionObserver(
											(t) => {
												if (e) {
													const e = t.pop()?.isIntersecting;
													e ? (D ? te() : i.preload()) : e === !1 && k();
												}
											},
											{ rootMargin: "100px" },
										);
									return (
										t.observe(i.current),
										() => {
											(e = !1), t.disconnect(), k();
										}
									);
								}
								return E === "intent" && D ? k : void 0;
							}
						}, [r, x, C, E, D]);
						const A = ((e, t) => {
							const n = {};
							for (const t in e)
								pm.has(t) || t === "type" || t === "disabled" || (n[t] = e[t]);
							return n;
						})(e, n);
						if (((A.ref = t ? a : i), w)) return ((A.href = w), A);
						A.onClick = mm(f, (t) => {
							const n = d ?? t.currentTarget.getAttribute("target");
							T ||
								t.metaKey ||
								t.altKey ||
								t.ctrlKey ||
								t.shiftKey ||
								t.defaultPrevented ||
								(n && n !== "_self") ||
								t.button !== 0 ||
								(t.preventDefault(),
								k(),
								r.navigate({ ...e, _fromLocation: v._fromLocation }));
						});
						const j = E === "intent";
						function M(t, n) {
							const r = e[t];
							(j || r) && (A[t] = mm(r, j ? n : dm));
						}
						M("onBlur", k), M("onMouseLeave", k);
						const ne = D ? te : O;
						return (
							M("onFocus", ne),
							M("onMouseEnter", ne),
							M("onTouchStart", O),
							((e, t, n, r, i, a) => {
								const {
										activeProps: o,
										inactiveProps: s,
										className: c,
										style: l,
										target: u,
									} = t,
									d = ee(n ? o : s, {}) ?? (n ? fm : void 0);
								return (
									d &&
										(Object.assign(e, d),
										l && (e.style = d.style ? { ...l, ...d.style } : l),
										c &&
											(e.className = d.className ? `${c} ${d.className}` : c)),
									(e.href = r),
									(e.target = u),
									i && ((e.role = "link"), (e["aria-disabled"] = !0)),
									n &&
										((e["data-status"] = "active"),
										(e["aria-current"] = "page")),
									e
								);
							})(A, e, S, x, T, n)
						);
					})(t, n, e),
					i =
						typeof t.children == "function"
							? t.children({ isActive: r["data-status"] === "active" })
							: t.children;
				return B.createElement(e, r, i);
			}),
			gm,
		))("a"),
	vm = class extends hi {
		constructor(e) {
			super(e),
				(this.useMatch = (e) => tm({ ...e, from: this.id })),
				(this.useRouteContext = (e) => cm({ ...e, from: this.id })),
				(this.useSearch = (e) => om({ ...e, from: this.id })),
				(this.useParams = (e) => am({ ...e, from: this.id })),
				(this.useLoaderDeps = (e) => im({ ...e, from: this.id })),
				(this.useLoaderData = (e) => rm({ ...e, from: this.id })),
				(this.useNavigate = () => sm({ from: this.fullPath })),
				(this.Link = B.forwardRef((e, t) =>
					V.jsx(_m, { ref: t, from: this.fullPath, ...e }),
				));
		}
	},
	ym = class extends gi {
		constructor(e) {
			super(e),
				(this.useMatch = (e) => tm({ ...e, from: this.id })),
				(this.useRouteContext = (e) => cm({ ...e, from: this.id })),
				(this.useSearch = (e) => om({ ...e, from: this.id })),
				(this.useParams = (e) => am({ ...e, from: this.id })),
				(this.useLoaderDeps = (e) => im({ ...e, from: this.id })),
				(this.useLoaderData = (e) => rm({ ...e, from: this.id })),
				(this.useNavigate = () => sm({ from: this.fullPath })),
				(this.Link = B.forwardRef((e, t) =>
					V.jsx(_m, { ref: t, from: this.fullPath, ...e }),
				));
		}
	};
function bm(e) {
	return (e) => {
		const t = ((e) => new vm(e))(e);
		return ((t.isRoot = !1), t);
	};
}
function xm(e, t) {
	let n,
		r,
		i,
		a = () =>
			(n ||=
				((i = void 0),
				e()
					.then((e) => {
						(o.preload = void 0),
							(r = e[t ?? "default"]),
							(n.status = "fulfilled");
					})
					.catch((e) => {
						(n = void 0), (i = e);
					}))),
		o = (e) => {
			if (i) {
				if (
					((e) =>
						typeof e?.message == "string" &&
						/^(?:(?:Failed to fetch|error loading) dynamically imported module|Importing a module script failed)/.test(
							e.message,
						))(i) &&
					typeof sessionStorage < "u"
				) {
					const e = `tanstack_router_reload:${i.message}`;
					if (!sessionStorage.getItem(e))
						throw (
							sessionStorage.setItem(e, "1"),
							window.location.reload(),
							new Promise(() => {})
						);
				}
				throw i;
			}
			return (_f(a()), B.createElement(r, e));
		};
	return ((o.preload = a), o);
}
function Sm(e, t) {
	const n = e[1];
	(e.length = 0), n?.(t);
}
function Cm({ t: e }) {
	const t = Ep(),
		n = (t._rendered ??= []);
	return (
		(t.startTransition = (r, i) =>
			new Promise((a) => {
				Sm(n, !1), n.push(i, a), e(t), B.startTransition(r);
			})),
		vf(() => {
			const e = t.history.subscribe(t.load);
			t.updateLatestLocation();
			const r = t.latestLocation,
				i = t.buildLocation({
					to: r.pathname,
					search: !0,
					params: !0,
					hash: !0,
					state: !0,
					_includeValidateSearch: !0,
				});
			if (P(r.publicHref) !== P(i.publicHref))
				return (t.commitLocation({ ...i, replace: !0, ignoreBlocker: !0 }), e);
			const a = t.stores.resolvedLocation.get();
			return (
				a?.href === r.href && a.state.__TSR_key === r.state.__TSR_key
					? n.push(void 0, (e) => {
							e && t.emit({ type: "onRendered", ...Cr(a, a) });
						})
					: t._tx || t.load({ sync: !0 }).catch(console.error),
				e
			);
		}, [t, t.history]),
		null
	);
}
function wm() {
	return V.jsx("p", { children: "Not Found" });
}
function Tm(e, t, n) {
	return t.options.notFoundComponent
		? V.jsx(t.options.notFoundComponent, { ...n })
		: e.options.defaultNotFoundComponent
			? V.jsx(e.options.defaultNotFoundComponent, { ...n })
			: V.jsx(wm, {});
}
function Em(e, t) {
	const n = t?.options.pendingComponent ?? e.options.defaultPendingComponent;
	return n ? V.jsx(n, {}) : null;
}
var eh = (e, t, n) =>
	!t.isRoot ||
	t.options.shellComponent ||
	t.options.wrapInSuspense ||
	n === !1 ||
	n === "data-only" ||
	!e.ssr;
B.memo(({ routeId: e }) => {
	const t = Ep(),
		n = Sp(t.stores.published, (t) => t.find((t) => t.routeId === e));
	return n ? th(t, n) : null;
});
function th(e, t) {
	let n = t.routeId,
		r = e.routesById[n],
		{ options: i } = r,
		{ wrapInSuspense: a, errorComponent: o } = i,
		s = r.isRoot && i.shellComponent,
		c = o ?? e.options.defaultErrorComponent,
		l =
			i.notFoundComponent ??
			(r.isRoot && e.options.notFoundRoute?.options.component),
		u = t.ssr === !1 || t.ssr === "data-only",
		d = a ?? eh(e, r, t.ssr),
		f = (d || u) && Em(e, r),
		p = () => t,
		m;
	return (
		(m = V.jsx(nh, { match: t })),
		u && (m = V.jsx(Ef, { fallback: f, children: m })),
		l &&
			(m = V.jsx(Sf, {
				getResetKey: p,
				errorComponent: ({ error: e }) => {
					if (!ot(e) || (e.routeId ??= n) !== n) throw e;
					return B.createElement(l, e);
				},
				children: m,
			})),
		c &&
			(m = V.jsx(Sf, {
				getResetKey: p,
				errorComponent: c,
				onCatch: (t, i) => {
					if (ot(t)) throw ((t.routeId ??= n), t);
					(r.options.onCatch ?? e.options.defaultOnCatch)?.(t, i);
				},
				children: m,
			})),
		d &&
			(a || f || o?.preload || u) &&
			(m = V.jsx(B.Suspense, { fallback: f, children: m })),
		s
			? V.jsx(Cp.Provider, {
					value: n,
					children: V.jsxs(s, { children: [m, null] }),
				})
			: V.jsxs(Cp.Provider, { value: n, children: [m, null] })
	);
}
var nh = B.memo(({ match: e }) => {
		const t = Ep(),
			n = e.routeId,
			r = t.routesById[n],
			i = B.useMemo(() => {
				const i = (r.options.remountDeps ?? t.options.defaultRemountDeps)?.({
					routeId: n,
					loaderDeps: e.loaderDeps,
					params: e._strictParams,
					search: e._strictSearch,
				});
				return i ? JSON.stringify(i) : void 0;
			}, [
				n,
				e.loaderDeps,
				e._strictParams,
				e._strictSearch,
				r.options.remountDeps,
				t.options.defaultRemountDeps,
			]),
			a = B.useMemo(() => {
				const e = r.options.component ?? t.options.defaultComponent;
				return e ? V.jsx(e, {}, i) : V.jsx(rh, {});
			}, [i, r.options.component, t.options.defaultComponent]);
		if (e.status === "pending") {
			if (t.ssr && !eh(t, r, e.ssr)) return a;
			if (t._tx) throw t._tx[5];
			return Em(t, r);
		}
		if (e.status === "notFound") return Tm(t, r, e.error);
		if (e.status === "error") throw e.error;
		return a;
	}),
	rh = B.memo(() => {
		const e = Ep(),
			t = B.useContext(Cp),
			n = Sp(e.stores.published, (e) => {
				const n = e.find((e) => e.routeId === t);
				return n && (n._notFound ? n : e[n.index + 1]);
			});
		if (!n) return null;
		if (n.routeId === t) return Tm(e, e.routesById[t], n.error);
		const r = th(e, n);
		return t === "__root__"
			? V.jsx(B.Suspense, { fallback: Em(e), children: r })
			: r;
	});
function ih() {
	const e = Ep(),
		t = Em(e, e.routesById[St]),
		n = V.jsxs(V.Fragment, {
			children: [
				V.jsx(Cm, { t: B.useState()[1] }),
				e.ssr
					? V.jsx(ah, {})
					: V.jsx(B.Suspense, { fallback: t, children: V.jsx(ah, {}) }),
			],
		});
	return e.options.InnerWrap ? V.jsx(e.options.InnerWrap, { children: n }) : n;
}
function ah() {
	const e = Ep(),
		t = e._rendered,
		n = Sp(e.stores.published),
		r = n[0];
	vf(() => {
		t[1] && (t[0] ?? e.stores.published.get()) === n && Sm(t, !0);
	}, [t, n, e]);
	const i = r && th(e, r);
	return e.options.disableGlobalCatchBoundary
		? i
		: V.jsx(Sf, { getResetKey: () => r, onCatch: void 0, children: i });
}
var oh = (e) => ({
		createMutableStore: hp,
		createReadonlyStore: hp,
		batch: fp,
	}),
	sh = class extends ei {
		constructor(e) {
			super(e, oh);
		}
	};
function ch({ router: e, children: t, ...n }) {
	O(n) &&
		e.update({
			...e.options,
			...n,
			context: { ...e.options.context, ...n.context },
		});
	const r = V.jsx(Tp.Provider, { value: e, children: t });
	return e.options.Wrap ? V.jsx(e.options.Wrap, { children: r }) : r;
}
function lh({ router: e, ...t }) {
	return V.jsx(ch, { router: e, ...t, children: V.jsx(ih, {}) });
}
function uh(e, t) {
	if (t)
		for (const [n, r] of Object.entries(t))
			n !== "suppressHydrationWarning" &&
				r !== void 0 &&
				r !== !1 &&
				e.setAttribute(n, typeof r == "boolean" ? "" : String(r));
}
function dh(e) {
	const { attrs: t, children: n, nonce: r } = e,
		i = B.useMemo(() => (n === void 0 ? void 0 : { __html: n }), [n]);
	switch (e.tag) {
		case "title":
			return V.jsx("title", {
				...t,
				suppressHydrationWarning: !0,
				children: n,
			});
		case "meta":
			return V.jsx("meta", { ...t, suppressHydrationWarning: !0 });
		case "link":
			return V.jsx("link", {
				...t,
				precedence:
					t?.precedence ?? (t?.rel === "stylesheet" ? "default" : void 0),
				nonce: r,
				suppressHydrationWarning: !0,
			});
		case "style":
			return (
				e.inlineCss,
				V.jsx("style", { ...t, dangerouslySetInnerHTML: i, nonce: r })
			);
		case "script":
			return V.jsx(fh, { asset: e });
		default:
			return null;
	}
}
function fh({ asset: e }) {
	const { attrs: t, children: n } = e,
		r = ep(),
		i = B.useMemo(() => (n === void 0 ? void 0 : { __html: n }), [n]),
		a =
			typeof t?.type == "string" &&
			t.type !== "" &&
			t.type !== "text/javascript" &&
			t.type !== "module";
	if (
		(B.useEffect(() => {
			if (!a) {
				if (t?.src) {
					const e = document.createElement("a");
					e.href = t.src;
					const n = e.href;
					for (const e of document.scripts) if (e.src === n) return;
					const r = document.createElement("script");
					return (uh(r, t), document.head.appendChild(r), () => r.remove());
				}
				if (typeof n == "string") {
					const e = typeof t?.type == "string" ? t.type : "text/javascript",
						r = typeof t?.nonce == "string" ? t.nonce : void 0;
					for (const t of document.scripts) {
						if (t.hasAttribute("src")) continue;
						const i = t.getAttribute("type") ?? "text/javascript",
							a = t.getAttribute("nonce") ?? void 0;
						if (t.textContent === n && i === e && a === r) return;
					}
					const i = document.createElement("script");
					return (
						(i.textContent = n),
						uh(i, t),
						document.head.appendChild(i),
						() => i.remove()
					);
				}
			}
		}, [t, n, a]),
		a && typeof n == "string")
	)
		return V.jsx("script", {
			...t,
			suppressHydrationWarning: !0,
			dangerouslySetInnerHTML: i,
		});
	if (!r) {
		if (t?.src) return V.jsx("script", { ...t, suppressHydrationWarning: !0 });
		if (typeof n == "string")
			return V.jsx("script", {
				...t,
				dangerouslySetInnerHTML: i,
				suppressHydrationWarning: !0,
			});
	}
	return null;
}
var ph = (e) => {
	const t = Ep(),
		n = t.options.ssr?.nonce,
		r = B.useCallback(
			(r) =>
				((e, t, n, r) => {
					n = rn(n);
					let i = [],
						a = {},
						o;
					for (let e = n.length - 1; e >= 0; e--) {
						const r = n[e].meta;
						if (r)
							for (let e = r.length - 1; e >= 0; e--) {
								const n = r[e];
								if (n) {
									if (n.title) o ||= { tag: "title", children: n.title };
									else if ("script:ld+json" in n)
										try {
											const e = JSON.stringify(n["script:ld+json"]);
											i.push({
												tag: "script",
												attrs: { type: "application/ld+json" },
												children: ue(e),
											});
										} catch {}
									else {
										const e = n.name ?? n.property;
										if (e) {
											if (a[e]) continue;
											a[e] = !0;
										}
										i.push({ tag: "meta", attrs: { ...n, nonce: t } });
									}
								}
							}
					}
					o && i.push(o),
						t &&
							i.push({
								tag: "meta",
								attrs: { property: "csp-nonce", content: t },
							}),
						i.reverse();
					const s = e.ssr?.manifest,
						c = [],
						l = [],
						u = [],
						d = [],
						f = [];
					for (const e of n)
						if (
							(e.links?.forEach((e) => {
								e && l.push({ tag: "link", attrs: { ...e, nonce: t } });
							}),
							e.styles?.forEach((e) => {
								if (e) {
									const { children: n, ...r } = e;
									(r.nonce = t),
										d.push({ tag: "style", attrs: r, children: n });
								}
							}),
							e.headScripts?.forEach((e) => {
								if (e) {
									const { children: n, ...r } = e;
									(r.nonce = t),
										f.push({ tag: "script", attrs: r, children: n });
								}
							}),
							s)
						) {
							const n = s.routes[e.routeId];
							n?.css?.forEach((e) => {
								const n = mi(e);
								u.push({
									tag: "link",
									attrs: {
										rel: "stylesheet",
										...n,
										crossOrigin: di(r, "stylesheet") ?? n.crossOrigin,
										suppressHydrationWarning: !0,
										nonce: t,
									},
								});
							}),
								n?.preloads?.forEach((e) => {
									c.push({ tag: "link", attrs: { ...fi(s, e, r), nonce: t } });
								});
						}
					s?.inlineStyle &&
						u.push({
							tag: "style",
							attrs: { ...s.inlineStyle.attrs, nonce: t },
							children: s.inlineStyle.children,
							inlineCss: !0,
						});
					const p = [];
					return (
						pi(p, i),
						p.push(...c),
						pi(p, l),
						p.push(...u),
						pi(p, d),
						pi(p, f),
						p
					);
				})(t, n, r, e),
			[e, n, t],
		);
	return Sp(t.stores.published, r, { compare: M });
};
function mh(e) {
	const t = ph(e.assetCrossOrigin),
		n = Ep().options.ssr?.nonce;
	return V.jsx(V.Fragment, {
		children: t.map((e) =>
			B.createElement(dh, {
				...e,
				key: `tsr-meta-${JSON.stringify(e)}`,
				nonce: n,
			}),
		),
	});
}
var hh = () => {
		const e = Ep(),
			t = e.options.ssr?.nonce,
			n = Sp(
				e.stores.published,
				(n) => {
					const [r, i] = ((e, t, n, r) => {
						const i = rn(e),
							a = [],
							o = [];
						for (const e of i)
							for (const t of Array.isArray(e.scripts) ? e.scripts : []) {
								if (!t) continue;
								const { children: e, ...r } = t;
								a.push({
									tag: "script",
									attrs: { ...r, nonce: n },
									children: e,
								});
							}
						if (t)
							for (const e of i)
								for (const r of t.routes[e.routeId]?.scripts ?? [])
									o.push({
										tag: "script",
										attrs: { ...r.attrs, nonce: n },
										children: r.children,
									});
						return [a, o];
					})(n, e.ssr?.manifest, t);
					return [...r, ...i];
				},
				{ compare: M },
			);
		return V.jsx(V.Fragment, {
			children: n.map((e, t) =>
				V.jsx(fh, { asset: e }, `tsr-scripts-${e.tag}-${t}`),
			),
		});
	},
	gh = /\{\s*\[native code\]\s*\}\s*$/,
	_h = (e) =>
		new ReadableStream({
			start(t) {
				e.on({
					next(e) {
						try {
							t.enqueue(e);
						} catch {}
					},
					throw(e) {
						t.error(e);
					},
					return() {
						try {
							t.close();
						} catch {}
					},
				});
			},
		}),
	vh = ((e, t) => {
		const n = e.toString();
		return gh.test(n) ? t : n;
	})(
		_h,
		"e=>new ReadableStream({start(r){e.on({next(t){try{r.enqueue(t)}catch(n){}},throw(t){r.error(t)},return(){try{r.close()}catch(t){}}})}})",
	),
	yh = new WeakSet();
function bh(e, t, n) {
	if (typeof e == "object" && e) {
		if (yh.has(e)) throw new ma(t, n);
		yh.add(e);
	}
	return e;
}
var xh = {};
function Sh(e) {
	return {
		[Symbol.asyncIterator]() {
			let t = e.getReader(),
				n = !0,
				r = !1,
				i = () => {
					try {
						t.releaseLock();
					} catch {}
				};
			return {
				async next() {
					if (!n) return { done: !0, value: void 0 };
					r = !0;
					let e;
					try {
						e = await t.read();
					} catch (e) {
						if (((r = !1), i(), !n)) return { done: !0, value: void 0 };
						throw ((n = !1), e);
					}
					return (
						(r = !1),
						!n || e.done ? ((n = !1), i(), { done: !0, value: void 0 }) : e
					);
				},
				return(e) {
					if (n) {
						n = !1;
						try {
							t.cancel(e).catch(() => {});
						} catch {}
						r || i();
					}
					return Promise.resolve({ done: !0, value: void 0 });
				},
			};
		},
	};
}
var Ch = is({
		tag: "seroval/plugins/web/ReadableStream",
		extends: [
			is({
				tag: "seroval-plugins/web/ReadableStreamFactory",
				test(e) {
					return e === xh;
				},
				parse: {
					sync() {
						return xh;
					},
					async async() {
						return await Promise.resolve(xh);
					},
					stream() {
						return xh;
					},
				},
				serialize() {
					return vh;
				},
				deserialize() {
					return xh;
				},
				binary: {
					serialize() {
						return xh;
					},
					deserialize() {
						return xh;
					},
				},
			}),
		],
		skipPlainObjects: !0,
		test(e) {
			return typeof ReadableStream > "u" ? !1 : e instanceof ReadableStream;
		},
		parse: {
			async async(e, t) {
				return {
					factory: await t.parse(xh),
					stream: await t.parseStreamSource(Sh(e)),
				};
			},
			stream(e, t) {
				return { factory: t.parse(xh), stream: t.parseStreamSource(Sh(e)) };
			},
		},
		serialize(e, t) {
			return "(" + t.serialize(e.factory) + ")(" + t.serialize(e.stream) + ")";
		},
		validate: { stream: ns },
		deserialize(e, t) {
			return _h(
				bh(
					t.deserialize(e.stream),
					"seroval/plugins/web/ReadableStream",
					"stream",
				),
			);
		},
		binary: {
			serialize(e, t) {
				return { stream: t.streamSource(Sh(e)) };
			},
			validate: { stream: ns },
			deserialize(e) {
				return _h(
					bh(
						bh(e, "seroval/plugins/web/ReadableStream", "stream").stream,
						"seroval/plugins/web/ReadableStream",
						"stream",
					),
				);
			},
		},
	}),
	wh = is({
		tag: "$TSR/Error",
		test(e) {
			return e instanceof Error;
		},
		parse: {
			sync(e, t) {
				return { message: t.parse(e.message) };
			},
			async async(e, t) {
				return { message: await t.parse(e.message) };
			},
			stream(e, t) {
				return { message: t.parse(e.message) };
			},
		},
		serialize(e, t) {
			return "new Error(" + t.serialize(e.message) + ")";
		},
		deserialize(e, t) {
			return Error(t.deserialize(e.message));
		},
	});
function Th(e) {
	const t = [];
	for (let n = 0; n < e.length; n += 32768)
		t.push(String.fromCharCode.apply(null, e.subarray(n, n + 32768)));
	return btoa(t.join(""));
}
var Eh = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 });
function eg(e) {
	try {
		return "t" + Eh.decode(e);
	} catch {
		return "b" + Th(e);
	}
}
function tg(e) {
	return is({
		tag: "tss/RawStream",
		test: (e) => e instanceof hf,
		parse: {
			async: async (t, n) => {
				const r = await n.parse(t.hint === "text"),
					[i] = ((e, t, n) => {
						n?.throwIfAborted();
						let r = new ts(),
							i = e.getReader(),
							a = !0,
							o = () => {
								(a = !1), n?.removeEventListener("abort", c), i.releaseLock();
							},
							s = (e) => (a ? (i.cancel(e).catch(() => {}), o(), !0) : !1),
							c = () => {
								s(n.reason) && r.throw(n.reason);
							};
						return (
							n?.addEventListener("abort", c),
							(async () => {
								try {
									for (; a; ) {
										const { done: e, value: n } = await i.read();
										if (!a) return;
										if (e) {
											o(), r.return(void 0);
											return;
										}
										r.next(t(n));
									}
								} catch (e) {
									s(e) && r.throw(e);
								}
							})(),
							[r, s]
						);
					})(t.stream, t.hint === "text" ? eg : Th, e);
				return { text: r, stream: await n.parse(i) };
			},
		},
		serialize: void 0,
		deserialize: void 0,
	});
}
var ng = tg();
function rg(e) {
	return [wh, e ? tg(e) : ng, Ch];
}
[...rg()];
var ig = (e) =>
	/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)
		? e
		: (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? [])
				.join("-")
				.toLowerCase();
function ag(e, t, n = []) {
	if (t == null)
		throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: ig(e),
		size: 24,
		node: t,
		...(n.length > 0 ? { aliases: n } : {}),
	};
}
var og = (e) => {
		let t = "",
			n = !1;
		for (const r of e)
			r === "-" || r === "_" || r <= " "
				? (n = t.length > 0)
				: (t.length === 0
						? (t += r.toLowerCase())
						: (t += n ? r.toUpperCase() : r),
					(n = !1));
		return t;
	},
	sg = (e) => {
		const t = og(e);
		return t.charAt(0).toUpperCase() + t.slice(1);
	},
	cg = (...e) => {
		const t = new Set();
		for (const n of e)
			if (typeof n == "string") for (const e of n.split(/\s+/)) e && t.add(e);
		return [...t].join(" ");
	},
	lg = {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 2,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
	};
function ug(e) {
	return e != null;
}
function dg(e, t = {}) {
	let n = t.attributeNames ?? {},
		r = (e) => n[e] ?? e,
		i = e.size ?? e.width ?? lg.width,
		a = e.size ?? e.height ?? lg.height,
		o =
			e.aliases
				?.filter((e) => typeof e == "string" && e.trim() !== "")
				.map((e) => `lucide-${e}`) ?? [],
		s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
		c = t.className?.split(" ").filter(Boolean) ?? [],
		l = t.includeDefaultClasses === !1 ? cg(...c) : cg("lucide", ...s, ...c),
		u = t.strokeWidth ?? lg["stroke-width"];
	if (t.absoluteStrokeWidth) {
		const n =
			(Number(u) * Number(e.size ?? e.width ?? lg.width)) /
			Number(t.size ?? t.width ?? lg.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(lg).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
			...("color" in t && t.color && { [r("stroke")]: t.color }),
			...("size" in t &&
				ug(t.size) && { [r("width")]: t.size, [r("height")]: t.size }),
			...("width" in t && ug(t.width) && { [r("width")]: t.width }),
			...("height" in t && ug(t.height) && { [r("height")]: t.height }),
			[r("stroke-width")]: u,
			...(l && { [r("class")]: l }),
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...(t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {}),
			...("attributes" in t && t.attributes),
		},
		e.node.map((e) => {
			const [n, i, a] = e,
				o = t.nonScalingStroke
					? { [r("vector-effect")]: "non-scaling-stroke", ...i }
					: i;
			return a ? [n, o, a] : [n, o];
		}),
	];
}
function fg(e, t = {}) {
	return dg(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect",
		},
	});
}
var pg = (e) => {
		if (typeof e != "object" || !e) return !1;
		for (const t in e)
			if (
				Object.hasOwn(e, t) &&
				(t.startsWith("aria-") || t === "role" || t === "title") &&
				e[t] != null
			)
				return !0;
		return !1;
	},
	mg = B.createContext({}),
	hg = B.forwardRef(
		(
			{
				color: e,
				size: t,
				width: n,
				height: r,
				strokeWidth: i,
				absoluteStrokeWidth: a,
				nonScalingStroke: o,
				className: s = "",
				children: c,
				iconNode: l = [],
				icon: u = { node: l, aliases: [], size: 24 },
				...d
			},
			f,
		) => {
			const {
					size: p = 24,
					strokeWidth: m = 2,
					absoluteStrokeWidth: h = !1,
					nonScalingStroke: g = !1,
					color: _ = "currentColor",
					className: v = "",
				} = B.useContext(mg) ?? {},
				y = pg(d),
				[b, x, S = []] = fg(u, {
					color: e ?? _,
					width: n ?? t ?? p,
					height: r ?? t ?? p,
					strokeWidth: i ?? m,
					absoluteStrokeWidth: a ?? h,
					nonScalingStroke: o ?? g,
					className: cg(v, s),
					hasA11yProp: y,
					attributes: d,
				});
			return B.createElement(b, { ref: f, ...x }, [
				...S.map(([e, t]) => B.createElement(e, t)),
				...(Array.isArray(c) ? c : [c]),
			]);
		},
	);
function gg(e, t = [], n = []) {
	const r = typeof e == "string" ? ag(e, t, n) : e,
		i = B.forwardRef(({ className: e, ...t }, n) =>
			B.createElement(hg, { ref: n, icon: r, className: e, ...t }),
		);
	return (r.name && (i.displayName = sg(r.name)), i);
}
var _g = {
	name: "loader-circle",
	size: 24,
	node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
	aliases: ["loader-2"],
};
_g.node;
var vg = gg(_g);
function yg() {
	return V.jsx("div", {
		className: "flex h-full items-center justify-center pt-8",
		children: V.jsx(vg, { className: "animate-spin" }),
	});
}
function bg(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return { ...e, ...t };
}
var xg = {};
function Sg(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Cg(t);
	let a = Cg(e);
	return (
		t && (a = wg(a, t)),
		n && (a = wg(a, n)),
		r && (a = wg(a, r)),
		i && (a = wg(a, i)),
		a
	);
}
function Cg(e) {
	if (Eg(e)) return { ...e(xg) };
	const t = { ...e };
	for (const e in t) {
		const n = t[e];
		Tg(e, n) && (t[e] = e_(n));
	}
	return t;
}
function wg(e, t) {
	return Eg(t)
		? t(e)
		: ((e, t) => {
				if (!t) return e;
				for (const n in t) {
					const r = t[n];
					switch (n) {
						case "style":
							e[n] = bg(e.style, r);
							break;
						case "className":
							e[n] = n_(e.className, r);
							break;
						default:
							e[n] = Tg(n, r) ? e_(r, e[n]) : r;
					}
				}
				return e;
			})(e, t);
}
function Tg(e, t) {
	if (!e.startsWith("on")) return !1;
	const n = e.charCodeAt(2);
	return n >= 65 && n <= 90 && (typeof t == "function" || t === void 0);
}
function Eg(e) {
	return typeof e == "function";
}
function e_(e, t) {
	return e
		? (...n) => {
				const r = n[0],
					i = typeof r == "object" && r && "nativeEvent" in r ? t_(r) : null,
					a = e(...n);
				return (t && !i?.baseUIHandlerPrevented && t(...n), a);
			}
		: t;
}
function t_(e) {
	return (
		(e.preventBaseUIHandler = () => {
			e.baseUIHandlerPrevented = !0;
		}),
		e
	);
}
function n_(e, t) {
	return t ? (e ? t + " " + e : t) : e;
}
var r_ = {};
function i_(e, t) {
	const n = B.useRef(r_);
	return (n.current === r_ && (n.current = e(t)), n);
}
function a_(e, t, n, r) {
	const i = i_(o_).current;
	return (
		(i.refs[0] !== e ||
			i.refs[1] !== t ||
			i.refs[2] !== n ||
			i.refs[3] !== r) &&
			s_(i, [e, t, n, r]),
		i.callback
	);
}
function o_() {
	return { callback: null, cleanup: null, refs: [] };
}
function s_(e, t) {
	(e.refs = t),
		(e.callback = t.every((e) => e == null)
			? null
			: (n) => {
					if (((e.cleanup &&= (e.cleanup(), null)), n != null)) {
						const r = Array(t.length).fill(null);
						for (let e = 0; e < t.length; e += 1) {
							const i = t[e];
							if (typeof i == "function") {
								const t = i(n);
								typeof t == "function" && (r[e] = t);
							} else typeof i == "object" && i && (i.current = n);
						}
						e.cleanup = () => {
							for (let e = 0; e < t.length; e += 1) {
								const n = t[e];
								if (typeof n == "function") {
									const t = r[e];
									typeof t == "function" ? t() : n(null);
								} else typeof n == "object" && n && (n.current = null);
							}
						};
					}
				});
}
var c_ = Number.parseInt(B.version, 10);
function l_(e) {
	return c_ >= e;
}
function u_(e) {
	if (!B.isValidElement(e)) return null;
	const t = e.props;
	return (l_(19) ? t?.ref : e.ref) ?? null;
}
function d_() {}
var f_ = Object.freeze([]),
	p_ = Object.freeze({});
function m_(e, t, n = {}) {
	var r;
	const { ref: i, props: a } = n,
		o = n.state ?? p_,
		s = typeof document < "u";
	if (n.enabled === !1) return (s && a_(null, null), null);
	const c = g_(t.render),
		l = ((e, t) => (typeof e == "function" ? e(t) : e))(t.className, o),
		u = ((e, t) => (typeof e == "function" ? e(t) : e))(t.style, o),
		d = ((e, t) => {
			const n = {};
			for (const r in e) {
				const i = e[r];
				if (t?.hasOwnProperty(r)) {
					const e = t[r](i);
					e != null && Object.assign(n, e);
				} else
					i && (n[`data-${r.toLowerCase()}`] = i === !0 ? "" : i.toString());
			}
			return n;
		})(o, n.stateAttributesMapping),
		f = a
			? {
					...d,
					...((r = a),
					Array.isArray(r)
						? ((e) => {
								if (e.length === 0) return xg;
								if (e.length === 1) return Cg(e[0]);
								let t = Cg(e[0]);
								for (let n = 1; n < e.length; n += 1) t = wg(t, e[n]);
								return t;
							})(r)
						: Sg(void 0, r)),
				}
			: d;
	return (
		s &&
			(f.ref = Array.isArray(i)
				? ((e) => {
						const t = i_(o_).current;
						return (
							((e, t) =>
								e.refs.length !== t.length ||
								e.refs.some((e, n) => e !== t[n]))(t, e) && s_(t, e),
							t.callback
						);
					})([f.ref, u_(c), ...i])
				: a_(f.ref, u_(c), i)),
		l !== void 0 && (f.className = n_(f.className, l)),
		u !== void 0 && (f.style = bg(f.style, u)),
		((e, t, n, r) => {
			if (t) {
				if (typeof t == "function") return t(n, r);
				const e = Sg(n, t.props);
				return ((e.ref = n.ref), B.cloneElement(t, e));
			}
			return e === "button"
				? B.createElement("button", { type: "button", ...n, key: n.key })
				: e === "img"
					? B.createElement("img", { alt: "", ...n, key: n.key })
					: B.createElement(e, n);
		})(e, c, f, o)
	);
}
var h_ = Symbol.for("react.lazy");
function g_(e) {
	if (e?.$$typeof !== h_) return e;
	let t;
	return (
		B.Children.forEach(e, (e) => {
			t ??= e;
		}),
		B.isValidElement(t) ? t : e
	);
}
function __(e) {
	var t,
		n,
		r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++)
				e[t] && (n = __(e[t])) && (r && (r += " "), (r += n));
		} else for (n in e) e[n] && (r && (r += " "), (r += n));
	}
	return r;
}
function v_() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
		(e = arguments[n]) && (t = __(e)) && (r && (r += " "), (r += t));
	return r;
}
var y_ = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
	b_ = v_,
	x_ = (e, t) => (n) => {
		if (t?.variants == null) return b_(e, n?.class, n?.className);
		const { variants: r, defaultVariants: i } = t,
			a = Object.keys(r).map((e) => {
				const t = n?.[e],
					a = i?.[e];
				if (t === null) return null;
				const o = y_(t) || y_(a);
				return r[e][o];
			}),
			o =
				n &&
				Object.entries(n).reduce((e, t) => {
					const [n, r] = t;
					return (r === void 0 || (e[n] = r), e);
				}, {});
		return b_(
			e,
			a,
			t?.compoundVariants?.reduce((e, t) => {
				const { class: n, className: r, ...a } = t;
				return Object.entries(a).every((e) => {
					const [t, n] = e;
					return Array.isArray(n)
						? n.includes({ ...i, ...o }[t])
						: { ...i, ...o }[t] === n;
				})
					? [...e, n, r]
					: e;
			}, []),
			n?.class,
			n?.className,
		);
	},
	S_ = (e, t) => {
		const n = Array(e.length + t.length);
		for (let t = 0; t < e.length; t++) n[t] = e[t];
		for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
		return n;
	},
	C_ = (e = new Map(), t = null, n) => ({
		nextPart: e,
		validators: t,
		classGroupId: n,
	}),
	w_ = "-",
	T_ = [],
	E_ = "arbitrary..",
	e1 = (e) => {
		const t = r1(e),
			{ conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
		return {
			getClassGroupId: (e) => {
				if (e.startsWith("[") && e.endsWith("]")) return n1(e);
				const n = e.split(w_);
				return t1(n, +(n[0] === "" && n.length > 1), t);
			},
			getConflictingClassGroupIds: (e, t) => {
				if (t) {
					const t = r[e],
						i = n[e];
					return t ? (i ? S_(i, t) : t) : i || T_;
				}
				return n[e] || T_;
			},
		};
	},
	t1 = (e, t, n) => {
		if (e.length - t === 0) return n.classGroupId;
		const r = e[t],
			i = n.nextPart.get(r);
		if (i) {
			const n = t1(e, t + 1, i);
			if (n) return n;
		}
		const a = n.validators;
		if (a === null) return;
		const o = t === 0 ? e.join(w_) : e.slice(t).join(w_),
			s = a.length;
		for (let e = 0; e < s; e++) {
			const t = a[e];
			if (t.validator(o)) return t.classGroupId;
		}
	},
	n1 = (e) =>
		e.slice(1, -1).indexOf(":") === -1
			? void 0
			: (() => {
					const t = e.slice(1, -1),
						n = t.indexOf(":"),
						r = t.slice(0, n);
					return r ? E_ + r : void 0;
				})(),
	r1 = (e) => {
		const { theme: t, classGroups: n } = e;
		return i1(n, t);
	},
	i1 = (e, t) => {
		const n = C_();
		for (const r in e) a1(e[r], n, r, t);
		return n;
	},
	a1 = (e, t, n, r) => {
		const i = e.length;
		for (let a = 0; a < i; a++) o1(e[a], t, n, r);
	},
	o1 = (e, t, n, r) => {
		typeof e == "string"
			? s1(e, t, n)
			: typeof e == "function"
				? c1(e, t, n, r)
				: l1(e, t, n, r);
	},
	s1 = (e, t, n) => {
		const r = e === "" ? t : u1(t, e);
		r.classGroupId = n;
	},
	c1 = (e, t, n, r) => {
		d1(e)
			? a1(e(r), t, n, r)
			: (t.validators === null && (t.validators = []),
				t.validators.push({ classGroupId: n, validator: e }));
	},
	l1 = (e, t, n, r) => {
		const i = Object.entries(e),
			a = i.length;
		for (let e = 0; e < a; e++) {
			const [a, o] = i[e];
			a1(o, u1(t, a), n, r);
		}
	},
	u1 = (e, t) => {
		let n = e,
			r = t.split(w_),
			i = r.length;
		for (let e = 0; e < i; e++) {
			let t = r[e],
				i = n.nextPart.get(t);
			i || ((i = C_()), n.nextPart.set(t, i)), (n = i);
		}
		return n;
	},
	d1 = (e) => "isThemeGetter" in e && e.isThemeGetter === !0,
	f1 = (e) => {
		if (e < 1) return { get: () => void 0, set: () => {} };
		let t = 0,
			n = Object.create(null),
			r = Object.create(null),
			i = (i, a) => {
				(n[i] = a), ++t > e && ((t = 0), (r = n), (n = Object.create(null)));
			};
		return {
			get(e) {
				let t = n[e];
				if (t !== void 0) return t;
				if ((t = r[e]) !== void 0) return (i(e, t), t);
			},
			set(e, t) {
				e in n ? (n[e] = t) : i(e, t);
			},
		};
	},
	p1 = "!",
	m1 = ":",
	h1 = [],
	g1 = (e, t, n, r, i) => ({
		modifiers: e,
		hasImportantModifier: t,
		baseClassName: n,
		maybePostfixModifierPosition: r,
		isExternal: i,
	}),
	_1 = (e) => {
		let { prefix: t, experimentalParseClassName: n } = e,
			r = (e) => {
				let t = [],
					n = 0,
					r = 0,
					i = 0,
					a,
					o = e.length;
				for (let s = 0; s < o; s++) {
					const c = e[s];
					if (n === 0 && r === 0) {
						if (c === m1) {
							t.push(e.slice(i, s)), (i = s + 1);
							continue;
						}
						if (c === "/") {
							a = s;
							continue;
						}
					}
					if (c === "[") n++;
					else if (c === "]") n--;
					else if (c === "(") r++;
					else if (c === ")") r--;
					else if (c === "\\") s++;
					else if (c === `"` || c === `'`)
						for (; ++s < o; ) {
							const t = e[s];
							if (t === "\\") s++;
							else if (t === c) break;
						}
				}
				let s = t.length === 0 ? e : e.slice(i),
					c = s,
					l = !1;
				s.endsWith(p1)
					? ((c = s.slice(0, -1)), (l = !0))
					: s.startsWith(p1) && ((c = s.slice(1)), (l = !0));
				const u = l && s.startsWith(p1) ? 1 : 0,
					d = a && a > i ? a - i - u : void 0;
				return g1(t, l, c, d);
			};
		if (t) {
			const e = t + m1,
				n = r;
			r = (t) =>
				t.startsWith(e) ? n(t.slice(e.length)) : g1(h1, !1, t, void 0, !0);
		}
		if (n) {
			const e = r;
			r = (t) => n({ className: t, parseClassName: e });
		}
		return r;
	},
	v1 = (e) => {
		const t = new Map();
		return (
			e.orderSensitiveModifiers.forEach((e, n) => {
				t.set(e, 1e6 + n);
			}),
			(e) => {
				let n = [],
					r = [];
				for (let i = 0; i < e.length; i++) {
					const a = e[i],
						o = a[0] === "[",
						s = t.has(a);
					o || s
						? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a))
						: r.push(a);
				}
				return (r.length > 0 && (r.sort(), n.push(...r)), n);
			}
		);
	},
	y1 = (e) => {
		const t = Object.create(null),
			n = e.postfixLookupClassGroups;
		if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
		return t;
	},
	b1 = /\s+/,
	x1 = (e, t) => {
		let {
				parseClassName: n,
				getClassGroupId: r,
				getConflictingClassGroupIds: i,
				sortModifiers: a,
				postfixLookupClassGroupIds: o,
			} = t,
			s = [],
			c = e.trim().split(b1),
			l = "";
		for (let e = c.length - 1; e >= 0; --e) {
			const t = c[e],
				{
					isExternal: u,
					modifiers: d,
					hasImportantModifier: f,
					baseClassName: p,
					maybePostfixModifierPosition: m,
				} = n(t);
			if (u) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			let h = !!m,
				g;
			if (h) {
				g = r(p.substring(0, m));
				const e = g && o[g] ? r(p) : void 0;
				e && e !== g && ((g = e), (h = !1));
			} else g = r(p);
			if (!g) {
				if (!h || !(g = r(p))) {
					l = t + (l.length > 0 ? " " + l : l);
					continue;
				}
				h = !1;
			}
			const _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"),
				v = f ? _ + p1 : _,
				y = v + g;
			if (s.indexOf(y) > -1) continue;
			s.push(y);
			const b = i(g, h);
			for (let e = 0; e < b.length; ++e) {
				const t = b[e];
				s.push(v + t);
			}
			l = t + (l.length > 0 ? " " + l : l);
		}
		return l;
	},
	S1 = (...e) => {
		let t = 0,
			n,
			r,
			i = "";
		for (; t < e.length; )
			(n = e[t++]) && (r = C1(n)) && (i && (i += " "), (i += r));
		return i;
	},
	C1 = (e) => {
		if (typeof e == "string") return e;
		let t,
			n = "";
		for (let r = 0; r < e.length; r++)
			e[r] && (t = C1(e[r])) && (n && (n += " "), (n += t));
		return n;
	},
	w1 = (e, ...t) => {
		let n,
			r,
			i,
			a,
			o = (o) => (
				(n = ((e) => ({
					cache: f1(e.cacheSize),
					parseClassName: _1(e),
					sortModifiers: v1(e),
					postfixLookupClassGroupIds: y1(e),
					...e1(e),
				}))(t.reduce((e, t) => t(e), e()))),
				(r = n.cache.get),
				(i = n.cache.set),
				(a = s),
				s(o)
			),
			s = (e) => {
				const t = r(e);
				if (t) return t;
				const a = x1(e, n);
				return (i(e, a), a);
			};
		return ((a = o), (...e) => a(S1(...e)));
	},
	T1 = [],
	E1 = (e) => {
		const t = (t) => t[e] || T1;
		return ((t.isThemeGetter = !0), (t.themeKey = e), t);
	},
	e0 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
	t0 = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
	n0 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
	r0 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
	i0 =
		/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
	a0 = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,
	o0 =
		/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
	s0 =
		/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
	c0 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
	l0 =
		/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
	u0 = (e) => n0.test(e),
	U = (e) => !!e && !Number.isNaN(Number(e)),
	d0 = (e) => !!e && Number.isInteger(Number(e)),
	f0 = (e) => e.endsWith("%") && U(e.slice(0, -1)),
	p0 = (e) => r0.test(e),
	m0 = () => !0,
	h0 = (e) => (i0.test(e) || a0.test(e)) && !o0.test(e),
	g0 = (e) => s0.test(e) && !o0.test(e),
	_0 = () => !1,
	v0 = (e) => c0.test(e),
	y0 = (e) => l0.test(e),
	W = (e) => !G(e) && !K(e),
	b0 = (e) =>
		e.startsWith("@container") &&
		((e[10] === "/" && e[11] !== void 0) ||
			(e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10)) ||
			(e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10))),
	x0 = (e) => dv(e, hv, _0),
	G = (e) => e0.test(e),
	S0 = (e) => dv(e, gv, h0),
	C0 = (e) => dv(e, _v, g0),
	w0 = (e) => dv(e, vv, U),
	T0 = (e) => dv(e, bv, m0),
	E0 = (e) => dv(e, yv, _0),
	ev = (e) => dv(e, pv, _0),
	tv = (e) => dv(e, mv, y0),
	nv = (e) => dv(e, xv, v0),
	K = (e) => t0.test(e),
	rv = (e) => fv(e, gv),
	iv = (e) => fv(e, _v, !0),
	av = (e) => fv(e, yv),
	ov = (e) => fv(e, pv),
	sv = (e) => fv(e, hv),
	cv = (e) => fv(e, mv),
	lv = (e) => fv(e, xv, !0),
	uv = (e) => fv(e, bv, !0),
	dv = (e, t, n) => {
		const r = e0.exec(e);
		return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
	},
	fv = (e, t, n = !1) => {
		const r = t0.exec(e);
		return r ? (r[1] ? t(r[1]) : n) : !1;
	},
	pv = (e) => e === "position" || e === "percentage",
	mv = (e) => e === "image" || e === "url",
	hv = (e) => e === "length" || e === "size" || e === "bg-size",
	gv = (e) => e === "length",
	_v = (e) => e !== "color",
	vv = (e) => e === "number",
	yv = (e) => e === "family-name",
	bv = (e) => e === "number" || e === "weight",
	xv = (e) => e === "shadow",
	Sv = w1(() => {
		const e = E1("color"),
			t = E1("font"),
			n = E1("text"),
			r = E1("font-weight"),
			i = E1("tracking"),
			a = E1("leading"),
			o = E1("breakpoint"),
			s = E1("container"),
			c = E1("spacing"),
			l = E1("radius"),
			u = E1("shadow"),
			d = E1("inset-shadow"),
			f = E1("text-shadow"),
			p = E1("drop-shadow"),
			m = E1("blur"),
			h = E1("perspective"),
			g = E1("aspect"),
			_ = E1("ease"),
			v = E1("animate"),
			y = () => [
				"auto",
				"avoid",
				"all",
				"avoid-page",
				"page",
				"left",
				"right",
				"column",
			],
			b = () => [
				"center",
				"top",
				"bottom",
				"left",
				"right",
				"top-left",
				"left-top",
				"top-right",
				"right-top",
				"bottom-right",
				"right-bottom",
				"bottom-left",
				"left-bottom",
			],
			x = () => [...b(), K, G],
			S = () => ["auto", "hidden", "clip", "visible", "scroll"],
			C = () => ["auto", "contain", "none"],
			w = () => [K, G, c],
			T = () => [u0, "full", "auto", ...w()],
			E = () => [d0, "none", "subgrid", K, G],
			ee = () => ["auto", { span: ["full", d0, K, G] }, d0, K, G],
			D = () => [d0, "auto", K, G],
			O = () => ["auto", "min", "max", "fr", U, K, G],
			k = () => [
				"start",
				"end",
				"center",
				"between",
				"around",
				"evenly",
				"stretch",
				"baseline",
				"center-safe",
				"end-safe",
			],
			te = () => [
				"start",
				"end",
				"center",
				"stretch",
				"center-safe",
				"end-safe",
			],
			A = () => ["auto", ...w()],
			j = () => [
				u0,
				"auto",
				"full",
				"dvw",
				"dvh",
				"lvw",
				"lvh",
				"svw",
				"svh",
				"min",
				"max",
				"fit",
				...w(),
			],
			M = () => [
				s,
				u0,
				"screen",
				"full",
				"dvw",
				"lvw",
				"svw",
				"min",
				"max",
				"fit",
				...w(),
			],
			ne = () => [
				u0,
				"screen",
				"full",
				"lh",
				"dvh",
				"lvh",
				"svh",
				"min",
				"max",
				"fit",
				...w(),
			],
			N = () => [e, K, G],
			re = () => [...b(), ov, ev, { position: [K, G] }],
			ie = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
			ae = () => ["auto", "cover", "contain", sv, x0, { size: [K, G] }],
			oe = () => [f0, rv, S0],
			se = () => ["", "none", "full", l, K, G],
			ce = () => ["", U, rv, S0],
			le = () => ["solid", "dashed", "dotted", "double"],
			ue = () => [
				"normal",
				"multiply",
				"screen",
				"overlay",
				"darken",
				"lighten",
				"color-dodge",
				"color-burn",
				"hard-light",
				"soft-light",
				"difference",
				"exclusion",
				"hue",
				"saturation",
				"color",
				"luminosity",
			],
			de = () => [U, f0, iv, C0],
			fe = () => ["", "none", m, K, G],
			pe = () => ["none", U, K, G],
			me = () => ["none", U, K, G],
			P = () => [U, K, G],
			F = () => [u0, "full", ...w()];
		return {
			cacheSize: 500,
			theme: {
				animate: ["spin", "ping", "pulse", "bounce"],
				aspect: ["video"],
				blur: [p0],
				breakpoint: [p0],
				color: [m0],
				container: [p0],
				"drop-shadow": [p0],
				ease: ["in", "out", "in-out"],
				font: [W],
				"font-weight": [
					"thin",
					"extralight",
					"light",
					"normal",
					"medium",
					"semibold",
					"bold",
					"extrabold",
					"black",
				],
				"inset-shadow": [p0],
				leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
				perspective: [
					"dramatic",
					"near",
					"normal",
					"midrange",
					"distant",
					"none",
				],
				radius: [p0],
				shadow: [p0],
				spacing: ["px", U],
				text: [p0],
				"text-shadow": [p0],
				tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
			},
			classGroups: {
				aspect: [{ aspect: ["auto", "square", u0, G, K, g] }],
				container: ["container"],
				"container-type": [{ "@container": ["", "normal", "size", K, G] }],
				"container-named": [b0],
				columns: [{ columns: [U, "auto", G, K, s] }],
				"break-after": [{ "break-after": y() }],
				"break-before": [{ "break-before": y() }],
				"break-inside": [
					{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
				],
				"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
				box: [{ box: ["border", "content"] }],
				display: [
					"block",
					"inline-block",
					"inline",
					"flex",
					"inline-flex",
					"table",
					"inline-table",
					"table-caption",
					"table-cell",
					"table-column",
					"table-column-group",
					"table-footer-group",
					"table-header-group",
					"table-row-group",
					"table-row",
					"flow-root",
					"grid",
					"inline-grid",
					"contents",
					"list-item",
					"hidden",
				],
				sr: ["sr-only"],
				"not-sr": ["not-sr-only"],
				float: [{ float: ["right", "left", "none", "start", "end"] }],
				clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
				isolation: ["isolate", "isolation-auto"],
				contain: [{ contain: ["none", "content", "strict", K, G] }],
				"contain-size": [{ contain: ["size", "inline-size"] }],
				"contain-layout": ["contain-layout"],
				"contain-paint": ["contain-paint"],
				"contain-style": ["contain-style"],
				"object-fit": [
					{ object: ["contain", "cover", "fill", "none", "scale-down"] },
				],
				"object-position": [{ object: x() }],
				overflow: [{ overflow: S() }],
				"overflow-x": [{ "overflow-x": S() }],
				"overflow-y": [{ "overflow-y": S() }],
				overscroll: [{ overscroll: C() }],
				"overscroll-x": [{ "overscroll-x": C() }],
				"overscroll-y": [{ "overscroll-y": C() }],
				position: ["static", "fixed", "absolute", "relative", "sticky"],
				inset: [{ inset: T() }],
				"inset-x": [{ "inset-x": T() }],
				"inset-y": [{ "inset-y": T() }],
				start: [{ "inset-s": T(), start: T() }],
				end: [{ "inset-e": T(), end: T() }],
				"inset-bs": [{ "inset-bs": T() }],
				"inset-be": [{ "inset-be": T() }],
				top: [{ top: T() }],
				right: [{ right: T() }],
				bottom: [{ bottom: T() }],
				left: [{ left: T() }],
				visibility: ["visible", "invisible", "collapse"],
				z: [{ z: [d0, "auto", K, G] }],
				basis: [{ basis: [u0, "full", "auto", s, ...w()] }],
				"flex-direction": [
					{ flex: ["row", "row-reverse", "col", "col-reverse"] },
				],
				"flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
				flex: [{ flex: [U, u0, "auto", "initial", "none", K, G] }],
				grow: [{ grow: ["", U, K, G] }],
				shrink: [{ shrink: ["", U, K, G] }],
				order: [{ order: [d0, "first", "last", "none", K, G] }],
				"grid-cols": [{ "grid-cols": E() }],
				"col-start-end": [{ col: ee() }],
				"col-start": [{ "col-start": D() }],
				"col-end": [{ "col-end": D() }],
				"grid-rows": [{ "grid-rows": E() }],
				"row-start-end": [{ row: ee() }],
				"row-start": [{ "row-start": D() }],
				"row-end": [{ "row-end": D() }],
				"grid-flow": [
					{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
				],
				"auto-cols": [{ "auto-cols": O() }],
				"auto-rows": [{ "auto-rows": O() }],
				gap: [{ gap: w() }],
				"gap-x": [{ "gap-x": w() }],
				"gap-y": [{ "gap-y": w() }],
				"justify-content": [{ justify: [...k(), "normal"] }],
				"justify-items": [{ "justify-items": [...te(), "normal"] }],
				"justify-self": [{ "justify-self": ["auto", ...te()] }],
				"align-content": [{ content: ["normal", ...k()] }],
				"align-items": [{ items: [...te(), { baseline: ["", "last"] }] }],
				"align-self": [{ self: ["auto", ...te(), { baseline: ["", "last"] }] }],
				"place-content": [{ "place-content": k() }],
				"place-items": [{ "place-items": [...te(), "baseline"] }],
				"place-self": [{ "place-self": ["auto", ...te()] }],
				p: [{ p: w() }],
				px: [{ px: w() }],
				py: [{ py: w() }],
				ps: [{ ps: w() }],
				pe: [{ pe: w() }],
				pbs: [{ pbs: w() }],
				pbe: [{ pbe: w() }],
				pt: [{ pt: w() }],
				pr: [{ pr: w() }],
				pb: [{ pb: w() }],
				pl: [{ pl: w() }],
				m: [{ m: A() }],
				mx: [{ mx: A() }],
				my: [{ my: A() }],
				ms: [{ ms: A() }],
				me: [{ me: A() }],
				mbs: [{ mbs: A() }],
				mbe: [{ mbe: A() }],
				mt: [{ mt: A() }],
				mr: [{ mr: A() }],
				mb: [{ mb: A() }],
				ml: [{ ml: A() }],
				"space-x": [{ "space-x": w() }],
				"space-x-reverse": ["space-x-reverse"],
				"space-y": [{ "space-y": w() }],
				"space-y-reverse": ["space-y-reverse"],
				size: [{ size: j() }],
				"inline-size": [{ inline: ["auto", ...M()] }],
				"min-inline-size": [{ "min-inline": ["auto", ...M()] }],
				"max-inline-size": [{ "max-inline": ["none", ...M()] }],
				"block-size": [{ block: ["auto", ...ne()] }],
				"min-block-size": [{ "min-block": ["auto", ...ne()] }],
				"max-block-size": [{ "max-block": ["none", ...ne()] }],
				w: [{ w: [s, "screen", ...j()] }],
				"min-w": [{ "min-w": [s, "screen", "none", ...j()] }],
				"max-w": [
					{ "max-w": [s, "screen", "none", "prose", { screen: [o] }, ...j()] },
				],
				h: [{ h: ["screen", "lh", ...j()] }],
				"min-h": [{ "min-h": ["screen", "lh", "none", ...j()] }],
				"max-h": [{ "max-h": ["screen", "lh", "none", ...j()] }],
				"font-size": [{ text: ["base", n, rv, S0] }],
				"font-smoothing": ["antialiased", "subpixel-antialiased"],
				"font-style": ["italic", "not-italic"],
				"font-weight": [{ font: [r, uv, T0] }],
				"font-stretch": [
					{
						"font-stretch": [
							"ultra-condensed",
							"extra-condensed",
							"condensed",
							"semi-condensed",
							"normal",
							"semi-expanded",
							"expanded",
							"extra-expanded",
							"ultra-expanded",
							f0,
							K,
							G,
						],
					},
				],
				"font-family": [{ font: [av, E0, t] }],
				"font-features": [{ "font-features": [K, G] }],
				"fvn-normal": ["normal-nums"],
				"fvn-ordinal": ["ordinal"],
				"fvn-slashed-zero": ["slashed-zero"],
				"fvn-figure": ["lining-nums", "oldstyle-nums"],
				"fvn-spacing": ["proportional-nums", "tabular-nums"],
				"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
				tracking: [{ tracking: [i, K, G] }],
				"line-clamp": [{ "line-clamp": [U, "none", K, G] }],
				leading: [{ leading: ["none", a, ...w()] }],
				"list-image": [{ "list-image": ["none", K, G] }],
				"list-style-position": [{ list: ["inside", "outside"] }],
				"list-style-type": [{ list: ["disc", "decimal", "none", K, G] }],
				"text-alignment": [
					{ text: ["left", "center", "right", "justify", "start", "end"] },
				],
				"placeholder-color": [{ placeholder: N() }],
				"text-color": [{ text: N() }],
				"text-decoration": [
					"underline",
					"overline",
					"line-through",
					"no-underline",
				],
				"text-decoration-style": [{ decoration: [...le(), "wavy"] }],
				"text-decoration-thickness": [
					{ decoration: [U, "from-font", "auto", rv, ov, S0] },
				],
				"text-decoration-color": [{ decoration: N() }],
				"underline-offset": [{ "underline-offset": [U, "auto", K, G] }],
				"text-transform": [
					"uppercase",
					"lowercase",
					"capitalize",
					"normal-case",
				],
				"text-overflow": ["text-ellipsis", "text-clip"],
				truncate: ["truncate"],
				"text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
				indent: [{ indent: w() }],
				"tab-size": [{ tab: [d0, K, G] }],
				"vertical-align": [
					{
						align: [
							"baseline",
							"top",
							"middle",
							"bottom",
							"text-top",
							"text-bottom",
							"sub",
							"super",
							K,
							G,
						],
					},
				],
				whitespace: [
					{
						whitespace: [
							"normal",
							"nowrap",
							"pre",
							"pre-line",
							"pre-wrap",
							"break-spaces",
						],
					},
				],
				break: [{ break: ["normal", "words", "all", "keep"] }],
				wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
				hyphens: [{ hyphens: ["none", "manual", "auto"] }],
				content: [{ content: ["none", K, G] }],
				"bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
				"bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
				"bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
				"bg-position": [{ bg: re() }],
				"bg-repeat": [{ bg: ie() }],
				"bg-size": [{ bg: ae() }],
				"bg-image": [
					{
						bg: [
							"none",
							{
								linear: [
									{ to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
									d0,
									K,
									G,
								],
								radial: ["", K, G],
								conic: ["", d0, K, G],
							},
							cv,
							tv,
						],
					},
				],
				"bg-color": [{ bg: N() }],
				"gradient-from-pos": [{ from: oe() }],
				"gradient-via-pos": [{ via: oe() }],
				"gradient-to-pos": [{ to: oe() }],
				"gradient-from": [{ from: N() }],
				"gradient-via": [{ via: N() }],
				"gradient-to": [{ to: N() }],
				rounded: [{ rounded: se() }],
				"rounded-s": [{ "rounded-s": se() }],
				"rounded-e": [{ "rounded-e": se() }],
				"rounded-t": [{ "rounded-t": se() }],
				"rounded-r": [{ "rounded-r": se() }],
				"rounded-b": [{ "rounded-b": se() }],
				"rounded-l": [{ "rounded-l": se() }],
				"rounded-ss": [{ "rounded-ss": se() }],
				"rounded-se": [{ "rounded-se": se() }],
				"rounded-ee": [{ "rounded-ee": se() }],
				"rounded-es": [{ "rounded-es": se() }],
				"rounded-tl": [{ "rounded-tl": se() }],
				"rounded-tr": [{ "rounded-tr": se() }],
				"rounded-br": [{ "rounded-br": se() }],
				"rounded-bl": [{ "rounded-bl": se() }],
				"border-w": [{ border: ce() }],
				"border-w-x": [{ "border-x": ce() }],
				"border-w-y": [{ "border-y": ce() }],
				"border-w-s": [{ "border-s": ce() }],
				"border-w-e": [{ "border-e": ce() }],
				"border-w-bs": [{ "border-bs": ce() }],
				"border-w-be": [{ "border-be": ce() }],
				"border-w-t": [{ "border-t": ce() }],
				"border-w-r": [{ "border-r": ce() }],
				"border-w-b": [{ "border-b": ce() }],
				"border-w-l": [{ "border-l": ce() }],
				"divide-x": [{ "divide-x": ce() }],
				"divide-x-reverse": ["divide-x-reverse"],
				"divide-y": [{ "divide-y": ce() }],
				"divide-y-reverse": ["divide-y-reverse"],
				"border-style": [{ border: [...le(), "hidden", "none"] }],
				"divide-style": [{ divide: [...le(), "hidden", "none"] }],
				"border-color": [{ border: N() }],
				"border-color-x": [{ "border-x": N() }],
				"border-color-y": [{ "border-y": N() }],
				"border-color-s": [{ "border-s": N() }],
				"border-color-e": [{ "border-e": N() }],
				"border-color-bs": [{ "border-bs": N() }],
				"border-color-be": [{ "border-be": N() }],
				"border-color-t": [{ "border-t": N() }],
				"border-color-r": [{ "border-r": N() }],
				"border-color-b": [{ "border-b": N() }],
				"border-color-l": [{ "border-l": N() }],
				"divide-color": [{ divide: N() }],
				"outline-style": [{ outline: [...le(), "none", "hidden"] }],
				"outline-offset": [{ "outline-offset": [U, K, G] }],
				"outline-w": [{ outline: ["", U, rv, S0] }],
				"outline-color": [{ outline: N() }],
				shadow: [{ shadow: ["", "inner", "none", u, lv, nv] }],
				"shadow-color": [{ shadow: N() }],
				"inset-shadow": [{ "inset-shadow": ["none", d, lv, nv] }],
				"inset-shadow-color": [{ "inset-shadow": N() }],
				"ring-w": [{ ring: ce() }],
				"ring-w-inset": ["ring-inset"],
				"ring-color": [{ ring: N() }],
				"ring-offset-w": [{ "ring-offset": [U, S0] }],
				"ring-offset-color": [{ "ring-offset": N() }],
				"inset-ring-w": [{ "inset-ring": ce() }],
				"inset-ring-color": [{ "inset-ring": N() }],
				"text-shadow": [{ "text-shadow": ["none", f, lv, nv] }],
				"text-shadow-color": [{ "text-shadow": N() }],
				opacity: [{ opacity: [U, K, G] }],
				"mix-blend": [
					{ "mix-blend": [...ue(), "plus-darker", "plus-lighter"] },
				],
				"bg-blend": [{ "bg-blend": ue() }],
				"mask-clip": [
					{
						"mask-clip": [
							"border",
							"padding",
							"content",
							"fill",
							"stroke",
							"view",
						],
					},
					"mask-no-clip",
				],
				"mask-composite": [
					{ mask: ["add", "subtract", "intersect", "exclude"] },
				],
				"mask-image-linear-pos": [{ "mask-linear": [U, K, G] }],
				"mask-image-linear-from-pos": [{ "mask-linear-from": de() }],
				"mask-image-linear-to-pos": [{ "mask-linear-to": de() }],
				"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
				"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
				"mask-image-t-from-pos": [{ "mask-t-from": de() }],
				"mask-image-t-to-pos": [{ "mask-t-to": de() }],
				"mask-image-t-from-color": [{ "mask-t-from": N() }],
				"mask-image-t-to-color": [{ "mask-t-to": N() }],
				"mask-image-r-from-pos": [{ "mask-r-from": de() }],
				"mask-image-r-to-pos": [{ "mask-r-to": de() }],
				"mask-image-r-from-color": [{ "mask-r-from": N() }],
				"mask-image-r-to-color": [{ "mask-r-to": N() }],
				"mask-image-b-from-pos": [{ "mask-b-from": de() }],
				"mask-image-b-to-pos": [{ "mask-b-to": de() }],
				"mask-image-b-from-color": [{ "mask-b-from": N() }],
				"mask-image-b-to-color": [{ "mask-b-to": N() }],
				"mask-image-l-from-pos": [{ "mask-l-from": de() }],
				"mask-image-l-to-pos": [{ "mask-l-to": de() }],
				"mask-image-l-from-color": [{ "mask-l-from": N() }],
				"mask-image-l-to-color": [{ "mask-l-to": N() }],
				"mask-image-x-from-pos": [{ "mask-x-from": de() }],
				"mask-image-x-to-pos": [{ "mask-x-to": de() }],
				"mask-image-x-from-color": [{ "mask-x-from": N() }],
				"mask-image-x-to-color": [{ "mask-x-to": N() }],
				"mask-image-y-from-pos": [{ "mask-y-from": de() }],
				"mask-image-y-to-pos": [{ "mask-y-to": de() }],
				"mask-image-y-from-color": [{ "mask-y-from": N() }],
				"mask-image-y-to-color": [{ "mask-y-to": N() }],
				"mask-image-radial": [{ "mask-radial": [K, G] }],
				"mask-image-radial-from-pos": [{ "mask-radial-from": de() }],
				"mask-image-radial-to-pos": [{ "mask-radial-to": de() }],
				"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
				"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
				"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
				"mask-image-radial-size": [
					{
						"mask-radial": [
							{ closest: ["side", "corner"], farthest: ["side", "corner"] },
						],
					},
				],
				"mask-image-radial-pos": [{ "mask-radial-at": x() }],
				"mask-image-conic-pos": [{ "mask-conic": [U, K, G] }],
				"mask-image-conic-from-pos": [{ "mask-conic-from": de() }],
				"mask-image-conic-to-pos": [{ "mask-conic-to": de() }],
				"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
				"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
				"mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
				"mask-origin": [
					{
						"mask-origin": [
							"border",
							"padding",
							"content",
							"fill",
							"stroke",
							"view",
						],
					},
				],
				"mask-position": [{ mask: re() }],
				"mask-repeat": [{ mask: ie() }],
				"mask-size": [{ mask: ae() }],
				"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
				"mask-image": [{ mask: ["none", K, G] }],
				filter: [{ filter: ["", "none", K, G] }],
				blur: [{ blur: fe() }],
				brightness: [{ brightness: [U, K, G] }],
				contrast: [{ contrast: [U, K, G] }],
				"drop-shadow": [{ "drop-shadow": ["", "none", p, lv, nv] }],
				"drop-shadow-color": [{ "drop-shadow": N() }],
				grayscale: [{ grayscale: ["", U, K, G] }],
				"hue-rotate": [{ "hue-rotate": [U, K, G] }],
				invert: [{ invert: ["", U, K, G] }],
				saturate: [{ saturate: [U, K, G] }],
				sepia: [{ sepia: ["", U, K, G] }],
				"backdrop-filter": [{ "backdrop-filter": ["", "none", K, G] }],
				"backdrop-blur": [{ "backdrop-blur": fe() }],
				"backdrop-brightness": [{ "backdrop-brightness": [U, K, G] }],
				"backdrop-contrast": [{ "backdrop-contrast": [U, K, G] }],
				"backdrop-grayscale": [{ "backdrop-grayscale": ["", U, K, G] }],
				"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [U, K, G] }],
				"backdrop-invert": [{ "backdrop-invert": ["", U, K, G] }],
				"backdrop-opacity": [{ "backdrop-opacity": [U, K, G] }],
				"backdrop-saturate": [{ "backdrop-saturate": [U, K, G] }],
				"backdrop-sepia": [{ "backdrop-sepia": ["", U, K, G] }],
				"border-collapse": [{ border: ["collapse", "separate"] }],
				"border-spacing": [{ "border-spacing": w() }],
				"border-spacing-x": [{ "border-spacing-x": w() }],
				"border-spacing-y": [{ "border-spacing-y": w() }],
				"table-layout": [{ table: ["auto", "fixed"] }],
				caption: [{ caption: ["top", "bottom"] }],
				transition: [
					{
						transition: [
							"",
							"all",
							"colors",
							"opacity",
							"shadow",
							"transform",
							"none",
							K,
							G,
						],
					},
				],
				"transition-behavior": [{ transition: ["normal", "discrete"] }],
				duration: [{ duration: [U, "initial", K, G] }],
				ease: [{ ease: ["linear", "initial", _, K, G] }],
				delay: [{ delay: [U, K, G] }],
				animate: [{ animate: ["none", v, K, G] }],
				backface: [{ backface: ["hidden", "visible"] }],
				perspective: [{ perspective: [h, K, G] }],
				"perspective-origin": [{ "perspective-origin": x() }],
				rotate: [{ rotate: pe() }],
				"rotate-x": [{ "rotate-x": pe() }],
				"rotate-y": [{ "rotate-y": pe() }],
				"rotate-z": [{ "rotate-z": pe() }],
				scale: [{ scale: me() }],
				"scale-x": [{ "scale-x": me() }],
				"scale-y": [{ "scale-y": me() }],
				"scale-z": [{ "scale-z": me() }],
				"scale-3d": ["scale-3d"],
				skew: [{ skew: P() }],
				"skew-x": [{ "skew-x": P() }],
				"skew-y": [{ "skew-y": P() }],
				transform: [{ transform: [K, G, "", "none", "gpu", "cpu"] }],
				"transform-origin": [{ origin: x() }],
				"transform-style": [{ transform: ["3d", "flat"] }],
				"transform-box": [
					{ transform: ["content", "border", "fill", "stroke", "view"] },
				],
				translate: [{ translate: F() }],
				"translate-x": [{ "translate-x": F() }],
				"translate-y": [{ "translate-y": F() }],
				"translate-z": [{ "translate-z": F() }],
				"translate-none": ["translate-none"],
				"translate-3d": ["translate-3d"],
				zoom: [{ zoom: [d0, K, G] }],
				accent: [{ accent: N() }],
				appearance: [{ appearance: ["none", "auto"] }],
				"caret-color": [{ caret: N() }],
				"color-scheme": [
					{
						scheme: [
							"normal",
							"dark",
							"light",
							"light-dark",
							"only-dark",
							"only-light",
						],
					},
				],
				cursor: [
					{
						cursor: [
							"auto",
							"default",
							"pointer",
							"wait",
							"text",
							"move",
							"help",
							"not-allowed",
							"none",
							"context-menu",
							"progress",
							"cell",
							"crosshair",
							"vertical-text",
							"alias",
							"copy",
							"no-drop",
							"grab",
							"grabbing",
							"all-scroll",
							"col-resize",
							"row-resize",
							"n-resize",
							"e-resize",
							"s-resize",
							"w-resize",
							"ne-resize",
							"nw-resize",
							"se-resize",
							"sw-resize",
							"ew-resize",
							"ns-resize",
							"nesw-resize",
							"nwse-resize",
							"zoom-in",
							"zoom-out",
							K,
							G,
						],
					},
				],
				"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
				"pointer-events": [{ "pointer-events": ["auto", "none"] }],
				resize: [{ resize: ["none", "", "y", "x"] }],
				"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
				"scrollbar-thumb-color": [{ "scrollbar-thumb": N() }],
				"scrollbar-track-color": [{ "scrollbar-track": N() }],
				"scrollbar-gutter": [
					{ "scrollbar-gutter": ["auto", "stable", "both"] },
				],
				"scrollbar-w": [{ scrollbar: ["auto", "thin", "none"] }],
				"scroll-m": [{ "scroll-m": w() }],
				"scroll-mx": [{ "scroll-mx": w() }],
				"scroll-my": [{ "scroll-my": w() }],
				"scroll-ms": [{ "scroll-ms": w() }],
				"scroll-me": [{ "scroll-me": w() }],
				"scroll-mbs": [{ "scroll-mbs": w() }],
				"scroll-mbe": [{ "scroll-mbe": w() }],
				"scroll-mt": [{ "scroll-mt": w() }],
				"scroll-mr": [{ "scroll-mr": w() }],
				"scroll-mb": [{ "scroll-mb": w() }],
				"scroll-ml": [{ "scroll-ml": w() }],
				"scroll-p": [{ "scroll-p": w() }],
				"scroll-px": [{ "scroll-px": w() }],
				"scroll-py": [{ "scroll-py": w() }],
				"scroll-ps": [{ "scroll-ps": w() }],
				"scroll-pe": [{ "scroll-pe": w() }],
				"scroll-pbs": [{ "scroll-pbs": w() }],
				"scroll-pbe": [{ "scroll-pbe": w() }],
				"scroll-pt": [{ "scroll-pt": w() }],
				"scroll-pr": [{ "scroll-pr": w() }],
				"scroll-pb": [{ "scroll-pb": w() }],
				"scroll-pl": [{ "scroll-pl": w() }],
				"snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
				"snap-stop": [{ snap: ["normal", "always"] }],
				"snap-type": [{ snap: ["none", "x", "y", "both"] }],
				"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
				touch: [{ touch: ["auto", "none", "manipulation"] }],
				"touch-x": [{ "touch-pan": ["x", "left", "right"] }],
				"touch-y": [{ "touch-pan": ["y", "up", "down"] }],
				"touch-pz": ["touch-pinch-zoom"],
				select: [{ select: ["none", "text", "all", "auto"] }],
				"will-change": [
					{ "will-change": ["auto", "scroll", "contents", "transform", K, G] },
				],
				fill: [{ fill: ["none", ...N()] }],
				"stroke-w": [{ stroke: [U, rv, S0, w0] }],
				stroke: [{ stroke: ["none", ...N()] }],
				"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
			},
			conflictingClassGroups: {
				"container-named": ["container-type"],
				overflow: ["overflow-x", "overflow-y"],
				overscroll: ["overscroll-x", "overscroll-y"],
				inset: [
					"inset-x",
					"inset-y",
					"inset-bs",
					"inset-be",
					"start",
					"end",
					"top",
					"right",
					"bottom",
					"left",
				],
				"inset-x": ["start", "end", "right", "left"],
				"inset-y": ["inset-bs", "inset-be", "top", "bottom"],
				flex: ["basis", "grow", "shrink"],
				gap: ["gap-x", "gap-y"],
				"place-content": ["align-content", "justify-content"],
				"place-items": ["align-items", "justify-items"],
				"place-self": ["align-self", "justify-self"],
				p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
				px: ["ps", "pe", "pr", "pl"],
				py: ["pbs", "pbe", "pt", "pb"],
				m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
				mx: ["ms", "me", "mr", "ml"],
				my: ["mbs", "mbe", "mt", "mb"],
				size: ["w", "h"],
				"font-size": ["leading"],
				"fvn-normal": [
					"fvn-ordinal",
					"fvn-slashed-zero",
					"fvn-figure",
					"fvn-spacing",
					"fvn-fraction",
				],
				"fvn-ordinal": ["fvn-normal"],
				"fvn-slashed-zero": ["fvn-normal"],
				"fvn-figure": ["fvn-normal"],
				"fvn-spacing": ["fvn-normal"],
				"fvn-fraction": ["fvn-normal"],
				"line-clamp": ["display", "overflow"],
				truncate: [
					"text-overflow",
					"overflow",
					"overflow-x",
					"overflow-y",
					"whitespace",
				],
				sr: "not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace".split(
					".",
				),
				"not-sr": ["sr"],
				rounded: [
					"rounded-s",
					"rounded-e",
					"rounded-t",
					"rounded-r",
					"rounded-b",
					"rounded-l",
					"rounded-ss",
					"rounded-se",
					"rounded-ee",
					"rounded-es",
					"rounded-tl",
					"rounded-tr",
					"rounded-br",
					"rounded-bl",
				],
				"rounded-s": ["rounded-ss", "rounded-es"],
				"rounded-e": ["rounded-se", "rounded-ee"],
				"rounded-t": ["rounded-tl", "rounded-tr"],
				"rounded-r": ["rounded-tr", "rounded-br"],
				"rounded-b": ["rounded-br", "rounded-bl"],
				"rounded-l": ["rounded-tl", "rounded-bl"],
				"border-spacing": ["border-spacing-x", "border-spacing-y"],
				"border-w": [
					"border-w-x",
					"border-w-y",
					"border-w-s",
					"border-w-e",
					"border-w-bs",
					"border-w-be",
					"border-w-t",
					"border-w-r",
					"border-w-b",
					"border-w-l",
				],
				"border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
				"border-w-y": [
					"border-w-bs",
					"border-w-be",
					"border-w-t",
					"border-w-b",
				],
				"border-color": [
					"border-color-x",
					"border-color-y",
					"border-color-s",
					"border-color-e",
					"border-color-bs",
					"border-color-be",
					"border-color-t",
					"border-color-r",
					"border-color-b",
					"border-color-l",
				],
				"border-color-x": [
					"border-color-s",
					"border-color-e",
					"border-color-r",
					"border-color-l",
				],
				"border-color-y": [
					"border-color-bs",
					"border-color-be",
					"border-color-t",
					"border-color-b",
				],
				"mask-image-x-from-pos": [
					"mask-image-r-from-pos",
					"mask-image-l-from-pos",
				],
				"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
				"mask-image-x-from-color": [
					"mask-image-r-from-color",
					"mask-image-l-from-color",
				],
				"mask-image-x-to-color": [
					"mask-image-r-to-color",
					"mask-image-l-to-color",
				],
				"mask-image-y-from-pos": [
					"mask-image-t-from-pos",
					"mask-image-b-from-pos",
				],
				"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
				"mask-image-y-from-color": [
					"mask-image-t-from-color",
					"mask-image-b-from-color",
				],
				"mask-image-y-to-color": [
					"mask-image-t-to-color",
					"mask-image-b-to-color",
				],
				translate: ["translate-x", "translate-y", "translate-none"],
				"translate-none": [
					"translate",
					"translate-x",
					"translate-y",
					"translate-z",
					"translate-3d",
				],
				"translate-x": ["translate-none"],
				"translate-y": ["translate-none"],
				"translate-z": ["translate-none"],
				"translate-3d": ["translate-none"],
				"scroll-m": [
					"scroll-mx",
					"scroll-my",
					"scroll-ms",
					"scroll-me",
					"scroll-mbs",
					"scroll-mbe",
					"scroll-mt",
					"scroll-mr",
					"scroll-mb",
					"scroll-ml",
				],
				"scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
				"scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
				"scroll-p": [
					"scroll-px",
					"scroll-py",
					"scroll-ps",
					"scroll-pe",
					"scroll-pbs",
					"scroll-pbe",
					"scroll-pt",
					"scroll-pr",
					"scroll-pb",
					"scroll-pl",
				],
				"scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
				"scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
				contain: [
					"contain-size",
					"contain-layout",
					"contain-paint",
					"contain-style",
				],
				"contain-size": ["contain"],
				"contain-layout": ["contain"],
				"contain-paint": ["contain"],
				"contain-style": ["contain"],
				touch: ["touch-x", "touch-y", "touch-pz"],
				"touch-x": ["touch"],
				"touch-y": ["touch"],
				"touch-pz": ["touch"],
			},
			conflictingClassGroupModifiers: { "font-size": ["leading"] },
			postfixLookupClassGroups: ["container-type"],
			orderSensitiveModifiers: [
				"*",
				"**",
				"after",
				"backdrop",
				"before",
				"details-content",
				"file",
				"first-letter",
				"first-line",
				"marker",
				"placeholder",
				"selection",
			],
		};
	});
function Cv(...e) {
	return Sv(v_(e));
}
var wv = x_(
	"group/badge focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:ring-[3px] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3!",
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
				secondary:
					"bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
				destructive:
					"bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
				outline:
					"border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
				ghost:
					"hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
				link: "text-primary underline-offset-4 hover:underline",
			},
		},
		defaultVariants: { variant: "default" },
	},
);
function Tv({ className: e, variant: t = "default", render: n, ...r }) {
	var i = {
		defaultTagName: "span",
		props: Sg({ className: Cv(wv({ variant: t }), e) }, r),
		render: n,
		state: { slot: "badge", variant: t },
	};
	return m_(i.defaultTagName ?? "div", i, i);
}
function Ev() {
	return V.jsxs("div", {
		className: "fixed bottom-4 left-4 z-50 flex items-center gap-2",
		children: [
			V.jsx(_m, {
				to: "/terms",
				className:
					"border-border bg-background/80 text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors",
				children: "Terms of Service",
			}),
			V.jsx(_m, {
				to: "/privacy",
				className:
					"border-border bg-background/80 text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors",
				children: "Privacy Policy",
			}),
			V.jsxs("button", {
				type: "button",
				disabled: !0,
				className:
					"border-border bg-background/80 text-muted-foreground inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium opacity-60 backdrop-blur-sm",
				children: [
					"MCP",
					V.jsx(Tv, {
						variant: "secondary",
						className: "px-1.5 py-0 text-[10px]",
						children: "Soon",
					}),
				],
			}),
		],
	});
}
var ey = (e, t, n, r, i, a, o, s) => {
		const c = document.documentElement,
			l = ["light", "dark"];
		function u(t) {
			(Array.isArray(e) ? e : [e]).forEach((e) => {
				const n = e === "class",
					r = n && a ? i.map((e) => a[e] || e) : i;
				n
					? (c.classList.remove(...r), c.classList.add(a && a[t] ? a[t] : t))
					: c.setAttribute(e, t);
			}),
				((e) => {
					s && l.includes(e) && (c.style.colorScheme = e);
				})(t);
		}
		function d() {
			return window.matchMedia("(prefers-color-scheme: dark)").matches
				? "dark"
				: "light";
		}
		if (r) u(r);
		else
			try {
				const e = localStorage.getItem(t) || n;
				u(o && e === "system" ? d() : e);
			} catch {}
	},
	ty = ["light", "dark"],
	ny = "(prefers-color-scheme: dark)",
	ry = typeof window > "u",
	iy = B.createContext(void 0),
	ay = { setTheme: (e) => {}, themes: [] },
	oy = () => B.useContext(iy) ?? ay,
	sy = (e) =>
		B.useContext(iy)
			? B.createElement(B.Fragment, null, e.children)
			: B.createElement(ly, { ...e }),
	cy = ["light", "dark"],
	ly = ({
		forcedTheme: e,
		disableTransitionOnChange: t = !1,
		enableSystem: n = !0,
		enableColorScheme: r = !0,
		storageKey: i = "theme",
		themes: a = cy,
		defaultTheme: o = n ? "system" : "light",
		attribute: s = "data-theme",
		value: c,
		children: l,
		nonce: u,
		scriptProps: d,
	}) => {
		const [f, p] = B.useState(() => dy(i, o)),
			[m, h] = B.useState(() => (f === "system" ? J() : f)),
			g = c ? Object.values(c) : a,
			_ = B.useCallback(
				(e) => {
					let i = e;
					if (!i) return;
					e === "system" && n && (i = J());
					const a = c ? c[i] : i,
						l = t ? q(u) : null,
						d = document.documentElement,
						f = (e) => {
							e === "class"
								? (d.classList.remove(...g), a && d.classList.add(a))
								: e.startsWith("data-") &&
									(a ? d.setAttribute(e, a) : d.removeAttribute(e));
						};
					if ((Array.isArray(s) ? s.forEach(f) : f(s), r)) {
						const e = ty.includes(o) ? o : null,
							t = ty.includes(i) ? i : e;
						d.style.colorScheme = t;
					}
					l?.();
				},
				[u],
			),
			v = B.useCallback(
				(e) => {
					const t = typeof e == "function" ? e(f) : e;
					p(t);
					try {
						localStorage.setItem(i, t);
					} catch {}
				},
				[f],
			),
			y = B.useCallback(
				(t) => {
					const r = J(t);
					h(r), f === "system" && n && !e && _("system");
				},
				[f, e],
			);
		B.useEffect(() => {
			const e = window.matchMedia(ny);
			return (e.addListener(y), y(e), () => e.removeListener(y));
		}, [y]),
			B.useEffect(() => {
				const e = (e) => {
					e.key === i && (e.newValue ? p(e.newValue) : v(o));
				};
				return (
					window.addEventListener("storage", e),
					() => window.removeEventListener("storage", e)
				);
			}, [v]),
			B.useEffect(() => {
				_(e ?? f);
			}, [e, f]);
		const b = B.useMemo(
			() => ({
				theme: f,
				setTheme: v,
				forcedTheme: e,
				resolvedTheme: f === "system" ? m : f,
				themes: n ? [...a, "system"] : a,
				systemTheme: n ? m : void 0,
			}),
			[f, v, e, m, n, a],
		);
		return B.createElement(
			iy.Provider,
			{ value: b },
			B.createElement(uy, {
				forcedTheme: e,
				storageKey: i,
				attribute: s,
				enableSystem: n,
				enableColorScheme: r,
				defaultTheme: o,
				value: c,
				themes: a,
				nonce: u,
				scriptProps: d,
			}),
			l,
		);
	},
	uy = B.memo(
		({
			forcedTheme: e,
			storageKey: t,
			attribute: n,
			enableSystem: r,
			enableColorScheme: i,
			defaultTheme: a,
			value: o,
			themes: s,
			nonce: c,
			scriptProps: l,
		}) => {
			const u = JSON.stringify([n, t, a, e, s, o, r, i]).slice(1, -1);
			return B.createElement("script", {
				...l,
				suppressHydrationWarning: !0,
				nonce: typeof window > "u" ? c : "",
				dangerouslySetInnerHTML: { __html: `(${ey.toString()})(${u})` },
			});
		},
	),
	dy = (e, t) => {
		if (ry) return;
		let n;
		try {
			n = localStorage.getItem(e) || void 0;
		} catch {}
		return n || t;
	},
	q = (e) => {
		const t = document.createElement("style");
		return (
			e && t.setAttribute("nonce", e),
			t.appendChild(
				document.createTextNode(
					"*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}",
				),
			),
			document.head.appendChild(t),
			() => {
				window.getComputedStyle(document.body),
					setTimeout(() => {
						document.head.removeChild(t);
					}, 1);
			}
		);
	},
	J = (e) => ((e ||= window.matchMedia(ny)).matches ? "dark" : "light"),
	Y = t(m(), 1),
	X = (e) => {
		switch (e) {
			case "success":
				return py;
			case "info":
				return hy;
			case "warning":
				return my;
			case "error":
				return gy;
			default:
				return null;
		}
	},
	Z = Array(12).fill(0),
	fy = ({ visible: e, className: t }) =>
		B.createElement(
			"div",
			{
				className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
				"data-visible": e,
			},
			B.createElement(
				"div",
				{ className: "sonner-spinner" },
				Z.map((e, t) =>
					B.createElement("div", {
						className: "sonner-loading-bar",
						key: `spinner-bar-${t}`,
					}),
				),
			),
		),
	py = B.createElement(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 20 20",
			fill: "currentColor",
			height: "20",
			width: "20",
			"aria-hidden": "true",
		},
		B.createElement("path", {
			fillRule: "evenodd",
			d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
			clipRule: "evenodd",
		}),
	),
	my = B.createElement(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 24 24",
			fill: "currentColor",
			height: "20",
			width: "20",
			"aria-hidden": "true",
		},
		B.createElement("path", {
			fillRule: "evenodd",
			d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
			clipRule: "evenodd",
		}),
	),
	hy = B.createElement(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 20 20",
			fill: "currentColor",
			height: "20",
			width: "20",
			"aria-hidden": "true",
		},
		B.createElement("path", {
			fillRule: "evenodd",
			d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
			clipRule: "evenodd",
		}),
	),
	gy = B.createElement(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 20 20",
			fill: "currentColor",
			height: "20",
			width: "20",
			"aria-hidden": "true",
		},
		B.createElement("path", {
			fillRule: "evenodd",
			d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
			clipRule: "evenodd",
		}),
	),
	_y = B.createElement(
		"svg",
		{
			xmlns: "http://www.w3.org/2000/svg",
			width: "12",
			height: "12",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": "true",
		},
		B.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
		B.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
	),
	vy = () => {
		const [e, t] = B.useState(document.hidden);
		return (
			B.useEffect(() => {
				const e = () => {
					t(document.hidden);
				};
				return (
					document.addEventListener("visibilitychange", e),
					() => document.removeEventListener("visibilitychange", e)
				);
			}, []),
			e
		);
	},
	yy = 1,
	by = 100,
	xy = (e) => (typeof e?.id == "number" || e?.id?.length > 0 ? e.id : yy++),
	Sy = new (class {
		constructor() {
			(this.subscribe = (e) => (
				this.subscribers.push(e),
				this.getActiveToasts().forEach((t) => e(t)),
				() => {
					const t = this.subscribers.indexOf(e);
					this.subscribers.splice(t, 1);
				}
			)),
				(this.publish = (e) => {
					this.subscribers.forEach((t) => t(e));
				}),
				(this.addToast = (e) => {
					this.publish(e),
						(this.toasts = [...this.toasts, e]),
						this.trimHistory();
				}),
				(this.trimHistory = () => {
					let e = this.toasts.length - by;
					e <= 0 ||
						(this.toasts = this.toasts.filter((t) =>
							e > 0 && this.dismissedToasts.has(t.id)
								? (this.dismissedToasts.delete(t.id), e--, !1)
								: !0,
						));
				}),
				(this.create = (e) => {
					const { message: t, ...n } = e,
						r = xy(e),
						i = this.pendingDismissals.get(r);
					i !== void 0 &&
						(cancelAnimationFrame(i),
						this.pendingDismissals.delete(r),
						this.dismissedToasts.delete(r));
					const a = this.dismissedToasts.has(r),
						o = e.dismissible === void 0 || e.dismissible;
					return (
						a &&
							(this.dismissedToasts.delete(r),
							(this.toasts = this.toasts.filter((e) => e.id !== r))),
						!a && this.toasts.find((e) => e.id === r)
							? (this.toasts = this.toasts.map((n) =>
									n.id === r
										? (this.publish({ ...n, ...e, id: r, title: t }),
											{ ...n, ...e, id: r, dismissible: o, title: t })
										: n,
								))
							: this.addToast({ title: t, ...n, dismissible: o, id: r }),
						r
					);
				}),
				(this.dismiss = (e) => {
					if (e == null)
						return (
							this.getActiveToasts().forEach((e) => {
								this.dismissedToasts.add(e.id),
									this.subscribers.forEach((t) => t({ id: e.id, dismiss: !0 }));
							}),
							e
						);
					this.dismissedToasts.add(e);
					const t = this.pendingDismissals.get(e);
					return (
						t !== void 0 && cancelAnimationFrame(t),
						this.pendingDismissals.set(
							e,
							requestAnimationFrame(() => {
								this.pendingDismissals.delete(e),
									this.subscribers.forEach((t) => t({ id: e, dismiss: !0 }));
							}),
						),
						e
					);
				}),
				(this.message = (e, t) =>
					this.create({ ...t, message: e, type: void 0 })),
				(this.error = (e, t) =>
					this.create({ ...t, message: e, type: "error" })),
				(this.success = (e, t) =>
					this.create({ ...t, type: "success", message: e })),
				(this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
				(this.warning = (e, t) =>
					this.create({ ...t, type: "warning", message: e })),
				(this.loading = (e, t) =>
					this.create({ ...t, type: "loading", message: e })),
				(this.promise = (e, t) => {
					if (!t) return;
					let n;
					t.loading !== void 0 &&
						(n = this.create({
							...t,
							promise: e,
							type: "loading",
							message: t.loading,
							description:
								typeof t.description == "function" ? void 0 : t.description,
						}));
					let r = Promise.resolve(e instanceof Function ? e() : e),
						i = n !== void 0,
						a,
						o = r
							.then(async (e) => {
								if (((a = ["resolve", e]), B.isValidElement(e)))
									(i = !1), this.create({ id: n, type: "default", message: e });
								else if (wy(e) && !e.ok) {
									i = !1;
									const r =
											typeof t.error == "function"
												? await t.error(`HTTP error! status: ${e.status}`)
												: t.error,
										a =
											typeof t.description == "function"
												? await t.description(`HTTP error! status: ${e.status}`)
												: t.description,
										o =
											typeof r == "object" && !B.isValidElement(r)
												? r
												: { message: r };
									this.create({ id: n, type: "error", description: a, ...o });
								} else if (e instanceof Error) {
									i = !1;
									const r =
											typeof t.error == "function" ? await t.error(e) : t.error,
										a =
											typeof t.description == "function"
												? await t.description(e)
												: t.description,
										o =
											typeof r == "object" && !B.isValidElement(r)
												? r
												: { message: r };
									this.create({ id: n, type: "error", description: a, ...o });
								} else if (t.success !== void 0) {
									i = !1;
									const r =
											typeof t.success == "function"
												? await t.success(e)
												: t.success,
										a =
											typeof t.description == "function"
												? await t.description(e)
												: t.description,
										o =
											typeof r == "object" && !B.isValidElement(r)
												? r
												: { message: r };
									this.create({ id: n, type: "success", description: a, ...o });
								}
							})
							.catch(async (e) => {
								if (((a = ["reject", e]), t.error !== void 0)) {
									i = !1;
									const r =
											typeof t.error == "function" ? await t.error(e) : t.error,
										a =
											typeof t.description == "function"
												? await t.description(e)
												: t.description,
										o =
											typeof r == "object" && !B.isValidElement(r)
												? r
												: { message: r };
									this.create({ id: n, type: "error", description: a, ...o });
								}
							})
							.finally(() => {
								i && (this.dismiss(n), (n = void 0)),
									t.finally == null || t.finally.call(t);
							}),
						s = () =>
							new Promise((e, t) =>
								o.then(() => (a[0] === "reject" ? t(a[1]) : e(a[1]))).catch(t),
							);
					return typeof n != "string" && typeof n != "number"
						? { unwrap: s }
						: Object.assign(n, { unwrap: s });
				}),
				(this.custom = (e, t) => {
					const n = xy(t);
					return (this.create({ ...t, jsx: e(n), id: n, type: void 0 }), n);
				}),
				(this.getActiveToasts = () =>
					this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
				(this.subscribers = []),
				(this.toasts = []),
				(this.dismissedToasts = new Set()),
				(this.pendingDismissals = new Map());
		}
	})(),
	Cy = (e, t) => Sy.message(e, t),
	wy = (e) =>
		e &&
		typeof e == "object" &&
		"ok" in e &&
		typeof e.ok == "boolean" &&
		"status" in e &&
		typeof e.status == "number";
Object.assign(
	Cy,
	{
		success: Sy.success,
		info: Sy.info,
		warning: Sy.warning,
		error: Sy.error,
		custom: Sy.custom,
		message: Sy.message,
		promise: Sy.promise,
		dismiss: Sy.dismiss,
		loading: Sy.loading,
	},
	{ getHistory: () => Sy.toasts, getToasts: () => Sy.getActiveToasts() },
),
	((e) => {
		if (typeof document > "u") return;
		const t = document.head || document.getElementsByTagName("head")[0],
			n = document.createElement("style");
		(n.type = "text/css"),
			t.appendChild(n),
			n.styleSheet
				? (n.styleSheet.cssText = e)
				: n.appendChild(document.createTextNode(e));
	})(
		`[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`,
	);
function Ty(e) {
	return e.label !== void 0;
}
var Ey = 3,
	e2 = "24px",
	t2 = "16px",
	n2 = 4e3,
	r2 = 356,
	i2 = 14,
	a2 = 45,
	o2 = 200;
function s2(...e) {
	return e.filter(Boolean).join(" ");
}
var c2 = (e) => {
	const {
			invert: t,
			toast: n,
			unstyled: r,
			interacting: i,
			setHeights: a,
			visibleToasts: o,
			heights: s,
			index: c,
			toasts: l,
			expanded: u,
			removeToast: d,
			defaultRichColors: f,
			closeButton: p,
			style: m,
			cancelButtonStyle: h,
			actionButtonStyle: g,
			className: _ = "",
			descriptionClassName: v = "",
			duration: y,
			position: b,
			gap: x,
			expandByDefault: S,
			classNames: C,
			icons: w,
			closeButtonAriaLabel: T = "Close toast",
		} = e,
		[E, ee] = B.useState(null),
		[D, O] = B.useState(null),
		[k, te] = B.useState(!1),
		[A, j] = B.useState(!1),
		[M, ne] = B.useState(!1),
		[N, re] = B.useState(!1),
		[ie, ae] = B.useState(!1),
		[oe, se] = B.useState(0),
		[ce, le] = B.useState(0),
		ue = B.useRef(n.duration || y || n2),
		de = B.useRef(null),
		fe = B.useRef(null),
		pe = c === 0,
		me = c + 1 <= o,
		P = n.type,
		F = P ?? "default",
		he = n.dismissible !== !1,
		ge = n.className || "",
		_e = n.descriptionClassName || "",
		ve = B.useMemo(
			() => s.findIndex((e) => e.toastId === n.id) || 0,
			[s, n.id],
		),
		ye = B.useMemo(() => n.closeButton ?? p, [n.closeButton, p]),
		I = B.useMemo(() => n.duration || y || n2, [n.duration, y]),
		be = B.useRef(0),
		xe = B.useRef(0),
		Se = B.useRef(0),
		Ce = B.useRef(null),
		[we, Te] = b.split("-"),
		Ee = B.useMemo(
			() => s.reduce((e, t, n) => (n >= ve ? e : e + t.height), 0),
			[s, ve],
		),
		et = vy(),
		tt = B.useMemo(
			() =>
				e.swipeDirections ??
				((e) => {
					const [t, n] = e.split("-"),
						r = [];
					return (t && r.push(t), n && r.push(n), r);
				})(b),
			[e.swipeDirections, b],
		),
		nt = n.invert || t,
		rt = P === "loading";
	(xe.current = B.useMemo(() => ve * x + Ee, [ve, Ee])),
		B.useEffect(() => {
			ue.current = I;
		}, [I]),
		B.useEffect(() => {
			te(!0);
		}, []),
		B.useEffect(() => {
			const e = fe.current;
			if (e) {
				const t = e.getBoundingClientRect().height;
				return (
					le(t),
					a((e) => [{ toastId: n.id, height: t, position: n.position }, ...e]),
					() => a((e) => e.filter((e) => e.toastId !== n.id))
				);
			}
		}, [a, n.id]),
		B.useLayoutEffect(() => {
			if (!k) return;
			const e = fe.current,
				t = e.style.height;
			e.style.height = "auto";
			const r = e.getBoundingClientRect().height;
			(e.style.height = t),
				le(r),
				a((e) =>
					e.find((e) => e.toastId === n.id)
						? e.map((e) => (e.toastId === n.id ? { ...e, height: r } : e))
						: [{ toastId: n.id, height: r, position: n.position }, ...e],
				);
		}, [k, n.title, n.description, a, n.id, n.jsx, n.action, n.cancel]);
	const it = B.useCallback(() => {
		j(!0),
			se(xe.current),
			a((e) => e.filter((e) => e.toastId !== n.id)),
			setTimeout(() => {
				d(n);
			}, o2);
	}, [n, d, a, xe]);
	B.useEffect(() => {
		if (
			(n.promise && P === "loading") ||
			n.duration === 1 / 0 ||
			n.type === "loading"
		)
			return;
		let e;
		return (
			u || i || et
				? (() => {
						if (Se.current < be.current) {
							const e = new Date().getTime() - be.current;
							ue.current -= e;
						}
						Se.current = new Date().getTime();
					})()
				: ue.current !== 1 / 0 &&
					((be.current = new Date().getTime()),
					(e = setTimeout(() => {
						n.onAutoClose == null || n.onAutoClose.call(n, n), it();
					}, ue.current))),
			() => clearTimeout(e)
		);
	}, [u, i, n, P, et, it]),
		B.useEffect(() => {
			n.delete && (it(), n.onDismiss == null || n.onDismiss.call(n, n));
		}, [it, n.delete]);
	function at() {
		return w?.loading
			? B.createElement(
					"div",
					{
						className: s2(C?.loader, n?.classNames?.loader, "sonner-loader"),
						"data-visible": P === "loading",
					},
					w.loading,
				)
			: B.createElement(fy, {
					className: s2(C?.loader, n?.classNames?.loader),
					visible: P === "loading",
				});
	}
	const ot = n.icon || w?.[P] || X(P);
	return B.createElement(
		"li",
		{
			tabIndex: 0,
			ref: fe,
			className: s2(
				_,
				ge,
				C?.toast,
				n?.classNames?.toast,
				C?.[F],
				n?.classNames?.[F],
			),
			"data-sonner-toast": "",
			"data-rich-colors": n.richColors ?? f,
			"data-styled": !(n.jsx || n.unstyled || r),
			"data-mounted": k,
			"data-promise": !!n.promise,
			"data-swiped": ie,
			"data-removed": A,
			"data-visible": me,
			"data-y-position": we,
			"data-x-position": Te,
			"data-index": c,
			"data-front": pe,
			"data-swiping": M,
			"data-dismissible": he,
			"data-type": P,
			"data-invert": nt,
			"data-swipe-out": N,
			"data-swipe-direction": D,
			"data-expanded": !!(u || (S && k)),
			"data-testid": n.testId,
			style: {
				"--index": c,
				"--toasts-before": c,
				"--z-index": l.length - c,
				"--offset": `${A ? oe : xe.current}px`,
				"--initial-height": S ? "auto" : `${ce}px`,
				...m,
				...n.style,
			},
			onDragEnd: () => {
				ne(!1), ee(null), (Ce.current = null);
			},
			onPointerDown: (e) => {
				e.button !== 2 &&
					!rt &&
					he &&
					((de.current = new Date()),
					se(xe.current),
					e.target.setPointerCapture(e.pointerId),
					e.target.tagName !== "BUTTON" &&
						(ne(!0), (Ce.current = { x: e.clientX, y: e.clientY })));
			},
			onPointerUp: () => {
				if (N || !he) return;
				Ce.current = null;
				const e = Number(
						fe.current?.style
							.getPropertyValue("--swipe-amount-x")
							.replace("px", "") || 0,
					),
					t = Number(
						fe.current?.style
							.getPropertyValue("--swipe-amount-y")
							.replace("px", "") || 0,
					),
					r = new Date().getTime() - de.current?.getTime(),
					i = E === "x" ? e : t,
					a = Math.abs(i) / r;
				if (
					(E === "x"
						? tt.includes(e > 0 ? "right" : "left")
						: tt.includes(t > 0 ? "bottom" : "top")) &&
					(Math.abs(i) >= a2 || a > 0.11)
				)
					se(xe.current),
						n.onDismiss == null || n.onDismiss.call(n, n),
						O(E === "x" ? (e > 0 ? "right" : "left") : t > 0 ? "down" : "up"),
						it(),
						re(!0);
				else {
					var o, s;
					(o = fe.current) == null ||
						o.style.setProperty("--swipe-amount-x", "0px"),
						(s = fe.current) == null ||
							s.style.setProperty("--swipe-amount-y", "0px"),
						ae(!1),
						ne(!1),
						ee(null);
				}
			},
			onPointerMove: (e) => {
				var t, n;
				if (!Ce.current || !he || window.getSelection()?.toString().length > 0)
					return;
				const r = e.clientY - Ce.current.y,
					i = e.clientX - Ce.current.x;
				!E &&
					(Math.abs(i) > 1 || Math.abs(r) > 1) &&
					ee(Math.abs(i) > Math.abs(r) ? "x" : "y");
				const a = { x: 0, y: 0 },
					o = (e) => 1 / (1.5 + Math.abs(e) / 20);
				if (E === "y") {
					if (tt.includes("top") || tt.includes("bottom")) {
						if (
							(tt.includes("top") && r < 0) ||
							(tt.includes("bottom") && r > 0)
						)
							a.y = r;
						else {
							const e = r * o(r);
							a.y = Math.abs(e) < Math.abs(r) ? e : r;
						}
					}
				} else if (E === "x" && (tt.includes("left") || tt.includes("right"))) {
					if ((tt.includes("left") && i < 0) || (tt.includes("right") && i > 0))
						a.x = i;
					else {
						const e = i * o(i);
						a.x = Math.abs(e) < Math.abs(i) ? e : i;
					}
				}
				(Math.abs(a.x) > 0 || Math.abs(a.y) > 0) && ae(!0),
					(t = fe.current) == null ||
						t.style.setProperty("--swipe-amount-x", `${a.x}px`),
					(n = fe.current) == null ||
						n.style.setProperty("--swipe-amount-y", `${a.y}px`);
			},
		},
		ye && !n.jsx && P !== "loading"
			? B.createElement(
					"button",
					{
						"aria-label": T,
						"data-disabled": rt,
						"data-close-button": !0,
						onClick:
							rt || !he
								? () => {}
								: () => {
										it(), n.onDismiss == null || n.onDismiss.call(n, n);
									},
						className: s2(C?.closeButton, n?.classNames?.closeButton),
					},
					w?.close ?? _y,
				)
			: null,
		(P || n.icon || n.promise) && n.icon !== null && (w?.[P] !== null || n.icon)
			? B.createElement(
					"div",
					{ "data-icon": "", className: s2(C?.icon, n?.classNames?.icon) },
					P === "loading" ? n.icon || at() : n.promise ? at() : null,
					P === "loading" ? null : ot,
				)
			: null,
		B.createElement(
			"div",
			{ "data-content": "", className: s2(C?.content, n?.classNames?.content) },
			B.createElement(
				"div",
				{ "data-title": "", className: s2(C?.title, n?.classNames?.title) },
				n.jsx ? n.jsx : typeof n.title == "function" ? n.title() : n.title,
			),
			n.description
				? B.createElement(
						"div",
						{
							"data-description": "",
							className: s2(v, _e, C?.description, n?.classNames?.description),
						},
						typeof n.description == "function"
							? n.description()
							: n.description,
					)
				: null,
		),
		B.isValidElement(n.cancel)
			? n.cancel
			: n.cancel && Ty(n.cancel)
				? B.createElement(
						"button",
						{
							"data-button": !0,
							"data-cancel": !0,
							style: n.cancelButtonStyle || h,
							onClick: (e) => {
								Ty(n.cancel) &&
									he &&
									(n.cancel.onClick == null ||
										n.cancel.onClick.call(n.cancel, e),
									it());
							},
							className: s2(C?.cancelButton, n?.classNames?.cancelButton),
						},
						n.cancel.label,
					)
				: null,
		B.isValidElement(n.action)
			? n.action
			: n.action && Ty(n.action)
				? B.createElement(
						"button",
						{
							"data-button": !0,
							"data-action": !0,
							style: n.actionButtonStyle || g,
							onClick: (e) => {
								Ty(n.action) &&
									(n.action.onClick == null ||
										n.action.onClick.call(n.action, e),
									e.defaultPrevented || it());
							},
							className: s2(C?.actionButton, n?.classNames?.actionButton),
						},
						n.action.label,
					)
				: null,
	);
};
function l2() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	const e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e
		? window.getComputedStyle(document.documentElement).direction
		: e;
}
var u2 = B.forwardRef((e, t) => {
		const {
				id: n,
				invert: r,
				position: i = "bottom-right",
				hotkey: a = ["altKey", "KeyT"],
				expand: o,
				closeButton: s,
				className: c,
				offset: l,
				mobileOffset: u,
				theme: d = "light",
				richColors: f,
				duration: p,
				style: m,
				visibleToasts: h = Ey,
				toastOptions: g,
				dir: _ = l2(),
				gap: v = i2,
				icons: y,
				customAriaLabel: b,
				containerAriaLabel: x = "Notifications",
			} = e,
			[S, C] = B.useState([]),
			w = B.useMemo(
				() =>
					n
						? S.filter((e) => e.toasterId === n)
						: S.filter((e) => !e.toasterId),
				[S, n],
			),
			T = B.useMemo(
				() =>
					Array.from(
						new Set(
							[i].concat(w.filter((e) => e.position).map((e) => e.position)),
						),
					),
				[w, i],
			),
			[E, ee] = B.useState([]),
			[D, O] = B.useState(!1),
			[k, te] = B.useState(!1),
			[A, j] = B.useState(
				d === "system"
					? typeof window < "u" &&
						window.matchMedia &&
						window.matchMedia("(prefers-color-scheme: dark)").matches
						? "dark"
						: "light"
					: d,
			),
			M = B.useRef(null),
			ne = a.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
			N = B.useRef(null),
			re = B.useRef(!1),
			ie = B.useCallback((e) => {
				C(
					(t) => (
						t.find((t) => t.id === e.id)?.delete || Sy.dismiss(e.id),
						t.filter(({ id: t }) => t !== e.id)
					),
				);
			}, []);
		return (
			B.useEffect(
				() =>
					Sy.subscribe((e) => {
						e.dismiss
							? requestAnimationFrame(() => {
									C((t) =>
										t.map((t) => (t.id === e.id ? { ...t, delete: !0 } : t)),
									);
								})
							: setTimeout(() => {
									Y.flushSync(() => {
										C((t) => {
											const n = t.findIndex((t) => t.id === e.id);
											return n === -1
												? [e, ...t]
												: [
														...t.slice(0, n),
														{ ...t[n], ...e },
														...t.slice(n + 1),
													];
										});
									});
								});
					}),
				[],
			),
			B.useEffect(() => {
				if (d !== "system") {
					j(d);
					return;
				}
				if (
					(d === "system" &&
						(window.matchMedia &&
						window.matchMedia("(prefers-color-scheme: dark)").matches
							? j("dark")
							: j("light")),
					typeof window > "u")
				)
					return;
				const e = window.matchMedia("(prefers-color-scheme: dark)");
				try {
					e.addEventListener("change", ({ matches: e }) => {
						j(e ? "dark" : "light");
					});
				} catch {
					e.addListener(({ matches: e }) => {
						try {
							j(e ? "dark" : "light");
						} catch (e) {
							console.error(e);
						}
					});
				}
			}, [d]),
			B.useEffect(() => {
				S.length <= 1 && O(!1);
			}, [S]),
			B.useEffect(() => {
				const e = (e) => {
					if (a.length > 0 && a.every((t) => e[t] || e.code === t)) {
						var t;
						O(!0), (t = M.current) == null || t.focus();
					}
					e.code === "Escape" &&
						(document.activeElement === M.current ||
							M.current?.contains(document.activeElement)) &&
						O(!1);
				};
				return (
					document.addEventListener("keydown", e),
					() => document.removeEventListener("keydown", e)
				);
			}, [a]),
			B.useEffect(() => {
				if (M.current)
					return () => {
						N.current &&
							(N.current.focus({ preventScroll: !0 }),
							(N.current = null),
							(re.current = !1));
					};
			}, [M.current]),
			B.createElement(
				"section",
				{
					ref: t,
					"aria-label": b ?? `${x} ${ne}`,
					tabIndex: -1,
					"aria-live": "polite",
					"aria-relevant": "additions text",
					"aria-atomic": "false",
					suppressHydrationWarning: !0,
					"data-react-aria-top-layer": !0,
				},
				T.map((t, n) => {
					const [i, a] = t.split("-");
					return w.length
						? B.createElement(
								"ol",
								{
									key: t,
									dir: _ === "auto" ? l2() : _,
									tabIndex: -1,
									ref: M,
									className: c,
									"data-sonner-toaster": !0,
									"data-sonner-theme": A,
									"data-y-position": i,
									"data-x-position": a,
									style: {
										"--front-toast-height": `${E[0]?.height || 0}px`,
										"--width": `${r2}px`,
										"--gap": `${v}px`,
										...m,
										...((e, t) => {
											const n = {};
											return (
												[e, t].forEach((e, t) => {
													const r = t === 1,
														i = r ? "--mobile-offset" : "--offset",
														a = r ? t2 : e2;
													function o(e) {
														["top", "right", "bottom", "left"].forEach((t) => {
															n[`${i}-${t}`] =
																typeof e == "number" ? `${e}px` : e;
														});
													}
													typeof e == "number" || typeof e == "string"
														? o(e)
														: typeof e == "object"
															? ["top", "right", "bottom", "left"].forEach(
																	(t) => {
																		e[t] === void 0
																			? (n[`${i}-${t}`] = a)
																			: (n[`${i}-${t}`] =
																					typeof e[t] == "number"
																						? `${e[t]}px`
																						: e[t]);
																	},
																)
															: o(a);
												}),
												n
											);
										})(l, u),
									},
									onBlur: (e) => {
										re.current &&
											!e.currentTarget.contains(e.relatedTarget) &&
											((re.current = !1),
											(N.current &&=
												(N.current.focus({ preventScroll: !0 }), null)));
									},
									onFocus: (e) => {
										(e.target instanceof HTMLElement &&
											e.target.dataset.dismissible === "false") ||
											re.current ||
											((re.current = !0), (N.current = e.relatedTarget));
									},
									onMouseEnter: () => O(!0),
									onMouseMove: () => O(!0),
									onMouseLeave: () => {
										k || O(!1);
									},
									onDragEnd: () => O(!1),
									onPointerDown: (e) => {
										(e.target instanceof HTMLElement &&
											e.target.dataset.dismissible === "false") ||
											te(!0);
									},
									onPointerUp: () => te(!1),
								},
								w
									.filter((e) => (!e.position && n === 0) || e.position === t)
									.map((n, i) =>
										B.createElement(c2, {
											key: n.id,
											icons: y,
											index: i,
											toast: n,
											defaultRichColors: f,
											duration: g?.duration ?? p,
											className: g?.className,
											descriptionClassName: g?.descriptionClassName,
											invert: r,
											visibleToasts: h,
											closeButton: g?.closeButton ?? s,
											interacting: k,
											position: t,
											style: g?.style,
											unstyled: g?.unstyled,
											classNames: g?.classNames,
											cancelButtonStyle: g?.cancelButtonStyle,
											actionButtonStyle: g?.actionButtonStyle,
											closeButtonAriaLabel: g?.closeButtonAriaLabel,
											removeToast: ie,
											toasts: w.filter((e) => e.position == n.position),
											heights: E.filter((e) => e.position == n.position),
											setHeights: ee,
											expandByDefault: o,
											gap: v,
											expanded: D,
											swipeDirections: e.swipeDirections,
										}),
									),
							)
						: null;
				}),
			)
		);
	}),
	d2 = ({ ...e }) => {
		const { theme: t = "system" } = oy();
		return V.jsx(u2, {
			theme: t,
			className: "toaster group",
			style: {
				"--normal-bg": "var(--popover)",
				"--normal-text": "var(--popover-foreground)",
				"--normal-border": "var(--border)",
			},
			...e,
		});
	};
function f2({ children: e, ...t }) {
	return V.jsx(sy, { ...t, children: e });
}
function p2({ children: e }) {
	return V.jsxs(f2, {
		attribute: "class",
		defaultTheme: "system",
		enableSystem: !0,
		disableTransitionOnChange: !0,
		children: [e, V.jsx(d2, { richColors: !0 })],
	});
}
var m2 = "/assets/index-CisvsoPY.css",
	h2 = ((e) => new ym(e))({
		head: () => ({
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ title: "openjobs" },
			],
			links: [
				{ rel: "stylesheet", href: m2 },
				{ rel: "icon", href: "/favicon.ico" },
			],
		}),
		component: () =>
			V.jsxs("html", {
				lang: "en",
				suppressHydrationWarning: !0,
				children: [
					V.jsx("head", { children: V.jsx(mh, {}) }),
					V.jsxs("body", {
						className: "antialiased",
						children: [
							V.jsxs(p2, { children: [V.jsx(rh, {}), V.jsx(Ev, {})] }),
							V.jsx(hh, {}),
						],
					}),
				],
			}),
	}),
	g2 = "modulepreload",
	_2 = {},
	v2 = {},
	y2 = (e, t, n) => {
		if (t in e) return e[t];
		const r = n();
		if (!r) {
			e[t] = void 0;
			return;
		}
		const i = r.then(
			() => {
				e[t] = void 0;
			},
			(n) => {
				throw (delete e[t], n);
			},
		);
		return ((e[t] = i), i);
	},
	b2 = (e, t, n) => {
		let r = Promise.resolve();
		if (t && t.length > 0) {
			let e,
				i = document.querySelector("meta[property=csp-nonce]"),
				a = i?.nonce || i?.getAttribute("nonce");
			r = ((e) =>
				Promise.all(
					e.map((e) =>
						Promise.resolve(e).then(
							(e) => ({ status: "fulfilled", value: e }),
							(e) => ({ status: "rejected", reason: e }),
						),
					),
				))(
				t
					.map((t) => {
						var r;
						t = ((e) => "/" + e)(t, n);
						const i =
								((r = t),
								import.meta.resolve
									? new URL(import.meta.resolve(r))
									: new URL(r, import.meta.url)),
							o = i.pathname.endsWith(".css");
						return y2(_2, i.href, () => {
							if (e === void 0) {
								e = { all: new Set(), styles: new Set() };
								const t = document.getElementsByTagName("link");
								for (let n = t.length - 1; n >= 0; n--) {
									const r = t[n];
									e.all.add(r.href),
										r.rel === "stylesheet" && e.styles.add(r.href);
								}
							}
							const t = o ? e.styles : e.all,
								n = o ? v2[i.href] : void 0;
							if (!n && t.has(i.href)) return;
							const r = document.createElement("link");
							if (
								((r.rel = o ? "stylesheet" : g2),
								o || (r.as = "script"),
								(r.crossOrigin = ""),
								(r.href = i.href),
								a && r.setAttribute("nonce", a),
								n && delete v2[i.href],
								n?.isConnected
									? n.replaceWith(r)
									: document.head.appendChild(r),
								o)
							)
								return new Promise((e, t) => {
									const n = (a) => {
										r.removeEventListener("load", n),
											r.removeEventListener("error", n),
											a.type === "error"
												? ((v2[i.href] = r),
													t(Error(`Unable to preload CSS for ${i}`)))
												: e(a);
									};
									r.addEventListener("load", n), r.addEventListener("error", n);
								});
						});
					})
					.filter((e) => e !== void 0),
			);
		}
		function i(e) {
			const t = new Event("vite:preloadError", { cancelable: !0 });
			if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
				throw e;
		}
		return r.then((t) => {
			for (const e of t || []) e.status === "rejected" && i(e.reason);
			return e().catch(i);
		});
	},
	x2 = bm("/")({
		component: xm(
			() =>
				b2(() => import("./routes-B5kRK6TQ.js"), __vite__mapDeps([0, 1, 2])),
			"component",
		),
	}),
	S2 = bm("/_app")({
		component: xm(
			() => b2(() => import("./_app-BmGV8ImX.js"), __vite__mapDeps([3, 2, 4])),
			"component",
		),
	}),
	C2 = bm("/_legal")({
		component: xm(
			() => b2(() => import("./_legal-lOJHR6oc.js"), []),
			"component",
		),
	}),
	w2 = bm("/_app/directory")({
		head: () => ({
			meta: [
				{ title: "Directory Sumber Lowongan" },
				{
					name: "description",
					content:
						"Daftar website yang digunakan sebagai sumber lowongan kerja di OpenJobs.",
				},
			],
		}),
		component: xm(
			() =>
				b2(
					() => import("./_app.directory-CYr92JaL.js"),
					__vite__mapDeps([5, 6]),
				),
			"component",
		),
	}),
	T2 = bm("/_app/login")({
		component: xm(
			() => b2(() => import("./_app.login-C1jyP5_j.js"), []),
			"component",
		),
	}),
	E2 = bm("/_app/search")({
		validateSearch: (e) => ({
			q: typeof e.q == "string" && e.q ? e.q : void 0,
		}),
		component: xm(
			() =>
				b2(
					() => import("./_app.search-BhJW3uOr.js"),
					__vite__mapDeps([7, 1, 6, 2, 4, 8]),
				),
			"component",
		),
	}),
	e4 = bm("/_legal/privacy")({
		head: () => ({
			meta: [
				{ title: "Kebijakan Privasi — openjobs" },
				{
					name: "description",
					content: "Kebijakan privasi dan pengelolaan data pengguna openjobs.",
				},
			],
		}),
		component: xm(
			() => b2(() => import("./_legal.privacy-CkY-WIgW.js"), []),
			"component",
		),
	}),
	t4 = bm("/_legal/terms")({
		head: () => ({
			meta: [
				{ title: "Syarat & Ketentuan — openjobs" },
				{
					name: "description",
					content: "Syarat dan ketentuan penggunaan layanan openjobs.",
				},
			],
		}),
		component: xm(
			() => b2(() => import("./_legal.terms-X-e6o-aR.js"), []),
			"component",
		),
	}),
	n4 = x2.update({ id: "/", path: "/", getParentRoute: () => h2 }),
	r4 = S2.update({ id: "/_app", getParentRoute: () => h2 }),
	i4 = C2.update({ id: "/_legal", getParentRoute: () => h2 }),
	a4 = w2.update({
		id: "/directory",
		path: "/directory",
		getParentRoute: () => r4,
	}),
	o4 = T2.update({ id: "/login", path: "/login", getParentRoute: () => r4 }),
	s4 = E2.update({ id: "/search", path: "/search", getParentRoute: () => r4 }),
	c4 = e4.update({
		id: "/privacy",
		path: "/privacy",
		getParentRoute: () => i4,
	}),
	l4 = t4.update({ id: "/terms", path: "/terms", getParentRoute: () => i4 }),
	u4 = { AppDirectoryRoute: a4, AppLoginRoute: o4, AppSearchRoute: s4 },
	d4 = r4._addFileChildren(u4),
	f4 = { LegalPrivacyRoute: c4, LegalTermsRoute: l4 },
	p4 = { IndexRoute: n4, AppRoute: d4, LegalRoute: i4._addFileChildren(f4) },
	m4 = h2._addFileChildren(p4),
	h4 = "__TSS_CONTEXT",
	g4 = Symbol.for("TSS_SERVER_FUNCTION"),
	_4 = "x-tss-raw",
	v4 = "application/x-tss-framed",
	y4 = () => window.__TSS_START_OPTIONS__;
function b4(e) {
	return ((e) => [...(y4()?.serializationAdapters?.map(mf) ?? []), ...e])(
		rg(e),
	);
}
var x4 = new TextDecoder(),
	S4 = new Uint8Array(),
	Q = new ByteLengthQueuingStrategy({ highWaterMark: 0 }),
	C4;
function w4(e, t, n) {
	try {
		return pl(e, t);
	} catch (e) {
		throw (E4(n), e);
	}
}
async function T4(e) {
	e.length > 0 && (await Promise.allSettled(e), (e.length = 0));
}
function E4(e) {
	for (const t of e) t.catch(() => {});
	e.length = 0;
}
var e3 = Object.prototype.hasOwnProperty;
function t3(e) {
	for (const t in e) if (e3.call(e, t)) return !0;
	return !1;
}
async function n3(e, t, n) {
	C4 ||= b4();
	const r = t[0],
		i = r.fetch ?? n,
		a = r.data instanceof FormData,
		o = new Headers(r.headers);
	if (
		(o.set("x-tsr-serverFn", "true"),
		a || o.set("accept", `${v4}, application/x-ndjson, application/json`),
		r.method === "GET")
	) {
		if (a) throw Error("FormData is not supported with GET requests");
		const t = await r3(r);
		if (t !== void 0) {
			const n = _t({ payload: t });
			e.includes("?") ? (e += `&${n}`) : (e += `?${n}`);
		}
	}
	let s;
	return (
		r.method === "POST" &&
			typeof (s = await a3(r)) == "string" &&
			o.set("content-type", "application/json"),
		o3(() => i(e, { method: r.method, headers: o, signal: r.signal, body: s }))
	);
}
async function r3(e) {
	let t;
	return (
		e.data !== void 0 && (t = { data: e.data }),
		e.context && t3(e.context) && ((t ??= {}).context = e.context),
		t ? i3(t, e.signal) : void 0
	);
}
async function i3(e, t) {
	t?.throwIfAborted();
	let n;
	try {
		n = await pf(e, { plugins: t ? b4(t) : C4 });
	} finally {
		t?.throwIfAborted();
	}
	return JSON.stringify(n);
}
async function a3(e) {
	if (e.data instanceof FormData) {
		let t;
		return (
			e.context && t3(e.context) && (t = await i3(e.context, e.signal)),
			t !== void 0 && e.data.set(h4, t),
			e.data
		);
	}
	return r3(e);
}
async function o3(e) {
	let t;
	try {
		t = await e();
	} catch (e) {
		if (e instanceof Response) t = e;
		else throw e;
	}
	const n = t.headers.get(_4);
	if (n === "true") return t;
	if (n === "thrown") throw t;
	const r = t.headers.get("content-type");
	if ((r || fe(), t.headers.get("x-tss-serialized"))) {
		let e;
		if (r.includes("application/x-tss-framed")) {
			const n = /;\s*v=(\d+)/.exec(r)?.[1];
			if (n && +n != 1) throw Error(`Unsupported framed protocol version ${n}`);
			if (!t.body) throw Error("No response body for framed response");
			const [i, a] = ((e) => {
				let t = e.getReader(),
					n = new Map(),
					r = 0,
					i,
					a,
					o = () => {
						i?.(), (i = void 0);
					},
					s = (e, t) => {
						const n = e[1];
						(e[1] = !1), n && (t === 1 ? n.close() : n.error(t[0]));
					},
					c = new ReadableStream({
						start(e) {
							a = e;
						},
						pull: o,
						cancel(e) {
							const i = [e === void 0 ? Error("Framed response cancelled") : e];
							(r = i), o(), t.cancel(e).catch(() => {});
							for (const e of n.values()) s(e, i);
						},
					});
				function l(e) {
					const t = n.get(e);
					if (t) return t;
					if (n.size >= 1024) throw Error("Too many raw streams");
					let i,
						a = [
							new ReadableStream(
								{
									start(e) {
										i = e;
									},
									cancel() {
										a[1] !== !1 && (a[1] = null);
									},
								},
								Q,
							),
							i,
						];
					return (n.set(e, a), r !== 0 && s(a, r), a);
				}
				return (
					(async () => {
						let e = S4,
							o = 0;
						async function c() {
							for (; o === e.byteLength; ) {
								(e = S4), (o = 0);
								const n = await t.read();
								if (r !== 0 || n.done) return !1;
								e = n.value;
							}
							return !0;
						}
						async function u(t, n) {
							if (t === 0) return S4;
							if (!(await c())) {
								if (n) return;
								throw Error("Incomplete frame");
							}
							if (e.byteLength - o >= t) {
								const n = e.subarray(o, o + t);
								return ((o += t) === e.byteLength && ((e = S4), (o = 0)), n);
							}
							let r = new Uint8Array(t),
								i = 0;
							for (; i < t; ) {
								if (!(await c())) throw Error("Incomplete frame");
								const n = Math.min(t - i, e.byteLength - o);
								r.set(e.subarray(o, o + n), i), (o += n), (i += n);
							}
							return (o === e.byteLength && ((e = S4), (o = 0)), r);
						}
						try {
							for (; r === 0; ) {
								let e = await u(9, !0);
								if (r !== 0) return;
								if (!e) {
									for (const e of n.values())
										if (e[1]) throw Error("Incomplete raw stream");
									(r = 1), a.close();
									return;
								}
								const t = e[0],
									o = ((e[1] << 24) | (e[2] << 16) | (e[3] << 8) | e[4]) >>> 0,
									c = ((e[5] << 24) | (e[6] << 16) | (e[7] << 8) | e[8]) >>> 0;
								if (
									((e = S4),
									t > 3 ||
										(t === 0) != (o === 0) ||
										c > 16777216 ||
										(t === 2 && c !== 0))
								)
									throw Error("Invalid frame");
								const d = t === 0 ? void 0 : l(o);
								if (d?.[1] === !1) throw Error("Raw stream already ended");
								let f = await u(c);
								if (r !== 0) return;
								if (!d) {
									const e = x4.decode(f);
									for (f = S4, a.enqueue(e); r === 0 && a.desiredSize <= 0; )
										await new Promise((e) => {
											i = e;
										});
								} else if (t === 1) {
									const e = d[1];
									if (e) {
										if (-e.desiredSize > 0x8000000) {
											e.error(
												Error(`Raw stream ${o} has too many unread bytes`),
											),
												(d[1] = null),
												(f = S4);
											continue;
										}
										const t =
											f.byteLength * 4 < f.buffer.byteLength ? f.slice() : f;
										(f = S4), e.enqueue(t);
									}
								} else s(d, t === 2 ? 1 : [Error(x4.decode(f))]);
							}
						} catch (e) {
							if (r === 0) {
								const i = [e];
								(r = i), t.cancel(e).catch(() => {}), a.error(e);
								for (const e of n.values()) s(e, i);
							}
						} finally {
							(e = S4), t.releaseLock();
						}
					})(),
					[
						c,
						(e) => {
							if (e === 0 || e >>> 0 !== e)
								throw RangeError("Invalid raw stream ID");
							return l(e)[0];
						},
					]
				);
			})(t.body);
			e = await s3(i, [
				((e) =>
					is({
						tag: "tss/RawStream",
						test: () => !1,
						parse: {},
						serialize: void 0,
						deserialize(t, n) {
							return e(n.deserialize(t.streamId));
						},
					}))(a),
				...C4,
			]);
		} else if (r.includes("application/json")) {
			const n = await t.json(),
				r = [];
			(e = w4(n, { plugins: C4 }, r)), await T4(r);
		}
		return (e || fe(), e);
	}
	if (r.includes("application/json")) {
		const e = await t.json(),
			n = Tt(e);
		if (n) throw n;
		if (ot(e)) throw e;
		return e;
	}
	if (!t.ok) throw Error(await t.text());
	return t;
}
async function s3(e, t) {
	let n = e.getReader(),
		r = { refs: new Map(), plugins: t },
		i = (e) => {
			n.cancel(e).catch(() => {});
		},
		a,
		o = [];
	try {
		const e = await n.read();
		if (e.done) throw Error("Stream ended before first object");
		a = w4(JSON.parse(e.value), r, o);
	} catch (e) {
		throw (i(e), n.releaseLock(), e);
	}
	return (
		(async () => {
			const e = [];
			try {
				for (;;) {
					const t = await n.read();
					if (t.done) return;
					w4(JSON.parse(t.value), r, e), E4(e);
				}
			} catch (e) {
				i(e), console.error("Stream processing error:", e);
			} finally {
				n.releaseLock();
			}
		})(),
		await T4(o),
		a
	);
}
var c3 = {
		key: "$TSS/serverfn",
		test: (e) => (typeof e != "function" || !(g4 in e) ? !1 : !!e[g4]),
		toSerializable: ({ serverFnMeta: e }) => ({ functionId: e.id }),
		fromSerializable: ({ functionId: e }) =>
			((e) => {
				const t = "/_serverFn/" + e;
				return Object.assign(
					(...e) => {
						const n = y4()?.serverFns?.fetch;
						return n3(t, e, n ?? fetch);
					},
					{ url: t, serverFnMeta: { id: e }, [g4]: !0 },
				);
			})(e),
	},
	l3 = async () => {
		const e = await ((e) => new sh(e))({
				routeTree: m4,
				scrollRestoration: !0,
				defaultPreloadStaleTime: 0,
				context: {},
				defaultPendingComponent: () => V.jsx(yg, {}),
				defaultNotFoundComponent: () => V.jsx("div", { children: "Not Found" }),
			}),
			t = [];
		return (
			(window.__TSS_START_OPTIONS__ = { serializationAdapters: t }),
			t.push(c3),
			e.options.serializationAdapters &&
				t.push(...e.options.serializationAdapters),
			e.update({ basepath: "", serializationAdapters: t }),
			e.stores.ids.get().length || (await _r(e)),
			e
		);
	},
	u3;
function d3() {
	u3 ??= l3().finally(() => window.$_TSR?.h());
	const e = xf({ promise: u3 });
	return V.jsx(lh, { router: e });
}
var f3 = n();
B.startTransition(() => {
	f3.hydrateRoot(document, V.jsx(B.StrictMode, { children: V.jsx(d3, {}) }));
});
export {
	_m as _,
	_p as b,
	a_ as d,
	bf as x,
	Cv as r,
	d_ as l,
	E2 as t,
	f_ as s,
	g_ as a,
	gg as h,
	i_ as f,
	l_ as u,
	m as S,
	m_ as o,
	oy as n,
	p_ as c,
	rh as g,
	Sg as m,
	sm as v,
	t as w,
	t_ as p,
	u as C,
	x_ as i,
	yp as y,
};
