//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, r = Object.prototype.hasOwnProperty, i = (e, t) => () => (e && (t = e(e = 0)), t), a = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), o = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, s = (i, a, o, s) => {
	if (a && typeof a == "object" || typeof a == "function") for (var c = n(a), l = 0, u = c.length, d; l < u; l++) d = c[l], !r.call(i, d) && d !== o && e(i, d, {
		get: ((e) => a[e]).bind(null, d),
		enumerable: !(s = t(a, d)) || s.enumerable
	});
	return i;
}, c = (t) => r.call(t, "module.exports") ? t["module.exports"] : s(e({}, "__esModule", { value: !0 }), t), l = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region analysis-client.ts
async function u(e, t, n) {
	let { analyzeInBrowser: r } = await import(
		/* @vite-ignore */
		new URL(
			/* @vite-ignore */
			"../HouseGate-Chat-Trial/chat-trial/assets/browser-chat-fb2ed5ee73c4.js",
			import.meta.url
		).href
);
	return r(e, t, n);
}
function d(e, t, n) {
	let r = new URL(
		/* @vite-ignore */
		"./client-analysis.html",
		import.meta.url
	), i = crypto.randomUUID();
	r.hash = i;
	let a = new BroadcastChannel("housegate-client-analysis:" + i), o = !1;
	return new Promise((s, c) => {
		let l = !1, u;
		function d() {
			window.clearTimeout(u), u = window.setTimeout(() => {
				f(), c(/* @__PURE__ */ Error("analysis_window_closed"));
			}, 75e3);
		}
		function f() {
			window.clearTimeout(m), window.clearTimeout(u), t.removeEventListener("abort", p), a.close();
		}
		function p() {
			o && a.postMessage({ type: "cancel" }), f(), c(t.reason);
		}
		let m = window.setTimeout(() => {
			f(), s(void 0);
		}, 7e3);
		a.onmessage = (r) => {
			let i = r.data;
			switch (i.type) {
				case "ready":
					if (l) return;
					l = !0, window.clearTimeout(m), d(), a.postMessage({
						type: "analyze",
						chat: e
					});
					break;
				case "unavailable":
					f(), s(void 0);
					break;
				case "heartbeat":
					l && d();
					break;
				case "progress":
					l && !t.aborted && n(i.stage, i.percent);
					break;
				case "result":
					l && (f(), s(i.result));
					break;
				case "error":
					l && (f(), c(Error(i.message)));
					break;
			}
		}, t.addEventListener("abort", p, { once: !0 });
		try {
			o = !!window.open(r.href, "housegate-analysis-" + i, "popup,width=465,height=315"), o || (f(), s(void 0));
		} catch {
			f(), s(void 0);
		}
	});
}
async function f(e, t, n) {
	if (t.throwIfAborted(), !globalThis.crossOriginIsolated && navigator.hardwareConcurrency > 1 && "serviceWorker" in navigator && typeof BroadcastChannel == "function" && typeof crypto.randomUUID == "function") {
		let r = await d(e, t, n);
		if (r) return r;
	}
	return t.throwIfAborted(), u(e, t, n);
}
//#endregion
//#region ../housegate-screenshots/node_modules/regenerator-runtime/runtime.js
var p = /* @__PURE__ */ a(((e, t) => {
	var n = function(e) {
		var t = Object.prototype, n = t.hasOwnProperty, r = Object.defineProperty || function(e, t, n) {
			e[t] = n.value;
		}, i, a = typeof Symbol == "function" ? Symbol : {}, o = a.iterator || "@@iterator", s = a.asyncIterator || "@@asyncIterator", c = a.toStringTag || "@@toStringTag";
		function l(e, t, n) {
			return Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}), e[t];
		}
		try {
			l({}, "");
		} catch {
			l = function(e, t, n) {
				return e[t] = n;
			};
		}
		function u(e, t, n, i) {
			var a = t && t.prototype instanceof _ ? t : _, o = Object.create(a.prototype);
			return r(o, "_invoke", { value: E(e, n, new A(i || [])) }), o;
		}
		e.wrap = u;
		function d(e, t, n) {
			try {
				return {
					type: "normal",
					arg: e.call(t, n)
				};
			} catch (e) {
				return {
					type: "throw",
					arg: e
				};
			}
		}
		var f = "suspendedStart", p = "suspendedYield", m = "executing", h = "completed", g = {};
		function _() {}
		function v() {}
		function y() {}
		var b = {};
		l(b, o, function() {
			return this;
		});
		var x = Object.getPrototypeOf, S = x && x(x(j([])));
		S && S !== t && n.call(S, o) && (b = S);
		var C = y.prototype = _.prototype = Object.create(b);
		v.prototype = y, r(C, "constructor", {
			value: y,
			configurable: !0
		}), r(y, "constructor", {
			value: v,
			configurable: !0
		}), v.displayName = l(y, c, "GeneratorFunction");
		function w(e) {
			[
				"next",
				"throw",
				"return"
			].forEach(function(t) {
				l(e, t, function(e) {
					return this._invoke(t, e);
				});
			});
		}
		e.isGeneratorFunction = function(e) {
			var t = typeof e == "function" && e.constructor;
			return t ? t === v || (t.displayName || t.name) === "GeneratorFunction" : !1;
		}, e.mark = function(e) {
			return Object.setPrototypeOf ? Object.setPrototypeOf(e, y) : (e.__proto__ = y, l(e, c, "GeneratorFunction")), e.prototype = Object.create(C), e;
		}, e.awrap = function(e) {
			return { __await: e };
		};
		function T(e, t) {
			function i(r, a, o, s) {
				var c = d(e[r], e, a);
				if (c.type === "throw") s(c.arg);
				else {
					var l = c.arg, u = l.value;
					return u && typeof u == "object" && n.call(u, "__await") ? t.resolve(u.__await).then(function(e) {
						i("next", e, o, s);
					}, function(e) {
						i("throw", e, o, s);
					}) : t.resolve(u).then(function(e) {
						l.value = e, o(l);
					}, function(e) {
						return i("throw", e, o, s);
					});
				}
			}
			var a;
			function o(e, n) {
				function r() {
					return new t(function(t, r) {
						i(e, n, t, r);
					});
				}
				return a = a ? a.then(r, r) : r();
			}
			r(this, "_invoke", { value: o });
		}
		w(T.prototype), l(T.prototype, s, function() {
			return this;
		}), e.AsyncIterator = T, e.async = function(t, n, r, i, a) {
			a === void 0 && (a = Promise);
			var o = new T(u(t, n, r, i), a);
			return e.isGeneratorFunction(n) ? o : o.next().then(function(e) {
				return e.done ? e.value : o.next();
			});
		};
		function E(e, t, n) {
			var r = f;
			return function(i, a) {
				if (r === m) throw Error("Generator is already running");
				if (r === h) {
					if (i === "throw") throw a;
					return M();
				}
				for (n.method = i, n.arg = a;;) {
					var o = n.delegate;
					if (o) {
						var s = D(o, n);
						if (s) {
							if (s === g) continue;
							return s;
						}
					}
					if (n.method === "next") n.sent = n._sent = n.arg;
					else if (n.method === "throw") {
						if (r === f) throw r = h, n.arg;
						n.dispatchException(n.arg);
					} else n.method === "return" && n.abrupt("return", n.arg);
					r = m;
					var c = d(e, t, n);
					if (c.type === "normal") {
						if (r = n.done ? h : p, c.arg === g) continue;
						return {
							value: c.arg,
							done: n.done
						};
					} else c.type === "throw" && (r = h, n.method = "throw", n.arg = c.arg);
				}
			};
		}
		function D(e, t) {
			var n = t.method, r = e.iterator[n];
			if (r === i) return t.delegate = null, n === "throw" && e.iterator.return && (t.method = "return", t.arg = i, D(e, t), t.method === "throw") || n !== "return" && (t.method = "throw", t.arg = /* @__PURE__ */ TypeError("The iterator does not provide a '" + n + "' method")), g;
			var a = d(r, e.iterator, t.arg);
			if (a.type === "throw") return t.method = "throw", t.arg = a.arg, t.delegate = null, g;
			var o = a.arg;
			if (!o) return t.method = "throw", t.arg = /* @__PURE__ */ TypeError("iterator result is not an object"), t.delegate = null, g;
			if (o.done) t[e.resultName] = o.value, t.next = e.nextLoc, t.method !== "return" && (t.method = "next", t.arg = i);
			else return o;
			return t.delegate = null, g;
		}
		w(C), l(C, c, "Generator"), l(C, o, function() {
			return this;
		}), l(C, "toString", function() {
			return "[object Generator]";
		});
		function O(e) {
			var t = { tryLoc: e[0] };
			1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t);
		}
		function k(e) {
			var t = e.completion || {};
			t.type = "normal", delete t.arg, e.completion = t;
		}
		function A(e) {
			this.tryEntries = [{ tryLoc: "root" }], e.forEach(O, this), this.reset(!0);
		}
		e.keys = function(e) {
			var t = Object(e), n = [];
			for (var r in t) n.push(r);
			return n.reverse(), function e() {
				for (; n.length;) {
					var r = n.pop();
					if (r in t) return e.value = r, e.done = !1, e;
				}
				return e.done = !0, e;
			};
		};
		function j(e) {
			if (e) {
				var t = e[o];
				if (t) return t.call(e);
				if (typeof e.next == "function") return e;
				if (!isNaN(e.length)) {
					var r = -1, a = function t() {
						for (; ++r < e.length;) if (n.call(e, r)) return t.value = e[r], t.done = !1, t;
						return t.value = i, t.done = !0, t;
					};
					return a.next = a;
				}
			}
			return { next: M };
		}
		e.values = j;
		function M() {
			return {
				value: i,
				done: !0
			};
		}
		return A.prototype = {
			constructor: A,
			reset: function(e) {
				if (this.prev = 0, this.next = 0, this.sent = this._sent = i, this.done = !1, this.delegate = null, this.method = "next", this.arg = i, this.tryEntries.forEach(k), !e) for (var t in this) t.charAt(0) === "t" && n.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = i);
			},
			stop: function() {
				this.done = !0;
				var e = this.tryEntries[0].completion;
				if (e.type === "throw") throw e.arg;
				return this.rval;
			},
			dispatchException: function(e) {
				if (this.done) throw e;
				var t = this;
				function r(n, r) {
					return s.type = "throw", s.arg = e, t.next = n, r && (t.method = "next", t.arg = i), !!r;
				}
				for (var a = this.tryEntries.length - 1; a >= 0; --a) {
					var o = this.tryEntries[a], s = o.completion;
					if (o.tryLoc === "root") return r("end");
					if (o.tryLoc <= this.prev) {
						var c = n.call(o, "catchLoc"), l = n.call(o, "finallyLoc");
						if (c && l) {
							if (this.prev < o.catchLoc) return r(o.catchLoc, !0);
							if (this.prev < o.finallyLoc) return r(o.finallyLoc);
						} else if (c) {
							if (this.prev < o.catchLoc) return r(o.catchLoc, !0);
						} else if (l) {
							if (this.prev < o.finallyLoc) return r(o.finallyLoc);
						} else throw Error("try statement without catch or finally");
					}
				}
			},
			abrupt: function(e, t) {
				for (var r = this.tryEntries.length - 1; r >= 0; --r) {
					var i = this.tryEntries[r];
					if (i.tryLoc <= this.prev && n.call(i, "finallyLoc") && this.prev < i.finallyLoc) {
						var a = i;
						break;
					}
				}
				a && (e === "break" || e === "continue") && a.tryLoc <= t && t <= a.finallyLoc && (a = null);
				var o = a ? a.completion : {};
				return o.type = e, o.arg = t, a ? (this.method = "next", this.next = a.finallyLoc, g) : this.complete(o);
			},
			complete: function(e, t) {
				if (e.type === "throw") throw e.arg;
				return e.type === "break" || e.type === "continue" ? this.next = e.arg : e.type === "return" ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : e.type === "normal" && t && (this.next = t), g;
			},
			finish: function(e) {
				for (var t = this.tryEntries.length - 1; t >= 0; --t) {
					var n = this.tryEntries[t];
					if (n.finallyLoc === e) return this.complete(n.completion, n.afterLoc), k(n), g;
				}
			},
			catch: function(e) {
				for (var t = this.tryEntries.length - 1; t >= 0; --t) {
					var n = this.tryEntries[t];
					if (n.tryLoc === e) {
						var r = n.completion;
						if (r.type === "throw") {
							var i = r.arg;
							k(n);
						}
						return i;
					}
				}
				throw Error("illegal catch attempt");
			},
			delegateYield: function(e, t, n) {
				return this.delegate = {
					iterator: j(e),
					resultName: t,
					nextLoc: n
				}, this.method === "next" && (this.arg = i), g;
			}
		}, e;
	}(typeof t == "object" ? t.exports : {});
	try {
		regeneratorRuntime = n;
	} catch {
		typeof globalThis == "object" ? globalThis.regeneratorRuntime = n : Function("r", "regeneratorRuntime = r")(n);
	}
})), m = /* @__PURE__ */ a(((e, t) => {
	t.exports = (e, t) => `${e}-${t}-${Math.random().toString(16).slice(3, 8)}`;
})), h = /* @__PURE__ */ a(((e, t) => {
	var n = m(), r = 0;
	t.exports = ({ id: e, action: t, payload: i = {} }) => {
		let a = e;
		return a === void 0 && (a = n("Job", r), r += 1), {
			id: a,
			action: t,
			payload: i
		};
	};
})), g = /* @__PURE__ */ a(((e) => {
	var t = !1;
	e.logging = t, e.setLogging = (e) => {
		t = e;
	}, e.log = (...n) => t ? console.log.apply(e, n) : null;
})), _ = /* @__PURE__ */ a(((e, t) => {
	var n = h(), { log: r } = g(), i = m(), a = 0;
	t.exports = () => {
		let t = i("Scheduler", a), o = {}, s = {}, c = [];
		a += 1;
		let l = () => c.length, u = () => Object.keys(o).length, d = () => {
			if (c.length !== 0) {
				let e = Object.keys(o);
				for (let t = 0; t < e.length; t += 1) if (s[e[t]] === void 0) {
					c[0](o[e[t]]);
					break;
				}
			}
		}, f = (i, a) => new Promise((o, l) => {
			let u = n({
				action: i,
				payload: a
			});
			c.push(async (t) => {
				c.shift(), s[t.id] = u;
				try {
					o(await t[i].apply(e, [...a, u.id]));
				} catch (e) {
					l(e);
				} finally {
					delete s[t.id], d();
				}
			}), r(`[${t}]: Add ${u.id} to JobQueue`), r(`[${t}]: JobQueue length=${c.length}`), d();
		});
		return {
			addWorker: (e) => (o[e.id] = e, r(`[${t}]: Add ${e.id}`), r(`[${t}]: Number of workers=${u()}`), d(), e.id),
			addJob: async (e, ...n) => {
				if (u() === 0) throw Error(`[${t}]: You need to have at least one worker before adding jobs`);
				return f(e, n);
			},
			terminate: async () => {
				Object.keys(o).forEach(async (e) => {
					await o[e].terminate();
				}), c = [];
			},
			getQueueLen: l,
			getNumWorkers: u
		};
	};
})), v = /* @__PURE__ */ a(((e, t) => {
	t.exports = (e) => {
		let t = {};
		return typeof WorkerGlobalScope < "u" ? t.type = "webworker" : typeof document == "object" ? t.type = "browser" : typeof process == "object" && typeof l == "function" && (t.type = "node"), e === void 0 ? t : t[e];
	};
})), y = /* @__PURE__ */ a(((e, t) => {
	var n = v()("type") === "browser" ? (e) => new URL(e, window.location.href).href : (e) => e;
	t.exports = (e) => {
		let t = { ...e };
		return [
			"corePath",
			"workerPath",
			"langPath"
		].forEach((r) => {
			e[r] && (t[r] = n(t[r]));
		}), t;
	};
})), b = /* @__PURE__ */ a(((e, t) => {
	t.exports = {
		TESSERACT_ONLY: 0,
		LSTM_ONLY: 1,
		TESSERACT_LSTM_COMBINED: 2,
		DEFAULT: 3
	};
})), x = /* @__PURE__ */ o({
	author: () => "",
	browser: () => j,
	bugs: () => R,
	collective: () => B,
	contributors: () => M,
	default: () => V,
	dependencies: () => F,
	description: () => w,
	devDependencies: () => P,
	homepage: () => z,
	jsdelivr: () => k,
	license: () => N,
	main: () => T,
	name: () => S,
	overrides: () => I,
	repository: () => L,
	scripts: () => A,
	type: () => E,
	types: () => D,
	unpkg: () => O,
	version: () => C
}), S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H = i((() => {
	S = "tesseract.js", C = "6.0.1", w = "Pure Javascript Multilingual OCR", T = "src/index.js", E = "commonjs", D = "src/index.d.ts", O = "dist/tesseract.min.js", k = "dist/tesseract.min.js", A = {
		start: "node scripts/server.js",
		build: "rimraf dist && webpack --config scripts/webpack.config.prod.js && rollup -c scripts/rollup.esm.mjs",
		"profile:tesseract": "webpack-bundle-analyzer dist/tesseract-stats.json",
		"profile:worker": "webpack-bundle-analyzer dist/worker-stats.json",
		prepublishOnly: "npm run build",
		wait: "rimraf dist && wait-on http://localhost:3000/dist/tesseract.min.js",
		test: "npm-run-all -p -r start test:all",
		"test:all": "npm-run-all wait test:browser test:node:all",
		"test:browser": "karma start karma.conf.js",
		"test:node": "nyc mocha --exit --bail --require ./scripts/test-helper.mjs",
		"test:node:all": "npm run test:node -- ./tests/*.test.mjs",
		lint: "eslint src",
		"lint:fix": "eslint --fix src",
		postinstall: "opencollective-postinstall || true"
	}, j = { "./src/worker/node/index.js": "./src/worker/browser/index.js" }, M = ["jeromewu"], N = "Apache-2.0", P = {
		"@babel/core": "^7.21.4",
		"@babel/eslint-parser": "^7.21.3",
		"@babel/preset-env": "^7.21.4",
		"@rollup/plugin-commonjs": "^24.1.0",
		acorn: "^8.8.2",
		"babel-loader": "^9.1.2",
		buffer: "^6.0.3",
		cors: "^2.8.5",
		eslint: "^7.32.0",
		"eslint-config-airbnb-base": "^14.2.1",
		"eslint-plugin-import": "^2.27.5",
		"expect.js": "^0.3.1",
		express: "^4.18.2",
		mocha: "^10.2.0",
		"npm-run-all": "^4.1.5",
		karma: "^6.4.2",
		"karma-chrome-launcher": "^3.2.0",
		"karma-firefox-launcher": "^2.1.2",
		"karma-mocha": "^2.0.1",
		"karma-webpack": "^5.0.0",
		nyc: "^15.1.0",
		rimraf: "^5.0.0",
		rollup: "^3.20.7",
		"wait-on": "^7.0.1",
		webpack: "^5.79.0",
		"webpack-bundle-analyzer": "^4.8.0",
		"webpack-cli": "^5.0.1",
		"webpack-dev-middleware": "^6.0.2",
		"rollup-plugin-sourcemaps": "^0.6.3"
	}, F = {
		"bmp-js": "^0.1.0",
		"idb-keyval": "^6.2.0",
		"is-url": "^1.2.4",
		"node-fetch": "^2.6.9",
		"opencollective-postinstall": "^2.0.3",
		"regenerator-runtime": "^0.13.3",
		"tesseract.js-core": "^6.0.0",
		"wasm-feature-detect": "^1.2.11",
		zlibjs: "^0.3.1"
	}, I = { "@rollup/pluginutils": "^5.0.2" }, L = {
		type: "git",
		url: "https://github.com/naptha/tesseract.js.git"
	}, R = { url: "https://github.com/naptha/tesseract.js/issues" }, z = "https://github.com/naptha/tesseract.js", B = {
		type: "opencollective",
		url: "https://opencollective.com/tesseractjs"
	}, V = {
		name: S,
		version: C,
		description: w,
		main: T,
		type: E,
		types: D,
		unpkg: O,
		jsdelivr: k,
		scripts: A,
		browser: j,
		author: "",
		contributors: M,
		license: N,
		devDependencies: P,
		dependencies: F,
		overrides: I,
		repository: L,
		bugs: R,
		homepage: z,
		collective: B
	};
})), U = /* @__PURE__ */ a(((e, t) => {
	t.exports = {
		workerBlobURL: !0,
		logger: () => {}
	};
})), W = /* @__PURE__ */ a(((e, t) => {
	var n = (H(), c(x).default).version;
	t.exports = {
		...U(),
		workerPath: `https://cdn.jsdelivr.net/npm/tesseract.js@v${n}/dist/worker.min.js`
	};
})), G = /* @__PURE__ */ a(((e, t) => {
	t.exports = ({ workerPath: e, workerBlobURL: t }) => {
		let n;
		if (Blob && URL && t) {
			let t = new Blob([`importScripts("${e}");`], { type: "application/javascript" });
			n = new Worker(URL.createObjectURL(t));
		} else n = new Worker(e);
		return n;
	};
})), K = /* @__PURE__ */ a(((e, t) => {
	t.exports = (e) => {
		e.terminate();
	};
})), ee = /* @__PURE__ */ a(((e, t) => {
	t.exports = (e, t) => {
		e.onmessage = ({ data: e }) => {
			t(e);
		};
	};
})), te = /* @__PURE__ */ a(((e, t) => {
	t.exports = async (e, t) => {
		e.postMessage(t);
	};
})), ne = /* @__PURE__ */ a(((e, t) => {
	var n = (e) => new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => {
			t(r.result);
		}, r.onerror = ({ target: { error: { code: e } } }) => {
			n(Error(`File could not be read! Code=${e}`));
		}, r.readAsArrayBuffer(e);
	}), r = async (e) => {
		let t = e;
		return e === void 0 ? "undefined" : (typeof e == "string" ? t = /data:image\/([a-zA-Z]*);base64,([^"]*)/.test(e) ? atob(e.split(",")[1]).split("").map((e) => e.charCodeAt(0)) : await (await fetch(e)).arrayBuffer() : typeof HTMLElement < "u" && e instanceof HTMLElement ? (e.tagName === "IMG" && (t = await r(e.src)), e.tagName === "VIDEO" && (t = await r(e.poster)), e.tagName === "CANVAS" && await new Promise((r) => {
			e.toBlob(async (e) => {
				t = await n(e), r();
			});
		})) : typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas ? t = await n(await e.convertToBlob()) : (e instanceof File || e instanceof Blob) && (t = await n(e)), new Uint8Array(t));
	};
	t.exports = r;
})), re = /* @__PURE__ */ a(((e, t) => {
	t.exports = {
		defaultOptions: W(),
		spawnWorker: G(),
		terminateWorker: K(),
		onMessage: ee(),
		send: te(),
		loadImage: ne()
	};
})), q = /* @__PURE__ */ a(((e, t) => {
	var n = y(), r = h(), { log: i } = g(), a = m(), o = b(), { defaultOptions: s, spawnWorker: c, terminateWorker: l, onMessage: u, loadImage: d, send: f } = re(), p = 0;
	t.exports = async (e = "eng", t = o.LSTM_ONLY, m = {}, h = {}) => {
		let g = a("Worker", p), { logger: _, errorHandler: v, ...y } = n({
			...s,
			...m
		}), b = {}, x = typeof e == "string" ? e.split("+") : e, S = t, C = h, w = [o.DEFAULT, o.LSTM_ONLY].includes(t) && !y.legacyCore, T, E, D = new Promise((e, t) => {
			E = e, T = t;
		}), O = (e) => {
			T(e.message);
		}, k = c(y);
		k.onerror = O, p += 1;
		let A = ({ id: e, action: t, payload: n }) => new Promise((r, a) => {
			i(`[${g}]: Start ${e}, action=${t}`);
			let o = `${t}-${e}`;
			b[o] = {
				resolve: r,
				reject: a
			}, f(k, {
				workerId: g,
				jobId: e,
				action: t,
				payload: n
			});
		}), j = () => console.warn("`load` is depreciated and should be removed from code (workers now come pre-loaded)"), M = (e) => A(r({
			id: e,
			action: "load",
			payload: { options: {
				lstmOnly: w,
				corePath: y.corePath,
				logging: y.logging
			} }
		})), N = (e, t, n) => A(r({
			id: n,
			action: "FS",
			payload: {
				method: "writeFile",
				args: [e, t]
			}
		})), P = (e, t) => A(r({
			id: t,
			action: "FS",
			payload: {
				method: "readFile",
				args: [e, { encoding: "utf8" }]
			}
		})), F = (e, t) => A(r({
			id: t,
			action: "FS",
			payload: {
				method: "unlink",
				args: [e]
			}
		})), I = (e, t, n) => A(r({
			id: n,
			action: "FS",
			payload: {
				method: e,
				args: t
			}
		})), L = (e, t) => A(r({
			id: t,
			action: "loadLanguage",
			payload: {
				langs: e,
				options: {
					langPath: y.langPath,
					dataPath: y.dataPath,
					cachePath: y.cachePath,
					cacheMethod: y.cacheMethod,
					gzip: y.gzip,
					lstmOnly: [o.DEFAULT, o.LSTM_ONLY].includes(S) && !y.legacyLang
				}
			}
		})), R = (e, t, n, i) => A(r({
			id: i,
			action: "initialize",
			payload: {
				langs: e,
				oem: t,
				config: n
			}
		})), z = (e = "eng", t, n, r) => {
			if (w && [o.TESSERACT_ONLY, o.TESSERACT_LSTM_COMBINED].includes(t)) throw Error("Legacy model requested but code missing.");
			let i = t || S;
			S = i;
			let a = n || C;
			C = a;
			let s = (typeof e == "string" ? e.split("+") : e).filter((e) => !x.includes(e));
			return x.push(...s), s.length > 0 ? L(s, r).then(() => R(e, i, a, r)) : R(e, i, a, r);
		}, B = (e = {}, t) => A(r({
			id: t,
			action: "setParameters",
			payload: { params: e }
		})), V = async (e, t = {}, n = { text: !0 }, i) => A(r({
			id: i,
			action: "recognize",
			payload: {
				image: await d(e),
				options: t,
				output: n
			}
		})), H = async (e, t) => {
			if (w) throw Error("`worker.detect` requires Legacy model, which was not loaded.");
			return A(r({
				id: t,
				action: "detect",
				payload: { image: await d(e) }
			}));
		}, U = async () => (k !== null && (l(k), k = null), Promise.resolve());
		u(k, ({ workerId: e, jobId: t, status: n, action: r, data: a }) => {
			let o = `${r}-${t}`;
			if (n === "resolve") i(`[${e}]: Complete ${t}`), b[o].resolve({
				jobId: t,
				data: a
			}), delete b[o];
			else if (n === "reject") if (b[o].reject(a), delete b[o], r === "load" && T(a), v) v(a);
			else throw Error(a);
			else n === "progress" && _({
				...a,
				userJobId: t
			});
		});
		let W = {
			id: g,
			worker: k,
			load: j,
			writeText: N,
			readText: P,
			removeFile: F,
			FS: I,
			reinitialize: z,
			setParameters: B,
			recognize: V,
			detect: H,
			terminate: U
		};
		return M().then(() => L(e)).then(() => R(e, t, h)).then(() => E(W)).catch(() => {}), D;
	};
})), ie = /* @__PURE__ */ a(((e, t) => {
	var n = q();
	t.exports = {
		recognize: async (e, t, r) => {
			let i = await n(t, 1, r);
			return i.recognize(e).finally(async () => {
				await i.terminate();
			});
		},
		detect: async (e, t) => {
			let r = await n("osd", 0, t);
			return r.detect(e).finally(async () => {
				await r.terminate();
			});
		}
	};
})), ae = /* @__PURE__ */ a(((e, t) => {
	t.exports = {
		AFR: "afr",
		AMH: "amh",
		ARA: "ara",
		ASM: "asm",
		AZE: "aze",
		AZE_CYRL: "aze_cyrl",
		BEL: "bel",
		BEN: "ben",
		BOD: "bod",
		BOS: "bos",
		BUL: "bul",
		CAT: "cat",
		CEB: "ceb",
		CES: "ces",
		CHI_SIM: "chi_sim",
		CHI_TRA: "chi_tra",
		CHR: "chr",
		CYM: "cym",
		DAN: "dan",
		DEU: "deu",
		DZO: "dzo",
		ELL: "ell",
		ENG: "eng",
		ENM: "enm",
		EPO: "epo",
		EST: "est",
		EUS: "eus",
		FAS: "fas",
		FIN: "fin",
		FRA: "fra",
		FRK: "frk",
		FRM: "frm",
		GLE: "gle",
		GLG: "glg",
		GRC: "grc",
		GUJ: "guj",
		HAT: "hat",
		HEB: "heb",
		HIN: "hin",
		HRV: "hrv",
		HUN: "hun",
		IKU: "iku",
		IND: "ind",
		ISL: "isl",
		ITA: "ita",
		ITA_OLD: "ita_old",
		JAV: "jav",
		JPN: "jpn",
		KAN: "kan",
		KAT: "kat",
		KAT_OLD: "kat_old",
		KAZ: "kaz",
		KHM: "khm",
		KIR: "kir",
		KOR: "kor",
		KUR: "kur",
		LAO: "lao",
		LAT: "lat",
		LAV: "lav",
		LIT: "lit",
		MAL: "mal",
		MAR: "mar",
		MKD: "mkd",
		MLT: "mlt",
		MSA: "msa",
		MYA: "mya",
		NEP: "nep",
		NLD: "nld",
		NOR: "nor",
		ORI: "ori",
		PAN: "pan",
		POL: "pol",
		POR: "por",
		PUS: "pus",
		RON: "ron",
		RUS: "rus",
		SAN: "san",
		SIN: "sin",
		SLK: "slk",
		SLV: "slv",
		SPA: "spa",
		SPA_OLD: "spa_old",
		SQI: "sqi",
		SRP: "srp",
		SRP_LATN: "srp_latn",
		SWA: "swa",
		SWE: "swe",
		SYR: "syr",
		TAM: "tam",
		TEL: "tel",
		TGK: "tgk",
		TGL: "tgl",
		THA: "tha",
		TIR: "tir",
		TUR: "tur",
		UIG: "uig",
		UKR: "ukr",
		URD: "urd",
		UZB: "uzb",
		UZB_CYRL: "uzb_cyrl",
		VIE: "vie",
		YID: "yid"
	};
})), oe = /* @__PURE__ */ a(((e, t) => {
	t.exports = {
		OSD_ONLY: "0",
		AUTO_OSD: "1",
		AUTO_ONLY: "2",
		AUTO: "3",
		SINGLE_COLUMN: "4",
		SINGLE_BLOCK_VERT_TEXT: "5",
		SINGLE_BLOCK: "6",
		SINGLE_LINE: "7",
		SINGLE_WORD: "8",
		CIRCLE_WORD: "9",
		SINGLE_CHAR: "10",
		SPARSE_TEXT: "11",
		SPARSE_TEXT_OSD: "12",
		RAW_LINE: "13"
	};
})), J = (/* @__PURE__ */ a(((e, t) => {
	p();
	var n = _(), r = q(), i = ie(), a = ae(), o = b(), s = oe(), { setLogging: c } = g();
	t.exports = {
		languages: a,
		OEM: o,
		PSM: s,
		createScheduler: n,
		createWorker: r,
		setLogging: c,
		...i
	};
})))(), Y = [
	36,
	38,
	37
], X = [
	19,
	77,
	55
], se = [
	[
		255,
		255,
		255
	],
	[
		32,
		44,
		51
	],
	[
		31,
		44,
		52
	],
	[
		42,
		47,
		50
	],
	[
		240,
		242,
		245
	],
	[
		228,
		230,
		235
	],
	[
		229,
		229,
		234
	],
	[
		48,
		48,
		48
	],
	Y
], Z = [...[
	[
		217,
		253,
		211
	],
	[
		220,
		248,
		198
	],
	[
		231,
		255,
		219
	],
	X,
	[
		0,
		92,
		75
	],
	[
		0,
		88,
		73
	],
	[
		5,
		97,
		98
	],
	[
		0,
		77,
		64
	],
	[
		8,
		102,
		255
	],
	[
		0,
		132,
		255
	],
	[
		0,
		120,
		255
	],
	[
		0,
		122,
		255
	],
	[
		54,
		68,
		255
	]
].map((e) => ({
	color: e,
	speaker: "agent"
})), ...se.map((e) => ({
	color: e,
	speaker: "customer"
}))];
function ce(e, t, n) {
	let r = -1, i = Infinity;
	for (let [a, { color: [o, s, c] }] of Z.entries()) {
		let l = e - o, u = t - s, d = n - c;
		if (Math.max(Math.abs(l), Math.abs(u), Math.abs(d)) > 12) continue;
		let f = l * l + u * u + d * d;
		f >= i || (r = a, i = f);
	}
	return r >= 0 ? r + 1 : Z.length + 1 + (e >> 4 << 8) + (t >> 4 << 4) + (n >> 4);
}
function le(e) {
	let t = document.createElement("canvas");
	t.width = Math.min(640, e.width), t.height = Math.max(1, Math.round(e.height * t.width / e.width));
	let n = t.getContext("2d", { willReadFrequently: !0 });
	if (!n) return [];
	n.drawImage(e, 0, 0, t.width, t.height);
	let { data: r } = n.getImageData(0, 0, t.width, t.height), i = t.width, a = t.height, o = i * a, s = new Uint16Array(o), c = /* @__PURE__ */ new Map();
	for (let e = 0; e < o; e += 1) {
		let t = r[e * 4], n = r[e * 4 + 1], i = r[e * 4 + 2], a = t << 16 | n << 8 | i, o = c.get(a);
		o === void 0 && (o = ce(t, n, i), c.set(a, o)), s[e] = o;
	}
	let l = Z.findIndex(({ color: e }) => e === X) + 1, u = Z.findIndex(({ color: e }) => e === Y) + 1, d = s.slice(), f = [
		-i - 1,
		-i,
		-i + 1,
		-1,
		1,
		i - 1,
		i,
		i + 1
	];
	for (let e = 1; e < a - 1; e += 1) for (let t = 1; t < i - 1; t += 1) {
		let n = e * i + t;
		d[n] === u && (f.every((e) => d[n + e] === u) || (s[n] = 0));
	}
	let p = new Int32Array(o), m = [], h = e.width / i, g = e.height / a;
	for (let t = 0; t < o; t += 1) {
		let n = s[t];
		if (!n) continue;
		let o = 0, c = (e) => {
			s[e] === n && (s[e] = 0, p[o++] = e);
		};
		c(t);
		let d = i, f = 0, _ = a, v = 0;
		for (let e = 0; e < o; e += 1) {
			let t = p[e], n = t % i, r = Math.floor(t / i);
			d = Math.min(d, n), f = Math.max(f, n), _ = Math.min(_, r), v = Math.max(v, r), n > 0 && c(t - 1), n + 1 < i && c(t + 1), r > 0 && c(t - i), r + 1 < a && c(t + i);
		}
		let y = f + 1 - d, b = v + 1 - _, x = d, S = i - f - 1;
		if (y < i * .07 || y > i * .95 || b < i * .022 || b > i * 1.1 || o < y * b * .44 || Math.min(x, S) < 2 || Math.min(x, S) > i * .22 || Math.abs(x - S) < i * .035) continue;
		let C = n <= Z.length ? Z[n - 1].speaker : "unknown", w = [
			r[t * 4],
			r[t * 4 + 1],
			r[t * 4 + 2]
		];
		C === "unknown" && Math.max(...w) <= 33 && Math.max(...w) - Math.min(...w) <= 8 || (n === u && (d = Math.max(0, d - 1), f = Math.min(i - 1, f + 1), _ = Math.max(0, _ - 1), v = Math.min(a - 1, v + 1)), m.push({
			x: Math.max(0, Math.round(d * h)),
			y: Math.max(0, Math.round(_ * g)),
			width: Math.min(e.width, Math.round((f + 1 - d) * h)),
			height: Math.min(e.height, Math.round((v + 1 - _) * g)),
			speaker: C,
			compactDesktopText: e.width >= 950 && b < i * .055 && (n === u || n === l)
		}));
	}
	let _ = ue(m, r, i, a, h, g), v = m.filter((e) => !_.some(({ caption: t, bottom: n }) => e === t || e.y >= t.y && e.y + e.height <= n && e.x >= t.x - 4 && e.x + e.width <= t.x + t.width + 4)).sort((e, t) => e.y - t.y);
	return v.filter((e) => !v.some((t) => e === t || t.width * t.height <= e.width * e.height ? !1 : Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)) * Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y)) > e.width * e.height * .8));
}
function ue(e, t, n, r, i, a) {
	let o = [];
	for (let s of e) {
		if (s.speaker === "unknown" || s.width < n * i * .16 || s.height < n * a * .06) continue;
		let e = Math.round(s.x / i), c = Math.round(s.width / i), l = Math.round((s.y + s.height) / a) + 2, u = Math.max(4, Math.round(c * .06)), d = e >= 4 ? e - 4 : Math.min(n - 1, e + c + 3);
		function f(i) {
			if (i >= r) return !1;
			let a = (i * n + d) * 4, o = (t[a] + t[a + 1] + t[a + 2]) / 3, s = 0;
			for (let r = 1; r <= 11; r += 1) {
				let a = Math.min(n - 1, e + Math.round(c * r / 12)), l = (i * n + a) * 4, u = t[l], d = t[l + 1], f = t[l + 2];
				Math.max(u, d, f) - Math.min(u, d, f) > 40 && (u + d + f) / 3 > o + 18 && (s += 1);
			}
			return s >= 8;
		}
		if (!f(l) || !f(l + u)) continue;
		let p = l + u, m = 0;
		for (let e = p + 1; e < r && m < Math.max(7, Math.round(c * .12)); e += 1) f(e) ? (p = e, m = 0) : m += 1;
		o.push({
			caption: s,
			bottom: (p + 2) * a
		});
	}
	return o;
}
function de(e, t) {
	let n = Math.max(2, Math.round(e.width * .005)), r = Math.min(e.width - t.x, t.width) - n * 2, i = Math.min(e.height - t.y, t.height) - n * 2;
	if (r < 6 || i < 6) return null;
	let a = Math.max(10, Math.round(e.width * .024)), o = document.createElement("canvas");
	o.width = r + a * 2, o.height = i + a * 2;
	let s = o.getContext("2d", { willReadFrequently: !0 });
	if (!s) return null;
	s.fillStyle = "#fff", s.fillRect(0, 0, o.width, o.height), s.drawImage(e, t.x + n, t.y + n, r, i, a, a, r, i);
	let c = s.getImageData(a, a, r, i), l = c.data, u = (e) => .2126 * l[e] + .7152 * l[e + 1] + .0722 * l[e + 2], d = new Uint32Array(256), f = 0;
	for (let e = 0; e < l.length; e += 44) {
		let t = Math.round(u(e));
		d[t] += 1, d[t] > d[f] && (f = t);
	}
	let p = f < 145, m = p ? 255 - f : f, h = Math.max(112, m - 15), g = Math.min(i * .35, e.width * .029), _ = t.compactDesktopText && p;
	for (let e = 0; e < l.length; e += 4) {
		let t = Math.round(u(e)), n = p ? 255 - t : t, a = e / 4, o = a % r, s = Math.floor(a / r), c = Math.hypot(Math.max(0, g - Math.min(o, r - 1 - o)), Math.max(0, g - Math.min(s, i - 1 - s))) > g, d = _ ? 255 - Math.max(0, Math.min(255, Math.round((t - 194) * 255 / 55))) : Math.min(255, Math.round(n * 255 / h)), f = c ? 255 : d;
		l[e] = l[e + 1] = l[e + 2] = f;
	}
	return s.putImageData(c, a, a), o;
}
//#endregion
//#region recognize-screenshots.ts
var fe = /[\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, pe = /^\s*[\d٠-٩۰-۹]{1,2}\s*[:٫.]\s*[\d٠-٩۰-۹]{2}\s*(?:AM|PM|ص|م)?\s*[✓✔]*\s*$/iu;
async function me(e, t, n) {
	t.throwIfAborted();
	let r = new URL(
		/* @vite-ignore */
		"../HouseGate-Chat-Trial/chat-trial/ocr/",
		import.meta.url
	), i, a = {
		index: -1,
		bubble: 0,
		bubbles: 1
	}, o, s = new Promise((e, t) => {
		o = t;
	}), c = {
		workerPath: new URL("worker.min.js", r).href,
		corePath: r.href,
		langPath: new URL("lang/", r).href,
		workerBlobURL: !1,
		logger: ({ status: e, progress: r }) => {
			e === "recognizing text" && a.index >= 0 && !t.aborted && n({
				index: a.index,
				percent: Math.round((a.bubble + r) * 100 / a.bubbles)
			});
		},
		errorHandler: (e) => {
			i || o(e);
		}
	}, l = () => {}, u = new Promise((e, n) => {
		l = () => n(t.reason), t.addEventListener("abort", l, { once: !0 });
	});
	try {
		let r = (0, J.createWorker)(["ara", "eng"], J.OEM.LSTM_ONLY, c).then(async (e) => {
			if (t.aborted) throw await e.terminate(), t.reason;
			return e;
		});
		i = await Promise.race([
			r,
			s,
			u
		]), await Promise.race([i.setParameters({ tessedit_pageseg_mode: J.PSM.SINGLE_BLOCK }), u]);
		let o = [];
		for (let [r, s] of e.entries()) {
			t.throwIfAborted(), n({
				index: r,
				percent: 0
			});
			let e = [];
			try {
				let n = await Promise.race([he(s), u]), o = le(n);
				for (let [s, c] of o.entries()) {
					t.throwIfAborted(), a = {
						index: r,
						bubble: s,
						bubbles: o.length
					};
					let l = de(n, c);
					if (l) try {
						let t = {
							blocks: !0,
							text: !0
						}, { data: n } = await Promise.race([i.recognize(l, {}, t), u]), r = Q(n);
						if (!_e(r)) {
							let e = ge(l);
							e && (r = Q((await Promise.race([i.recognize(e, {}, t), u])).data));
						}
						e.push({
							text: _e(r) ? r : "",
							speaker: c.speaker
						});
					} catch (e) {
						if (t.aborted) throw e;
					}
				}
			} catch (e) {
				if (t.aborted) throw e;
			}
			o.push({
				index: r,
				messages: e.some(({ text: e }) => e) ? e : []
			}), n({
				index: r,
				percent: 100
			});
		}
		return o;
	} finally {
		t.removeEventListener("abort", l), await i?.terminate();
	}
}
async function he(e) {
	let t = await createImageBitmap(e);
	try {
		let e = Math.min(Math.max(1, 820 / t.width), Math.sqrt(45e5 / (t.width * t.height))), n = document.createElement("canvas");
		n.width = Math.max(1, Math.round(t.width * e)), n.height = Math.max(1, Math.round(t.height * e));
		let r = n.getContext("2d", { willReadFrequently: !0 });
		if (!r) throw Error("image");
		return r.fillStyle = "#fff", r.fillRect(0, 0, n.width, n.height), r.drawImage(t, 0, 0, n.width, n.height), n;
	} finally {
		t.close();
	}
}
function ge(e) {
	let t = document.createElement("canvas");
	t.width = Math.max(1, Math.round(e.width * .58)), t.height = Math.max(1, Math.round(e.height * .58));
	let n = t.getContext("2d");
	return n ? (n.imageSmoothingQuality = "high", n.drawImage(e, 0, 0, t.width, t.height), t) : null;
}
function _e(e) {
	return /[\p{L}\p{N}]/u.test(e);
}
function Q(e) {
	let t = e.blocks?.flatMap((e) => e.paragraphs.flatMap((e) => e.lines));
	return (t?.length ? t.slice().sort((e, t) => e.bbox.y0 - t.bbox.y0).map((e) => e.text) : e.text.split("\n")).map((e) => e.replace(fe, "").trim()).filter((e) => e && !pe.test(e)).join(" ").trim();
}
//#endregion
//#region clients-screenshot.tsx
var $ = (e) => e.trim().replace(/[:\r\n]/gu, " ").replace(/\s+/gu, " "), ve = "image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp", ye = /^(?:image\/(?:png|jpeg|webp))$/i, be = /\.(?:png|jpe?g|webp)$/i;
function xe(e) {
	let { useEffect: t, useRef: n, useState: r } = e;
	return function({ busy: i, english: a, chat: o, agentName: s, clientName: c, onAnalysis: l, onBusyChange: u, onText: d }) {
		let p = (e, t) => a ? t : e, m = new Intl.NumberFormat(a ? "en" : "ar-EG"), [h, g] = r([]), [_, v] = r([]), [y, b] = r(), [x, S] = r(), [C, w] = r(/* @__PURE__ */ new Map()), T = $(y ?? s), E = $(x ?? c), [D, O] = r(!1), [k, A] = r(""), [j, M] = r(!1), [N, P] = r(""), [F, I] = r(""), L = n(null), R = n(0), z = i || D || j;
		t(() => () => L.current?.abort(), []);
		function B(e) {
			if (!e?.length) return;
			let t = Array.from(e), n = t.filter((e) => ye.test(e.type) || !e.type && be.test(e.name)), r = n.map((e) => ({
				id: R.current++,
				file: e
			}));
			g((e) => [...e, ...r]), A(""), I(n.length < t.length ? p("اختار صور بصيغة PNG أو JPG أو WebP.", "Choose PNG, JPG, or WebP images.") : "");
		}
		function V(e, t) {
			g((n) => {
				let r = [...n], [i] = r.splice(e, 1);
				return r.splice(t, 0, i), r;
			});
		}
		async function H() {
			if (!h.length || L.current || i) return;
			let e = new AbortController();
			L.current = e, O(!0), P(""), u(!0), I(""), A(p("جاري تجهيز قراءة الصور…", "Preparing to read images…"));
			try {
				let t = h.map((e, t) => ({
					entry: e,
					index: t
				})).filter(({ entry: e }) => !e.messages?.length), n = [...h];
				if (t.length) {
					let r = await me(t.map(({ entry: e }) => e.file), e.signal, ({ index: e, percent: n }) => {
						A(p("جاري قراءة الصورة ", "Reading image ") + m.format(t[e].index + 1) + p(" من ", " of ") + m.format(h.length) + "… " + m.format(n) + p("٪", "%"));
					});
					for (let { index: e, messages: i } of r) {
						if (!i.length) continue;
						let r = t[e].index;
						n[r] = {
							...n[r],
							messages: i
						};
					}
				}
				e.signal.throwIfAborted();
				let r = n.flatMap((e, t) => e.messages?.length ? [] : [m.format(t + 1)]);
				if (r.length) {
					g(n), I(p("القراءة ماطلّعتش نص واضح من الصور دي (", "Could not read these images (") + r.join(p("، ", ", ")) + p("). جرّب صورة أوضح تظهر فقاعات الشات، أو شيلها من القائمة.", "). Try a clearer screenshot with visible chat bubbles, or remove it.")), A(n.some(({ messages: e }) => e?.length) ? p("النص المقروء جاهز. كمّل الصور الباقية أو شيلها واضغط «اقرأ الصور».", "The readable text is ready. Replace or remove the remaining images, then select Read images.") : "");
					return;
				}
				v((e) => [...e, ...n.flatMap(({ messages: e }) => (e ?? []).map((e) => ({
					...e,
					id: R.current++
				})))]), g([]), A(p("راجع كل رسالة وصاحبها، وبعدها أضف الرسايل لخانة المحادثة.", "Review each message and sender, then add the messages to the conversation."));
			} catch {
				A(e.signal.aborted ? p("وقّفنا قراءة الصور.", "Image reading stopped.") : ""), e.signal.aborted || I(p("حصلت مشكلة في تشغيل قراءة الصور. جرّب تفتح الصفحة تاني.", "Image reading could not start. Reload the page and try again."));
			} finally {
				L.current === e && (L.current = null, O(!1), u(!1));
			}
		}
		function U(e, t) {
			v((n) => n.map((n) => n.id === e ? {
				...n,
				...t
			} : n)), P("");
		}
		function W() {
			if (!T || !E || T.toLocaleLowerCase() === E.toLocaleLowerCase()) {
				I(p("اكتب اسمك واسم العميل، وكل واحد يبقى باسم مختلف.", "Enter a different name for you and for the customer."));
				return;
			}
			if (_.some((e) => !e.text.trim())) {
				I(p("في رسالة ما اتقرتش. اكتب نصها أو شيلها قبل الإضافة.", "A message could not be read. Enter its text or remove it before adding."));
				return;
			}
			let e = _;
			if (!e.length || e.some((e) => e.speaker === "unknown")) {
				I(p("حدّد صاحب كل رسالة قبل الإضافة.", "Choose a sender for every message before adding it."));
				return;
			}
			let t = new Map(C);
			for (let [e, n] of [[T, "agent"], [E, "customer"]]) {
				let r = e.toLocaleLowerCase();
				if (t.has(r) && t.get(r) !== n) {
					I(p("الاسم ده مستخدم بالفعل لطرف تاني في نفس الشات.", "That name is already assigned to the other sender in this conversation."));
					return;
				}
				t.set(r, n);
			}
			w(t), v([]), I(""), P(""), d(e.map(({ speaker: e, text: t }) => (e === "agent" ? T : E) + ": " + t.trim().replace(/\s*\r?\n\s*/gu, " ")).join("\n")), A(p("الرسايل اتضافت بالأسماء في خانة المحادثة.", "The named messages were added to the conversation."));
		}
		function G() {
			let e = o.split(/\r?\n/u), t = e.map((e) => {
				let t = e.indexOf(":");
				if (t < 0) return e;
				let n = C.get($(e.slice(0, t)).toLocaleLowerCase());
				return n ? (n === "agent" ? "الموظف: " : "العميل: ") + e.slice(t + 1).trim() : e;
			});
			return {
				sourceLines: e,
				modelLines: t,
				text: t.join("\n")
			};
		}
		async function K() {
			if (!o.trim() || L.current || i) return;
			let e = G();
			if (e.text.trim().length > 7500) {
				I(p("اختار جزء أقصر من الشات عشان تحلّله محليًا.", "Use a shorter conversation for local analysis."));
				return;
			}
			let t = new AbortController();
			L.current = t, M(!0), u(!0), I(""), P(""), A(p("جاري تجهيز موديل التحليل…", "Preparing the analysis model…"));
			try {
				let n = await f(e.text, t.signal, (e, t) => {
					e === "analyzing" ? A(p("الموديل بيقرأ سياق الشات…", "Reading the conversation…")) : t !== void 0 && t < 100 && A(p("جاري تنزيل الموديل… ", "Downloading model… ") + m.format(t) + p("٪", "%"));
				});
				t.signal.throwIfAborted();
				let r = n.evidence, i = r ? e.modelLines.findIndex((e) => e.trim().startsWith(r)) : -1;
				P(i >= 0 ? e.sourceLines[i].trim() : r), l(n.score, n.reason), A(n.score === null ? p("اهتمام العميل لسه مش واضح من الشات.", "The customer's interest is unclear.") : p("درجة الاهتمام ظهرت في الفورم. راجعها قبل الحفظ.", "Review the interest score in the form before saving."));
			} catch (e) {
				if (t.signal.aborted) A(p("وقّفنا التحليل.", "Analysis stopped."));
				else {
					A("");
					let t = e instanceof Error ? e.message : "";
					I(t === "length" ? p("اختار جزء أقصر من الشات عشان تحلّله محليًا.", "Use a shorter conversation for local analysis.") : t === "analysis_window_closed" ? p("نافذة التحليل اتقفلت قبل النتيجة. جرّب تاني وسيبها مفتوحة لحد ما يخلص.", "The analysis window closed early. Try again and leave it open until the result.") : p("تعذّر التحليل المحلي على المتصفح ده. جرّب تاني.", "Local analysis failed in this browser. Try again."));
				}
			} finally {
				L.current === t && (L.current = null, M(!1), u(!1));
			}
		}
		return /* @__PURE__ */ e.createElement("section", {
			className: "client-full-field client-import",
			"aria-labelledby": "screenshot-heading"
		}, /* @__PURE__ */ e.createElement("h2", { id: "screenshot-heading" }, p("سكرين شوتس الشات", "Chat screenshots")), /* @__PURE__ */ e.createElement("p", { id: "screenshot-help" }, p("اختار صورة أو أكتر ورتّبهم من أول الشات لآخره.", "Choose one or more screenshots in conversation order.")), /* @__PURE__ */ e.createElement("label", {
			className: "upload-label",
			htmlFor: "screenshot-files"
		}, p("اختار سكرين شوتس", "Choose chat screenshots")), /* @__PURE__ */ e.createElement("input", {
			id: "screenshot-files",
			type: "file",
			multiple: !0,
			accept: ve,
			disabled: z,
			"aria-describedby": "screenshot-help",
			onChange: (e) => {
				B(e.currentTarget.files), e.currentTarget.value = "";
			}
		}), h.length > 0 && /* @__PURE__ */ e.createElement("ol", {
			className: "client-import-voices",
			"aria-label": p("ترتيب الصور", "Screenshot order")
		}, h.map(({ id: t, file: n }, r) => /* @__PURE__ */ e.createElement("li", { key: t }, /* @__PURE__ */ e.createElement("bdi", { className: "screenshot-name" }, n.name), /* @__PURE__ */ e.createElement("div", { className: "clients-toolbar" }, /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z || r === 0,
			"aria-label": p("طلّع الصورة ", "Move image ") + m.format(r + 1) + p(" لفوق", " up"),
			onClick: () => V(r, r - 1)
		}, "↑"), /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z || r === h.length - 1,
			"aria-label": p("نزّل الصورة ", "Move image ") + m.format(r + 1) + p(" لتحت", " down"),
			onClick: () => V(r, r + 1)
		}, "↓"), /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z,
			"aria-label": p("شيل الصورة ", "Remove image ") + m.format(r + 1),
			onClick: () => g((e) => e.filter((e) => e.id !== t))
		}, p("شيل", "Remove")))))), h.length > 0 && /* @__PURE__ */ e.createElement("div", { className: "clients-toolbar" }, /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z,
			onClick: () => void H()
		}, p("اقرأ الصور", "Read images")), D && /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			onClick: () => L.current?.abort()
		}, p("إيقاف قراءة الصور", "Stop reading images"))), _.length > 0 && /* @__PURE__ */ e.createElement("section", {
			className: "client-full-field client-import",
			"aria-label": p("راجع رسايل الشات", "Review chat messages")
		}, /* @__PURE__ */ e.createElement("div", { className: "client-fields" }, /* @__PURE__ */ e.createElement("label", null, p("اسمك على الشات", "Your name"), /* @__PURE__ */ e.createElement("input", {
			value: y ?? s,
			maxLength: 120,
			disabled: z,
			onChange: (e) => b(e.target.value)
		})), /* @__PURE__ */ e.createElement("label", null, p("اسم العميل في الشات", "Customer's name"), /* @__PURE__ */ e.createElement("input", {
			value: x ?? c,
			maxLength: 120,
			disabled: z,
			onChange: (e) => S(e.target.value)
		}))), /* @__PURE__ */ e.createElement("ol", {
			className: "client-import-voices",
			"aria-label": p("رسايل الشات بالترتيب", "Messages in order")
		}, _.map((t, n) => {
			let r = m.format(n + 1);
			return /* @__PURE__ */ e.createElement("li", {
				key: t.id,
				className: "client-import"
			}, /* @__PURE__ */ e.createElement("div", { className: "clients-toolbar" }, /* @__PURE__ */ e.createElement("label", null, p("صاحب الرسالة ", "Sender of message ") + r, /* @__PURE__ */ e.createElement("select", {
				value: t.speaker,
				disabled: z,
				onChange: (e) => U(t.id, { speaker: e.target.value })
			}, /* @__PURE__ */ e.createElement("option", { value: "unknown" }, p("اختار صاحب الرسالة", "Choose a sender")), /* @__PURE__ */ e.createElement("option", { value: "agent" }, T || p("أنا", "Me")), /* @__PURE__ */ e.createElement("option", { value: "customer" }, E || p("العميل", "Customer")))), /* @__PURE__ */ e.createElement("button", {
				type: "button",
				className: "button secondary",
				disabled: z,
				onClick: () => v((e) => e.filter((e) => e.id !== t.id)),
				"aria-label": p("شيل الرسالة ", "Remove message ") + r
			}, p("شيل", "Remove"))), /* @__PURE__ */ e.createElement("textarea", {
				rows: 2,
				dir: "auto",
				value: t.text,
				disabled: z,
				"aria-label": p("نص الرسالة ", "Text of message ") + r,
				placeholder: p("اكتب النص لو الصورة ما اتقرتش", "Enter text if the image could not be read"),
				onChange: (e) => U(t.id, { text: e.target.value })
			}));
		})), /* @__PURE__ */ e.createElement("div", { className: "clients-toolbar" }, /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z,
			onClick: W
		}, p("أضف الرسايل بالأسماء", "Add messages with names")))), /* @__PURE__ */ e.createElement("p", {
			className: "client-full-field",
			role: "status"
		}, k), /* @__PURE__ */ e.createElement("div", { className: "clients-toolbar" }, /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			disabled: z || _.length > 0 || !o.trim(),
			onClick: () => void K()
		}, p("حلّل الاهتمام مجانًا", "Analyze interest locally")), j && /* @__PURE__ */ e.createElement("button", {
			type: "button",
			className: "button secondary",
			onClick: () => L.current?.abort()
		}, p("إيقاف التحليل", "Stop analysis"))), N && /* @__PURE__ */ e.createElement("blockquote", { dir: "auto" }, N), F && /* @__PURE__ */ e.createElement("p", {
			className: "error",
			role: "alert"
		}, F));
	};
}
//#endregion
export { xe as createScreenshotInput };
