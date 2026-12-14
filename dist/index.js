/**
* @vue/shared v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function jn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const ce = {}, Ft = [], nt = () => {
}, Gi = () => !1, Bs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ws = (e) => e.startsWith("onUpdate:"), _e = Object.assign, On = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, ul = Object.prototype.hasOwnProperty, re = (e, t) => ul.call(e, t), B = Array.isArray, _t = (e) => hs(e) === "[object Map]", Os = (e) => hs(e) === "[object Set]", ui = (e) => hs(e) === "[object Date]", G = (e) => typeof e == "function", pe = (e) => typeof e == "string", it = (e) => typeof e == "symbol", ae = (e) => e !== null && typeof e == "object", Ui = (e) => (ae(e) || G(e)) && G(e.then) && G(e.catch), Yi = Object.prototype.toString, hs = (e) => Yi.call(e), fl = (e) => hs(e).slice(8, -1), Xi = (e) => hs(e) === "[object Object]", Rn = (e) => pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ts = /* @__PURE__ */ jn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Gs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, dl = /-\w/g, Ge = Gs(
  (e) => e.replace(dl, (t) => t.slice(1).toUpperCase())
), pl = /\B([A-Z])/g, jt = Gs(
  (e) => e.replace(pl, "-$1").toLowerCase()
), Ki = Gs((e) => e.charAt(0).toUpperCase() + e.slice(1)), cn = Gs(
  (e) => e ? `on${Ki(e)}` : ""
), st = (e, t) => !Object.is(e, t), Ns = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, $i = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, kn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fi;
const Us = () => fi || (fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ee(e) {
  if (B(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = pe(n) ? vl(n) : Ee(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (pe(e) || ae(e))
    return e;
}
const hl = /;(?![^(]*\))/g, gl = /:([^]+)/, ml = /\/\*[^]*?\*\//g;
function vl(e) {
  const t = {};
  return e.replace(ml, "").split(hl).forEach((s) => {
    if (s) {
      const n = s.split(gl);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Vt(e) {
  let t = "";
  if (pe(e))
    t = e;
  else if (B(e))
    for (let s = 0; s < e.length; s++) {
      const n = Vt(e[s]);
      n && (t += n + " ");
    }
  else if (ae(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const bl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", yl = /* @__PURE__ */ jn(bl);
function Qi(e) {
  return !!e || e === "";
}
function wl(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++)
    s = Ys(e[n], t[n]);
  return s;
}
function di(e, t) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), n = new Uint8Array(s.length);
  for (const i of e) {
    let r = -1;
    for (let l = 0; l < s.length; l++)
      if (!n[l] && Ys(i, s[l])) {
        r = l;
        break;
      }
    if (r < 0) return !1;
    n[r] = 1;
  }
  return !0;
}
function Ys(e, t) {
  if (e === t) return !0;
  let s = ui(e), n = ui(t);
  if (s || n)
    return s && n ? e.getTime() === t.getTime() : !1;
  if (s = it(e), n = it(t), s || n)
    return e === t;
  if (s = B(e), n = B(t), s || n)
    return s && n ? wl(e, t) : !1;
  if (s = ae(e), n = ae(t), s || n) {
    if (!s || !n)
      return !1;
    if (s = _t(e), n = _t(t), s || n || (s = Os(e), n = Os(t), s || n))
      return s && n ? di(e, t) : !1;
    const i = Object.keys(e).length, r = Object.keys(t).length;
    if (i !== r)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), a = t.hasOwnProperty(l);
      if (o && !a || !o && a || !Ys(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
const qi = (e) => !!(e && e.__v_isRef === !0), oe = (e) => pe(e) ? e : e == null ? "" : B(e) || ae(e) && (e.toString === Yi || !G(e.toString)) ? qi(e) ? oe(e.value) : JSON.stringify(e, er, 2) : String(e), er = (e, t) => qi(t) ? er(e, t.value) : _t(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, i], r) => (s[un(n, r) + " =>"] = i, s),
    {}
  )
} : Os(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => un(s))
} : it(t) ? un(t) : ae(t) && !B(t) && !Xi(t) ? String(t) : t, un = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    it(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ie;
class Ml {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ie && (Ie.active ? (this.parent = Ie, this.index = (Ie.scopes || (Ie.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, s = n.length; t < s; t++)
          n[t].pause();
      }
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, s = i.length; t < s; t++)
          i[t].resume();
      }
      const n = this.effects.slice();
      for (t = 0, s = n.length; t < s; t++)
        n[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = Ie;
      try {
        return Ie = this, t();
      } finally {
        Ie = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ie, Ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ie === this)
        Ie = this.prevScope;
      else {
        let t = Ie;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        const i = this.scopes.slice();
        for (s = 0, n = i.length; s < n; s++)
          i[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Il() {
  return Ie;
}
let ue;
const fn = /* @__PURE__ */ new WeakSet();
class tr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ie && (Ie.active ? Ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, fn.has(this) && (fn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || nr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, pi(this), ir(this);
    const t = ue, s = Ue;
    ue = this, Ue = !0;
    try {
      return this.fn();
    } finally {
      rr(this), ue = t, Ue = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Zn(t);
      this.deps = this.depsTail = void 0, pi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? fn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    In(this) && this.run();
  }
  get dirty() {
    return In(this);
  }
}
let sr = 0, ss, ns;
function nr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ns, ns = e;
    return;
  }
  e.next = ss, ss = e;
}
function Hn() {
  sr++;
}
function Ln() {
  if (--sr > 0)
    return;
  if (ns) {
    let t = ns;
    for (ns = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; ss; ) {
    let t = ss;
    for (ss = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function ir(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rr(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), Zn(n), _l(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function In(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (lr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function lr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === os) || (e.globalVersion = os, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !In(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = ue, n = Ue;
  ue = e, Ue = !0;
  try {
    ir(e);
    const i = e.fn(e._value);
    (t.version === 0 || st(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ue = s, Ue = n, rr(e), e.flags &= -3;
  }
}
function Zn(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      Zn(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function _l(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let Ue = !0;
const or = [];
function dt() {
  or.push(Ue), Ue = !1;
}
function pt() {
  const e = or.pop();
  Ue = e === void 0 ? !0 : e;
}
function pi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = s;
    }
  }
}
let os = 0;
class Al {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Fn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ue || ue === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== ue)
      s = this.activeLink = new Al(ue, this), ue.deps ? (s.prevDep = ue.depsTail, ue.depsTail.nextDep = s, ue.depsTail = s) : ue.deps = ue.depsTail = s, ar(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = ue.depsTail, s.nextDep = void 0, ue.depsTail.nextDep = s, ue.depsTail = s, ue.deps === s && (ue.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, os++, this.notify(t);
  }
  notify(t) {
    Hn();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ln();
    }
  }
}
function ar(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ar(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const _n = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ Symbol(
  ""
), An = /* @__PURE__ */ Symbol(
  ""
), as = /* @__PURE__ */ Symbol(
  ""
);
function Ae(e, t, s) {
  if (Ue && ue) {
    let n = _n.get(e);
    n || _n.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new Fn()), i.map = n, i.key = s), i.track();
  }
}
function ut(e, t, s, n, i, r) {
  const l = _n.get(e);
  if (!l) {
    os++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Hn(), t === "clear")
    l.forEach(o);
  else {
    const a = B(e), d = a && Rn(s);
    if (a && s === "length") {
      const f = Number(n);
      l.forEach((p, I) => {
        (I === "length" || I === as || !it(I) && I >= f) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), d && o(l.get(as)), t) {
        case "add":
          a ? d && o(l.get("length")) : (o(l.get(Pt)), _t(e) && o(l.get(An)));
          break;
        case "delete":
          a || (o(l.get(Pt)), _t(e) && o(l.get(An)));
          break;
        case "set":
          _t(e) && o(l.get(Pt));
          break;
      }
  }
  Ln();
}
function kt(e) {
  const t = /* @__PURE__ */ ie(e);
  return t === e ? t : (Ae(t, "iterate", as), /* @__PURE__ */ Ve(e) ? t : t.map(Ye));
}
function Xs(e) {
  return Ae(e = /* @__PURE__ */ ie(e), "iterate", as), e;
}
function et(e, t) {
  return /* @__PURE__ */ ht(e) ? Wt(/* @__PURE__ */ zt(e) ? Ye(t) : t) : Ye(t);
}
const Cl = {
  __proto__: null,
  [Symbol.iterator]() {
    return dn(this, Symbol.iterator, (e) => et(this, e));
  },
  concat(...e) {
    return kt(this).concat(
      ...e.map((t) => B(t) ? kt(t) : t)
    );
  },
  entries() {
    return dn(this, "entries", (e) => (e[1] = et(this, e[1]), e));
  },
  every(e, t) {
    return lt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return lt(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => et(this, n)),
      arguments
    );
  },
  find(e, t) {
    return lt(
      this,
      "find",
      e,
      t,
      (s) => et(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return lt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return lt(
      this,
      "findLast",
      e,
      t,
      (s) => et(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return lt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return lt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return pn(this, "includes", e);
  },
  indexOf(...e) {
    return pn(this, "indexOf", e);
  },
  join(e) {
    return kt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return pn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return lt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Xt(this, "pop");
  },
  push(...e) {
    return Xt(this, "push", e);
  },
  reduce(e, ...t) {
    return hi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hi(this, "reduceRight", e, t);
  },
  shift() {
    return Xt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return lt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Xt(this, "splice", e);
  },
  toReversed() {
    return kt(this).toReversed();
  },
  toSorted(e) {
    return kt(this).toSorted(e);
  },
  toSpliced(...e) {
    return kt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Xt(this, "unshift", e);
  },
  values() {
    return dn(this, "values", (e) => et(this, e));
  }
};
function dn(e, t, s) {
  const n = Xs(e), i = n[t]();
  return n !== e && !/* @__PURE__ */ Ve(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = s(r.value)), r;
  }), i;
}
const xl = Array.prototype;
function lt(e, t, s, n, i, r) {
  const l = Xs(e), o = l !== e && !/* @__PURE__ */ Ve(e), a = l[t];
  if (a !== xl[t]) {
    const p = a.apply(e, r);
    return o ? Ye(p) : p;
  }
  let d = s;
  l !== e && (o ? d = function(p, I) {
    return s.call(this, et(e, p), I, e);
  } : s.length > 2 && (d = function(p, I) {
    return s.call(this, p, I, e);
  }));
  const f = a.call(l, d, n);
  return o && i ? i(f) : f;
}
function hi(e, t, s, n) {
  const i = Xs(e), r = i !== e && !/* @__PURE__ */ Ve(e);
  let l = s, o = !1;
  i !== e && (r ? (o = n.length === 0, l = function(d, f, p) {
    return o && (o = !1, d = et(e, d)), s.call(this, d, et(e, f), p, e);
  }) : s.length > 3 && (l = function(d, f, p) {
    return s.call(this, d, f, p, e);
  }));
  const a = i[t](l, ...n);
  return o ? et(e, a) : a;
}
function pn(e, t, s) {
  const n = /* @__PURE__ */ ie(e);
  Ae(n, "iterate", as);
  const i = n[t](...s);
  return (i === -1 || i === !1) && /* @__PURE__ */ Bn(s[0]) ? (s[0] = /* @__PURE__ */ ie(s[0]), n[t](...s)) : i;
}
function Xt(e, t, s = []) {
  dt(), Hn();
  const n = (/* @__PURE__ */ ie(e))[t].apply(e, s);
  return Ln(), pt(), n;
}
const Sl = /* @__PURE__ */ jn("__proto__,__v_isRef,__isVue"), cr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(it)
);
function Tl(e) {
  it(e) || (e = String(e));
  const t = /* @__PURE__ */ ie(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class ur {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (s === "__v_isReactive")
      return !i;
    if (s === "__v_isReadonly")
      return i;
    if (s === "__v_isShallow")
      return r;
    if (s === "__v_raw")
      return n === (i ? r ? Hl : hr : r ? pr : dr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = B(t);
    if (!i) {
      let a;
      if (l && (a = Cl[s]))
        return a;
      if (s === "hasOwnProperty")
        return Tl;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ce(t) ? t : n
    );
    if ((it(s) ? cr.has(s) : Sl(s)) || (i || Ae(t, "get", s), r))
      return o;
    if (/* @__PURE__ */ Ce(o)) {
      const a = l && Rn(s) ? o : o.value;
      return i && ae(a) ? /* @__PURE__ */ xn(a) : a;
    }
    return ae(o) ? i ? /* @__PURE__ */ xn(o) : /* @__PURE__ */ cs(o) : o;
  }
}
class fr extends ur {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    const l = B(t) && Rn(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ ht(r);
      if (!/* @__PURE__ */ Ve(n) && !/* @__PURE__ */ ht(n) && (r = /* @__PURE__ */ ie(r), n = /* @__PURE__ */ ie(n)), !l && /* @__PURE__ */ Ce(r) && !/* @__PURE__ */ Ce(n))
        return d || (r.value = n), !0;
    }
    const o = l ? Number(s) < t.length : re(t, s), a = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ Ce(t) ? t : i
    );
    return t === /* @__PURE__ */ ie(i) && a && (o ? st(n, r) && ut(t, "set", s, n) : ut(t, "add", s, n)), a;
  }
  deleteProperty(t, s) {
    const n = re(t, s);
    t[s];
    const i = Reflect.deleteProperty(t, s);
    return i && n && ut(t, "delete", s, void 0), i;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!it(s) || !cr.has(s)) && Ae(t, "has", s), n;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      B(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Dl extends ur {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const Nl = /* @__PURE__ */ new fr(), Pl = /* @__PURE__ */ new Dl(), zl = /* @__PURE__ */ new fr(!0);
const Cn = (e) => e, Is = (e) => Reflect.getPrototypeOf(e);
function El(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = /* @__PURE__ */ ie(i), l = _t(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = i[e](...n), f = s ? Cn : t ? Wt : Ye;
    return !t && Ae(
      r,
      "iterate",
      a ? An : Pt
    ), _e(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: p, done: I } = d.next();
          return I ? { value: p, done: I } : {
            value: o ? [f(p[0]), f(p[1])] : f(p),
            done: I
          };
        }
      }
    );
  };
}
function _s(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jl(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ ie(r), o = /* @__PURE__ */ ie(i);
      e || (st(i, o) && Ae(l, "get", i), Ae(l, "get", o));
      const { has: a } = Is(l), d = t ? Cn : e ? Wt : Ye;
      if (a.call(l, i))
        return d(r.get(i));
      if (a.call(l, o))
        return d(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ae(/* @__PURE__ */ ie(i), "iterate", Pt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ ie(r), o = /* @__PURE__ */ ie(i);
      return e || (st(i, o) && Ae(l, "has", i), Ae(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = /* @__PURE__ */ ie(o), d = t ? Cn : e ? Wt : Ye;
      return !e && Ae(a, "iterate", Pt), o.forEach((f, p) => i.call(r, d(f), d(p), l));
    }
  };
  return _e(
    s,
    e ? {
      add: _s("add"),
      set: _s("set"),
      delete: _s("delete"),
      clear: _s("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ ie(this), l = Is(r), o = /* @__PURE__ */ ie(i), a = !t && !/* @__PURE__ */ Ve(i) && !/* @__PURE__ */ ht(i) ? o : i;
        return l.has.call(r, a) || st(i, a) && l.has.call(r, i) || st(o, a) && l.has.call(r, o) || (r.add(a), ut(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ Ve(r) && !/* @__PURE__ */ ht(r) && (r = /* @__PURE__ */ ie(r));
        const l = /* @__PURE__ */ ie(this), { has: o, get: a } = Is(l);
        let d = o.call(l, i);
        d || (i = /* @__PURE__ */ ie(i), d = o.call(l, i));
        const f = a.call(l, i);
        return l.set(i, r), d ? st(r, f) && ut(l, "set", i, r) : ut(l, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ ie(this), { has: l, get: o } = Is(r);
        let a = l.call(r, i);
        a || (i = /* @__PURE__ */ ie(i), a = l.call(r, i)), o && o.call(r, i);
        const d = r.delete(i);
        return a && ut(r, "delete", i, void 0), d;
      },
      clear() {
        const i = /* @__PURE__ */ ie(this), r = i.size !== 0, l = i.clear();
        return r && ut(
          i,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    s[i] = El(i, e, t);
  }), s;
}
function Vn(e, t) {
  const s = jl(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    re(s, i) && i in n ? s : n,
    i,
    r
  );
}
const Ol = {
  get: /* @__PURE__ */ Vn(!1, !1)
}, Rl = {
  get: /* @__PURE__ */ Vn(!1, !0)
}, kl = {
  get: /* @__PURE__ */ Vn(!0, !1)
};
const dr = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), Hl = /* @__PURE__ */ new WeakMap();
function Ll(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function cs(e) {
  return /* @__PURE__ */ ht(e) ? e : Jn(
    e,
    !1,
    Nl,
    Ol,
    dr
  );
}
// @__NO_SIDE_EFFECTS__
function Zl(e) {
  return Jn(
    e,
    !1,
    zl,
    Rl,
    pr
  );
}
// @__NO_SIDE_EFFECTS__
function xn(e) {
  return Jn(
    e,
    !0,
    Pl,
    kl,
    hr
  );
}
function Jn(e, t, s, n, i) {
  if (!ae(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const l = Ll(fl(e));
  if (l === 0)
    return e;
  const o = new Proxy(
    e,
    l === 2 ? n : s
  );
  return i.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
  return /* @__PURE__ */ ht(e) ? /* @__PURE__ */ zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ht(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Bn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ie(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ie(t) : e;
}
function Fl(e) {
  return !re(e, "__v_skip") && Object.isExtensible(e) && $i(e, "__v_skip", !0), e;
}
const Ye = (e) => ae(e) ? /* @__PURE__ */ cs(e) : e, Wt = (e) => ae(e) ? /* @__PURE__ */ xn(e) : e;
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function le(e) {
  return gr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Vl(e) {
  return gr(e, !0);
}
function gr(e, t) {
  return /* @__PURE__ */ Ce(e) ? e : new Jl(e, t);
}
class Jl {
  constructor(t, s) {
    this.dep = new Fn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : /* @__PURE__ */ ie(t), this._value = s ? t : Ye(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Ve(t) || /* @__PURE__ */ ht(t);
    t = n ? t : /* @__PURE__ */ ie(t), st(t, s) && (this._rawValue = t, this._value = n ? t : Ye(t), this.dep.trigger());
  }
}
function ve(e) {
  return /* @__PURE__ */ Ce(e) ? e.value : e;
}
const Bl = {
  get: (e, t, s) => t === "__v_raw" ? e : ve(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return /* @__PURE__ */ Ce(i) && !/* @__PURE__ */ Ce(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function mr(e) {
  return /* @__PURE__ */ zt(e) ? e : new Proxy(e, Bl);
}
class Wl {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Fn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = os - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return nr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return lr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Gl(e, t, s = !1) {
  let n, i;
  return G(e) ? n = e : (n = e.get, i = e.set), new Wl(n, i, s);
}
const As = {}, Rs = /* @__PURE__ */ new WeakMap();
let Dt;
function Ul(e, t = !1, s = Dt) {
  if (s) {
    let n = Rs.get(s);
    n || Rs.set(s, n = []), n.push(e);
  }
}
function Yl(e, t, s = ce) {
  const { immediate: n, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = s, d = (D) => i ? D : /* @__PURE__ */ Ve(D) || i === !1 || i === 0 ? ft(D, 1) : ft(D);
  let f, p, I, A, S = !1, T = !1;
  if (/* @__PURE__ */ Ce(e) ? (p = () => e.value, S = /* @__PURE__ */ Ve(e)) : /* @__PURE__ */ zt(e) ? (p = () => d(e), S = !0) : B(e) ? (T = !0, S = e.some((D) => /* @__PURE__ */ zt(D) || /* @__PURE__ */ Ve(D)), p = () => e.map((D) => {
    if (/* @__PURE__ */ Ce(D))
      return D.value;
    if (/* @__PURE__ */ zt(D))
      return d(D);
    if (G(D))
      return a ? a(D, 2) : D();
  })) : G(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (I) {
      dt();
      try {
        I();
      } finally {
        pt();
      }
    }
    const D = Dt;
    Dt = f;
    try {
      return a ? a(e, 3, [A]) : e(A);
    } finally {
      Dt = D;
    }
  } : p = nt, t && i) {
    const D = p, U = i === !0 ? 1 / 0 : i;
    p = () => ft(D(), U);
  }
  const z = Il(), Z = () => {
    f.stop(), z && z.active && On(z.effects, f);
  };
  if (r && t) {
    const D = t;
    t = (...U) => {
      const E = D(...U);
      return Z(), E;
    };
  }
  let C = T ? new Array(e.length).fill(As) : As;
  const k = (D) => {
    if (!(!(f.flags & 1) || !f.dirty && !D))
      if (t) {
        const U = f.run();
        if (D || i || S || (T ? U.some((E, O) => st(E, C[O])) : st(U, C))) {
          I && I();
          const E = Dt;
          Dt = f;
          try {
            const O = [
              U,
              // pass undefined as the old value when it's changed for the first time
              C === As ? void 0 : T && C[0] === As ? [] : C,
              A
            ];
            C = U, a ? a(t, 3, O) : (
              // @ts-expect-error
              t(...O)
            );
          } finally {
            Dt = E;
          }
        }
      } else
        f.run();
  };
  return o && o(k), f = new tr(p), f.scheduler = l ? () => l(k, !1) : k, A = (D) => Ul(D, !1, f), I = f.onStop = () => {
    const D = Rs.get(f);
    if (D) {
      if (a)
        a(D, 4);
      else
        for (const U of D) U();
      Rs.delete(f);
    }
  }, t ? n ? k(!0) : C = f.run() : l ? l(k.bind(null, !0), !0) : f.run(), Z.pause = f.pause.bind(f), Z.resume = f.resume.bind(f), Z.stop = Z, Z;
}
function ft(e, t = 1 / 0, s) {
  if (t <= 0 || !ae(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ Ce(e))
    ft(e.value, t, s);
  else if (B(e))
    for (let n = 0; n < e.length; n++)
      ft(e[n], t, s);
  else if (Os(e) || _t(e))
    e.forEach((n) => {
      ft(n, t, s);
    });
  else if (Xi(e)) {
    for (const n in e)
      ft(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && ft(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function gs(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    Ks(i, t, s);
  }
}
function Xe(e, t, s, n) {
  if (G(e)) {
    const i = gs(e, t, s, n);
    return i && Ui(i) && i.catch((r) => {
      Ks(r, t, s);
    }), i;
  }
  if (B(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Xe(e[r], t, s, n));
    return i;
  }
}
function Ks(e, t, s, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ce;
  if (t) {
    let o = t.parent;
    const a = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; o; ) {
      const f = o.ec;
      if (f) {
        for (let p = 0; p < f.length; p++)
          if (f[p](e, a, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (r) {
      dt(), gs(r, null, 10, [
        e,
        a,
        d
      ]), pt();
      return;
    }
  }
  Xl(e, s, i, n, l);
}
function Xl(e, t, s, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const De = [];
let qe = -1;
const Jt = [];
let It = null, Lt = 0;
const vr = /* @__PURE__ */ Promise.resolve();
let ks = null;
function Kl(e) {
  const t = ks || vr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $l(e) {
  let t = qe + 1, s = De.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = De[n], r = us(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Wn(e) {
  if (!(e.flags & 1)) {
    const t = us(e), s = De[De.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= us(s) ? De.push(e) : De.splice($l(t), 0, e), e.flags |= 1, br();
  }
}
function br() {
  ks || (ks = vr.then(wr));
}
function Ql(e) {
  if (!B(e))
    It && e.id === -1 ? It.splice(Lt + 1, 0, e) : e.flags & 1 || (Jt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Jt.push(e[t]);
  br();
}
function gi(e, t, s = qe + 1) {
  for (; s < De.length; s++) {
    const n = De[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      De.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function yr(e) {
  if (Jt.length) {
    const t = [...new Set(Jt)].sort(
      (s, n) => us(s) - us(n)
    );
    if (Jt.length = 0, It) {
      for (let s = 0; s < t.length; s++)
        It.push(t[s]);
      return;
    }
    for (It = t, Lt = 0; Lt < It.length; Lt++) {
      const s = It[Lt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    It = null, Lt = 0;
  }
}
const us = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function wr(e) {
  try {
    for (qe = 0; qe < De.length; qe++) {
      const t = De[qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), gs(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; qe < De.length; qe++) {
      const t = De[qe];
      t && (t.flags &= -2);
    }
    qe = -1, De.length = 0, yr(), ks = null, (De.length || Jt.length) && wr();
  }
}
let Fe = null, Mr = null;
function Hs(e) {
  const t = Fe;
  return Fe = e, Mr = e && e.type.__scopeId || null, t;
}
function ql(e, t = Fe, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && Ti(-1);
    const r = Hs(t), l = Et.length;
    let o;
    try {
      o = e(...i);
    } finally {
      for (let a = Et.length; a > l; a--) Gr();
      Hs(r), n._d && Ti(1);
    }
    return o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ot(e, t) {
  if (Fe === null)
    return e;
  const s = tn(Fe), n = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, a = ce] = t[i];
    r && (G(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && ft(l), n.push({
      dir: r,
      instance: s,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function xt(e, t, s, n) {
  const i = e.dirs, r = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    const o = i[l];
    r && (o.oldValue = r[l].value);
    let a = o.dir[n];
    a && (dt(), Xe(a, s, 8, [
      e.el,
      o,
      e,
      t
    ]), pt());
  }
}
function eo(e, t) {
  if (Ne) {
    let s = Ne.provides;
    const n = Ne.parent && Ne.parent.provides;
    n === s && (s = Ne.provides = Object.create(n)), s[e] = t;
  }
}
function Ps(e, t, s = !1) {
  const n = qo();
  if (n || Bt) {
    let i = Bt ? Bt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && G(t) ? t.call(n && n.proxy) : t;
  }
}
const to = /* @__PURE__ */ Symbol.for("v-scx"), so = () => Ps(to);
function zs(e, t, s) {
  return Ir(e, t, s);
}
function Ir(e, t, s = ce) {
  const { immediate: n, deep: i, flush: r, once: l } = s, o = _e({}, s), a = t && n || !t && r !== "post";
  let d;
  if (ps) {
    if (r === "sync") {
      const A = so();
      d = A.__watcherHandles || (A.__watcherHandles = []);
    } else if (!a) {
      const A = () => {
      };
      return A.stop = nt, A.resume = nt, A.pause = nt, A;
    }
  }
  const f = Ne;
  o.call = (A, S, T) => Xe(A, f, S, T);
  let p = !1;
  r === "post" ? o.scheduler = (A) => {
    Te(A, f && f.suspense);
  } : r !== "sync" && (p = !0, o.scheduler = (A, S) => {
    S ? A() : Wn(A);
  }), o.augmentJob = (A) => {
    t && (A.flags |= 4), p && (A.flags |= 2, f && (A.id = f.uid, A.i = f));
  };
  const I = Yl(e, t, o);
  return ps && (d ? d.push(I) : a && I()), I;
}
function no(e, t, s) {
  const n = this.proxy, i = pe(e) ? e.includes(".") ? _r(n, e) : () => n[e] : e.bind(n, n);
  let r;
  G(t) ? r = t : (r = t.handler, s = t);
  const l = ms(this), o = Ir(i, r.bind(n), s);
  return l(), o;
}
function _r(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < s.length && n; i++)
      n = n[s[i]];
    return n;
  };
}
const Mt = /* @__PURE__ */ new WeakMap(), Ar = /* @__PURE__ */ Symbol("_vte"), $s = (e) => e.__isTeleport, Nt = (e) => e && (e.disabled || e.disabled === ""), io = (e) => e && (e.defer || e.defer === ""), mi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, vi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Sn = (e, t) => {
  const s = e && e.to;
  return pe(s) ? t ? t(s) : null : s;
}, ro = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, s, n, i, r, l, o, a, d) {
    const {
      mc: f,
      pc: p,
      pbc: I,
      o: { insert: A, querySelector: S, createText: T, createComment: z, parentNode: Z }
    } = d, C = Nt(t.props);
    let { dynamicChildren: k } = t;
    const D = (O, K, q) => {
      O.shapeFlag & 16 && f(
        O.children,
        K,
        q,
        i,
        r,
        l,
        o,
        a
      );
    }, U = (O = t) => {
      const K = Nt(O.props), q = O.target = Sn(O.props, S), he = Tn(q, O, T, A);
      q && (l !== "svg" && mi(q) ? l = "svg" : l !== "mathml" && vi(q) && (l = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(q), K || (D(O, q, he), Qt(O, !1)));
    }, E = (O) => {
      const K = () => {
        if (Mt.get(O) === K) {
          if (Mt.delete(O), Nt(O.props)) {
            const q = Z(O.el) || s;
            D(O, q, O.anchor), Qt(O, !0);
          }
          U(O);
        }
      };
      Mt.set(O, K), Te(K, r);
    };
    if (e == null) {
      const O = t.el = T(""), K = t.anchor = T("");
      if (A(O, s, n), A(K, s, n), io(t.props) || r && r.pendingBranch) {
        E(t);
        return;
      }
      C && (D(t, s, K), Qt(t, !0)), U();
    } else {
      t.el = e.el;
      const O = t.anchor = e.anchor, K = Mt.get(e);
      if (K) {
        K.flags |= 8, Mt.delete(e), E(t);
        return;
      }
      t.targetStart = e.targetStart;
      const q = t.target = e.target, he = t.targetAnchor = e.targetAnchor, Q = Nt(e.props), be = Q ? s : q, ye = Q ? O : he;
      if (l === "svg" || mi(q) ? l = "svg" : (l === "mathml" || vi(q)) && (l = "mathml"), k ? (I(
        e.dynamicChildren,
        k,
        be,
        i,
        r,
        l,
        o
      ), $n(e, t, !0)) : a || p(
        e,
        t,
        be,
        ye,
        i,
        r,
        l,
        o,
        !1
      ), C)
        Q ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Cs(
          t,
          s,
          O,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const me = Sn(t.props, S);
        me && (t.target = me, Cs(
          t,
          me,
          null,
          d,
          0
        ));
      } else Q && Cs(
        t,
        q,
        he,
        d,
        1
      );
      Qt(t, C);
    }
  },
  remove(e, t, s, { um: n, o: { remove: i } }, r) {
    const {
      shapeFlag: l,
      children: o,
      anchor: a,
      targetStart: d,
      targetAnchor: f,
      target: p,
      props: I
    } = e, A = Nt(I), S = r || !A, T = Mt.get(e);
    if (T && (T.flags |= 8, Mt.delete(e)), p && (i(d), i(f)), r && i(a), !T && (A || p) && l & 16)
      for (let z = 0; z < o.length; z++) {
        const Z = o[z];
        n(
          Z,
          t,
          s,
          S,
          !!Z.dynamicChildren
        );
      }
  },
  move: Cs,
  hydrate: lo
};
function Cs(e, t, s, { o: { insert: n }, m: i }, r = 2) {
  r === 0 && n(e.targetAnchor, t, s);
  const { el: l, anchor: o, shapeFlag: a, children: d, props: f } = e, p = r === 2;
  if (p && n(l, t, s), !Mt.has(e) && (!p || Nt(f)) && a & 16)
    for (let I = 0; I < d.length; I++)
      i(
        d[I],
        t,
        s,
        2
      );
  p && n(o, t, s);
}
function lo(e, t, s, n, i, r, {
  o: { nextSibling: l, parentNode: o, querySelector: a, insert: d, createText: f }
}, p) {
  function I(z, Z) {
    let C = Z;
    for (; C; ) {
      if (C && C.nodeType === 8) {
        if (C.data === "teleport start anchor")
          t.targetStart = C;
        else if (C.data === "teleport anchor") {
          t.targetAnchor = C, z._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      C = l(C);
    }
  }
  function A(z, Z) {
    Z.anchor = p(
      l(z),
      Z,
      o(z),
      s,
      n,
      i,
      r
    );
  }
  const S = t.target = Sn(
    t.props,
    a
  ), T = Nt(t.props);
  if (S) {
    const z = S._lpa || S.firstChild;
    t.shapeFlag & 16 && (T ? (A(e, t), I(S, z), t.targetAnchor || Tn(
      S,
      t,
      f,
      d,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === S ? e : null
    )) : (t.anchor = l(e), I(S, z), t.targetAnchor || Tn(S, t, f, d), p(
      z && l(z),
      t,
      S,
      s,
      n,
      i,
      r
    ))), Qt(t, T);
  } else T && t.shapeFlag & 16 && (A(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const hn = ro;
function Qt(e, t) {
  const s = e.ctx;
  if (s && s.ut) {
    let n, i;
    for (t ? (n = e.el, i = e.anchor) : (n = e.targetStart, i = e.targetAnchor); n && n !== i; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", s.uid), n = n.nextSibling;
    s.ut();
  }
}
function Tn(e, t, s, n, i = null) {
  const r = t.targetStart = s(""), l = t.targetAnchor = s("");
  return r[Ar] = l, e && (n(r, e, i), n(l, e, i)), l;
}
const gn = /* @__PURE__ */ Symbol("_leaveCb");
function oo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== gt) {
        t = s;
        break;
      }
  }
  return t;
}
function Cr(e) {
  if (!Un(e))
    return $s(e.type) && e.children ? oo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && G(s.default))
      return s.default();
  }
}
function Gn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    Gn(
      $s(s.type) && Cr(s) || s,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function xr(e, t) {
  return G(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    _e({ name: e.name }, t, { setup: e })
  ) : e;
}
function Sr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function bi(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const Ls = /* @__PURE__ */ new WeakMap();
function is(e, t, s, n, i = !1) {
  if (B(e)) {
    e.forEach(
      (T, z) => is(
        T,
        t && (B(t) ? t[z] : t),
        s,
        n,
        i
      )
    );
    return;
  }
  if (rs(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && is(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? tn(n.component) : n.el, l = i ? null : r, { i: o, r: a } = e, d = t && t.r, f = o.refs === ce ? o.refs = {} : o.refs, p = o.setupState, I = /* @__PURE__ */ ie(p), A = p === ce ? Gi : (T) => bi(f, T) ? !1 : re(I, T), S = (T, z) => !(z && bi(f, z));
  if (d != null && d !== a) {
    if (yi(t), pe(d))
      f[d] = null, A(d) && (p[d] = null);
    else if (/* @__PURE__ */ Ce(d)) {
      const T = t;
      S(d, T.k) && (d.value = null), T.k && (f[T.k] = null);
    }
  }
  if (G(a))
    gs(a, o, 12, [l, f]);
  else {
    const T = pe(a), z = /* @__PURE__ */ Ce(a);
    if (T || z) {
      const Z = () => {
        if (e.f) {
          const C = T ? A(a) ? p[a] : f[a] : S() || !e.k ? a.value : f[e.k];
          if (i)
            B(C) && On(C, r);
          else if (B(C))
            C.includes(r) || C.push(r);
          else if (T)
            f[a] = [r], A(a) && (p[a] = f[a]);
          else {
            const k = [r];
            S(a, e.k) && (a.value = k), e.k && (f[e.k] = k);
          }
        } else T ? (f[a] = l, A(a) && (p[a] = l)) : z && (S(a, e.k) && (a.value = l), e.k && (f[e.k] = l));
      };
      if (l) {
        const C = () => {
          Z(), Ls.delete(e);
        };
        C.id = -1, Ls.set(e, C), Te(C, s);
      } else
        yi(e), Z();
    }
  }
}
function yi(e) {
  const t = Ls.get(e);
  t && (t.flags |= 8, Ls.delete(e));
}
Us().requestIdleCallback;
Us().cancelIdleCallback;
const rs = (e) => !!e.type.__asyncLoader, Un = (e) => e.type.__isKeepAlive;
function ao(e, t) {
  Tr(e, "a", t);
}
function co(e, t) {
  Tr(e, "da", t);
}
function Tr(e, t, s = Ne) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = s;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (Qs(t, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      Un(i.parent.vnode) && uo(n, t, s, i), i = i.parent;
  }
}
function uo(e, t, s, n) {
  const i = Qs(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Yn(() => {
    On(n[t], i);
  }, s);
}
function Qs(e, t, s = Ne, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      dt();
      const o = ms(s), a = Xe(t, s, e, l);
      return o(), pt(), a;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const mt = (e) => (t, s = Ne) => {
  (!ps || e === "sp") && Qs(e, (...n) => t(...n), s);
}, fo = mt("bm"), po = mt("m"), ho = mt(
  "bu"
), Dr = mt("u"), go = mt(
  "bum"
), Yn = mt("um"), mo = mt(
  "sp"
), vo = mt("rtg"), bo = mt("rtc");
function yo(e, t = Ne) {
  Qs("ec", e, t);
}
const wo = /* @__PURE__ */ Symbol.for("v-ndc");
function St(e, t, s, n) {
  let i;
  const r = s, l = B(e);
  if (l || pe(e)) {
    const o = l && /* @__PURE__ */ zt(e);
    let a = !1, d = !1;
    o && (a = !/* @__PURE__ */ Ve(e), d = /* @__PURE__ */ ht(e), e = Xs(e)), i = new Array(e.length);
    for (let f = 0, p = e.length; f < p; f++)
      i[f] = t(
        a ? d ? Wt(Ye(e[f])) : Ye(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let o = 0; o < e; o++)
      i[o] = t(o + 1, o, void 0, r);
  } else if (ae(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (o, a) => t(o, a, void 0, r)
      );
    else {
      const o = Object.keys(e);
      i = new Array(o.length);
      for (let a = 0, d = o.length; a < d; a++) {
        const f = o[a];
        i[a] = t(e[f], f, a, r);
      }
    }
  else
    i = [];
  return i;
}
const Dn = (e) => e ? Kr(e) ? tn(e) : Dn(e.parent) : null, ls = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ _e(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Dn(e.parent),
    $root: (e) => Dn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Pr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Wn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Kl.bind(e.proxy)),
    $watch: (e) => no.bind(e)
  })
), mn = (e, t) => e !== ce && !e.__isScriptSetup && re(e, t), Mo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: r, accessCache: l, type: o, appContext: a } = e;
    if (t[0] !== "$") {
      const I = l[t];
      if (I !== void 0)
        switch (I) {
          case 1:
            return n[t];
          case 2:
            return i[t];
          case 4:
            return s[t];
          case 3:
            return r[t];
        }
      else {
        if (mn(n, t))
          return l[t] = 1, n[t];
        if (i !== ce && re(i, t))
          return l[t] = 2, i[t];
        if (re(r, t))
          return l[t] = 3, r[t];
        if (s !== ce && re(s, t))
          return l[t] = 4, s[t];
        Nn && (l[t] = 0);
      }
    }
    const d = ls[t];
    let f, p;
    if (d)
      return t === "$attrs" && Ae(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (s !== ce && re(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      p = a.config.globalProperties, re(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: i, ctx: r } = e;
    return mn(i, t) ? (i[t] = s, !0) : n !== ce && re(n, t) ? (n[t] = s, !0) : re(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: i, props: r, type: l }
  }, o) {
    let a;
    return !!(s[o] || e !== ce && o[0] !== "$" && re(e, o) || mn(t, o) || re(r, o) || re(n, o) || re(ls, o) || re(i.config.globalProperties, o) || (a = l.__cssModules) && a[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : re(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function wi(e) {
  return B(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Nn = !0;
function Io(e) {
  const t = Pr(e), s = e.proxy, n = e.ctx;
  Nn = !1, t.beforeCreate && Mi(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: a,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: p,
    mounted: I,
    beforeUpdate: A,
    updated: S,
    activated: T,
    deactivated: z,
    beforeDestroy: Z,
    beforeUnmount: C,
    destroyed: k,
    unmounted: D,
    render: U,
    renderTracked: E,
    renderTriggered: O,
    errorCaptured: K,
    serverPrefetch: q,
    // public API
    expose: he,
    inheritAttrs: Q,
    // assets
    components: be,
    directives: ye,
    filters: me
  } = t;
  if (d && _o(d, n, null), l)
    for (const j in l) {
      const te = l[j];
      G(te) && (n[j] = te.bind(s));
    }
  if (i) {
    const j = i.call(s, s);
    ae(j) && (e.data = /* @__PURE__ */ cs(j));
  }
  if (Nn = !0, r)
    for (const j in r) {
      const te = r[j], Pe = G(te) ? te.bind(s, s) : G(te.get) ? te.get.bind(s, s) : nt, vt = !G(te) && G(te.set) ? te.set.bind(s) : nt, Je = we({
        get: Pe,
        set: vt
      });
      Object.defineProperty(n, j, {
        enumerable: !0,
        configurable: !0,
        get: () => Je.value,
        set: (Re) => Je.value = Re
      });
    }
  if (o)
    for (const j in o)
      Nr(o[j], n, s, j);
  if (a) {
    const j = G(a) ? a.call(s) : a;
    Reflect.ownKeys(j).forEach((te) => {
      eo(te, j[te]);
    });
  }
  f && Mi(f, e, "c");
  function $(j, te) {
    B(te) ? te.forEach((Pe) => j(Pe.bind(s))) : te && j(te.bind(s));
  }
  if ($(fo, p), $(po, I), $(ho, A), $(Dr, S), $(ao, T), $(co, z), $(yo, K), $(bo, E), $(vo, O), $(go, C), $(Yn, D), $(mo, q), B(he))
    if (he.length) {
      const j = e.exposed || (e.exposed = {});
      he.forEach((te) => {
        Object.defineProperty(j, te, {
          get: () => s[te],
          set: (Pe) => s[te] = Pe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  U && e.render === nt && (e.render = U), Q != null && (e.inheritAttrs = Q), be && (e.components = be), ye && (e.directives = ye), q && Sr(e);
}
function _o(e, t, s = nt) {
  B(e) && (e = Pn(e));
  for (const n in e) {
    const i = e[n];
    let r;
    ae(i) ? "default" in i ? r = Ps(
      i.from || n,
      i.default,
      !0
    ) : r = Ps(i.from || n) : r = Ps(i), /* @__PURE__ */ Ce(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[n] = r;
  }
}
function Mi(e, t, s) {
  Xe(
    B(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Nr(e, t, s, n) {
  let i = n.includes(".") ? _r(s, n) : () => s[n];
  if (pe(e)) {
    const r = t[e];
    G(r) && zs(i, r);
  } else if (G(e))
    zs(i, e.bind(s));
  else if (ae(e))
    if (B(e))
      e.forEach((r) => Nr(r, t, s, n));
    else {
      const r = G(e.handler) ? e.handler.bind(s) : t[e.handler];
      G(r) && zs(i, r, e);
    }
}
function Pr(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let a;
  return o ? a = o : !i.length && !s && !n ? a = t : (a = {}, i.length && i.forEach(
    (d) => Zs(a, d, l, !0)
  ), Zs(a, t, l)), ae(t) && r.set(t, a), a;
}
function Zs(e, t, s, n = !1) {
  const { mixins: i, extends: r } = t;
  r && Zs(e, r, s, !0), i && i.forEach(
    (l) => Zs(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = Ao[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Ao = {
  data: Ii,
  props: _i,
  emits: _i,
  // objects
  methods: qt,
  computed: qt,
  // lifecycle
  beforeCreate: Se,
  created: Se,
  beforeMount: Se,
  mounted: Se,
  beforeUpdate: Se,
  updated: Se,
  beforeDestroy: Se,
  beforeUnmount: Se,
  destroyed: Se,
  unmounted: Se,
  activated: Se,
  deactivated: Se,
  errorCaptured: Se,
  serverPrefetch: Se,
  // assets
  components: qt,
  directives: qt,
  // watch
  watch: xo,
  // provide / inject
  provide: Ii,
  inject: Co
};
function Ii(e, t) {
  return t ? e ? function() {
    return _e(
      G(e) ? e.call(this, this) : e,
      G(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Co(e, t) {
  return qt(Pn(e), Pn(t));
}
function Pn(e) {
  if (B(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function Se(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function qt(e, t) {
  return e ? _e(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function _i(e, t) {
  return e ? B(e) && B(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : _e(
    /* @__PURE__ */ Object.create(null),
    wi(e),
    wi(t ?? {})
  ) : t;
}
function xo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = _e(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = Se(e[n], t[n]);
  return s;
}
function zr() {
  return {
    app: null,
    config: {
      isNativeTag: Gi,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let So = 0;
function To(e, t) {
  return function(n, i = null) {
    G(n) || (n = _e({}, n)), i != null && !ae(i) && (i = null);
    const r = zr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const d = r.app = {
      _uid: So++,
      _component: n,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: ra,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...p) {
        return l.has(f) || (f && G(f.install) ? (l.add(f), f.install(d, ...p)) : G(f) && (l.add(f), f(d, ...p))), d;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), d;
      },
      component(f, p) {
        return p ? (r.components[f] = p, d) : r.components[f];
      },
      directive(f, p) {
        return p ? (r.directives[f] = p, d) : r.directives[f];
      },
      mount(f, p, I) {
        if (!a) {
          const A = d._ceVNode || Oe(n, i);
          return A.appContext = r, I === !0 ? I = "svg" : I === !1 && (I = void 0), e(A, f, I), a = !0, d._container = f, f.__vue_app__ = d, tn(A.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        a && (Xe(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, p) {
        return r.provides[f] = p, d;
      },
      runWithContext(f) {
        const p = Bt;
        Bt = d;
        try {
          return f();
        } finally {
          Bt = p;
        }
      }
    };
    return d;
  };
}
let Bt = null;
const Do = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ge(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function No(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ce;
  let i = s;
  const r = t.startsWith("update:"), l = r && Do(n, t.slice(7));
  l && (l.trim && (i = s.map((f) => pe(f) ? f.trim() : f)), l.number && (i = i.map(kn)));
  let o, a = n[o = cn(t)] || // also try camelCase event handler (#2249)
  n[o = cn(Ge(t))];
  !a && r && (a = n[o = cn(jt(t))]), a && Xe(
    a,
    e,
    6,
    i
  );
  const d = n[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Xe(
      d,
      e,
      6,
      i
    );
  }
}
const Po = /* @__PURE__ */ new WeakMap();
function Er(e, t, s = !1) {
  const n = s ? Po : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!G(e)) {
    const a = (d) => {
      const f = Er(d, t, !0);
      f && (o = !0, _e(l, f));
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !r && !o ? (ae(e) && n.set(e, null), null) : (B(r) ? r.forEach((a) => l[a] = null) : _e(l, r), ae(e) && n.set(e, l), l);
}
function qs(e, t) {
  return !e || !Bs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), re(e, t[0].toLowerCase() + t.slice(1)) || re(e, jt(t)) || re(e, t));
}
function Ai(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: a,
    render: d,
    renderCache: f,
    props: p,
    data: I,
    setupState: A,
    ctx: S,
    inheritAttrs: T
  } = e, z = Hs(e);
  let Z, C;
  try {
    if (s.shapeFlag & 4) {
      const D = i || n, U = D;
      Z = tt(
        d.call(
          U,
          D,
          f,
          p,
          A,
          I,
          S
        )
      ), C = o;
    } else {
      const D = t;
      Z = tt(
        D.length > 1 ? D(
          p,
          { attrs: o, slots: l, emit: a }
        ) : D(
          p,
          null
        )
      ), C = t.props ? o : zo(o);
    }
  } catch (D) {
    Et.length = 0, Ks(D, e, 1), Z = Oe(gt);
  }
  let k = Z;
  if (C && T !== !1) {
    const D = Object.keys(C), { shapeFlag: U } = k;
    D.length && U & 7 && (r && D.some(Ws) && (C = Eo(
      C,
      r
    )), k = Gt(k, C, !1, !0));
  }
  if (s.dirs && (k = Gt(k, null, !1, !0), k.dirs = k.dirs ? k.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const D = $s(k.type) && Cr(k) || k;
    Gn(D, s.transition);
  }
  return Z = k, Hs(z), Z;
}
const zo = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Bs(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Eo = (e, t) => {
  const s = {};
  for (const n in e)
    (!Ws(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function jo(e, t, s) {
  const { props: n, children: i, component: r } = e, { props: l, children: o, patchFlag: a } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return n ? Ci(n, l, d) : !!l;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let p = 0; p < f.length; p++) {
        const I = f[p];
        if (jr(l, n, I) && !qs(d, I))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? Ci(n, l, d) : !0 : !!l;
  return !1;
}
function Ci(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (jr(t, e, r) && !qs(s, r))
      return !0;
  }
  return !1;
}
function jr(e, t, s) {
  const n = e[s], i = t[s];
  return s === "style" && ae(n) && ae(i) ? !Ys(n, i) : n !== i;
}
function Oo({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = n, e = i), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const Or = {}, Rr = () => Object.create(Or), kr = (e) => Object.getPrototypeOf(e) === Or;
function Ro(e, t, s, n = !1) {
  const i = {}, r = Rr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Hr(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  s ? e.props = n ? i : /* @__PURE__ */ Zl(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ko(e, t, s, n) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ ie(i), [a] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const f = e.vnode.dynamicProps;
      for (let p = 0; p < f.length; p++) {
        let I = f[p];
        if (qs(e.emitsOptions, I))
          continue;
        const A = t[I];
        if (a)
          if (re(r, I))
            A !== r[I] && (r[I] = A, d = !0);
          else {
            const S = Ge(I);
            i[S] = zn(
              a,
              o,
              S,
              A,
              e,
              !1
            );
          }
        else
          A !== r[I] && (r[I] = A, d = !0);
      }
    }
  } else {
    Hr(e, t, i, r) && (d = !0);
    let f;
    for (const p in o)
      (!t || // for camelCase
      !re(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = jt(p)) === p || !re(t, f))) && (a ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[f] !== void 0) && (i[p] = zn(
        a,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete i[p]);
    if (r !== o)
      for (const p in r)
        (!t || !re(t, p)) && (delete r[p], d = !0);
  }
  d && ut(e.attrs, "set", "");
}
function Hr(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (ts(a))
        continue;
      const d = t[a];
      let f;
      i && re(i, f = Ge(a)) ? !r || !r.includes(f) ? s[f] = d : (o || (o = {}))[f] = d : qs(e.emitsOptions, a) || (!(a in n) || d !== n[a]) && (n[a] = d, l = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ ie(s), d = o || ce;
    for (let f = 0; f < r.length; f++) {
      const p = r[f];
      s[p] = zn(
        i,
        a,
        p,
        d[p],
        e,
        !re(d, p)
      );
    }
  }
  return l;
}
function zn(e, t, s, n, i, r) {
  const l = e[s];
  if (l != null) {
    const o = re(l, "default");
    if (o && n === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && G(a)) {
        const { propsDefaults: d } = i;
        if (s in d)
          n = d[s];
        else {
          const f = ms(i);
          n = d[s] = a.call(
            null,
            t
          ), f();
        }
      } else
        n = a;
      i.ce && i.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === jt(s)) && (n = !0));
  }
  return n;
}
const Ho = /* @__PURE__ */ new WeakMap();
function Lr(e, t, s = !1) {
  const n = s ? Ho : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let a = !1;
  if (!G(e)) {
    const f = (p) => {
      a = !0;
      const [I, A] = Lr(p, t, !0);
      _e(l, I), A && o.push(...A);
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !a)
    return ae(e) && n.set(e, Ft), Ft;
  if (B(r))
    for (let f = 0; f < r.length; f++) {
      const p = Ge(r[f]);
      xi(p) && (l[p] = ce);
    }
  else if (r)
    for (const f in r) {
      const p = Ge(f);
      if (xi(p)) {
        const I = r[f], A = l[p] = B(I) || G(I) ? { type: I } : _e({}, I), S = A.type;
        let T = !1, z = !0;
        if (B(S))
          for (let Z = 0; Z < S.length; ++Z) {
            const C = S[Z], k = G(C) && C.name;
            if (k === "Boolean") {
              T = !0;
              break;
            } else k === "String" && (z = !1);
          }
        else
          T = G(S) && S.name === "Boolean";
        A[
          0
          /* shouldCast */
        ] = T, A[
          1
          /* shouldCastTrue */
        ] = z, (T || re(A, "default")) && o.push(p);
      }
    }
  const d = [l, o];
  return ae(e) && n.set(e, d), d;
}
function xi(e) {
  return e[0] !== "$" && !ts(e);
}
const Xn = (e) => e === "_" || e === "_ctx" || e === "$stable", Kn = (e) => B(e) ? e.map(tt) : [tt(e)], Lo = (e, t, s) => {
  if (t._n)
    return t;
  const n = ql((...i) => Kn(t(...i)), s);
  return n._c = !1, n;
}, Zr = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (Xn(i)) continue;
    const r = e[i];
    if (G(r))
      t[i] = Lo(i, r, n);
    else if (r != null) {
      const l = Kn(r);
      t[i] = () => l;
    }
  }
}, Fr = (e, t) => {
  const s = Kn(t);
  e.slots.default = () => s;
}, Vr = (e, t, s) => {
  for (const n in t)
    (s || !Xn(n)) && (e[n] = t[n]);
}, Zo = (e, t, s) => {
  const n = e.slots = Rr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Vr(n, t, s), s && $i(n, "_", i, !0)) : Zr(t, n);
  } else t && Fr(e, t);
}, Fo = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, l = ce;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : Vr(i, t, s) : (r = !t.$stable, Zr(t, i)), l = t;
  } else t && (Fr(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !Xn(o) && l[o] == null && delete i[o];
}, Te = Go;
function Vo(e) {
  return Jo(e);
}
function Jo(e, t) {
  const s = Us();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: i,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: a,
    setText: d,
    setElementText: f,
    parentNode: p,
    nextSibling: I,
    setScopeId: A = nt,
    insertStaticContent: S
  } = e, T = (c, u, h, M = null, y = null, m = null, N = void 0, x = null, _ = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !Kt(c, u) && (M = Be(c), Re(c, y, m, !0), c = null), u.patchFlag === -2 && (_ = !1, u.dynamicChildren = null);
    const { type: v, ref: L, shapeFlag: P } = u;
    switch (v) {
      case en:
        z(c, u, h, M);
        break;
      case gt:
        Z(c, u, h, M);
        break;
      case bn:
        c == null && C(u, h, M, N);
        break;
      case Me:
        be(
          c,
          u,
          h,
          M,
          y,
          m,
          N,
          x,
          _
        );
        break;
      default:
        P & 1 ? U(
          c,
          u,
          h,
          M,
          y,
          m,
          N,
          x,
          _
        ) : P & 6 ? ye(
          c,
          u,
          h,
          M,
          y,
          m,
          N,
          x,
          _
        ) : (P & 64 || P & 128) && v.process(
          c,
          u,
          h,
          M,
          y,
          m,
          N,
          x,
          _,
          Ct
        );
    }
    L != null && y ? is(L, c && c.ref, m, u || c, !u) : L == null && c && c.ref != null && is(c.ref, null, m, c, !0);
  }, z = (c, u, h, M) => {
    if (c == null)
      n(
        u.el = o(u.children),
        h,
        M
      );
    else {
      const y = u.el = c.el;
      u.children !== c.children && d(y, u.children);
    }
  }, Z = (c, u, h, M) => {
    c == null ? n(
      u.el = a(u.children || ""),
      h,
      M
    ) : u.el = c.el;
  }, C = (c, u, h, M) => {
    [c.el, c.anchor] = S(
      c.children,
      u,
      h,
      M,
      c.el,
      c.anchor
    );
  }, k = ({ el: c, anchor: u }, h, M) => {
    let y;
    for (; c && c !== u; )
      y = I(c), n(c, h, M), c = y;
    n(u, h, M);
  }, D = ({ el: c, anchor: u }) => {
    let h;
    for (; c && c !== u; )
      h = I(c), i(c), c = h;
    i(u);
  }, U = (c, u, h, M, y, m, N, x, _) => {
    if (u.type === "svg" ? N = "svg" : u.type === "math" && (N = "mathml"), c == null)
      E(
        u,
        h,
        M,
        y,
        m,
        N,
        x,
        _
      );
    else {
      const v = c.el && c.el._isVueCE ? c.el : null;
      try {
        v && v._beginPatch(), q(
          c,
          u,
          y,
          m,
          N,
          x,
          _
        );
      } finally {
        v && v._endPatch();
      }
    }
  }, E = (c, u, h, M, y, m, N, x) => {
    let _, v;
    const { props: L, shapeFlag: P, transition: R, dirs: H } = c;
    if (_ = c.el = l(
      c.type,
      m,
      L && L.is,
      L
    ), P & 8 ? f(_, c.children) : P & 16 && K(
      c.children,
      _,
      null,
      M,
      y,
      vn(c, m),
      N,
      x
    ), H && xt(c, null, M, "created"), O(_, c, c.scopeId, N, M), L) {
      for (const se in L)
        se !== "value" && !ts(se) && r(_, se, null, L[se], m, M);
      "value" in L && r(_, "value", null, L.value, m), (v = L.onVnodeBeforeMount) && $e(v, M, c);
    }
    H && xt(c, null, M, "beforeMount");
    const Y = Bo(y, R);
    Y && R.beforeEnter(_), n(_, u, h), ((v = L && L.onVnodeMounted) || Y || H) && Te(() => {
      try {
        v && $e(v, M, c), Y && R.enter(_), H && xt(c, null, M, "mounted");
      } finally {
      }
    }, y);
  }, O = (c, u, h, M, y) => {
    if (h && A(c, h), M)
      for (let m = 0; m < M.length; m++)
        A(c, M[m]);
    if (y) {
      let m = y.subTree;
      if (u === m || Wr(m.type) && (m.ssContent === u || m.ssFallback === u)) {
        const N = y.vnode;
        O(
          c,
          N,
          N.scopeId,
          N.slotScopeIds,
          y.parent
        );
      }
    }
  }, K = (c, u, h, M, y, m, N, x, _ = 0) => {
    for (let v = _; v < c.length; v++) {
      const L = c[v] = x ? ct(c[v]) : tt(c[v]);
      T(
        null,
        L,
        u,
        h,
        M,
        y,
        m,
        N,
        x
      );
    }
  }, q = (c, u, h, M, y, m, N) => {
    const x = u.el = c.el;
    let { patchFlag: _, dynamicChildren: v, dirs: L } = u;
    _ |= c.patchFlag & 16;
    const P = c.props || ce, R = u.props || ce;
    let H;
    if (h && Tt(h, !1), (H = R.onVnodeBeforeUpdate) && $e(H, h, u, c), L && xt(u, c, h, "beforeUpdate"), h && Tt(h, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    v && (!c.dynamicChildren || c.dynamicChildren.length !== v.length) && (_ = 0, N = !1, v = null), (P.innerHTML && R.innerHTML == null || P.textContent && R.textContent == null) && f(x, ""), v ? he(
      c.dynamicChildren,
      v,
      x,
      h,
      M,
      vn(u, y),
      m
    ) : N || te(
      c,
      u,
      x,
      null,
      h,
      M,
      vn(u, y),
      m,
      !1
    ), _ > 0) {
      if (_ & 16)
        Q(x, P, R, h, y);
      else if (_ & 2 && P.class !== R.class && r(x, "class", null, R.class, y), _ & 4 && r(x, "style", P.style, R.style, y), _ & 8) {
        const Y = u.dynamicProps;
        for (let se = 0; se < Y.length; se++) {
          const ne = Y[se], fe = P[ne], ge = R[ne];
          (ge !== fe || ne === "value") && r(x, ne, fe, ge, y, h);
        }
      }
      _ & 1 && c.children !== u.children && f(x, u.children);
    } else !N && v == null && Q(x, P, R, h, y);
    ((H = R.onVnodeUpdated) || L) && Te(() => {
      H && $e(H, h, u, c), L && xt(u, c, h, "updated");
    }, M);
  }, he = (c, u, h, M, y, m, N) => {
    for (let x = 0; x < u.length; x++) {
      const _ = c[x], v = u[x], L = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        _.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (_.type === Me || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Kt(_, v) || // - In the case of a component, it could contain anything.
        _.shapeFlag & 198) ? p(_.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      T(
        _,
        v,
        L,
        null,
        M,
        y,
        m,
        N,
        !0
      );
    }
  }, Q = (c, u, h, M, y) => {
    if (u !== h) {
      if (u !== ce)
        for (const m in u)
          !ts(m) && !(m in h) && r(
            c,
            m,
            u[m],
            null,
            y,
            M
          );
      for (const m in h) {
        if (ts(m)) continue;
        const N = h[m], x = u[m];
        N !== x && m !== "value" && r(c, m, x, N, y, M);
      }
      "value" in h && r(c, "value", u.value, h.value, y);
    }
  }, be = (c, u, h, M, y, m, N, x, _) => {
    const v = u.el = c ? c.el : o(""), L = u.anchor = c ? c.anchor : o("");
    let { patchFlag: P, dynamicChildren: R, slotScopeIds: H } = u;
    H && (x = x ? x.concat(H) : H), c == null ? (n(v, h, M), n(L, h, M), K(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      h,
      L,
      y,
      m,
      N,
      x,
      _
    )) : P > 0 && P & 64 && R && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === R.length ? (he(
      c.dynamicChildren,
      R,
      h,
      y,
      m,
      N,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || y && u === y.subTree) && $n(
      c,
      u,
      !0
      /* shallow */
    )) : te(
      c,
      u,
      h,
      L,
      y,
      m,
      N,
      x,
      _
    );
  }, ye = (c, u, h, M, y, m, N, x, _) => {
    u.slotScopeIds = x, c == null ? u.shapeFlag & 512 ? y.ctx.activate(
      u,
      h,
      M,
      N,
      _
    ) : me(
      u,
      h,
      M,
      y,
      m,
      N,
      _
    ) : ee(c, u, _);
  }, me = (c, u, h, M, y, m, N) => {
    const x = c.component = Qo(
      c,
      M,
      y
    );
    if (Un(c) && (x.ctx.renderer = Ct), ea(x, !1, N), x.asyncDep) {
      if (y && y.registerDep(x, $, N), !c.el) {
        const _ = x.subTree = Oe(gt);
        Z(null, _, u, h), c.placeholder = _.el;
      }
    } else
      $(
        x,
        c,
        u,
        h,
        y,
        m,
        N
      );
  }, ee = (c, u, h) => {
    const M = u.component = c.component;
    if (jo(c, u, h))
      if (M.asyncDep && !M.asyncResolved) {
        j(M, u, h);
        return;
      } else
        M.next = u, M.update();
    else
      u.el = c.el, M.vnode = u;
  }, $ = (c, u, h, M, y, m, N) => {
    const x = () => {
      if (c.isMounted) {
        let { next: P, bu: R, u: H, parent: Y, vnode: se } = c;
        {
          const ze = Jr(c);
          if (ze) {
            P && (P.el = se.el, j(c, P, N)), ze.asyncDep.then(() => {
              Te(() => {
                c.isUnmounted || v();
              }, y);
            });
            return;
          }
        }
        let ne = P, fe;
        Tt(c, !1), P ? (P.el = se.el, j(c, P, N)) : P = se, R && Ns(R), (fe = P.props && P.props.onVnodeBeforeUpdate) && $e(fe, Y, P, se), Tt(c, !0);
        const ge = Ai(c), He = c.subTree;
        c.subTree = ge, T(
          He,
          ge,
          // parent may have changed if it's in a teleport
          p(He.el),
          // anchor may have changed if it's in a fragment
          Be(He),
          c,
          y,
          m
        ), P.el = ge.el, ne === null && Oo(c, ge.el), H && Te(H, y), (fe = P.props && P.props.onVnodeUpdated) && Te(
          () => $e(fe, Y, P, se),
          y
        );
      } else {
        let P;
        const { el: R, props: H } = u, { bm: Y, m: se, parent: ne, root: fe, type: ge } = c, He = rs(u);
        Tt(c, !1), Y && Ns(Y), !He && (P = H && H.onVnodeBeforeMount) && $e(P, ne, u), Tt(c, !0);
        {
          fe.ce && fe.ce._hasShadowRoot() && fe.ce._injectChildStyle(
            ge,
            c.parent ? c.parent.type : void 0
          );
          const ze = c.subTree = Ai(c);
          T(
            null,
            ze,
            h,
            M,
            c,
            y,
            m
          ), u.el = ze.el;
        }
        if (se && Te(se, y), !He && (P = H && H.onVnodeMounted)) {
          const ze = u;
          Te(
            () => $e(P, ne, ze),
            y
          );
        }
        (u.shapeFlag & 256 || ne && rs(ne.vnode) && ne.vnode.shapeFlag & 256) && c.a && Te(c.a, y), c.isMounted = !0, u = h = M = null;
      }
    };
    c.scope.on();
    const _ = c.effect = new tr(x);
    c.scope.off();
    const v = c.update = _.run.bind(_), L = c.job = _.runIfDirty.bind(_);
    L.i = c, L.id = c.uid, _.scheduler = () => Wn(L), Tt(c, !0), v();
  }, j = (c, u, h) => {
    u.component = c;
    const M = c.vnode.props;
    c.vnode = u, c.next = null, ko(c, u.props, M, h), Fo(c, u.children, h), dt(), gi(c), pt();
  }, te = (c, u, h, M, y, m, N, x, _ = !1) => {
    const v = c && c.children, L = c ? c.shapeFlag : 0, P = u.children, { patchFlag: R, shapeFlag: H } = u;
    if (R > 0) {
      if (R & 128) {
        vt(
          v,
          P,
          h,
          M,
          y,
          m,
          N,
          x,
          _
        );
        return;
      } else if (R & 256) {
        Pe(
          v,
          P,
          h,
          M,
          y,
          m,
          N,
          x,
          _
        );
        return;
      }
    }
    H & 8 ? (L & 16 && bt(v, y, m), P !== v && f(h, P)) : L & 16 ? H & 16 ? vt(
      v,
      P,
      h,
      M,
      y,
      m,
      N,
      x,
      _
    ) : bt(v, y, m, !0) : (L & 8 && f(h, ""), H & 16 && K(
      P,
      h,
      M,
      y,
      m,
      N,
      x,
      _
    ));
  }, Pe = (c, u, h, M, y, m, N, x, _) => {
    c = c || Ft, u = u || Ft;
    const v = c.length, L = u.length, P = Math.min(v, L);
    let R;
    for (R = 0; R < P; R++) {
      const H = u[R] = _ ? ct(u[R]) : tt(u[R]);
      T(
        c[R],
        H,
        h,
        null,
        y,
        m,
        N,
        x,
        _
      );
    }
    v > L ? bt(
      c,
      y,
      m,
      !0,
      !1,
      P
    ) : K(
      u,
      h,
      M,
      y,
      m,
      N,
      x,
      _,
      P
    );
  }, vt = (c, u, h, M, y, m, N, x, _) => {
    let v = 0;
    const L = u.length;
    let P = c.length - 1, R = L - 1;
    for (; v <= P && v <= R; ) {
      const H = c[v], Y = u[v] = _ ? ct(u[v]) : tt(u[v]);
      if (Kt(H, Y))
        T(
          H,
          Y,
          h,
          null,
          y,
          m,
          N,
          x,
          _
        );
      else
        break;
      v++;
    }
    for (; v <= P && v <= R; ) {
      const H = c[P], Y = u[R] = _ ? ct(u[R]) : tt(u[R]);
      if (Kt(H, Y))
        T(
          H,
          Y,
          h,
          null,
          y,
          m,
          N,
          x,
          _
        );
      else
        break;
      P--, R--;
    }
    if (v > P) {
      if (v <= R) {
        const H = R + 1, Y = H < L ? u[H].el : M;
        for (; v <= R; )
          T(
            null,
            u[v] = _ ? ct(u[v]) : tt(u[v]),
            h,
            Y,
            y,
            m,
            N,
            x,
            _
          ), v++;
      }
    } else if (v > R)
      for (; v <= P; )
        Re(c[v], y, m, !0), v++;
    else {
      const H = v, Y = v, se = /* @__PURE__ */ new Map();
      for (v = Y; v <= R; v++) {
        const xe = u[v] = _ ? ct(u[v]) : tt(u[v]);
        xe.key != null && se.set(xe.key, v);
      }
      let ne, fe = 0;
      const ge = R - Y + 1;
      let He = !1, ze = 0;
      const Ke = new Array(ge);
      for (v = 0; v < ge; v++) Ke[v] = 0;
      for (v = H; v <= P; v++) {
        const xe = c[v];
        if (fe >= ge) {
          Re(xe, y, m, !0);
          continue;
        }
        let Le;
        if (xe.key != null)
          Le = se.get(xe.key);
        else
          for (ne = Y; ne <= R; ne++)
            if (Ke[ne - Y] === 0 && Kt(xe, u[ne])) {
              Le = ne;
              break;
            }
        Le === void 0 ? Re(xe, y, m, !0) : (Ke[Le - Y] = v + 1, Le >= ze ? ze = Le : He = !0, T(
          xe,
          u[Le],
          h,
          null,
          y,
          m,
          N,
          x,
          _
        ), fe++);
      }
      const bs = He ? Wo(Ke) : Ft;
      for (ne = bs.length - 1, v = ge - 1; v >= 0; v--) {
        const xe = Y + v, Le = u[xe], ys = u[xe + 1], yt = xe + 1 < L ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ys.el || Br(ys)
        ) : M;
        Ke[v] === 0 ? T(
          null,
          Le,
          h,
          yt,
          y,
          m,
          N,
          x,
          _
        ) : He && (ne < 0 || v !== bs[ne] ? Je(Le, h, yt, 2) : ne--);
      }
    }
  }, Je = (c, u, h, M, y = null) => {
    const { el: m, type: N, transition: x, children: _, shapeFlag: v } = c;
    if (v & 6) {
      Je(c.component.subTree, u, h, M);
      return;
    }
    if (v & 128) {
      c.suspense.move(u, h, M);
      return;
    }
    if (v & 64) {
      N.move(c, u, h, Ct);
      return;
    }
    if (N === Me) {
      n(m, u, h);
      for (let P = 0; P < _.length; P++)
        Je(_[P], u, h, M);
      n(c.anchor, u, h);
      return;
    }
    if (N === bn) {
      k(c, u, h);
      return;
    }
    if (M !== 2 && v & 1 && x)
      if (M === 0)
        x.persisted && !m[gn] ? n(m, u, h) : (x.beforeEnter(m), n(m, u, h), Te(() => x.enter(m), y));
      else {
        const { leave: P, delayLeave: R, afterLeave: H } = x, Y = () => {
          c.ctx.isUnmounted ? i(m) : n(m, u, h);
        }, se = () => {
          const ne = m._isLeaving || !!m[gn];
          m._isLeaving && m[gn](
            !0
            /* cancelled */
          ), x.persisted && !ne ? Y() : P(m, () => {
            Y(), H && H();
          });
        };
        R ? R(m, Y, se) : se();
      }
    else
      n(m, u, h);
  }, Re = (c, u, h, M = !1, y = !1) => {
    const {
      type: m,
      props: N,
      ref: x,
      children: _,
      dynamicChildren: v,
      shapeFlag: L,
      patchFlag: P,
      dirs: R,
      cacheIndex: H,
      memo: Y
    } = c;
    if (P === -2 && (y = !1), x != null && (dt(), is(x, null, h, c, !0), pt()), H != null && (u.renderCache[H] = void 0), L & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const se = L & 1 && R, ne = !rs(c);
    let fe;
    if (ne && (fe = N && N.onVnodeBeforeUnmount) && $e(fe, u, c), L & 6)
      At(c.component, h, M);
    else {
      if (L & 128) {
        c.suspense.unmount(h, M);
        return;
      }
      se && xt(c, null, u, "beforeUnmount"), L & 64 ? c.type.remove(
        c,
        u,
        h,
        Ct,
        M
      ) : v && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !v.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== Me || P > 0 && P & 64) ? bt(
        v,
        u,
        h,
        !1,
        !0
      ) : (m === Me && P & 384 || !y && L & 16) && bt(_, u, h), M && vs(c);
    }
    const ge = Y != null && H == null;
    (ne && (fe = N && N.onVnodeUnmounted) || se || ge) && Te(() => {
      fe && $e(fe, u, c), se && xt(c, null, u, "unmounted"), ge && (c.el = null);
    }, h);
  }, vs = (c) => {
    const { type: u, el: h, anchor: M, transition: y } = c;
    if (u === Me) {
      sn(h, M);
      return;
    }
    if (u === bn) {
      D(c);
      return;
    }
    const m = () => {
      i(h), y && !y.persisted && y.afterLeave && y.afterLeave();
    };
    if (c.shapeFlag & 1 && y && !y.persisted) {
      const { leave: N, delayLeave: x } = y, _ = () => N(h, m);
      x ? x(c.el, m, _) : _();
    } else
      m();
  }, sn = (c, u) => {
    let h;
    for (; c !== u; )
      h = I(c), i(c), c = h;
    i(u);
  }, At = (c, u, h) => {
    const { bum: M, scope: y, job: m, subTree: N, um: x, m: _, a: v } = c;
    Si(_), Si(v), M && Ns(M), y.stop(), m && (m.flags |= 8, Re(N, c, u, h)), x && Te(x, u), Te(() => {
      c.isUnmounted = !0;
    }, u);
  }, bt = (c, u, h, M = !1, y = !1, m = 0) => {
    for (let N = m; N < c.length; N++)
      Re(c[N], u, h, M, y);
  }, Be = (c) => {
    if (c.shapeFlag & 6)
      return Be(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = I(c.anchor || c.el), h = u && u[Ar];
    return h ? I(h) : u;
  };
  let ke = !1;
  const Ut = (c, u, h) => {
    let M;
    c == null ? u._vnode && (Re(u._vnode, null, null, !0), M = u._vnode.component) : T(
      u._vnode || null,
      c,
      u,
      null,
      null,
      null,
      h
    ), u._vnode = c, ke || (ke = !0, gi(M), yr(), ke = !1);
  }, Ct = {
    p: T,
    um: Re,
    m: Je,
    r: vs,
    mt: me,
    mc: K,
    pc: te,
    pbc: he,
    n: Be,
    o: e
  };
  return {
    render: Ut,
    hydrate: void 0,
    createApp: To(Ut)
  };
}
function vn({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Tt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Bo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $n(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (B(n) && B(i))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = ct(i[r]), o.el = l.el), !s && o.patchFlag !== -2 && $n(l, o)), o.type === en && (o.patchFlag === -1 && (o = i[r] = ct(o)), o.el = l.el), o.type === gt && !o.el && (o.el = l.el);
    }
}
function Wo(e) {
  const t = e.slice(), s = [0];
  let n, i, r, l, o;
  const a = e.length;
  for (n = 0; n < a; n++) {
    const d = e[n];
    if (d !== 0) {
      if (i = s[s.length - 1], e[i] < d) {
        t[n] = i, s.push(n);
        continue;
      }
      for (r = 0, l = s.length - 1; r < l; )
        o = r + l >> 1, e[s[o]] < d ? r = o + 1 : l = o;
      d < e[s[r]] && (r > 0 && (t[n] = s[r - 1]), s[r] = n);
    }
  }
  for (r = s.length, l = s[r - 1]; r-- > 0; )
    s[r] = l, l = t[l];
  return s;
}
function Jr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Jr(t);
}
function Si(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Br(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Br(t.subTree) : null;
}
const Wr = (e) => e.__isSuspense;
function Go(e, t) {
  t && t.pendingBranch ? B(e) ? t.effects.push(...e) : t.effects.push(e) : Ql(e);
}
const Me = /* @__PURE__ */ Symbol.for("v-fgt"), en = /* @__PURE__ */ Symbol.for("v-txt"), gt = /* @__PURE__ */ Symbol.for("v-cmt"), bn = /* @__PURE__ */ Symbol.for("v-stc"), Et = [];
let je = null;
function V(e = !1) {
  Et.push(je = e ? null : []);
}
function Gr() {
  Et.pop(), je = Et[Et.length - 1] || null;
}
let fs = 1;
function Ti(e, t = !1) {
  fs += e, e < 0 && je && t && (je.hasOnce = !0);
}
function Ur(e) {
  return e.dynamicChildren = fs > 0 ? je || Ft : null, Gr(), fs > 0 && je && je.push(e), e;
}
function X(e, t, s, n, i, r) {
  return Ur(
    w(
      e,
      t,
      s,
      n,
      i,
      r,
      !0
    )
  );
}
function Es(e, t, s, n, i) {
  return Ur(
    Oe(
      e,
      t,
      s,
      n,
      i,
      !0
    )
  );
}
function Yr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Kt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xr = ({ key: e }) => e ?? null, js = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? pe(e) || /* @__PURE__ */ Ce(e) || G(e) ? { i: Fe, r: e, k: t, f: !!s } : e : null);
function w(e, t = null, s = null, n = 0, i = null, r = e === Me ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xr(t),
    ref: t && js(t),
    scopeId: Mr,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: n,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Fe
  };
  return o ? (Fs(a, s), r & 128 && e.normalize(a)) : s && (a.shapeFlag |= pe(s) ? 8 : 16), fs > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  je && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && je.push(a), a;
}
const Oe = Uo;
function Uo(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === wo) && (e = gt), Yr(e)) {
    const o = Gt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Fs(o, s), fs > 0 && !r && je && (o.shapeFlag & 6 ? je[je.indexOf(e)] = o : je.push(o)), o.patchFlag = -2, o;
  }
  if (ia(e) && (e = e.__vccOpts), t) {
    t = Yo(t);
    let { class: o, style: a } = t;
    o && !pe(o) && (t.class = Vt(o)), ae(a) && (/* @__PURE__ */ Bn(a) && !B(a) && (a = _e({}, a)), t.style = Ee(a));
  }
  const l = pe(e) ? 1 : Wr(e) ? 128 : $s(e) ? 64 : ae(e) ? 4 : G(e) ? 2 : 0;
  return w(
    e,
    t,
    s,
    n,
    i,
    l,
    r,
    !0
  );
}
function Yo(e) {
  return e ? /* @__PURE__ */ Bn(e) || kr(e) ? _e({}, e) : e : null;
}
function Gt(e, t, s = !1, n = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: a } = e, d = t ? Xo(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Xr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? B(r) ? r.concat(js(t)) : [r, js(t)] : js(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Me ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Gt(e.ssContent),
    ssFallback: e.ssFallback && Gt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && n && Gn(
    f,
    a.clone(f)
  ), f;
}
function Qe(e = " ", t = 0) {
  return Oe(en, null, e, t);
}
function de(e = "", t = !1) {
  return t ? (V(), Es(gt, null, e)) : Oe(gt, null, e);
}
function tt(e) {
  return e == null || typeof e == "boolean" ? Oe(gt) : B(e) ? Oe(
    Me,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Yr(e) ? ct(e) : Oe(en, null, String(e));
}
function ct(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Gt(e);
}
function Fs(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (B(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Fs(e, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = t._;
      !i && !kr(t) ? t._ctx = Fe : i === 3 && Fe && (Fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (G(t)) {
    if (n & 65) {
      Fs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Fe }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [Qe(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Xo(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Vt([t.class, n.class]));
      else if (i === "style")
        t.style = Ee([t.style, n.style]);
      else if (Bs(i)) {
        const r = t[i], l = n[i];
        l && r !== l && !(B(r) && r.includes(l)) ? t[i] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ws(i) && (t[i] = l);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function $e(e, t, s, n = null) {
  Xe(e, t, 7, [
    s,
    n
  ]);
}
const Ko = zr();
let $o = 0;
function Qo(e, t, s) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Ko, r = {
    uid: $o++,
    vnode: e,
    type: n,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Ml(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Lr(n, i),
    emitsOptions: Er(n, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ce,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: ce,
    data: ce,
    props: ce,
    attrs: ce,
    slots: ce,
    refs: ce,
    setupState: ce,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = No.bind(null, r), e.ce && e.ce(r), r;
}
let Ne = null;
const qo = () => Ne || Fe;
let Vs, ds;
{
  const e = Us(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Vs = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Ne = s
  ), ds = t(
    "__VUE_SSR_SETTERS__",
    (s) => ps = s
  );
}
const ms = (e) => {
  const t = Ne;
  return Vs(e), e.scope.on(), () => {
    e.scope.off(), Vs(t);
  };
}, Di = () => {
  Ne && Ne.scope.off(), Vs(null);
};
function Kr(e) {
  return e.vnode.shapeFlag & 4;
}
let ps = !1;
function ea(e, t = !1, s = !1) {
  t && ds(t);
  const { props: n, children: i } = e.vnode, r = Kr(e);
  Ro(e, n, r, t), Zo(e, i, s || t);
  const l = r ? ta(e, t) : void 0;
  return t && ds(!1), l;
}
function ta(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mo);
  const { setup: n } = s;
  if (n) {
    dt();
    const i = e.setupContext = n.length > 1 ? na(e) : null, r = ms(e), l = gs(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = Ui(l);
    if (pt(), r(), (o || e.sp) && !rs(e) && Sr(e), o) {
      if (l.then(Di, Di), t)
        return l.then((a) => {
          ds(!0);
          try {
            Ni(e, a, t);
          } finally {
            ds(!1);
          }
        }).catch((a) => {
          Ks(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Ni(e, l);
  } else
    $r(e);
}
function Ni(e, t, s) {
  G(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ae(t) && (e.setupState = mr(t)), $r(e);
}
function $r(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || nt);
  {
    const i = ms(e);
    dt();
    try {
      Io(e);
    } finally {
      pt(), i();
    }
  }
}
const sa = {
  get(e, t) {
    return Ae(e, "get", ""), e[t];
  }
};
function na(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, sa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function tn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(mr(Fl(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in ls)
        return ls[s](e);
    },
    has(t, s) {
      return s in t || s in ls;
    }
  })) : e.proxy;
}
function ia(e) {
  return G(e) && "__vccOpts" in e;
}
const we = (e, t) => /* @__PURE__ */ Gl(e, t, ps), ra = "3.5.42";
/**
* @vue/runtime-dom v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let En;
const Pi = typeof window < "u" && window.trustedTypes;
if (Pi)
  try {
    En = /* @__PURE__ */ Pi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Qr = En ? (e) => En.createHTML(e) : (e) => e, la = "http://www.w3.org/2000/svg", oa = "http://www.w3.org/1998/Math/MathML", at = typeof document < "u" ? document : null, zi = at && /* @__PURE__ */ at.createElement("template"), aa = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? at.createElementNS(la, e) : t === "mathml" ? at.createElementNS(oa, e) : s ? at.createElement(e, { is: s }) : at.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
  },
  createText: (e) => at.createTextNode(e),
  createComment: (e) => at.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => at.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, i, r) {
    const l = s ? s.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), s), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      zi.innerHTML = Qr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = zi.content;
      if (n === "svg" || n === "mathml") {
        const a = o.firstChild;
        for (; a.firstChild; )
          o.appendChild(a.firstChild);
        o.removeChild(a);
      }
      t.insertBefore(o, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, ca = /* @__PURE__ */ Symbol("_vtc");
function ua(e, t, s) {
  const n = e[ca];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Js = /* @__PURE__ */ Symbol("_vod"), qr = /* @__PURE__ */ Symbol("_vsh"), Ht = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Js] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : $t(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), $t(e, !0), n.enter(e)) : n.leave(e, () => {
      $t(e, !1);
    }) : $t(e, t));
  },
  beforeUnmount(e, { value: t }) {
    $t(e, t);
  }
};
function $t(e, t) {
  e.style.display = t ? e[Js] : "none", e[qr] = !t;
}
const fa = /* @__PURE__ */ Symbol(""), da = /(?:^|;)\s*display\s*:/;
function pa(e, t, s) {
  const n = e.style, i = pe(s);
  let r = !1;
  if (s && !i) {
    if (t)
      if (pe(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && es(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && es(n, l, "");
    for (const l in s) {
      l === "display" && (r = !0);
      const o = s[l];
      o != null ? ga(
        e,
        l,
        !pe(t) && t ? t[l] : void 0,
        o
      ) || es(n, l, o) : es(n, l, "");
    }
  } else if (i) {
    if (t !== s) {
      const l = n[fa];
      l && (s += ";" + l), n.cssText = s, r = da.test(s);
    }
  } else t && e.removeAttribute("style");
  Js in e && (e[Js] = r ? n.display : "", e[qr] && (n.display = "none"));
}
const xs = /\s*!important$/;
function es(e, t, s) {
  if (B(s))
    s.forEach((n) => es(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    xs.test(s) ? e.setProperty(t, s.replace(xs, ""), "important") : e.setProperty(t, s);
  else {
    const n = ha(e, t);
    xs.test(s) ? e.setProperty(
      jt(n),
      s.replace(xs, ""),
      "important"
    ) : e[n] = s;
  }
}
const Ei = ["Webkit", "Moz", "ms"], yn = {};
function ha(e, t) {
  const s = yn[t];
  if (s)
    return s;
  let n = Ge(t);
  if (n !== "filter" && n in e)
    return yn[t] = n;
  n = Ki(n);
  for (let i = 0; i < Ei.length; i++) {
    const r = Ei[i] + n;
    if (r in e)
      return yn[t] = r;
  }
  return t;
}
function ga(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && pe(n) && s === n;
}
const ji = "http://www.w3.org/1999/xlink";
function Oi(e, t, s, n, i, r = yl(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(ji, t.slice(6, t.length)) : e.setAttributeNS(ji, t, s) : s == null || r && !Qi(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : it(s) ? String(s) : s
  );
}
function Ri(e, t, s, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Qr(s) : s);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== a || !("_value" in e)) && (e.value = a), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = Qi(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function Zt(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function ma(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const ki = /* @__PURE__ */ Symbol("_vei");
function va(e, t, s, n, i = null) {
  const r = e[ki] || (e[ki] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [o, a] = wa(t);
    if (n) {
      const d = r[t] = _a(
        n,
        i
      );
      Zt(e, o, d, a);
    } else l && (ma(e, o, l, a), r[t] = void 0);
  }
}
const ba = /(Once|Passive|Capture)$/, ya = /^on:?(?:Once|Passive|Capture)$/;
function wa(e) {
  let t, s;
  for (; (s = e.match(ba)) && !ya.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let wn = 0;
const Ma = /* @__PURE__ */ Promise.resolve(), Ia = () => wn || (Ma.then(() => wn = 0), wn = Date.now());
function _a(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    const i = s.value;
    if (B(i)) {
      const r = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        r.call(n), n._stopped = !0;
      };
      const l = i.slice(), o = [n];
      for (let a = 0; a < l.length && !n._stopped; a++) {
        const d = l[a];
        d && Xe(
          d,
          t,
          5,
          o
        );
      }
    } else
      Xe(
        i,
        t,
        5,
        [n]
      );
  };
  return s.value = e, s.attached = Ia(), s;
}
const Hi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Aa = (e, t, s, n, i, r) => {
  const l = i === "svg";
  t === "class" ? ua(e, n, l) : t === "style" ? pa(e, s, n) : Bs(t) ? Ws(t) || va(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ca(e, t, n, l)) ? (Ri(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Oi(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (xa(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !pe(n))) ? Ri(e, Ge(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Oi(e, t, n, l));
};
function Ca(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Hi(t) && G(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Hi(t) && pe(s) ? !1 : t in e;
}
function xa(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const n = Ge(t);
  return Array.isArray(s) ? s.some((i) => Ge(i) === n) : Object.keys(s).some((i) => Ge(i) === n);
}
const Li = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return B(t) ? (s) => Ns(t, s) : t;
};
function Sa(e) {
  e.target.composing = !0;
}
function Zi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ss = /* @__PURE__ */ Symbol("_assign"), Ts = /* @__PURE__ */ Symbol("_initialValue");
function Mn(e, t, s) {
  return t && (e = e.trim()), s && (e = kn(e)), e;
}
const Fi = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, i) {
    e.parentNode && (e.type === "text" ? e[Ts] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ts] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Ss] = Li(i);
    const r = n || i.props && i.props.type === "number";
    Zt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[Ss](Mn(e.value, s, r));
    }), (s || r) && Zt(e, "change", () => {
      e.value = Mn(e.value, s, r);
    }), t || (Zt(e, "compositionstart", Sa), Zt(e, "compositionend", Zi), Zt(e, "change", Zi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: n } }) {
    const i = t ?? "", r = e[Ts];
    delete e[Ts], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Ss](Mn(e.value, s, n)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: i, number: r } }, l) {
    if (e[Ss] = Li(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? kn(e.value) : e.value, a = t ?? "";
    if (o === a)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (n && t === s || i && e.value.trim() === a) || (e.value = a);
  }
}, Ta = ["ctrl", "shift", "alt", "meta"], Da = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Ta.some((s) => e[`${s}Key`] && !t.includes(s))
}, Vi = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Da[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Na = /* @__PURE__ */ _e({ patchProp: Aa }, aa);
let Ji;
function Pa() {
  return Ji || (Ji = Vo(Na));
}
const za = ((...e) => {
  const t = Pa().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = ja(n);
    if (!i) return;
    const r = t._component;
    !G(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = s(i, !1, Ea(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function Ea(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ja(e) {
  return pe(e) ? document.querySelector(e) : e;
}
function Oa(e) {
  let t = e.level.current;
  for (; t && !["Campus", "Building", "Floor"].includes(t.type); ) t = t.parent;
  return t ? {
    type: t.type,
    id: String(t.id),
    name: t.name,
    parentId: t.parent ? String(t.parent.id) : null
  } : null;
}
function Ra(e, t = {}) {
  var f;
  const s = t.camera !== !1, n = t.level === void 0 ? !0 : ((f = t.level) == null ? void 0 : f.enabled) !== !1 && t.level, i = t.theme && t.theme.enabled !== !1 && t.theme, r = t.popups && t.popups.enabled !== !1 && t.popups, l = Object.entries(t.custom || {}).filter(([, p]) => p.enabled !== !1);
  async function o() {
    const p = {};
    if (i && (p.theme = await i.capture()), n && (p.level = n === !0 ? Oa(e) : await n.capture()), s && (p.camera = { position: [...e.camera.position], target: [...e.camera.target] }), r && (p.popups = await r.capture()), l.length) {
      p.custom = {};
      for (const [I, A] of l) p.custom[I] = await A.capture();
    }
    return JSON.parse(JSON.stringify(p));
  }
  function a(p) {
    return (!i || p.theme != null) && (!n || p.level != null) && (!s || p.camera != null) && (!r || Array.isArray(p.popups)) && l.every(([I]) => Object.hasOwn(p.custom || {}, I));
  }
  function d({ steps: p }) {
    return p.length > 0 && p.every(
      (I) => a(I) && [I.transitionMs, I.stayMs].every((A) => Number.isFinite(A) && A >= 0)
    );
  }
  return { capture: o, complete: a, canPublish: d, camera: s, level: n, theme: i, popups: r, custom: l };
}
function Qn() {
  return { name: "园区漫游", groups: [{ id: "default", name: "默认线路" }], steps: [] };
}
function ka(e) {
  if (e.startsWith("<h3>")) {
    const s = [...e.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map(
      (n) => JSON.parse(n[1].replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&"))
    );
    return { ...s[0], steps: s[1], published: s[2] };
  }
  if (!e.startsWith("<pre")) return JSON.parse(e);
  const t = e.slice(e.indexOf(">") + 1, e.lastIndexOf("</pre>")).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  return JSON.parse(t);
}
function Ha(e) {
  const t = (n) => JSON.stringify(n, null, 2).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), s = (n, i, r) => `<h3>${n}</h3><p>${i}</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${t(r)}</pre>`;
  return s("路线信息", "路线标识、名称、排序和更新时间。", {
    schemaVersion: e.schemaVersion,
    group: e.group,
    order: e.order,
    updatedAt: e.updatedAt
  }) + s("点位列表", "按播放顺序保存的点位、场景状态及过渡和停留时间。", e.steps) + s("已发布点位", "上一次完整采集并发布的点位；未发布时为 null。", e.published);
}
function La(e) {
  const t = ka(e);
  if (t.schemaVersion !== 4)
    for (const s of [...t.steps, ...t.published || []])
      s.popups && (s.popups = s.popups.map(({ type: n, ...i }) => ({ type: n, params: i })));
  return t;
}
function Za(e) {
  let t = { draft: Qn(), records: [] };
  return {
    persistent: !1,
    async loadRoaming() {
      return structuredClone(t);
    },
    async saveRoaming(s) {
      const n = JSON.parse(JSON.stringify(s)), i = n.groups.map((r) => {
        const l = n.steps.filter((a) => a.groupId === r.id), o = t.records.find((a) => a.group.id === r.id);
        return { group: r, steps: l, published: e({ steps: l }) ? l : (o == null ? void 0 : o.published) ?? null };
      });
      return t = { draft: n, records: i }, structuredClone(t);
    }
  };
}
function Fa(e, t, s) {
  const n = t == null ? void 0 : t.enabled;
  if (n !== void 0 && typeof n != "boolean")
    throw new TypeError("storage.enabled 必须是布尔值");
  const i = t && ("sceneCode" in t || "businessKey" in t);
  if (n === !1 || n === void 0 && !i) return Za(s);
  if (!e) throw new Error("启用底座存储需要提供 coreIns");
  const { tag: r = "MAN_YOU_PEI_ZHI", dataField: l = "PEIZHISHUJU", businessKey: o, sceneCode: a } = t;
  if (!a || !o) throw new Error("启用底座存储需要提供 sceneCode 和 businessKey");
  const d = a + "|" + o + "|";
  function f(A, S) {
    var T;
    return (T = e.Api.request) != null && T.request ? e.Api.request.request({ url: A, method: "post", data: S }) : e.Request.post(A, S);
  }
  async function p() {
    const A = await e.Api.getTwinsObjectData([r]);
    if (!A) throw new Error("未查询到漫游对象，请检查底座对象及查询权限");
    const S = (A[`${r}[]`] || []).filter((z) => z.UniqueCode.startsWith(d)).map((z) => ({
      uuid: z.uuid,
      needsFormat: !z[l].startsWith("<h3>"),
      ...La(z[l])
    })).sort((z, Z) => z.order - Z.order);
    return { draft: S.length ? {
      name: "园区漫游",
      groups: S.map((z) => z.group),
      steps: S.flatMap((z) => z.steps)
    } : Qn(), records: S };
  }
  async function I(A, S) {
    const T = [];
    for (const Z of S.records)
      A.groups.some((C) => C.id === Z.group.id) || (await f("/twinx/jrm/delete", { uuid: Z.uuid }), T.push(Z.group.id));
    for (const [Z, C] of A.groups.entries()) {
      const k = A.steps.filter((O) => O.groupId === C.id), D = S.records.find((O) => O.group.id === C.id);
      if (D && !D.needsFormat && D.order === Z && JSON.stringify(D.group) === JSON.stringify(C) && JSON.stringify(D.steps) === JSON.stringify(k))
        continue;
      const U = {
        schemaVersion: 4,
        group: C,
        steps: k,
        order: Z,
        published: s({ steps: k }) ? k : (D == null ? void 0 : D.published) ?? null,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }, E = { UniqueCode: d + C.id, [l]: Ha(U) };
      D && (E.uuid = D.uuid), await f(D ? "/twinx/jrm/put" : "/twinx/jrm/post", { tag: r, [r]: E });
    }
    const z = await p();
    if (z.records.some((Z) => T.includes(Z.group.id)))
      throw new Error("路线删除未在底座生效");
    return z;
  }
  return { persistent: !0, loadRoaming: p, saveRoaming: I };
}
function Va(e, t, s, n, i = {}) {
  const { camera: r, level: l, theme: o, popups: a, custom: d } = t;
  let f, p = !1, I, A;
  const S = (U, E, O, K) => new Promise((q, he) => {
    E.throwIfAborted();
    const Q = performance.now() + U, be = () => Math.min(U, Math.max(1, Q - performance.now())), ye = K && setInterval(() => K(be()), 16);
    function me() {
      clearTimeout(j), clearInterval(ye), E.removeEventListener("abort", ee), O && (A = null);
    }
    const ee = () => {
      me(), he(E.reason);
    }, $ = (te) => {
      me(), K == null || K(te), q(te);
    }, j = setTimeout(() => $(0), U);
    E.addEventListener("abort", ee, { once: !0 }), O && (A = () => {
      $(be()), O();
    });
  });
  async function T(U) {
    for (; p; )
      U.throwIfAborted(), await new Promise((E) => {
        I = E;
      });
    U.throwIfAborted();
  }
  async function z(U) {
    const E = Date.now() + 3e4;
    do
      if (U.throwIfAborted(), await S(100, U), Date.now() > E) throw new Error("场景相机切换超时");
    while (e.camera.isFlying);
  }
  async function Z(U) {
    f = new AbortController();
    const { signal: E } = f, O = i.lockCamera && e.camera.control.enable, K = new Promise(
      (q) => E.addEventListener("abort", () => q([]), { once: !0 })
    );
    try {
      i.lockCamera && (e.camera.control.enable = !1);
      do {
        let q = 0;
        n == null || n(0);
        for (let he = 0; he < U.steps.length; he++) {
          await T(E);
          const Q = U.steps[he], be = q + (r ? Q.transitionMs : 0);
          if (s(he), await T(E), a && await Promise.race([a.close(E), K]), await T(E), o && await Promise.race([o.restore(Q.theme, E), K]), await T(E), l && l !== !0 && await Promise.race([l.restore(Q.level, E), K]), l === !0) {
            const ee = Q.level.type === "Floor" ? [Q.level.parentId, Q.level.id] : [Q.level.id];
            for (const $ of ee) {
              await T(E);
              const j = e.query(`#${$}`)[0];
              if (!j) throw new Error(`未找到场景层级：${$}`);
              if (String(e.level.current.id) !== $) {
                e.level.change(j);
                const te = Date.now() + 3e4;
                for (; String(e.level.current.id) !== $; )
                  if (await S(100, E), Date.now() > te) throw new Error("场景层级切换超时");
              }
              await z(E);
            }
            await T(E);
          }
          for (const [ee, $] of d)
            await T(E), await Promise.race([$.restore(Q.custom[ee], E), K]);
          await T(E);
          const ye = a && Promise.all(
            Q.popups.map(async ({ type: ee, params: $ }) => {
              var te;
              const j = a.types[ee];
              try {
                const Pe = await ((te = j.request) == null ? void 0 : te.call(j, $, E));
                return () => j.open(Pe, $, E);
              } catch {
                return null;
              }
            })
          );
          if (r) {
            let ee = Q.transitionMs;
            if (ee === 0)
              e.camera.position = [...Q.camera.position], e.camera.target = [...Q.camera.target];
            else {
              for (; ee > 0; )
                await T(E), e.camera.flyTo({ position: Q.camera.position, target: Q.camera.target, time: ee }), ee = await S(
                  ee,
                  E,
                  () => e.camera.stopFlying(),
                  ($) => n == null ? void 0 : n(be - $)
                );
              await z(E);
            }
          }
          if (q = be, await T(E), ye)
            for (const ee of await Promise.race([ye, K]))
              await T(E), ee && await Promise.race([ee(), K]);
          await T(E);
          let me = Q.stayMs;
          for (; me > 0; )
            await T(E), me = await S(me, E, () => {
            });
        }
        i.loop && await S(0, E);
      } while (i.loop);
      return E.throwIfAborted(), !0;
    } catch (q) {
      if ((r || l) && e.camera.stopFlying(), !E.aborted)
        throw f.abort(), q;
    } finally {
      i.lockCamera && (e.camera.control.enable = O), f = null, p = !1, I = null;
    }
  }
  function C() {
    p = !0, A == null || A();
  }
  function k() {
    p = !1, I == null || I(), I = null;
  }
  function D() {
    f && (f.abort(), k(), (r || l) && e.camera.stopFlying());
  }
  return { play: Z, pause: C, resume: k, stop: D };
}
const Ja = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAACyklEQVR4Ae3gAZAkSZIkSRKLqpm7R0REZmZmVlVVVVV3d3d3d/fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMdHd3d3dXV1VVVVVmZkZGRIS7m5kKz0xmV3d1d3dPz8zMzMxMovjvgfjvgfjvgfjvgXgR2T4O/Bbw0jyvXeCrJX0OLxrEi8j2WwM/xQv3EEm38i9DvIhsfzfwXrxw3yXpffmXIV5Eti8Cx3nhbpX0EP5liBfC9oOB1wJeG3hv/mW7wE8BfwP8jqS/5vlDvBC2vxr4KJ6/vwZuBX4H+GvgryXt2n5t4LuAn5b0MTx/iBfA9nHg6cBxntMu8DKSbuXfDvEC2H5t4Ld4Xl8t6WN4JtungJuBmwAk/Tz/MsQLYPu3gNfmeb0O8HfAewM3ARs8p68AbgZuBo4k/SjPC/F82H4w8FfAcZ7TrqQTtl8FeG+evyNgg2f7CklP4jkhHsD2awO/xfO3C7yNpN+2/SHAS/OieZKkr+A5IR7A9ncD78Xz9zaSfhrA9ksDC150fy1pybMhHsD2ReA4z98JoABvwb/d7ZJ+A0A8k+3XBn6LF+xlgAXw3vzbnZf0qQDimWx/NfBRvGDvDfw88IX86/2cpJ/n2RDPZPvpwIN5wX5b0uvY/kLgFP86nyrpPM+GeCbbLw0c54WQ9Nu23xF4PV505yV9Ks8J8a9k+5HAx/Gi+w1JP8pzQvwb2H494M2BJfBHPK9HAo8EfgP4OUlLnhPi38D2hwAvzRU/J+nneSbbp4Av5IrzwOdJWvKcEP8Gtr8QOMUVT5T0lTyT7dcD3pFn+wpJT+I5If4NbL808I7AeeC7JZ3nmWwvgA8BbgZ+Q9LP87wQ/z0Q/z0Q/z0Q/z34R4ZqtR+HI53jAAAAAElFTkSuQmCC", el = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [n, i] of t)
    s[n] = i;
  return s;
}, Ba = { class: "panel-title" }, Wa = { class: "panel-title-text" }, Ga = {
  __name: "PanelTitle",
  props: {
    title: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    return (t, s) => (V(), X("div", Ba, [
      s[0] || (s[0] = w("img", {
        class: "panel-title-icon",
        src: Ja,
        alt: ""
      }, null, -1)),
      w("span", Wa, oe(e.title), 1)
    ]));
  }
}, Ua = /* @__PURE__ */ el(Ga, [["__scopeId", "data-v-9caae5be"]]), Ya = "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgNzAgNzUuMTE3NyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgd2lkdGg9IjcwLjAwMDAwMCIgaGVpZ2h0PSI3NS4xMTc2NzYiIGZpbGw9Im5vbmUiIGN1c3RvbUZyYW1lPSIjMDAwMDAwIj4KCTxkZWZzPgoJCTxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnRfbGluZWFyXzExMCIgeDE9IjM1IiB4Mj0iMzUiIHkxPSIwIiB5Mj0iNzAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDE2NywyNTUpIiBvZmZzZXQ9IjAiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDE3MCwyMzMsMjU1KSIgb2Zmc2V0PSIxIiBzdG9wLW9wYWNpdHk9IjEiIC8+CgkJPC9saW5lYXJHcmFkaWVudD4KCQk8ZyBpZD0icGl4c29fY3VzdG9tX2VmZmVjdF8zMyI+CgkJCTxlZmZlY3QgeD0iMC4wMDAwMDAiIHk9IjcuMjk0MTE3IiB2aXNpYmlsaXR5PSJ2aXNpYmxlIiBmaWxsPSJyZ2IoMCw0OCw3NykiIGZpbGwtb3BhY2l0eT0iMC4zMDAwMDAwMTIiIGVmZmVjdFR5cGU9ImRyb3BTaGFkb3ciIHN0ZERldmlhdGlvbj0iMS44MjM1MjkzNiIgcmFkaXVzPSIwIiAvPgoJCQk8ZWZmZWN0IHZpc2liaWxpdHk9InZpc2libGUiIGVmZmVjdFR5cGU9ImJhY2tncm91bmRCbHVyIiBzYXR1cmF0aW9uPSIwIiBzdGREZXZpYXRpb249IjQwLjExNzY0OTEiIC8+CgkJPC9nPgoJCTxmaWx0ZXIgaWQ9ImZpbHRlcl8zMyIgd2lkdGg9IjY1LjY0NzQ2MSIgaGVpZ2h0PSI3MS4xMTc2NzYiIHg9IjIuMTc2MjcwIiB5PSI0LjAwMDAwMCIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBjdXN0b21FZmZlY3Q9InVybCgjcGl4c29fY3VzdG9tX2VmZmVjdF8zMykiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+CgkJCTxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4IiAvPgoJCQk8ZmVDb2xvck1hdHJpeCByZXN1bHQ9ImhhcmRBbHBoYSIgaW49IlNvdXJjZUFscGhhIiB0eXBlPSJtYXRyaXgiIHZhbHVlcz0iMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMTI3IDAgIiAvPgoJCQk8ZmVPZmZzZXQgZHg9IjAuMDAwMDAwIiBkeT0iNy4yOTQxMTciIGluPSJoYXJkQWxwaGEiIC8+CgkJCTxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjAuNjA3ODQzMTAxIiAvPgoJCQk8ZmVDb21wb3NpdGUgazI9Ii0xIiBrMz0iMSIgaW4yPSJoYXJkQWxwaGEiIG9wZXJhdG9yPSJvdXQiIC8+CgkJCTxmZUNvbG9yTWF0cml4IHR5cGU9Im1hdHJpeCIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwLjE4ODIzNSAwIDAgMCAwIDAuMzAxOTYxIDAgMCAwIDAuMyAwICIgLz4KCQkJPGZlQmxlbmQgcmVzdWx0PSJlZmZlY3RfZHJvcFNoYWRvd18xIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgbW9kZT0ibm9ybWFsIiAvPgoJCQk8ZmVCbGVuZCByZXN1bHQ9InNoYXBlIiBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJlZmZlY3RfZHJvcFNoYWRvd18xIiBtb2RlPSJub3JtYWwiIC8+CgkJPC9maWx0ZXI+CgkJPGNsaXBQYXRoIGlkPSJvdXRsaW5lX21hc2tfMSIgdHJhbnNmb3JtPSJtYXRyaXgoMSwwLDAsMSwtMi4xNzYyNywtNCkiPgoJCQk8cGF0aCBkPSJNNjYgMTRDNjYgOC40NzcxNSA2MS41MjI4IDQgNTYgNEwxNCA0QzguNDc3MTUgNCA0IDguNDc3MTUgNCAxNEw0IDU2QzQgNjEuNTIyOCA4LjQ3NzE1IDY2IDE0IDY2TDU2IDY2QzYxLjUyMjggNjYgNjYgNjEuNTIyOCA2NiA1Nkw2NiAxNFoiIGZpbGw9InJnYigyNTUsMjU1LDI1NSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgLz4KCQk8L2NsaXBQYXRoPgoJCTxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnRfcmFkaWFsXzAiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoNjcuNTM1NiwwLDAsNjEuODk5NiwzNSw2Ni4wMDAyKSI+CgkJCTxzdG9wIHN0b3AtY29sb3I9InJnYigyNTUsMjU1LDI1NSkiIG9mZnNldD0iMC4wMjI5MDA3NjM5IiBzdG9wLW9wYWNpdHk9IjEiIC8+CgkJCTxzdG9wIHN0b3AtY29sb3I9InJnYig2MCwxOTYsMjU1KSIgb2Zmc2V0PSIwLjIzMzMyODUwNiIgc3RvcC1vcGFjaXR5PSIxIiAvPgoJCQk8c3RvcCBzdG9wLWNvbG9yPSJyZ2IoMzQsMTQzLDI1NSkiIG9mZnNldD0iMC41NzUzNjU5MDEiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDEyMiwyNTUpIiBvZmZzZXQ9IjAuOTkyMzY2NDMzIiBzdG9wLW9wYWNpdHk9IjAuMjAwMDAwMDAzIiAvPgoJCTwvcmFkaWFsR3JhZGllbnQ+CgkJPHJhZGlhbEdyYWRpZW50IGlkPSJwYWludF9yYWRpYWxfMSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCg3Mi44NjQxLDAsMCw3Mi44NjQsMzUsNjYuMDAwMykiPgoJCQk8c3RvcCBzdG9wLWNvbG9yPSJyZ2IoMTAwLDIyNSwyMzIpIiBvZmZzZXQ9IjAiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDI0MiwyNTUpIiBvZmZzZXQ9IjEiIHN0b3Atb3BhY2l0eT0iMCIgLz4KCQk8L3JhZGlhbEdyYWRpZW50PgoJCTxjbGlwUGF0aCBpZD0iY2xpcFBhdGhfMTIiPgoJCQk8cmVjdCB3aWR0aD0iNDAuMDAwMDAwIiBoZWlnaHQ9IjQwLjAwMDAwMCIgeD0iMTUuMDAwMDAwIiB5PSIxNS4wMDAwMDAiIGZpbGw9InJnYigyNTUsMjU1LDI1NSkiIC8+CgkJPC9jbGlwUGF0aD4KCTwvZGVmcz4KCTxnIGlkPSLnu4TlkIggMzM0NyI+CgkJPHJlY3QgaWQ9IuefqeW9oiAxMjgwIiB3aWR0aD0iNzAuMDAwMDAwIiBoZWlnaHQ9IjcwLjAwMDAwMCIgeD0iMC4wMDAwMDAiIHk9IjAuMDAwMDAwIiByeD0iMTEuNzQ2MDMyIiBvcGFjaXR5PSIwLjIwMDAwMDAwMyIgZmlsbD0icmdiKDI1NSwyNTUsMjU1KSIgLz4KCQk8cmVjdCBpZD0i55+p5b2iIDEyODAiIHdpZHRoPSI2OC40NDk1MjQiIGhlaWdodD0iNjguNDQ5NTI0IiB4PSIwLjc3NTIzOCIgeT0iMC43NzUyMzgiIHJ4PSIxMC45NzA3OTQiIG9wYWNpdHk9IjAuMjAwMDAwMDAzIiBzdHJva2U9InVybCgjcGFpbnRfbGluZWFyXzExMCkiIHN0cm9rZS1vcGFjaXR5PSIwIiBzdHJva2Utd2lkdGg9IjEuNTUwNDc2IiAvPgoJCTxnIGRhdGEtcGl4c28tc2tpcC1wYXJzZT0idHJ1ZSI+CgkJCTxmb3JlaWduT2JqZWN0IHdpZHRoPSI2NS42NDc0NjEiIGhlaWdodD0iNzEuMTE3Njc2IiB4PSIyLjE3NjI3MCIgeT0iNC4wMDAwMDAiPgoJCQkJPGRpdiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCIgc3R5bGU9Ii13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOmJsdXIoMjAuMDU4ODI1cHgpO3dpZHRoOjEwMCU7YmFja2Ryb3AtZmlsdGVyOmJsdXIoMjAuMDU4ODI1cHgpO2hlaWdodDoxMDAlO2NsaXAtcGF0aDp1cmwoI291dGxpbmVfbWFza18xKTsiIC8+CgkJCTwvZm9yZWlnbk9iamVjdD4KCQk8L2c+CgkJPGcgZmlsdGVyPSJ1cmwoI2ZpbHRlcl8zMykiPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI2Mi4wMDAwMDAiIGhlaWdodD0iNjIuMDAwMDAwIiB4PSI0LjAwMDAwMCIgeT0iNC4wMDAwMDAiIHJ4PSIxMC4wMDAwMDAiIGZpbGw9InVybCgjcGFpbnRfcmFkaWFsXzApIiAvPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI1OS41MDAwMDAiIGhlaWdodD0iNTkuNTAwMDAwIiB4PSI1LjI1MDAwMCIgeT0iNS4yNTAwMDAiIHJ4PSI4Ljc1MDAwMCIgc3Ryb2tlPSJyZ2IoMjU1LDI1NSwyNTUpIiBzdHJva2Utd2lkdGg9IjIuNTAwMDAwIiAvPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI1OS41MDAwMDAiIGhlaWdodD0iNTkuNTAwMDAwIiB4PSI1LjI1MDAwMCIgeT0iNS4yNTAwMDAiIHJ4PSI4Ljc1MDAwMCIgc3Ryb2tlPSJ1cmwoI3BhaW50X3JhZGlhbF8xKSIgc3Ryb2tlLXdpZHRoPSIyLjUwMDAwMCIgLz4KCQk8L2c+CgkJPGcgaWQ9InN2ZyA1IiBjbGlwLXBhdGg9InVybCgjY2xpcFBhdGhfMTIpIiBjdXN0b21GcmFtZT0idXJsKCNjbGlwUGF0aF8xMikiPgoJCQk8cmVjdCBpZD0ic3ZnIDUiIHdpZHRoPSI0MC4wMDAwMDAiIGhlaWdodD0iNDAuMDAwMDAwIiB4PSIxNS4wMDAwMDAiIHk9IjE1LjAwMDAwMCIgLz4KCQkJPHBhdGggaWQ9IuefoumHjyAyMTU5IiBkPSJNMTcuNTIwNSAzNy45MDk5TDUyLjUxNTEgMTkuODk4OUw0My4yNzA5IDUwLjAxNTdMMzIuOTcwNyA0NS4zMTM1TDI4LjYwNDMgNTAuMDE1N0wyOC42MDQzIDQzLjYzNDFMNDguMTQ4NyAyMy45Mjk1TDI0Ljc5NzcgNDEuNjE4OUwxNy41MjA1IDM3LjkwOTlMMTcuNTIwNSAzNy45MDk5WiIgZmlsbD0icmdiKDI1NSwyNTUsMjU1KSIgZmlsbC1vcGFjaXR5PSIwLjg5OTk5OTk3NiIgZmlsbC1ydWxlPSJub256ZXJvIiAvPgoJCTwvZz4KCTwvZz4KPC9zdmc+Cg==";
/*! Element Plus Icons Vue v2.3.2 */
var Xa = /* @__PURE__ */ xr({
  name: "Delete",
  __name: "delete",
  setup(e) {
    return (t, s) => (V(), X("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 1024 1024"
    }, [
      w("path", {
        fill: "currentColor",
        d: "M160 256H96a32 32 0 0 1 0-64h256V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32zm448-64v-64H416v64zM224 896h576V256H224zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32m192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32"
      })
    ]));
  }
}), Bi = Xa, Ka = /* @__PURE__ */ xr({
  name: "Edit",
  __name: "edit",
  setup(e) {
    return (t, s) => (V(), X("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 1024 1024"
    }, [
      w("path", {
        fill: "currentColor",
        d: "M832 512a32 32 0 1 1 64 0v352a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V160a32 32 0 0 1 32-32h352a32 32 0 0 1 0 64H192v640h640z"
      }),
      w("path", {
        fill: "currentColor",
        d: "m469.952 554.24 52.8-7.552L847.104 222.4a32 32 0 1 0-45.248-45.248L477.44 501.44l-7.552 52.8zm422.4-422.4a96 96 0 0 1 0 135.808l-331.84 331.84a32 32 0 0 1-18.112 9.088L436.8 623.68a32 32 0 0 1-36.224-36.224l15.104-105.6a32 32 0 0 1 9.024-18.112l331.904-331.84a96 96 0 0 1 135.744 0z"
      })
    ]));
  }
}), $a = Ka;
const Qa = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACOElEQVR4Ae3gAZAkSZIkSRKLqpm7R0REZmZmVlVVVVV3d3d3d/fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMdHd3d3dXV1VVVVVmZkZGRIS7m5kKz0xmV3d1d3dPz8zMzMxMonghHv7H3gF4yitrj+cP8QI8/I+9s1yyA7BYsPeUV9YezwvxfDz8j72zXLLDAywW7D3llbXHc0I8l4f/sXeWS3Z4PhYL9p7yytrj2RAP8PA/9s5yyQ7PVCtvBTBN/AzPtFiw95RX1h5XIJ7p4X/sneWSHZ6pVt4q4KsBEj56mvgZnmmxYO8pr6w9AAE8/I+9s1yywzPVylsFfLWhAgimhI+eJn6GZ1os2HvKK2tPD/9j7yyX7PBMtfJWAV9tqDyAYEr46GniZ3imxYI9PfyPvbNcssMz1cJbh/gqQ+UBBFPCR08TP8MzLRbsCeDhf+yd5ZIdnqkW3jrEVxkqgGBK+Ohp4md4psWCvae8svbEMz38j72zXLLDM9XCW4f4KoCEj54mfoZnWizYe8oraw9APMDD/9g7yyU7PFMtvDXC08TP8EyLBXtPeWXtcQXiuTz8j72zXLLD87FYsPeUV9Yez4Z4Ph7+x95ZLtnhARYL9p7yytrjOSFegIf/sXeWS3YAFgv2nvLK2uN5IV6Ih/+xdwCe8sra4/njHwEcZpMDT2H+xQAAAABJRU5ErkJggg==", Ds = "data:image/svg+xml,%3csvg%20viewBox='0%200%206.14404%206'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='6.144043'%20height='6.000000'%20fill='none'%20clip-path='url(%23clipPath_8)'%20customFrame='url(%23clipPath_8)'%3e%3cdefs%3e%3cclipPath%20id='clipPath_8'%3e%3crect%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(255,255,255)'%20/%3e%3c/clipPath%3e%3c/defs%3e%3crect%20id='容器%2030'%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(0,255,206)'%20/%3e%3c/svg%3e";
function Wi(e) {
  const t = e.firstElementChild.scrollWidth - e.clientWidth;
  e.style.setProperty("--roaming-overflow-scroll-distance", `${t}px`), e.classList.toggle("roaming-overflow-scroll--active", t > 0);
}
const qa = {
  mounted(e) {
    e.classList.add("roaming-overflow-scroll"), Wi(e);
  },
  updated: Wi
}, ec = ["aria-expanded"], tc = ["src"], sc = {
  key: 0,
  class: "roaming-playback-status"
}, nc = { class: "roaming-playback-heading" }, ic = { class: "roaming-playback-point" }, rc = ["aria-valuenow", "aria-valuemax"], lc = ["title"], oc = { class: "roaming-playback-actions" }, ac = { class: "roaming-header" }, cc = { class: "roaming-scroll-shell" }, uc = { class: "roaming-top" }, fc = { class: "block-heading" }, dc = { class: "heading-title" }, pc = ["src"], hc = { class: "route-list-scroll" }, gc = ["title", "onClick"], mc = ["disabled", "aria-label", "onClick"], vc = {
  class: "route-list-scrollbar",
  "aria-hidden": "true"
}, bc = {
  key: 0,
  class: "roaming-workspace"
}, yc = { class: "route-info" }, wc = { class: "workspace-heading" }, Mc = ["src"], Ic = ["disabled"], _c = ["disabled"], Ac = ["onUpdate:modelValue"], Cc = ["disabled"], xc = { class: "route-layout" }, Sc = { class: "stations" }, Tc = { class: "block-heading" }, Dc = { class: "heading-title" }, Nc = ["src"], Pc = ["onClick"], zc = { class: "station-list-scroll" }, Ec = ["data-point-id", "onClick"], jc = ["src"], Oc = ["aria-label", "onPointerdown"], Rc = { class: "station-index" }, kc = { class: "station-name-wrap" }, Hc = ["onUpdate:modelValue", "onFocus"], Lc = { class: "station-name-display" }, Zc = ["aria-label"], Fc = ["aria-label", "onClick"], Vc = {
  class: "station-list-scrollbar",
  "aria-hidden": "true"
}, Jc = ["disabled"], Bc = {
  key: 0,
  class: "station-detail"
}, Wc = { class: "block-heading" }, Gc = { class: "heading-title" }, Uc = ["src"], Yc = {
  key: 0,
  class: "point-snapshot"
}, Xc = {
  key: 0,
  class: "point-snapshot__item"
}, Kc = {
  key: 1,
  class: "point-snapshot__item"
}, $c = {
  key: 2,
  class: "point-snapshot__item point-snapshot__item--wide"
}, Qc = { key: 0 }, qc = {
  key: 3,
  class: "point-snapshot__item point-snapshot__item--wide"
}, eu = {
  key: 4,
  class: "point-snapshot__item point-snapshot__item--wide"
}, tu = { class: "point-times" }, su = ["value"], nu = ["value"], iu = { class: "roaming-feedback" }, ru = ["disabled"], lu = { key: 1 }, ou = {
  key: 2,
  role: "alert"
}, au = { key: 3 }, cu = { class: "result-box" }, uu = ["value"], fu = {
  class: "result-scrollbar",
  "aria-hidden": "true"
}, du = {
  class: "roaming-scrollbar",
  "aria-hidden": "true"
}, pu = { class: "roaming-footer" }, hu = ["disabled"], gu = ["disabled"], mu = {
  __name: "Roaming",
  props: ["options"],
  setup(e, { expose: t }) {
    var ai;
    const { app: s, coreIns: n, ui: i = {}, playback: r = {}, events: l = {} } = e.options, o = i.editable !== !1, a = Ra(s, e.options.capture), { canPublish: d, complete: f } = a, { persistent: p, loadRoaming: I, saveRoaming: A } = Fa(n, e.options.storage, d), S = /* @__PURE__ */ cs({ roamingEditorOpen: !1, roamingPlaying: !1 }), T = (b) => {
      var g;
      return ((g = i[b]) == null ? void 0 : g.container) ?? i.container ?? document.body;
    }, z = /* @__PURE__ */ cs({});
    function Z(b, g) {
      const J = {};
      ("left" in g || "right" in g) && Object.assign(J, { left: "auto", right: "auto", transform: "none" }), ("top" in g || "bottom" in g) && Object.assign(J, { top: "auto", bottom: "auto" }), "position" in g && ["static", "relative"].includes(g.position) && Object.assign(J, { left: "auto", right: "auto", top: "auto", bottom: "auto", transform: "none" }), z[b] = { ...z[b], ...J, ...g };
    }
    for (const b of ["editor", "player", "entry"]) Z(b, ((ai = i[b]) == null ? void 0 : ai.style) || {});
    const C = /* @__PURE__ */ le(Qn()), k = /* @__PURE__ */ le(null), D = /* @__PURE__ */ le(!1), U = /* @__PURE__ */ le(""), E = /* @__PURE__ */ le(""), O = /* @__PURE__ */ le(-1), K = /* @__PURE__ */ le(0), q = /* @__PURE__ */ le(!1), he = we(
      () => j.value && f(j.value) ? JSON.stringify(j.value, null, 2) : ""
    ), Q = /* @__PURE__ */ le(null), be = /* @__PURE__ */ le(null), ye = /* @__PURE__ */ le(null), me = /* @__PURE__ */ le(!1), ee = /* @__PURE__ */ le("default"), $ = /* @__PURE__ */ Vl(null), j = we(() => C.value.steps.find((b) => b.id === Q.value)), te = we(() => C.value.groups.find((b) => b.id === ee.value)), Pe = we(() => C.value.steps.filter((b) => b.groupId === ee.value)), vt = we(() => {
      var g;
      let b = 0;
      return (((g = $.value) == null ? void 0 : g.steps) || []).map((J) => (b += a.camera ? J.transitionMs : 0, b));
    }), Je = we(() => Math.max(1, vt.value.at(-1) ?? 0)), Re = we(
      () => {
        var b, g;
        return (g = (b = k.value) == null ? void 0 : b.records.find((J) => J.group.id === ee.value)) == null ? void 0 : g.published;
      }
    ), vs = we(() => d({ steps: o ? Pe.value : Re.value || [] })), sn = we(
      () => a.custom.filter(([b]) => Object.hasOwn(j.value.custom || {}, b))
    ), At = /* @__PURE__ */ le(null), bt = /* @__PURE__ */ le(0), Be = /* @__PURE__ */ le(0), ke = /* @__PURE__ */ le(0), Ut = we(
      () => Be.value > ke.value ? ke.value * ke.value / Be.value : 0
    ), Ct = we(
      () => Be.value > ke.value ? bt.value / (Be.value - ke.value) * (ke.value - Ut.value) : 0
    ), Ot = /* @__PURE__ */ le(null), c = /* @__PURE__ */ le(0), u = /* @__PURE__ */ le(0), h = /* @__PURE__ */ le(0), M = we(
      () => u.value > h.value ? h.value * h.value / u.value : 0
    ), y = we(
      () => u.value > h.value ? c.value / (u.value - h.value) * (h.value - M.value) : 0
    ), m = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ le(0), x = /* @__PURE__ */ le(0), _ = /* @__PURE__ */ le(0), v = we(
      () => x.value > _.value ? _.value * _.value / x.value : 0
    ), L = we(
      () => x.value > _.value ? N.value / (x.value - _.value) * (_.value - v.value) : 0
    ), P = /* @__PURE__ */ le(null), R = /* @__PURE__ */ le(0), H = /* @__PURE__ */ le(0), Y = /* @__PURE__ */ le(0), se = we(
      () => H.value > Y.value ? Y.value * Y.value / H.value : 0
    ), ne = we(
      () => H.value > Y.value ? R.value / (H.value - Y.value) * (Y.value - se.value) : 0
    );
    function fe() {
      bt.value = At.value.scrollTop, Be.value = At.value.scrollHeight, ke.value = At.value.clientHeight;
    }
    function ge() {
      c.value = Ot.value.scrollTop, u.value = Ot.value.scrollHeight, h.value = Ot.value.clientHeight;
    }
    function He(b, g) {
      g ? m.set(b, g) : m.delete(b);
    }
    function ze() {
      const b = m.get(ee.value);
      b && (N.value = b.scrollTop, x.value = b.scrollHeight, _.value = b.clientHeight);
    }
    function Ke() {
      R.value = P.value.scrollTop, H.value = P.value.scrollHeight, Y.value = P.value.clientHeight;
    }
    Dr(() => {
      At.value && fe(), Ot.value && ge(), ze(), P.value && Ke();
    });
    function bs() {
      const b = { id: crypto.randomUUID(), name: "新路线" };
      C.value.groups.push(b), ee.value = b.id, ln(b.id);
    }
    function xe(b) {
      var g;
      ee.value = b.id, Q.value = ((g = C.value.steps.find((J) => J.groupId === b.id)) == null ? void 0 : g.id) ?? null;
    }
    function Le() {
      C.value.groups.length || C.value.groups.push({ id: crypto.randomUUID(), name: "默认线路" });
      const b = C.value.groups[0];
      ee.value = b.id;
      const g = C.value.steps.find((J) => J.groupId === b.id);
      g ? Q.value = g.id : o && ln(b.id);
    }
    function ys(b) {
      C.value.groups.splice(C.value.groups.indexOf(b), 1), C.value.steps = C.value.steps.filter((g) => g.groupId !== b.id), Q.value = null, ee.value === b.id && (ee.value = C.value.groups.length ? C.value.groups[0].id : null);
    }
    const yt = Va(
      s,
      a,
      (b) => {
        var g;
        O.value = b, (g = l.onStepChange) == null || g.call(l, $.value.steps[b], b);
      },
      (b) => K.value = b,
      r
    );
    let Rt = !1;
    Yn(() => {
      Rt = !0, Yt(), yt.stop();
    });
    async function ws(b) {
      var g;
      D.value = !0, U.value = E.value = "";
      try {
        return await b();
      } catch (J) {
        throw U.value = J.message, (g = l.onError) == null || g.call(l, J), J;
      } finally {
        D.value = !1;
      }
    }
    function Ms(b) {
      b().catch(() => {
      });
    }
    zs(
      () => S.roamingEditorOpen,
      (b) => {
        var g;
        b || Yt(), (g = l.onEditorChange) == null || g.call(l, b);
      }
    );
    function nn() {
      return ws(async () => {
        const b = await I();
        Rt || (k.value = b, C.value = structuredClone(b.draft), Le());
      });
    }
    const rn = nn().then(() => {
      var b;
      Rt || (b = l.onReady) == null || b.call(l);
    });
    rn.catch(() => {
    });
    function ln(b) {
      const g = crypto.randomUUID();
      C.value.steps.push({
        id: g,
        groupId: b,
        name: "新点位",
        transitionMs: r.transitionMs ?? 2e3,
        stayMs: r.stayMs ?? 5e3
      }), Q.value = g;
    }
    function tl(b) {
      C.value.steps.splice(C.value.steps.indexOf(b), 1), Q.value === b.id && (Q.value = null);
    }
    function sl(b) {
      const g = b.currentTarget.closest(".station-row").querySelector(".station-name");
      g.focus(), g.select();
    }
    function nl(b) {
      Ms(
        () => ws(async () => {
          const g = await a.capture();
          Object.assign(b, g);
        })
      );
    }
    let on, Ze, rt, qn, ei;
    function il(b, g) {
      g.preventDefault(), be.value = b.id, on = g.pointerId, rt = g.currentTarget.closest(".station-row");
      const J = rt.getBoundingClientRect();
      qn = g.clientX - J.left, ei = g.clientY - J.top, Ze = rt.cloneNode(!0), Ze.querySelector(".station-name").value = rt.querySelector(".station-name").value, Ze.classList.add("station-drag-preview"), Ze.setAttribute("aria-hidden", "true"), Object.assign(Ze.style, {
        left: `${J.left}px`,
        top: `${J.top}px`,
        width: `${J.width}px`,
        height: `${J.height}px`
      }), document.body.appendChild(Ze), rt.classList.add("dragging"), window.addEventListener("pointermove", an), window.addEventListener("pointerup", ti), window.addEventListener("pointercancel", Yt);
    }
    function an(b) {
      if (b.pointerId !== on) return;
      b.preventDefault(), Ze.style.left = `${b.clientX - qn}px`, Ze.style.top = `${b.clientY - ei}px`;
      const g = document.elementFromPoint(b.clientX, b.clientY), J = g && g.closest(".station-row");
      ye.value = J && J.dataset.pointId !== be.value ? J.dataset.pointId : null, J && (me.value = b.clientY > J.getBoundingClientRect().top + J.getBoundingClientRect().height / 2);
    }
    function ti(b) {
      if (b.pointerId === on) {
        if (an(b), ye.value) {
          const g = C.value.steps, J = g.findIndex((wt) => wt.id === be.value), [F] = g.splice(J, 1), W = g.findIndex((wt) => wt.id === ye.value);
          g.splice(W + Number(me.value), 0, F);
        }
        Yt();
      }
    }
    function Yt() {
      window.removeEventListener("pointermove", an), window.removeEventListener("pointerup", ti), window.removeEventListener("pointercancel", Yt), Ze == null || Ze.remove(), rt == null || rt.classList.remove("dragging"), Ze = null, rt = null, be.value = null, ye.value = null;
    }
    function si(b, g, J) {
      b[g] = J.target.value === "" ? null : Number(J.target.value);
    }
    async function rl() {
      await ws(async () => {
        var g;
        C.value.steps = C.value.groups.flatMap(
          (J) => C.value.steps.filter((F) => F.groupId === J.id)
        ), k.value = await A(C.value, k.value), (g = l.onSave) == null || g.call(l, ni());
        const b = d({ steps: Pe.value }) ? "已保存并发布" : "草稿已保存；步骤采集完整且时间有效后可发布";
        E.value = p ? b : b + "（仅当前实例有效）";
      });
    }
    function ni() {
      var b;
      return (((b = k.value) == null ? void 0 : b.records) || []).map(({ group: g, published: J }) => ({ ...g, published: !!J }));
    }
    async function ii(b) {
      if (k.value || await rn, S.roamingPlaying || Rt) return;
      const g = k.value.records.find((W) => W.group.id === b), J = b === void 0 && o ? { ...te.value, steps: Pe.value } : { ...g == null ? void 0 : g.group, steps: (g == null ? void 0 : g.published) || [] }, F = S.roamingEditorOpen;
      return ws(async () => {
        var wt, We, ci;
        if (!d(J)) throw new Error("路线未发布或点位采集不完整");
        $.value = JSON.parse(JSON.stringify(J)), S.roamingPlaying = !0, S.roamingEditorOpen = !1;
        let W;
        try {
          const cl = yt.play($.value);
          (wt = l.onPlay) == null || wt.call(l, $.value), W = await cl;
        } finally {
          S.roamingPlaying = !1, O.value = -1, K.value = 0, q.value = !1, F && !Rt && (S.roamingEditorOpen = !0);
        }
        Rt || (W ? (We = l.onComplete) == null || We.call(l) : (ci = l.onStop) == null || ci.call(l));
      });
    }
    function ri() {
      var b;
      S.roamingPlaying && !q.value && (q.value = !0, yt.pause(), (b = l.onPause) == null || b.call(l));
    }
    function li() {
      var b;
      q.value && (q.value = !1, yt.resume(), (b = l.onResume) == null || b.call(l));
    }
    function ll() {
      q.value ? li() : ri();
    }
    function oi() {
      yt.stop();
    }
    function ol() {
      S.roamingPlaying || (S.roamingEditorOpen = !0);
    }
    function al() {
      S.roamingEditorOpen = !1;
    }
    return t({
      ready: rn,
      open: ol,
      close: al,
      capture: a.capture,
      play: ii,
      pause: ri,
      resume: li,
      stop: oi,
      reload: nn,
      getRoutes: ni,
      setStyle: Z
    }), (b, g) => {
      var J;
      return V(), X(Me, null, [
        (V(), Es(hn, {
          to: T("entry")
        }, [
          ((J = ve(i).entry) == null ? void 0 : J.visible) !== !1 && !S.roamingPlaying ? (V(), X("button", {
            key: 0,
            class: "roaming-entry",
            style: Ee(z.entry),
            type: "button",
            "aria-label": "漫游配置",
            "aria-expanded": S.roamingEditorOpen,
            onClick: g[0] || (g[0] = (F) => S.roamingEditorOpen = !S.roamingEditorOpen)
          }, [
            w("img", {
              src: ve(Ya),
              alt: ""
            }, null, 8, tc)
          ], 12, ec)) : de("", !0)
        ], 8, ["to"])),
        (V(), Es(hn, {
          to: T("player")
        }, [
          S.roamingPlaying ? (V(), X("div", {
            key: 0,
            class: "roaming-playback",
            style: Ee(z.player)
          }, [
            O.value >= 0 ? (V(), X("div", sc, [
              w("div", nc, [
                w("strong", null, oe($.value.name), 1),
                w("span", null, oe(O.value + 1) + " / " + oe($.value.steps.length), 1)
              ]),
              g[12] || (g[12] = w("div", {
                class: "roaming-playback-header-line",
                "aria-hidden": "true"
              }, null, -1)),
              w("div", ic, oe(q.value ? "已暂停" : "正在播放") + "：" + oe($.value.steps[O.value].name), 1),
              w("div", {
                class: "roaming-playback-track",
                role: "progressbar",
                "aria-valuenow": K.value,
                "aria-valuemin": "0",
                "aria-valuemax": Je.value,
                "aria-label": "路线播放进度"
              }, [
                w("span", {
                  class: "roaming-playback-fill",
                  style: Ee({ transform: `scaleX(${K.value / Je.value})` })
                }, null, 4),
                (V(!0), X(Me, null, St($.value.steps, (F, W) => (V(), X("span", {
                  key: F.id,
                  class: Vt(["roaming-playback-node", {
                    reached: W < O.value || W === O.value && K.value >= vt.value[W],
                    current: W === O.value
                  }]),
                  style: Ee({ left: `${vt.value[W] / Je.value * 100}%` }),
                  title: F.name
                }, null, 14, lc))), 128))
              ], 8, rc)
            ])) : de("", !0),
            w("div", oc, [
              w("button", {
                class: "primary",
                type: "button",
                onClick: ll
              }, oe(q.value ? "继续播放" : "暂停播放"), 1),
              w("button", {
                type: "button",
                onClick: oi
              }, "停止播放")
            ])
          ], 4)) : de("", !0)
        ], 8, ["to"])),
        (V(), Es(hn, {
          to: T("editor")
        }, [
          S.roamingEditorOpen ? (V(), X("section", {
            key: 0,
            style: Ee(z.editor),
            class: "roaming-capture"
          }, [
            w("header", ac, [
              Oe(Ua, { title: "漫游配置" }),
              w("button", {
                type: "button",
                "aria-label": "关闭漫游配置",
                onClick: g[1] || (g[1] = (F) => S.roamingEditorOpen = !1)
              }, "×")
            ]),
            w("div", cc, [
              w("div", {
                ref_key: "scrollArea",
                ref: At,
                class: "roaming-body",
                onScroll: fe
              }, [
                w("div", uc, [
                  w("aside", {
                    class: "route-list",
                    style: Ee(o ? {} : { gridColumn: "1 / -1" })
                  }, [
                    w("div", fc, [
                      w("div", dc, [
                        w("img", {
                          src: ve(Ds),
                          alt: ""
                        }, null, 8, pc),
                        g[13] || (g[13] = Qe("路线列表", -1))
                      ]),
                      w("span", null, "共 " + oe(C.value.groups.length) + " 条", 1)
                    ]),
                    w("div", hc, [
                      w("div", {
                        ref_key: "routeListArea",
                        ref: Ot,
                        class: "route-list-items",
                        onScroll: ge
                      }, [
                        (V(!0), X(Me, null, St(C.value.groups, (F) => (V(), X("div", {
                          key: F.id,
                          class: "route-entry"
                        }, [
                          w("button", {
                            class: Vt(["route-item", { selected: ee.value === F.id }]),
                            title: F.name,
                            onClick: (W) => xe(F)
                          }, [
                            w("strong", null, oe(F.name), 1),
                            w("small", null, oe(C.value.steps.filter((W) => W.groupId === F.id).length) + " 个站点", 1)
                          ], 10, gc),
                          o ? (V(), X("button", {
                            key: 0,
                            disabled: D.value,
                            class: "route-delete",
                            type: "button",
                            "aria-label": `删除路线${F.name}`,
                            onClick: (W) => ys(F)
                          }, [
                            Oe(ve(Bi))
                          ], 8, mc)) : de("", !0)
                        ]))), 128))
                      ], 544),
                      ot(w("div", vc, [
                        w("span", {
                          style: Ee({
                            height: `${M.value}px`,
                            transform: `translateY(${y.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [Ht, u.value > h.value]
                      ])
                    ])
                  ], 4),
                  o ? (V(), X("div", bc, [
                    w("section", yc, [
                      w("div", wc, [
                        w("h3", null, [
                          w("img", {
                            src: ve(Ds),
                            alt: ""
                          }, null, 8, Mc),
                          g[14] || (g[14] = Qe("漫游路线", -1))
                        ]),
                        o ? (V(), X("button", {
                          key: 0,
                          class: "primary",
                          disabled: D.value || !k.value,
                          onClick: bs
                        }, " ＋ 新增路线 ", 8, Ic)) : de("", !0)
                      ]),
                      w("fieldset", {
                        disabled: D.value || !o || !k.value
                      }, [
                        (V(!0), X(Me, null, St(C.value.groups, (F) => ot((V(), X("div", {
                          key: F.id
                        }, [
                          w("label", null, [
                            g[15] || (g[15] = Qe("路线名称", -1)),
                            ot(w("input", {
                              "onUpdate:modelValue": (W) => F.name = W
                            }, null, 8, Ac), [
                              [Fi, F.name]
                            ])
                          ])
                        ])), [
                          [Ht, ee.value === F.id]
                        ])), 128))
                      ], 8, _c)
                    ]),
                    w("fieldset", {
                      disabled: D.value || !o || !k.value
                    }, [
                      w("div", xc, [
                        (V(!0), X(Me, null, St(C.value.groups, (F) => ot((V(), X("div", {
                          class: "route-main",
                          key: F.id
                        }, [
                          w("section", Sc, [
                            w("div", Tc, [
                              w("div", Dc, [
                                w("img", {
                                  src: ve(Ds),
                                  alt: ""
                                }, null, 8, Nc),
                                g[16] || (g[16] = Qe("点位列表", -1))
                              ]),
                              w("button", {
                                class: "primary",
                                onClick: (W) => ln(F.id)
                              }, "＋ 新增站点", 8, Pc)
                            ]),
                            g[17] || (g[17] = w("div", { class: "station-head" }, [
                              w("span", null, "序号"),
                              w("span", null, "点位名称"),
                              w("span", null, "操作")
                            ], -1)),
                            w("div", zc, [
                              w("div", {
                                ref_for: !0,
                                ref: (W) => He(F.id, W),
                                class: "station-list",
                                onScroll: ze
                              }, [
                                (V(!0), X(Me, null, St(C.value.steps.filter((W) => W.groupId === F.id), (W, wt) => (V(), X("div", {
                                  key: W.id,
                                  class: Vt(["station-row", {
                                    selected: Q.value === W.id,
                                    "drop-before": ye.value === W.id && !me.value,
                                    "drop-after": ye.value === W.id && me.value
                                  }]),
                                  "data-point-id": W.id,
                                  onClick: (We) => Q.value = W.id
                                }, [
                                  w("img", {
                                    class: "station-dot",
                                    src: ve(Qa),
                                    alt: ""
                                  }, null, 8, jc),
                                  w("button", {
                                    class: "drag-handle",
                                    type: "button",
                                    "aria-label": `拖拽排序：${W.name}`,
                                    onPointerdown: (We) => il(W, We),
                                    onClick: g[2] || (g[2] = Vi(() => {
                                    }, ["stop"]))
                                  }, " ⠿ ", 40, Oc),
                                  w("span", Rc, oe(wt + 1), 1),
                                  w("div", kc, [
                                    ot(w("input", {
                                      "onUpdate:modelValue": (We) => W.name = We,
                                      class: "station-name",
                                      "aria-label": "点位名称",
                                      onFocus: (We) => Q.value = W.id
                                    }, null, 40, Hc), [
                                      [Fi, W.name]
                                    ]),
                                    ot((V(), X("span", Lc, [
                                      w("span", null, oe(W.name), 1)
                                    ])), [
                                      [ve(qa), ee.value]
                                    ])
                                  ]),
                                  w("div", {
                                    class: "station-actions",
                                    onClick: g[4] || (g[4] = Vi(() => {
                                    }, ["stop"]))
                                  }, [
                                    w("button", {
                                      type: "button",
                                      "aria-label": `编辑${W.name}`,
                                      onClick: g[3] || (g[3] = (We) => sl(We))
                                    }, [
                                      Oe(ve($a))
                                    ], 8, Zc),
                                    w("button", {
                                      type: "button",
                                      "aria-label": `删除${W.name}`,
                                      onClick: (We) => tl(W)
                                    }, [
                                      Oe(ve(Bi))
                                    ], 8, Fc)
                                  ])
                                ], 10, Ec))), 128))
                              ], 544),
                              ot(w("div", Vc, [
                                w("span", {
                                  style: Ee({
                                    height: `${v.value}px`,
                                    transform: `translateY(${L.value}px)`
                                  })
                                }, null, 4)
                              ], 512), [
                                [Ht, ee.value === F.id && x.value > _.value]
                              ])
                            ])
                          ])
                        ])), [
                          [Ht, ee.value === F.id]
                        ])), 128))
                      ])
                    ], 8, Cc)
                  ])) : de("", !0)
                ]),
                o ? (V(), X("fieldset", {
                  key: 0,
                  disabled: D.value || !k.value
                }, [
                  j.value ? (V(), X("section", Bc, [
                    w("div", Wc, [
                      w("div", Gc, [
                        w("img", {
                          src: ve(Ds),
                          alt: ""
                        }, null, 8, Uc),
                        g[18] || (g[18] = Qe("点位详情", -1))
                      ]),
                      w("span", null, oe(j.value.name), 1)
                    ]),
                    ve(f)(j.value) ? (V(), X("div", Yc, [
                      ve(a).theme ? (V(), X("div", Xc, [
                        g[19] || (g[19] = w("span", null, "主题", -1)),
                        w("strong", null, [
                          Qe(oe(j.value.theme.name), 1),
                          j.value.theme.subTheme ? (V(), X(Me, { key: 0 }, [
                            Qe(" · " + oe(j.value.theme.subTheme.name), 1)
                          ], 64)) : de("", !0)
                        ])
                      ])) : de("", !0),
                      ve(a).level ? (V(), X("div", Kc, [
                        g[20] || (g[20] = w("span", null, "层级", -1)),
                        w("strong", null, oe(j.value.level.type) + " · " + oe(j.value.level.name), 1)
                      ])) : de("", !0),
                      ve(a).popups ? (V(), X("div", $c, [
                        g[21] || (g[21] = w("span", null, "弹窗", -1)),
                        j.value.popups.length ? de("", !0) : (V(), X("strong", Qc, "未打开")),
                        (V(!0), X(Me, null, St(j.value.popups, (F, W) => (V(), X("div", {
                          key: W,
                          class: "popup-snapshot"
                        }, [
                          w("strong", null, oe(F.type) + " · " + oe(JSON.stringify(F.params)), 1)
                        ]))), 128))
                      ])) : de("", !0),
                      ve(a).camera ? (V(), X("div", qc, [
                        g[22] || (g[22] = w("span", null, "相机位置", -1)),
                        w("strong", null, oe(j.value.camera.position.join(", ")), 1)
                      ])) : de("", !0),
                      ve(a).camera ? (V(), X("div", eu, [
                        g[23] || (g[23] = w("span", null, "观察目标", -1)),
                        w("strong", null, oe(j.value.camera.target.join(", ")), 1)
                      ])) : de("", !0),
                      (V(!0), X(Me, null, St(sn.value, ([F, W]) => (V(), X("div", {
                        key: F,
                        class: "point-snapshot__item point-snapshot__item--wide"
                      }, [
                        w("span", null, oe(W.name || F), 1),
                        w("strong", null, oe(JSON.stringify(j.value.custom[F])), 1)
                      ]))), 128))
                    ])) : de("", !0),
                    w("div", tu, [
                      w("label", null, [
                        g[24] || (g[24] = Qe("过渡时间（ms）", -1)),
                        w("input", {
                          type: "number",
                          min: "0",
                          value: j.value.transitionMs,
                          onInput: g[5] || (g[5] = (F) => si(j.value, "transitionMs", F))
                        }, null, 40, su)
                      ]),
                      w("label", null, [
                        g[25] || (g[25] = Qe("停留时间（ms）", -1)),
                        w("input", {
                          type: "number",
                          min: "0",
                          value: j.value.stayMs,
                          onInput: g[6] || (g[6] = (F) => si(j.value, "stayMs", F))
                        }, null, 40, nu)
                      ])
                    ]),
                    w("button", {
                      class: "capture-action primary",
                      onClick: g[7] || (g[7] = (F) => nl(j.value))
                    }, oe(ve(f)(j.value) ? "重新采集当前状态" : "采集当前状态"), 1)
                  ])) : de("", !0)
                ], 8, Jc)) : de("", !0),
                w("div", iu, [
                  k.value ? de("", !0) : (V(), X("button", {
                    key: 0,
                    disabled: D.value,
                    onClick: g[8] || (g[8] = (F) => Ms(nn))
                  }, "重新加载", 8, ru)),
                  O.value >= 0 ? (V(), X("p", lu, "正在播放第 " + oe(O.value + 1) + " 步", 1)) : de("", !0),
                  U.value ? (V(), X("p", ou, oe(U.value), 1)) : de("", !0),
                  E.value ? (V(), X("p", au, oe(E.value), 1)) : de("", !0),
                  o && e.options.debug !== !1 ? (V(), X("details", {
                    key: 4,
                    onToggle: Ke
                  }, [
                    g[26] || (g[26] = w("summary", null, "采集结果", -1)),
                    w("div", cu, [
                      w("textarea", {
                        ref_key: "resultArea",
                        ref: P,
                        readonly: "",
                        value: he.value,
                        "aria-label": "采集结果",
                        onScroll: Ke,
                        onPointerup: Ke
                      }, null, 40, uu),
                      ot(w("div", fu, [
                        w("span", {
                          style: Ee({
                            height: `${se.value}px`,
                            transform: `translateY(${ne.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [Ht, H.value > Y.value]
                      ])
                    ])
                  ], 32)) : de("", !0)
                ])
              ], 544),
              ot(w("div", du, [
                w("span", {
                  style: Ee({ height: `${Ut.value}px`, transform: `translateY(${Ct.value}px)` })
                }, null, 4)
              ], 512), [
                [Ht, Be.value > ke.value]
              ])
            ]),
            w("footer", pu, [
              w("button", {
                onClick: g[9] || (g[9] = (F) => S.roamingEditorOpen = !1)
              }, "取消"),
              o ? (V(), X("button", {
                key: 0,
                disabled: D.value || !k.value,
                class: "primary",
                onClick: g[10] || (g[10] = (F) => Ms(rl))
              }, " 保存配置", 8, hu)) : de("", !0),
              w("button", {
                disabled: D.value || !k.value || !vs.value,
                onClick: g[11] || (g[11] = (F) => Ms(() => ii(o ? void 0 : ee.value)))
              }, " 播放路线 ", 8, gu)
            ])
          ], 4)) : de("", !0)
        ], 8, ["to"]))
      ], 64);
    };
  }
}, vu = /* @__PURE__ */ el(mu, [["__scopeId", "data-v-ec4337db"]]);
class bu {
  constructor(t) {
    const s = za(vu, { options: t }), n = s.mount(document.createElement("div"));
    for (const i of [
      "ready",
      "open",
      "close",
      "capture",
      "play",
      "pause",
      "resume",
      "stop",
      "reload",
      "getRoutes",
      "setStyle"
    ])
      Object.defineProperty(this, i, { value: Reflect.get(n, i) });
    this.destroy = () => s.unmount();
  }
}
export {
  bu as Roaming
};
