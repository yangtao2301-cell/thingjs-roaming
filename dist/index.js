/**
* @vue/shared v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function En(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const fe = {}, Zt = [], st = () => {
}, Gi = () => !1, Js = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bs = (e) => e.startsWith("onUpdate:"), Me = Object.assign, jn = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, ul = Object.prototype.hasOwnProperty, le = (e, t) => ul.call(e, t), B = Array.isArray, _t = (e) => ds(e) === "[object Map]", js = (e) => ds(e) === "[object Set]", ci = (e) => ds(e) === "[object Date]", U = (e) => typeof e == "function", ge = (e) => typeof e == "string", nt = (e) => typeof e == "symbol", ue = (e) => e !== null && typeof e == "object", Ui = (e) => (ue(e) || U(e)) && U(e.then) && U(e.catch), Yi = Object.prototype.toString, ds = (e) => Yi.call(e), fl = (e) => ds(e).slice(8, -1), Xi = (e) => ds(e) === "[object Object]", On = (e) => ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, qt = /* @__PURE__ */ En(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ws = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, dl = /-\w/g, Ge = Ws(
  (e) => e.replace(dl, (t) => t.slice(1).toUpperCase())
), pl = /\B([A-Z])/g, jt = Ws(
  (e) => e.replace(pl, "-$1").toLowerCase()
), Ki = Ws((e) => e.charAt(0).toUpperCase() + e.slice(1)), an = Ws(
  (e) => e ? `on${Ki(e)}` : ""
), tt = (e, t) => !Object.is(e, t), Ds = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, $i = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Rn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ui;
const Gs = () => ui || (ui = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Oe(e) {
  if (B(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = ge(n) ? vl(n) : Oe(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (ge(e) || ue(e))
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
function Ft(e) {
  let t = "";
  if (ge(e))
    t = e;
  else if (B(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ft(e[s]);
      n && (t += n + " ");
    }
  else if (ue(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const yl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", bl = /* @__PURE__ */ En(yl);
function Qi(e) {
  return !!e || e === "";
}
function wl(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++)
    s = Us(e[n], t[n]);
  return s;
}
function fi(e, t) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), n = new Uint8Array(s.length);
  for (const i of e) {
    let r = -1;
    for (let l = 0; l < s.length; l++)
      if (!n[l] && Us(i, s[l])) {
        r = l;
        break;
      }
    if (r < 0) return !1;
    n[r] = 1;
  }
  return !0;
}
function Us(e, t) {
  if (e === t) return !0;
  let s = ci(e), n = ci(t);
  if (s || n)
    return s && n ? e.getTime() === t.getTime() : !1;
  if (s = nt(e), n = nt(t), s || n)
    return e === t;
  if (s = B(e), n = B(t), s || n)
    return s && n ? wl(e, t) : !1;
  if (s = ue(e), n = ue(t), s || n) {
    if (!s || !n)
      return !1;
    if (s = _t(e), n = _t(t), s || n || (s = js(e), n = js(t), s || n))
      return s && n ? fi(e, t) : !1;
    const i = Object.keys(e).length, r = Object.keys(t).length;
    if (i !== r)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), a = t.hasOwnProperty(l);
      if (o && !a || !o && a || !Us(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
const qi = (e) => !!(e && e.__v_isRef === !0), ce = (e) => ge(e) ? e : e == null ? "" : B(e) || ue(e) && (e.toString === Yi || !U(e.toString)) ? qi(e) ? ce(e.value) : JSON.stringify(e, er, 2) : String(e), er = (e, t) => qi(t) ? er(e, t.value) : _t(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, i], r) => (s[cn(n, r) + " =>"] = i, s),
    {}
  )
} : js(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => cn(s))
} : nt(t) ? cn(t) : ue(t) && !B(t) && !Xi(t) ? String(t) : t, cn = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    nt(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let we;
class Ml {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && we && (we.active ? (this.parent = we, this.index = (we.scopes || (we.scopes = [])).push(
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
      const s = we;
      try {
        return we = this, t();
      } finally {
        we = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = we, we = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (we === this)
        we = this.prevScope;
      else {
        let t = we;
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
  return we;
}
let de;
const un = /* @__PURE__ */ new WeakSet();
class tr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, we && (we.active ? we.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, un.has(this) && (un.delete(this), this.trigger()));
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
    this.flags |= 2, di(this), ir(this);
    const t = de, s = Ue;
    de = this, Ue = !0;
    try {
      return this.fn();
    } finally {
      rr(this), de = t, Ue = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ln(t);
      this.deps = this.depsTail = void 0, di(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? un.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Mn(this) && this.run();
  }
  get dirty() {
    return Mn(this);
  }
}
let sr = 0, es, ts;
function nr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ts, ts = e;
    return;
  }
  e.next = es, es = e;
}
function kn() {
  sr++;
}
function Hn() {
  if (--sr > 0)
    return;
  if (ts) {
    let t = ts;
    for (ts = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; es; ) {
    let t = es;
    for (es = void 0; t; ) {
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
    n.version === -1 ? (n === s && (s = i), Ln(n), _l(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function Mn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (lr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function lr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rs) || (e.globalVersion = rs, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Mn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = de, n = Ue;
  de = e, Ue = !0;
  try {
    ir(e);
    const i = e.fn(e._value);
    (t.version === 0 || tt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    de = s, Ue = n, rr(e), e.flags &= -3;
  }
}
function Ln(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      Ln(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function _l(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let Ue = !0;
const or = [];
function pt() {
  or.push(Ue), Ue = !1;
}
function ht() {
  const e = or.pop();
  Ue = e === void 0 ? !0 : e;
}
function di(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = de;
    de = void 0;
    try {
      t();
    } finally {
      de = s;
    }
  }
}
let rs = 0;
class Al {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Zn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!de || !Ue || de === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== de)
      s = this.activeLink = new Al(de, this), de.deps ? (s.prevDep = de.depsTail, de.depsTail.nextDep = s, de.depsTail = s) : de.deps = de.depsTail = s, ar(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = de.depsTail, s.nextDep = void 0, de.depsTail.nextDep = s, de.depsTail = s, de.deps === s && (de.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, rs++, this.notify(t);
  }
  notify(t) {
    kn();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Hn();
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
const In = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ Symbol(
  ""
), _n = /* @__PURE__ */ Symbol(
  ""
), ls = /* @__PURE__ */ Symbol(
  ""
);
function _e(e, t, s) {
  if (Ue && de) {
    let n = In.get(e);
    n || In.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new Zn()), i.map = n, i.key = s), i.track();
  }
}
function ft(e, t, s, n, i, r) {
  const l = In.get(e);
  if (!l) {
    rs++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (kn(), t === "clear")
    l.forEach(o);
  else {
    const a = B(e), d = a && On(s);
    if (a && s === "length") {
      const f = Number(n);
      l.forEach((p, x) => {
        (x === "length" || x === ls || !nt(x) && x >= f) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), d && o(l.get(ls)), t) {
        case "add":
          a ? d && o(l.get("length")) : (o(l.get(Pt)), _t(e) && o(l.get(_n)));
          break;
        case "delete":
          a || (o(l.get(Pt)), _t(e) && o(l.get(_n)));
          break;
        case "set":
          _t(e) && o(l.get(Pt));
          break;
      }
  }
  Hn();
}
function Rt(e) {
  const t = /* @__PURE__ */ re(e);
  return t === e ? t : (_e(t, "iterate", ls), /* @__PURE__ */ Je(e) ? t : t.map(Ye));
}
function Ys(e) {
  return _e(e = /* @__PURE__ */ re(e), "iterate", ls), e;
}
function qe(e, t) {
  return /* @__PURE__ */ gt(e) ? Bt(/* @__PURE__ */ zt(e) ? Ye(t) : t) : Ye(t);
}
const Cl = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, (e) => qe(this, e));
  },
  concat(...e) {
    return Rt(this).concat(
      ...e.map((t) => B(t) ? Rt(t) : t)
    );
  },
  entries() {
    return fn(this, "entries", (e) => (e[1] = qe(this, e[1]), e));
  },
  every(e, t) {
    return ot(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ot(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => qe(this, n)),
      arguments
    );
  },
  find(e, t) {
    return ot(
      this,
      "find",
      e,
      t,
      (s) => qe(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return ot(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ot(
      this,
      "findLast",
      e,
      t,
      (s) => qe(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return ot(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ot(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return dn(this, "includes", e);
  },
  indexOf(...e) {
    return dn(this, "indexOf", e);
  },
  join(e) {
    return Rt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return dn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ot(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ut(this, "pop");
  },
  push(...e) {
    return Ut(this, "push", e);
  },
  reduce(e, ...t) {
    return pi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return pi(this, "reduceRight", e, t);
  },
  shift() {
    return Ut(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ot(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ut(this, "splice", e);
  },
  toReversed() {
    return Rt(this).toReversed();
  },
  toSorted(e) {
    return Rt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Rt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ut(this, "unshift", e);
  },
  values() {
    return fn(this, "values", (e) => qe(this, e));
  }
};
function fn(e, t, s) {
  const n = Ys(e), i = n[t]();
  return n !== e && !/* @__PURE__ */ Je(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = s(r.value)), r;
  }), i;
}
const xl = Array.prototype;
function ot(e, t, s, n, i, r) {
  const l = Ys(e), o = l !== e && !/* @__PURE__ */ Je(e), a = l[t];
  if (a !== xl[t]) {
    const p = a.apply(e, r);
    return o ? Ye(p) : p;
  }
  let d = s;
  l !== e && (o ? d = function(p, x) {
    return s.call(this, qe(e, p), x, e);
  } : s.length > 2 && (d = function(p, x) {
    return s.call(this, p, x, e);
  }));
  const f = a.call(l, d, n);
  return o && i ? i(f) : f;
}
function pi(e, t, s, n) {
  const i = Ys(e), r = i !== e && !/* @__PURE__ */ Je(e);
  let l = s, o = !1;
  i !== e && (r ? (o = n.length === 0, l = function(d, f, p) {
    return o && (o = !1, d = qe(e, d)), s.call(this, d, qe(e, f), p, e);
  }) : s.length > 3 && (l = function(d, f, p) {
    return s.call(this, d, f, p, e);
  }));
  const a = i[t](l, ...n);
  return o ? qe(e, a) : a;
}
function dn(e, t, s) {
  const n = /* @__PURE__ */ re(e);
  _e(n, "iterate", ls);
  const i = n[t](...s);
  return (i === -1 || i === !1) && /* @__PURE__ */ Jn(s[0]) ? (s[0] = /* @__PURE__ */ re(s[0]), n[t](...s)) : i;
}
function Ut(e, t, s = []) {
  pt(), kn();
  const n = (/* @__PURE__ */ re(e))[t].apply(e, s);
  return Hn(), ht(), n;
}
const Sl = /* @__PURE__ */ En("__proto__,__v_isRef,__isVue"), cr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nt)
);
function Tl(e) {
  nt(e) || (e = String(e));
  const t = /* @__PURE__ */ re(this);
  return _e(t, "has", e), t.hasOwnProperty(e);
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
      /* @__PURE__ */ Ae(t) ? t : n
    );
    if ((nt(s) ? cr.has(s) : Sl(s)) || (i || _e(t, "get", s), r))
      return o;
    if (/* @__PURE__ */ Ae(o)) {
      const a = l && On(s) ? o : o.value;
      return i && ue(a) ? /* @__PURE__ */ Cn(a) : a;
    }
    return ue(o) ? i ? /* @__PURE__ */ Cn(o) : /* @__PURE__ */ os(o) : o;
  }
}
class fr extends ur {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    const l = B(t) && On(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ gt(r);
      if (!/* @__PURE__ */ Je(n) && !/* @__PURE__ */ gt(n) && (r = /* @__PURE__ */ re(r), n = /* @__PURE__ */ re(n)), !l && /* @__PURE__ */ Ae(r) && !/* @__PURE__ */ Ae(n))
        return d || (r.value = n), !0;
    }
    const o = l ? Number(s) < t.length : le(t, s), a = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ Ae(t) ? t : i
    );
    return t === /* @__PURE__ */ re(i) && a && (o ? tt(n, r) && ft(t, "set", s, n) : ft(t, "add", s, n)), a;
  }
  deleteProperty(t, s) {
    const n = le(t, s);
    t[s];
    const i = Reflect.deleteProperty(t, s);
    return i && n && ft(t, "delete", s, void 0), i;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!nt(s) || !cr.has(s)) && _e(t, "has", s), n;
  }
  ownKeys(t) {
    return _e(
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
const An = (e) => e, Ms = (e) => Reflect.getPrototypeOf(e);
function El(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = /* @__PURE__ */ re(i), l = _t(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = i[e](...n), f = s ? An : t ? Bt : Ye;
    return !t && _e(
      r,
      "iterate",
      a ? _n : Pt
    ), Me(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: p, done: x } = d.next();
          return x ? { value: p, done: x } : {
            value: o ? [f(p[0]), f(p[1])] : f(p),
            done: x
          };
        }
      }
    );
  };
}
function Is(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jl(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ re(r), o = /* @__PURE__ */ re(i);
      e || (tt(i, o) && _e(l, "get", i), _e(l, "get", o));
      const { has: a } = Ms(l), d = t ? An : e ? Bt : Ye;
      if (a.call(l, i))
        return d(r.get(i));
      if (a.call(l, o))
        return d(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && _e(/* @__PURE__ */ re(i), "iterate", Pt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ re(r), o = /* @__PURE__ */ re(i);
      return e || (tt(i, o) && _e(l, "has", i), _e(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = /* @__PURE__ */ re(o), d = t ? An : e ? Bt : Ye;
      return !e && _e(a, "iterate", Pt), o.forEach((f, p) => i.call(r, d(f), d(p), l));
    }
  };
  return Me(
    s,
    e ? {
      add: Is("add"),
      set: Is("set"),
      delete: Is("delete"),
      clear: Is("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ re(this), l = Ms(r), o = /* @__PURE__ */ re(i), a = !t && !/* @__PURE__ */ Je(i) && !/* @__PURE__ */ gt(i) ? o : i;
        return l.has.call(r, a) || tt(i, a) && l.has.call(r, i) || tt(o, a) && l.has.call(r, o) || (r.add(a), ft(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ Je(r) && !/* @__PURE__ */ gt(r) && (r = /* @__PURE__ */ re(r));
        const l = /* @__PURE__ */ re(this), { has: o, get: a } = Ms(l);
        let d = o.call(l, i);
        d || (i = /* @__PURE__ */ re(i), d = o.call(l, i));
        const f = a.call(l, i);
        return l.set(i, r), d ? tt(r, f) && ft(l, "set", i, r) : ft(l, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ re(this), { has: l, get: o } = Ms(r);
        let a = l.call(r, i);
        a || (i = /* @__PURE__ */ re(i), a = l.call(r, i)), o && o.call(r, i);
        const d = r.delete(i);
        return a && ft(r, "delete", i, void 0), d;
      },
      clear() {
        const i = /* @__PURE__ */ re(this), r = i.size !== 0, l = i.clear();
        return r && ft(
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
function Fn(e, t) {
  const s = jl(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    le(s, i) && i in n ? s : n,
    i,
    r
  );
}
const Ol = {
  get: /* @__PURE__ */ Fn(!1, !1)
}, Rl = {
  get: /* @__PURE__ */ Fn(!1, !0)
}, kl = {
  get: /* @__PURE__ */ Fn(!0, !1)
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
function os(e) {
  return /* @__PURE__ */ gt(e) ? e : Vn(
    e,
    !1,
    Nl,
    Ol,
    dr
  );
}
// @__NO_SIDE_EFFECTS__
function Zl(e) {
  return Vn(
    e,
    !1,
    zl,
    Rl,
    pr
  );
}
// @__NO_SIDE_EFFECTS__
function Cn(e) {
  return Vn(
    e,
    !0,
    Pl,
    kl,
    hr
  );
}
function Vn(e, t, s, n, i) {
  if (!ue(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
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
  return /* @__PURE__ */ gt(e) ? /* @__PURE__ */ zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function gt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Je(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Jn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function re(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ re(t) : e;
}
function Fl(e) {
  return !le(e, "__v_skip") && Object.isExtensible(e) && $i(e, "__v_skip", !0), e;
}
const Ye = (e) => ue(e) ? /* @__PURE__ */ os(e) : e, Bt = (e) => ue(e) ? /* @__PURE__ */ Cn(e) : e;
// @__NO_SIDE_EFFECTS__
function Ae(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ae(e) {
  return gr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Vl(e) {
  return gr(e, !0);
}
function gr(e, t) {
  return /* @__PURE__ */ Ae(e) ? e : new Jl(e, t);
}
class Jl {
  constructor(t, s) {
    this.dep = new Zn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : /* @__PURE__ */ re(t), this._value = s ? t : Ye(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Je(t) || /* @__PURE__ */ gt(t);
    t = n ? t : /* @__PURE__ */ re(t), tt(t, s) && (this._rawValue = t, this._value = n ? t : Ye(t), this.dep.trigger());
  }
}
function Pe(e) {
  return /* @__PURE__ */ Ae(e) ? e.value : e;
}
const Bl = {
  get: (e, t, s) => t === "__v_raw" ? e : Pe(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return /* @__PURE__ */ Ae(i) && !/* @__PURE__ */ Ae(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function mr(e) {
  return /* @__PURE__ */ zt(e) ? e : new Proxy(e, Bl);
}
class Wl {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Zn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rs - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    de !== this)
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
  return U(e) ? n = e : (n = e.get, i = e.set), new Wl(n, i, s);
}
const _s = {}, Os = /* @__PURE__ */ new WeakMap();
let Dt;
function Ul(e, t = !1, s = Dt) {
  if (s) {
    let n = Os.get(s);
    n || Os.set(s, n = []), n.push(e);
  }
}
function Yl(e, t, s = fe) {
  const { immediate: n, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = s, d = (z) => i ? z : /* @__PURE__ */ Je(z) || i === !1 || i === 0 ? dt(z, 1) : dt(z);
  let f, p, x, b, E = !1, m = !1;
  if (/* @__PURE__ */ Ae(e) ? (p = () => e.value, E = /* @__PURE__ */ Je(e)) : /* @__PURE__ */ zt(e) ? (p = () => d(e), E = !0) : B(e) ? (m = !0, E = e.some((z) => /* @__PURE__ */ zt(z) || /* @__PURE__ */ Je(z)), p = () => e.map((z) => {
    if (/* @__PURE__ */ Ae(z))
      return z.value;
    if (/* @__PURE__ */ zt(z))
      return d(z);
    if (U(z))
      return a ? a(z, 2) : z();
  })) : U(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (x) {
      pt();
      try {
        x();
      } finally {
        ht();
      }
    }
    const z = Dt;
    Dt = f;
    try {
      return a ? a(e, 3, [b]) : e(b);
    } finally {
      Dt = z;
    }
  } : p = st, t && i) {
    const z = p, Y = i === !0 ? 1 / 0 : i;
    p = () => dt(z(), Y);
  }
  const P = Il(), A = () => {
    f.stop(), P && P.active && jn(P.effects, f);
  };
  if (r && t) {
    const z = t;
    t = (...Y) => {
      const j = z(...Y);
      return A(), j;
    };
  }
  let D = m ? new Array(e.length).fill(_s) : _s;
  const Z = (z) => {
    if (!(!(f.flags & 1) || !f.dirty && !z))
      if (t) {
        const Y = f.run();
        if (z || i || E || (m ? Y.some((j, L) => tt(j, D[L])) : tt(Y, D))) {
          x && x();
          const j = Dt;
          Dt = f;
          try {
            const L = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              D === _s ? void 0 : m && D[0] === _s ? [] : D,
              b
            ];
            D = Y, a ? a(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            Dt = j;
          }
        }
      } else
        f.run();
  };
  return o && o(Z), f = new tr(p), f.scheduler = l ? () => l(Z, !1) : Z, b = (z) => Ul(z, !1, f), x = f.onStop = () => {
    const z = Os.get(f);
    if (z) {
      if (a)
        a(z, 4);
      else
        for (const Y of z) Y();
      Os.delete(f);
    }
  }, t ? n ? Z(!0) : D = f.run() : l ? l(Z.bind(null, !0), !0) : f.run(), A.pause = f.pause.bind(f), A.resume = f.resume.bind(f), A.stop = A, A;
}
function dt(e, t = 1 / 0, s) {
  if (t <= 0 || !ue(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ Ae(e))
    dt(e.value, t, s);
  else if (B(e))
    for (let n = 0; n < e.length; n++)
      dt(e[n], t, s);
  else if (js(e) || _t(e))
    e.forEach((n) => {
      dt(n, t, s);
    });
  else if (Xi(e)) {
    for (const n in e)
      dt(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && dt(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ps(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    Xs(i, t, s);
  }
}
function Xe(e, t, s, n) {
  if (U(e)) {
    const i = ps(e, t, s, n);
    return i && Ui(i) && i.catch((r) => {
      Xs(r, t, s);
    }), i;
  }
  if (B(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Xe(e[r], t, s, n));
    return i;
  }
}
function Xs(e, t, s, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || fe;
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
      pt(), ps(r, null, 10, [
        e,
        a,
        d
      ]), ht();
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
let Qe = -1;
const Vt = [];
let It = null, Ht = 0;
const vr = /* @__PURE__ */ Promise.resolve();
let Rs = null;
function Kl(e) {
  const t = Rs || vr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $l(e) {
  let t = Qe + 1, s = De.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = De[n], r = as(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Bn(e) {
  if (!(e.flags & 1)) {
    const t = as(e), s = De[De.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= as(s) ? De.push(e) : De.splice($l(t), 0, e), e.flags |= 1, yr();
  }
}
function yr() {
  Rs || (Rs = vr.then(wr));
}
function Ql(e) {
  if (!B(e))
    It && e.id === -1 ? It.splice(Ht + 1, 0, e) : e.flags & 1 || (Vt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Vt.push(e[t]);
  yr();
}
function hi(e, t, s = Qe + 1) {
  for (; s < De.length; s++) {
    const n = De[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      De.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function br(e) {
  if (Vt.length) {
    const t = [...new Set(Vt)].sort(
      (s, n) => as(s) - as(n)
    );
    if (Vt.length = 0, It) {
      for (let s = 0; s < t.length; s++)
        It.push(t[s]);
      return;
    }
    for (It = t, Ht = 0; Ht < It.length; Ht++) {
      const s = It[Ht];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    It = null, Ht = 0;
  }
}
const as = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function wr(e) {
  try {
    for (Qe = 0; Qe < De.length; Qe++) {
      const t = De[Qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ps(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qe < De.length; Qe++) {
      const t = De[Qe];
      t && (t.flags &= -2);
    }
    Qe = -1, De.length = 0, br(), Rs = null, (De.length || Vt.length) && wr();
  }
}
let Ve = null, Mr = null;
function ks(e) {
  const t = Ve;
  return Ve = e, Mr = e && e.type.__scopeId || null, t;
}
function ql(e, t = Ve, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && Si(-1);
    const r = ks(t), l = Et.length;
    let o;
    try {
      o = e(...i);
    } finally {
      for (let a = Et.length; a > l; a--) Gr();
      ks(r), n._d && Si(1);
    }
    return o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function at(e, t) {
  if (Ve === null)
    return e;
  const s = en(Ve), n = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, a = fe] = t[i];
    r && (U(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && dt(l), n.push({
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
    a && (pt(), Xe(a, s, 8, [
      e.el,
      o,
      e,
      t
    ]), ht());
  }
}
function eo(e, t) {
  if (Ne) {
    let s = Ne.provides;
    const n = Ne.parent && Ne.parent.provides;
    n === s && (s = Ne.provides = Object.create(n)), s[e] = t;
  }
}
function Ns(e, t, s = !1) {
  const n = qo();
  if (n || Jt) {
    let i = Jt ? Jt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && U(t) ? t.call(n && n.proxy) : t;
  }
}
const to = /* @__PURE__ */ Symbol.for("v-scx"), so = () => Ns(to);
function Ps(e, t, s) {
  return Ir(e, t, s);
}
function Ir(e, t, s = fe) {
  const { immediate: n, deep: i, flush: r, once: l } = s, o = Me({}, s), a = t && n || !t && r !== "post";
  let d;
  if (fs) {
    if (r === "sync") {
      const b = so();
      d = b.__watcherHandles || (b.__watcherHandles = []);
    } else if (!a) {
      const b = () => {
      };
      return b.stop = st, b.resume = st, b.pause = st, b;
    }
  }
  const f = Ne;
  o.call = (b, E, m) => Xe(b, f, E, m);
  let p = !1;
  r === "post" ? o.scheduler = (b) => {
    Te(b, f && f.suspense);
  } : r !== "sync" && (p = !0, o.scheduler = (b, E) => {
    E ? b() : Bn(b);
  }), o.augmentJob = (b) => {
    t && (b.flags |= 4), p && (b.flags |= 2, f && (b.id = f.uid, b.i = f));
  };
  const x = Yl(e, t, o);
  return fs && (d ? d.push(x) : a && x()), x;
}
function no(e, t, s) {
  const n = this.proxy, i = ge(e) ? e.includes(".") ? _r(n, e) : () => n[e] : e.bind(n, n);
  let r;
  U(t) ? r = t : (r = t.handler, s = t);
  const l = hs(this), o = Ir(i, r.bind(n), s);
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
const Mt = /* @__PURE__ */ new WeakMap(), Ar = /* @__PURE__ */ Symbol("_vte"), Ks = (e) => e.__isTeleport, Nt = (e) => e && (e.disabled || e.disabled === ""), io = (e) => e && (e.defer || e.defer === ""), gi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, mi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, xn = (e, t) => {
  const s = e && e.to;
  return ge(s) ? t ? t(s) : null : s;
}, ro = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, s, n, i, r, l, o, a, d) {
    const {
      mc: f,
      pc: p,
      pbc: x,
      o: { insert: b, querySelector: E, createText: m, createComment: P, parentNode: A }
    } = d, D = Nt(t.props);
    let { dynamicChildren: Z } = t;
    const z = (L, W, ee) => {
      L.shapeFlag & 16 && f(
        L.children,
        W,
        ee,
        i,
        r,
        l,
        o,
        a
      );
    }, Y = (L = t) => {
      const W = Nt(L.props), ee = L.target = xn(L.props, E), se = Sn(ee, L, m, b);
      ee && (l !== "svg" && gi(ee) ? l = "svg" : l !== "mathml" && mi(ee) && (l = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ee), W || (z(L, ee, se), Kt(L, !1)));
    }, j = (L) => {
      const W = () => {
        if (Mt.get(L) === W) {
          if (Mt.delete(L), Nt(L.props)) {
            const ee = A(L.el) || s;
            z(L, ee, L.anchor), Kt(L, !0);
          }
          Y(L);
        }
      };
      Mt.set(L, W), Te(W, r);
    };
    if (e == null) {
      const L = t.el = m(""), W = t.anchor = m("");
      if (b(L, s, n), b(W, s, n), io(t.props) || r && r.pendingBranch) {
        j(t);
        return;
      }
      D && (z(t, s, W), Kt(t, !0)), Y();
    } else {
      t.el = e.el;
      const L = t.anchor = e.anchor, W = Mt.get(e);
      if (W) {
        W.flags |= 8, Mt.delete(e), j(t);
        return;
      }
      t.targetStart = e.targetStart;
      const ee = t.target = e.target, se = t.targetAnchor = e.targetAnchor, q = Nt(e.props), me = q ? s : ee, Ie = q ? L : se;
      if (l === "svg" || gi(ee) ? l = "svg" : (l === "mathml" || mi(ee)) && (l = "mathml"), Z ? (x(
        e.dynamicChildren,
        Z,
        me,
        i,
        r,
        l,
        o
      ), Kn(e, t, !0)) : a || p(
        e,
        t,
        me,
        Ie,
        i,
        r,
        l,
        o,
        !1
      ), D)
        q ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : As(
          t,
          s,
          L,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ne = xn(t.props, E);
        ne && (t.target = ne, As(
          t,
          ne,
          null,
          d,
          0
        ));
      } else q && As(
        t,
        ee,
        se,
        d,
        1
      );
      Kt(t, D);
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
      props: x
    } = e, b = Nt(x), E = r || !b, m = Mt.get(e);
    if (m && (m.flags |= 8, Mt.delete(e)), p && (i(d), i(f)), r && i(a), !m && (b || p) && l & 16)
      for (let P = 0; P < o.length; P++) {
        const A = o[P];
        n(
          A,
          t,
          s,
          E,
          !!A.dynamicChildren
        );
      }
  },
  move: As,
  hydrate: lo
};
function As(e, t, s, { o: { insert: n }, m: i }, r = 2) {
  r === 0 && n(e.targetAnchor, t, s);
  const { el: l, anchor: o, shapeFlag: a, children: d, props: f } = e, p = r === 2;
  if (p && n(l, t, s), !Mt.has(e) && (!p || Nt(f)) && a & 16)
    for (let x = 0; x < d.length; x++)
      i(
        d[x],
        t,
        s,
        2
      );
  p && n(o, t, s);
}
function lo(e, t, s, n, i, r, {
  o: { nextSibling: l, parentNode: o, querySelector: a, insert: d, createText: f }
}, p) {
  function x(P, A) {
    let D = A;
    for (; D; ) {
      if (D && D.nodeType === 8) {
        if (D.data === "teleport start anchor")
          t.targetStart = D;
        else if (D.data === "teleport anchor") {
          t.targetAnchor = D, P._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      D = l(D);
    }
  }
  function b(P, A) {
    A.anchor = p(
      l(P),
      A,
      o(P),
      s,
      n,
      i,
      r
    );
  }
  const E = t.target = xn(
    t.props,
    a
  ), m = Nt(t.props);
  if (E) {
    const P = E._lpa || E.firstChild;
    t.shapeFlag & 16 && (m ? (b(e, t), x(E, P), t.targetAnchor || Sn(
      E,
      t,
      f,
      d,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === E ? e : null
    )) : (t.anchor = l(e), x(E, P), t.targetAnchor || Sn(E, t, f, d), p(
      P && l(P),
      t,
      E,
      s,
      n,
      i,
      r
    ))), Kt(t, m);
  } else m && t.shapeFlag & 16 && (b(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const pn = ro;
function Kt(e, t) {
  const s = e.ctx;
  if (s && s.ut) {
    let n, i;
    for (t ? (n = e.el, i = e.anchor) : (n = e.targetStart, i = e.targetAnchor); n && n !== i; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", s.uid), n = n.nextSibling;
    s.ut();
  }
}
function Sn(e, t, s, n, i = null) {
  const r = t.targetStart = s(""), l = t.targetAnchor = s("");
  return r[Ar] = l, e && (n(r, e, i), n(l, e, i)), l;
}
const hn = /* @__PURE__ */ Symbol("_leaveCb");
function oo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== mt) {
        t = s;
        break;
      }
  }
  return t;
}
function Cr(e) {
  if (!Gn(e))
    return Ks(e.type) && e.children ? oo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && U(s.default))
      return s.default();
  }
}
function Wn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    Wn(
      Ks(s.type) && Cr(s) || s,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function xr(e, t) {
  return U(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Me({ name: e.name }, t, { setup: e })
  ) : e;
}
function Sr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function vi(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const Hs = /* @__PURE__ */ new WeakMap();
function ss(e, t, s, n, i = !1) {
  if (B(e)) {
    e.forEach(
      (m, P) => ss(
        m,
        t && (B(t) ? t[P] : t),
        s,
        n,
        i
      )
    );
    return;
  }
  if (ns(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && ss(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? en(n.component) : n.el, l = i ? null : r, { i: o, r: a } = e, d = t && t.r, f = o.refs === fe ? o.refs = {} : o.refs, p = o.setupState, x = /* @__PURE__ */ re(p), b = p === fe ? Gi : (m) => vi(f, m) ? !1 : le(x, m), E = (m, P) => !(P && vi(f, P));
  if (d != null && d !== a) {
    if (yi(t), ge(d))
      f[d] = null, b(d) && (p[d] = null);
    else if (/* @__PURE__ */ Ae(d)) {
      const m = t;
      E(d, m.k) && (d.value = null), m.k && (f[m.k] = null);
    }
  }
  if (U(a))
    ps(a, o, 12, [l, f]);
  else {
    const m = ge(a), P = /* @__PURE__ */ Ae(a);
    if (m || P) {
      const A = () => {
        if (e.f) {
          const D = m ? b(a) ? p[a] : f[a] : E() || !e.k ? a.value : f[e.k];
          if (i)
            B(D) && jn(D, r);
          else if (B(D))
            D.includes(r) || D.push(r);
          else if (m)
            f[a] = [r], b(a) && (p[a] = f[a]);
          else {
            const Z = [r];
            E(a, e.k) && (a.value = Z), e.k && (f[e.k] = Z);
          }
        } else m ? (f[a] = l, b(a) && (p[a] = l)) : P && (E(a, e.k) && (a.value = l), e.k && (f[e.k] = l));
      };
      if (l) {
        const D = () => {
          A(), Hs.delete(e);
        };
        D.id = -1, Hs.set(e, D), Te(D, s);
      } else
        yi(e), A();
    }
  }
}
function yi(e) {
  const t = Hs.get(e);
  t && (t.flags |= 8, Hs.delete(e));
}
Gs().requestIdleCallback;
Gs().cancelIdleCallback;
const ns = (e) => !!e.type.__asyncLoader, Gn = (e) => e.type.__isKeepAlive;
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
  if ($s(t, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      Gn(i.parent.vnode) && uo(n, t, s, i), i = i.parent;
  }
}
function uo(e, t, s, n) {
  const i = $s(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Un(() => {
    jn(n[t], i);
  }, s);
}
function $s(e, t, s = Ne, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      pt();
      const o = hs(s), a = Xe(t, s, e, l);
      return o(), ht(), a;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const vt = (e) => (t, s = Ne) => {
  (!fs || e === "sp") && $s(e, (...n) => t(...n), s);
}, fo = vt("bm"), po = vt("m"), ho = vt(
  "bu"
), Dr = vt("u"), go = vt(
  "bum"
), Un = vt("um"), mo = vt(
  "sp"
), vo = vt("rtg"), yo = vt("rtc");
function bo(e, t = Ne) {
  $s("ec", e, t);
}
const wo = /* @__PURE__ */ Symbol.for("v-ndc");
function St(e, t, s, n) {
  let i;
  const r = s, l = B(e);
  if (l || ge(e)) {
    const o = l && /* @__PURE__ */ zt(e);
    let a = !1, d = !1;
    o && (a = !/* @__PURE__ */ Je(e), d = /* @__PURE__ */ gt(e), e = Ys(e)), i = new Array(e.length);
    for (let f = 0, p = e.length; f < p; f++)
      i[f] = t(
        a ? d ? Bt(Ye(e[f])) : Ye(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let o = 0; o < e; o++)
      i[o] = t(o + 1, o, void 0, r);
  } else if (ue(e))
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
const Tn = (e) => e ? Kr(e) ? en(e) : Tn(e.parent) : null, is = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Me(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Tn(e.parent),
    $root: (e) => Tn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Pr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Bn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Kl.bind(e.proxy)),
    $watch: (e) => no.bind(e)
  })
), gn = (e, t) => e !== fe && !e.__isScriptSetup && le(e, t), Mo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: r, accessCache: l, type: o, appContext: a } = e;
    if (t[0] !== "$") {
      const x = l[t];
      if (x !== void 0)
        switch (x) {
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
        if (gn(n, t))
          return l[t] = 1, n[t];
        if (i !== fe && le(i, t))
          return l[t] = 2, i[t];
        if (le(r, t))
          return l[t] = 3, r[t];
        if (s !== fe && le(s, t))
          return l[t] = 4, s[t];
        Dn && (l[t] = 0);
      }
    }
    const d = is[t];
    let f, p;
    if (d)
      return t === "$attrs" && _e(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (f = o.__cssModules) && (f = f[t])
    )
      return f;
    if (s !== fe && le(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      p = a.config.globalProperties, le(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: i, ctx: r } = e;
    return gn(i, t) ? (i[t] = s, !0) : n !== fe && le(n, t) ? (n[t] = s, !0) : le(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: i, props: r, type: l }
  }, o) {
    let a;
    return !!(s[o] || e !== fe && o[0] !== "$" && le(e, o) || gn(t, o) || le(r, o) || le(n, o) || le(is, o) || le(i.config.globalProperties, o) || (a = l.__cssModules) && a[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : le(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function bi(e) {
  return B(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Dn = !0;
function Io(e) {
  const t = Pr(e), s = e.proxy, n = e.ctx;
  Dn = !1, t.beforeCreate && wi(t.beforeCreate, e, "bc");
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
    mounted: x,
    beforeUpdate: b,
    updated: E,
    activated: m,
    deactivated: P,
    beforeDestroy: A,
    beforeUnmount: D,
    destroyed: Z,
    unmounted: z,
    render: Y,
    renderTracked: j,
    renderTriggered: L,
    errorCaptured: W,
    serverPrefetch: ee,
    // public API
    expose: se,
    inheritAttrs: q,
    // assets
    components: me,
    directives: Ie,
    filters: ne
  } = t;
  if (d && _o(d, n, null), l)
    for (const Q in l) {
      const K = l[Q];
      U(K) && (n[Q] = K.bind(s));
    }
  if (i) {
    const Q = i.call(s, s);
    ue(Q) && (e.data = /* @__PURE__ */ os(Q));
  }
  if (Dn = !0, r)
    for (const Q in r) {
      const K = r[Q], ze = U(K) ? K.bind(s, s) : U(K.get) ? K.get.bind(s, s) : st, yt = !U(K) && U(K.set) ? K.set.bind(s) : st, it = ye({
        get: ze,
        set: yt
      });
      Object.defineProperty(n, Q, {
        enumerable: !0,
        configurable: !0,
        get: () => it.value,
        set: (He) => it.value = He
      });
    }
  if (o)
    for (const Q in o)
      Nr(o[Q], n, s, Q);
  if (a) {
    const Q = U(a) ? a.call(s) : a;
    Reflect.ownKeys(Q).forEach((K) => {
      eo(K, Q[K]);
    });
  }
  f && wi(f, e, "c");
  function H(Q, K) {
    B(K) ? K.forEach((ze) => Q(ze.bind(s))) : K && Q(K.bind(s));
  }
  if (H(fo, p), H(po, x), H(ho, b), H(Dr, E), H(ao, m), H(co, P), H(bo, W), H(yo, j), H(vo, L), H(go, D), H(Un, z), H(mo, ee), B(se))
    if (se.length) {
      const Q = e.exposed || (e.exposed = {});
      se.forEach((K) => {
        Object.defineProperty(Q, K, {
          get: () => s[K],
          set: (ze) => s[K] = ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === st && (e.render = Y), q != null && (e.inheritAttrs = q), me && (e.components = me), Ie && (e.directives = Ie), ee && Sr(e);
}
function _o(e, t, s = st) {
  B(e) && (e = Nn(e));
  for (const n in e) {
    const i = e[n];
    let r;
    ue(i) ? "default" in i ? r = Ns(
      i.from || n,
      i.default,
      !0
    ) : r = Ns(i.from || n) : r = Ns(i), /* @__PURE__ */ Ae(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[n] = r;
  }
}
function wi(e, t, s) {
  Xe(
    B(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Nr(e, t, s, n) {
  let i = n.includes(".") ? _r(s, n) : () => s[n];
  if (ge(e)) {
    const r = t[e];
    U(r) && Ps(i, r);
  } else if (U(e))
    Ps(i, e.bind(s));
  else if (ue(e))
    if (B(e))
      e.forEach((r) => Nr(r, t, s, n));
    else {
      const r = U(e.handler) ? e.handler.bind(s) : t[e.handler];
      U(r) && Ps(i, r, e);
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
    (d) => Ls(a, d, l, !0)
  ), Ls(a, t, l)), ue(t) && r.set(t, a), a;
}
function Ls(e, t, s, n = !1) {
  const { mixins: i, extends: r } = t;
  r && Ls(e, r, s, !0), i && i.forEach(
    (l) => Ls(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = Ao[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Ao = {
  data: Mi,
  props: Ii,
  emits: Ii,
  // objects
  methods: $t,
  computed: $t,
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
  components: $t,
  directives: $t,
  // watch
  watch: xo,
  // provide / inject
  provide: Mi,
  inject: Co
};
function Mi(e, t) {
  return t ? e ? function() {
    return Me(
      U(e) ? e.call(this, this) : e,
      U(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Co(e, t) {
  return $t(Nn(e), Nn(t));
}
function Nn(e) {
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
function $t(e, t) {
  return e ? Me(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ii(e, t) {
  return e ? B(e) && B(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Me(
    /* @__PURE__ */ Object.create(null),
    bi(e),
    bi(t ?? {})
  ) : t;
}
function xo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = Me(/* @__PURE__ */ Object.create(null), e);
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
    U(n) || (n = Me({}, n)), i != null && !ue(i) && (i = null);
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
        return l.has(f) || (f && U(f.install) ? (l.add(f), f.install(d, ...p)) : U(f) && (l.add(f), f(d, ...p))), d;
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
      mount(f, p, x) {
        if (!a) {
          const b = d._ceVNode || ke(n, i);
          return b.appContext = r, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(b, f, x), a = !0, d._container = f, f.__vue_app__ = d, en(b.component);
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
        const p = Jt;
        Jt = d;
        try {
          return f();
        } finally {
          Jt = p;
        }
      }
    };
    return d;
  };
}
let Jt = null;
const Do = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ge(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function No(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || fe;
  let i = s;
  const r = t.startsWith("update:"), l = r && Do(n, t.slice(7));
  l && (l.trim && (i = s.map((f) => ge(f) ? f.trim() : f)), l.number && (i = i.map(Rn)));
  let o, a = n[o = an(t)] || // also try camelCase event handler (#2249)
  n[o = an(Ge(t))];
  !a && r && (a = n[o = an(jt(t))]), a && Xe(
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
  if (!U(e)) {
    const a = (d) => {
      const f = Er(d, t, !0);
      f && (o = !0, Me(l, f));
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !r && !o ? (ue(e) && n.set(e, null), null) : (B(r) ? r.forEach((a) => l[a] = null) : Me(l, r), ue(e) && n.set(e, l), l);
}
function Qs(e, t) {
  return !e || !Js(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), le(e, t[0].toLowerCase() + t.slice(1)) || le(e, jt(t)) || le(e, t));
}
function _i(e) {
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
    data: x,
    setupState: b,
    ctx: E,
    inheritAttrs: m
  } = e, P = ks(e);
  let A, D;
  try {
    if (s.shapeFlag & 4) {
      const z = i || n, Y = z;
      A = et(
        d.call(
          Y,
          z,
          f,
          p,
          b,
          x,
          E
        )
      ), D = o;
    } else {
      const z = t;
      A = et(
        z.length > 1 ? z(
          p,
          { attrs: o, slots: l, emit: a }
        ) : z(
          p,
          null
        )
      ), D = t.props ? o : zo(o);
    }
  } catch (z) {
    Et.length = 0, Xs(z, e, 1), A = ke(mt);
  }
  let Z = A;
  if (D && m !== !1) {
    const z = Object.keys(D), { shapeFlag: Y } = Z;
    z.length && Y & 7 && (r && z.some(Bs) && (D = Eo(
      D,
      r
    )), Z = Wt(Z, D, !1, !0));
  }
  if (s.dirs && (Z = Wt(Z, null, !1, !0), Z.dirs = Z.dirs ? Z.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const z = Ks(Z.type) && Cr(Z) || Z;
    Wn(z, s.transition);
  }
  return A = Z, ks(P), A;
}
const zo = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Js(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Eo = (e, t) => {
  const s = {};
  for (const n in e)
    (!Bs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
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
      return n ? Ai(n, l, d) : !!l;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let p = 0; p < f.length; p++) {
        const x = f[p];
        if (jr(l, n, x) && !Qs(d, x))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? Ai(n, l, d) : !0 : !!l;
  return !1;
}
function Ai(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (jr(t, e, r) && !Qs(s, r))
      return !0;
  }
  return !1;
}
function jr(e, t, s) {
  const n = e[s], i = t[s];
  return s === "style" && ue(n) && ue(i) ? !Us(n, i) : n !== i;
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
  } = e, o = /* @__PURE__ */ re(i), [a] = e.propsOptions;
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
        let x = f[p];
        if (Qs(e.emitsOptions, x))
          continue;
        const b = t[x];
        if (a)
          if (le(r, x))
            b !== r[x] && (r[x] = b, d = !0);
          else {
            const E = Ge(x);
            i[E] = Pn(
              a,
              o,
              E,
              b,
              e,
              !1
            );
          }
        else
          b !== r[x] && (r[x] = b, d = !0);
      }
    }
  } else {
    Hr(e, t, i, r) && (d = !0);
    let f;
    for (const p in o)
      (!t || // for camelCase
      !le(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = jt(p)) === p || !le(t, f))) && (a ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[f] !== void 0) && (i[p] = Pn(
        a,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete i[p]);
    if (r !== o)
      for (const p in r)
        (!t || !le(t, p)) && (delete r[p], d = !0);
  }
  d && ft(e.attrs, "set", "");
}
function Hr(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (qt(a))
        continue;
      const d = t[a];
      let f;
      i && le(i, f = Ge(a)) ? !r || !r.includes(f) ? s[f] = d : (o || (o = {}))[f] = d : Qs(e.emitsOptions, a) || (!(a in n) || d !== n[a]) && (n[a] = d, l = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ re(s), d = o || fe;
    for (let f = 0; f < r.length; f++) {
      const p = r[f];
      s[p] = Pn(
        i,
        a,
        p,
        d[p],
        e,
        !le(d, p)
      );
    }
  }
  return l;
}
function Pn(e, t, s, n, i, r) {
  const l = e[s];
  if (l != null) {
    const o = le(l, "default");
    if (o && n === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && U(a)) {
        const { propsDefaults: d } = i;
        if (s in d)
          n = d[s];
        else {
          const f = hs(i);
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
  if (!U(e)) {
    const f = (p) => {
      a = !0;
      const [x, b] = Lr(p, t, !0);
      Me(l, x), b && o.push(...b);
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !a)
    return ue(e) && n.set(e, Zt), Zt;
  if (B(r))
    for (let f = 0; f < r.length; f++) {
      const p = Ge(r[f]);
      Ci(p) && (l[p] = fe);
    }
  else if (r)
    for (const f in r) {
      const p = Ge(f);
      if (Ci(p)) {
        const x = r[f], b = l[p] = B(x) || U(x) ? { type: x } : Me({}, x), E = b.type;
        let m = !1, P = !0;
        if (B(E))
          for (let A = 0; A < E.length; ++A) {
            const D = E[A], Z = U(D) && D.name;
            if (Z === "Boolean") {
              m = !0;
              break;
            } else Z === "String" && (P = !1);
          }
        else
          m = U(E) && E.name === "Boolean";
        b[
          0
          /* shouldCast */
        ] = m, b[
          1
          /* shouldCastTrue */
        ] = P, (m || le(b, "default")) && o.push(p);
      }
    }
  const d = [l, o];
  return ue(e) && n.set(e, d), d;
}
function Ci(e) {
  return e[0] !== "$" && !qt(e);
}
const Yn = (e) => e === "_" || e === "_ctx" || e === "$stable", Xn = (e) => B(e) ? e.map(et) : [et(e)], Lo = (e, t, s) => {
  if (t._n)
    return t;
  const n = ql((...i) => Xn(t(...i)), s);
  return n._c = !1, n;
}, Zr = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (Yn(i)) continue;
    const r = e[i];
    if (U(r))
      t[i] = Lo(i, r, n);
    else if (r != null) {
      const l = Xn(r);
      t[i] = () => l;
    }
  }
}, Fr = (e, t) => {
  const s = Xn(t);
  e.slots.default = () => s;
}, Vr = (e, t, s) => {
  for (const n in t)
    (s || !Yn(n)) && (e[n] = t[n]);
}, Zo = (e, t, s) => {
  const n = e.slots = Rr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Vr(n, t, s), s && $i(n, "_", i, !0)) : Zr(t, n);
  } else t && Fr(e, t);
}, Fo = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, l = fe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : Vr(i, t, s) : (r = !t.$stable, Zr(t, i)), l = t;
  } else t && (Fr(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !Yn(o) && l[o] == null && delete i[o];
}, Te = Go;
function Vo(e) {
  return Jo(e);
}
function Jo(e, t) {
  const s = Gs();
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
    nextSibling: x,
    setScopeId: b = st,
    insertStaticContent: E
  } = e, m = (c, u, h, _ = null, y = null, v = null, T = void 0, C = null, S = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !Yt(c, u) && (_ = Ee(c), He(c, y, v, !0), c = null), u.patchFlag === -2 && (S = !1, u.dynamicChildren = null);
    const { type: w, ref: R, shapeFlag: N } = u;
    switch (w) {
      case qs:
        P(c, u, h, _);
        break;
      case mt:
        A(c, u, h, _);
        break;
      case vn:
        c == null && D(u, h, _, T);
        break;
      case be:
        me(
          c,
          u,
          h,
          _,
          y,
          v,
          T,
          C,
          S
        );
        break;
      default:
        N & 1 ? Y(
          c,
          u,
          h,
          _,
          y,
          v,
          T,
          C,
          S
        ) : N & 6 ? Ie(
          c,
          u,
          h,
          _,
          y,
          v,
          T,
          C,
          S
        ) : (N & 64 || N & 128) && w.process(
          c,
          u,
          h,
          _,
          y,
          v,
          T,
          C,
          S,
          Be
        );
    }
    R != null && y ? ss(R, c && c.ref, v, u || c, !u) : R == null && c && c.ref != null && ss(c.ref, null, v, c, !0);
  }, P = (c, u, h, _) => {
    if (c == null)
      n(
        u.el = o(u.children),
        h,
        _
      );
    else {
      const y = u.el = c.el;
      u.children !== c.children && d(y, u.children);
    }
  }, A = (c, u, h, _) => {
    c == null ? n(
      u.el = a(u.children || ""),
      h,
      _
    ) : u.el = c.el;
  }, D = (c, u, h, _) => {
    [c.el, c.anchor] = E(
      c.children,
      u,
      h,
      _,
      c.el,
      c.anchor
    );
  }, Z = ({ el: c, anchor: u }, h, _) => {
    let y;
    for (; c && c !== u; )
      y = x(c), n(c, h, _), c = y;
    n(u, h, _);
  }, z = ({ el: c, anchor: u }) => {
    let h;
    for (; c && c !== u; )
      h = x(c), i(c), c = h;
    i(u);
  }, Y = (c, u, h, _, y, v, T, C, S) => {
    if (u.type === "svg" ? T = "svg" : u.type === "math" && (T = "mathml"), c == null)
      j(
        u,
        h,
        _,
        y,
        v,
        T,
        C,
        S
      );
    else {
      const w = c.el && c.el._isVueCE ? c.el : null;
      try {
        w && w._beginPatch(), ee(
          c,
          u,
          y,
          v,
          T,
          C,
          S
        );
      } finally {
        w && w._endPatch();
      }
    }
  }, j = (c, u, h, _, y, v, T, C) => {
    let S, w;
    const { props: R, shapeFlag: N, transition: O, dirs: k } = c;
    if (S = c.el = l(
      c.type,
      v,
      R && R.is,
      R
    ), N & 8 ? f(S, c.children) : N & 16 && W(
      c.children,
      S,
      null,
      _,
      y,
      mn(c, v),
      T,
      C
    ), k && xt(c, null, _, "created"), L(S, c, c.scopeId, T, _), R) {
      for (const oe in R)
        oe !== "value" && !qt(oe) && r(S, oe, null, R[oe], v, _);
      "value" in R && r(S, "value", null, R.value, v), (w = R.onVnodeBeforeMount) && Ke(w, _, c);
    }
    k && xt(c, null, _, "beforeMount");
    const $ = Bo(y, O);
    $ && O.beforeEnter(S), n(S, u, h), ((w = R && R.onVnodeMounted) || $ || k) && Te(() => {
      try {
        w && Ke(w, _, c), $ && O.enter(S), k && xt(c, null, _, "mounted");
      } finally {
      }
    }, y);
  }, L = (c, u, h, _, y) => {
    if (h && b(c, h), _)
      for (let v = 0; v < _.length; v++)
        b(c, _[v]);
    if (y) {
      let v = y.subTree;
      if (u === v || Wr(v.type) && (v.ssContent === u || v.ssFallback === u)) {
        const T = y.vnode;
        L(
          c,
          T,
          T.scopeId,
          T.slotScopeIds,
          y.parent
        );
      }
    }
  }, W = (c, u, h, _, y, v, T, C, S = 0) => {
    for (let w = S; w < c.length; w++) {
      const R = c[w] = C ? ut(c[w]) : et(c[w]);
      m(
        null,
        R,
        u,
        h,
        _,
        y,
        v,
        T,
        C
      );
    }
  }, ee = (c, u, h, _, y, v, T) => {
    const C = u.el = c.el;
    let { patchFlag: S, dynamicChildren: w, dirs: R } = u;
    S |= c.patchFlag & 16;
    const N = c.props || fe, O = u.props || fe;
    let k;
    if (h && Tt(h, !1), (k = O.onVnodeBeforeUpdate) && Ke(k, h, u, c), R && xt(u, c, h, "beforeUpdate"), h && Tt(h, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    w && (!c.dynamicChildren || c.dynamicChildren.length !== w.length) && (S = 0, T = !1, w = null), (N.innerHTML && O.innerHTML == null || N.textContent && O.textContent == null) && f(C, ""), w ? se(
      c.dynamicChildren,
      w,
      C,
      h,
      _,
      mn(u, y),
      v
    ) : T || K(
      c,
      u,
      C,
      null,
      h,
      _,
      mn(u, y),
      v,
      !1
    ), S > 0) {
      if (S & 16)
        q(C, N, O, h, y);
      else if (S & 2 && N.class !== O.class && r(C, "class", null, O.class, y), S & 4 && r(C, "style", N.style, O.style, y), S & 8) {
        const $ = u.dynamicProps;
        for (let oe = 0; oe < $.length; oe++) {
          const te = $[oe], pe = N[te], ve = O[te];
          (ve !== pe || te === "value") && r(C, te, pe, ve, y, h);
        }
      }
      S & 1 && c.children !== u.children && f(C, u.children);
    } else !T && w == null && q(C, N, O, h, y);
    ((k = O.onVnodeUpdated) || R) && Te(() => {
      k && Ke(k, h, u, c), R && xt(u, c, h, "updated");
    }, _);
  }, se = (c, u, h, _, y, v, T) => {
    for (let C = 0; C < u.length; C++) {
      const S = c[C], w = u[C], R = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        S.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (S.type === be || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(S, w) || // - In the case of a component, it could contain anything.
        S.shapeFlag & 198) ? p(S.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      m(
        S,
        w,
        R,
        null,
        _,
        y,
        v,
        T,
        !0
      );
    }
  }, q = (c, u, h, _, y) => {
    if (u !== h) {
      if (u !== fe)
        for (const v in u)
          !qt(v) && !(v in h) && r(
            c,
            v,
            u[v],
            null,
            y,
            _
          );
      for (const v in h) {
        if (qt(v)) continue;
        const T = h[v], C = u[v];
        T !== C && v !== "value" && r(c, v, C, T, y, _);
      }
      "value" in h && r(c, "value", u.value, h.value, y);
    }
  }, me = (c, u, h, _, y, v, T, C, S) => {
    const w = u.el = c ? c.el : o(""), R = u.anchor = c ? c.anchor : o("");
    let { patchFlag: N, dynamicChildren: O, slotScopeIds: k } = u;
    k && (C = C ? C.concat(k) : k), c == null ? (n(w, h, _), n(R, h, _), W(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      h,
      R,
      y,
      v,
      T,
      C,
      S
    )) : N > 0 && N & 64 && O && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === O.length ? (se(
      c.dynamicChildren,
      O,
      h,
      y,
      v,
      T,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || y && u === y.subTree) && Kn(
      c,
      u,
      !0
      /* shallow */
    )) : K(
      c,
      u,
      h,
      R,
      y,
      v,
      T,
      C,
      S
    );
  }, Ie = (c, u, h, _, y, v, T, C, S) => {
    u.slotScopeIds = C, c == null ? u.shapeFlag & 512 ? y.ctx.activate(
      u,
      h,
      _,
      T,
      S
    ) : ne(
      u,
      h,
      _,
      y,
      v,
      T,
      S
    ) : ie(c, u, S);
  }, ne = (c, u, h, _, y, v, T) => {
    const C = c.component = Qo(
      c,
      _,
      y
    );
    if (Gn(c) && (C.ctx.renderer = Be), ea(C, !1, T), C.asyncDep) {
      if (y && y.registerDep(C, H, T), !c.el) {
        const S = C.subTree = ke(mt);
        A(null, S, u, h), c.placeholder = S.el;
      }
    } else
      H(
        C,
        c,
        u,
        h,
        y,
        v,
        T
      );
  }, ie = (c, u, h) => {
    const _ = u.component = c.component;
    if (jo(c, u, h))
      if (_.asyncDep && !_.asyncResolved) {
        Q(_, u, h);
        return;
      } else
        _.next = u, _.update();
    else
      u.el = c.el, _.vnode = u;
  }, H = (c, u, h, _, y, v, T) => {
    const C = () => {
      if (c.isMounted) {
        let { next: N, bu: O, u: k, parent: $, vnode: oe } = c;
        {
          const Ce = Jr(c);
          if (Ce) {
            N && (N.el = oe.el, Q(c, N, T)), Ce.asyncDep.then(() => {
              Te(() => {
                c.isUnmounted || w();
              }, y);
            });
            return;
          }
        }
        let te = N, pe;
        Tt(c, !1), N ? (N.el = oe.el, Q(c, N, T)) : N = oe, O && Ds(O), (pe = N.props && N.props.onVnodeBeforeUpdate) && Ke(pe, $, N, oe), Tt(c, !0);
        const ve = _i(c), je = c.subTree;
        c.subTree = ve, m(
          je,
          ve,
          // parent may have changed if it's in a teleport
          p(je.el),
          // anchor may have changed if it's in a fragment
          Ee(je),
          c,
          y,
          v
        ), N.el = ve.el, te === null && Oo(c, ve.el), k && Te(k, y), (pe = N.props && N.props.onVnodeUpdated) && Te(
          () => Ke(pe, $, N, oe),
          y
        );
      } else {
        let N;
        const { el: O, props: k } = u, { bm: $, m: oe, parent: te, root: pe, type: ve } = c, je = ns(u);
        Tt(c, !1), $ && Ds($), !je && (N = k && k.onVnodeBeforeMount) && Ke(N, te, u), Tt(c, !0);
        {
          pe.ce && pe.ce._hasShadowRoot() && pe.ce._injectChildStyle(
            ve,
            c.parent ? c.parent.type : void 0
          );
          const Ce = c.subTree = _i(c);
          m(
            null,
            Ce,
            h,
            _,
            c,
            y,
            v
          ), u.el = Ce.el;
        }
        if (oe && Te(oe, y), !je && (N = k && k.onVnodeMounted)) {
          const Ce = u;
          Te(
            () => Ke(N, te, Ce),
            y
          );
        }
        (u.shapeFlag & 256 || te && ns(te.vnode) && te.vnode.shapeFlag & 256) && c.a && Te(c.a, y), c.isMounted = !0, u = h = _ = null;
      }
    };
    c.scope.on();
    const S = c.effect = new tr(C);
    c.scope.off();
    const w = c.update = S.run.bind(S), R = c.job = S.runIfDirty.bind(S);
    R.i = c, R.id = c.uid, S.scheduler = () => Bn(R), Tt(c, !0), w();
  }, Q = (c, u, h) => {
    u.component = c;
    const _ = c.vnode.props;
    c.vnode = u, c.next = null, ko(c, u.props, _, h), Fo(c, u.children, h), pt(), hi(c), ht();
  }, K = (c, u, h, _, y, v, T, C, S = !1) => {
    const w = c && c.children, R = c ? c.shapeFlag : 0, N = u.children, { patchFlag: O, shapeFlag: k } = u;
    if (O > 0) {
      if (O & 128) {
        yt(
          w,
          N,
          h,
          _,
          y,
          v,
          T,
          C,
          S
        );
        return;
      } else if (O & 256) {
        ze(
          w,
          N,
          h,
          _,
          y,
          v,
          T,
          C,
          S
        );
        return;
      }
    }
    k & 8 ? (R & 16 && Le(w, y, v), N !== w && f(h, N)) : R & 16 ? k & 16 ? yt(
      w,
      N,
      h,
      _,
      y,
      v,
      T,
      C,
      S
    ) : Le(w, y, v, !0) : (R & 8 && f(h, ""), k & 16 && W(
      N,
      h,
      _,
      y,
      v,
      T,
      C,
      S
    ));
  }, ze = (c, u, h, _, y, v, T, C, S) => {
    c = c || Zt, u = u || Zt;
    const w = c.length, R = u.length, N = Math.min(w, R);
    let O;
    for (O = 0; O < N; O++) {
      const k = u[O] = S ? ut(u[O]) : et(u[O]);
      m(
        c[O],
        k,
        h,
        null,
        y,
        v,
        T,
        C,
        S
      );
    }
    w > R ? Le(
      c,
      y,
      v,
      !0,
      !1,
      N
    ) : W(
      u,
      h,
      _,
      y,
      v,
      T,
      C,
      S,
      N
    );
  }, yt = (c, u, h, _, y, v, T, C, S) => {
    let w = 0;
    const R = u.length;
    let N = c.length - 1, O = R - 1;
    for (; w <= N && w <= O; ) {
      const k = c[w], $ = u[w] = S ? ut(u[w]) : et(u[w]);
      if (Yt(k, $))
        m(
          k,
          $,
          h,
          null,
          y,
          v,
          T,
          C,
          S
        );
      else
        break;
      w++;
    }
    for (; w <= N && w <= O; ) {
      const k = c[N], $ = u[O] = S ? ut(u[O]) : et(u[O]);
      if (Yt(k, $))
        m(
          k,
          $,
          h,
          null,
          y,
          v,
          T,
          C,
          S
        );
      else
        break;
      N--, O--;
    }
    if (w > N) {
      if (w <= O) {
        const k = O + 1, $ = k < R ? u[k].el : _;
        for (; w <= O; )
          m(
            null,
            u[w] = S ? ut(u[w]) : et(u[w]),
            h,
            $,
            y,
            v,
            T,
            C,
            S
          ), w++;
      }
    } else if (w > O)
      for (; w <= N; )
        He(c[w], y, v, !0), w++;
    else {
      const k = w, $ = w, oe = /* @__PURE__ */ new Map();
      for (w = $; w <= O; w++) {
        const xe = u[w] = S ? ut(u[w]) : et(u[w]);
        xe.key != null && oe.set(xe.key, w);
      }
      let te, pe = 0;
      const ve = O - $ + 1;
      let je = !1, Ce = 0;
      const Ct = new Array(ve);
      for (w = 0; w < ve; w++) Ct[w] = 0;
      for (w = k; w <= N; w++) {
        const xe = c[w];
        if (pe >= ve) {
          He(xe, y, v, !0);
          continue;
        }
        let Ze;
        if (xe.key != null)
          Ze = oe.get(xe.key);
        else
          for (te = $; te <= O; te++)
            if (Ct[te - $] === 0 && Yt(xe, u[te])) {
              Ze = te;
              break;
            }
        Ze === void 0 ? He(xe, y, v, !0) : (Ct[Ze - $] = w + 1, Ze >= Ce ? Ce = Ze : je = !0, m(
          xe,
          u[Ze],
          h,
          null,
          y,
          v,
          T,
          C,
          S
        ), pe++);
      }
      const ys = je ? Wo(Ct) : Zt;
      for (te = ys.length - 1, w = ve - 1; w >= 0; w--) {
        const xe = $ + w, Ze = u[xe], bt = u[xe + 1], rt = xe + 1 < R ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          bt.el || Br(bt)
        ) : _;
        Ct[w] === 0 ? m(
          null,
          Ze,
          h,
          rt,
          y,
          v,
          T,
          C,
          S
        ) : je && (te < 0 || w !== ys[te] ? it(Ze, h, rt, 2) : te--);
      }
    }
  }, it = (c, u, h, _, y = null) => {
    const { el: v, type: T, transition: C, children: S, shapeFlag: w } = c;
    if (w & 6) {
      it(c.component.subTree, u, h, _);
      return;
    }
    if (w & 128) {
      c.suspense.move(u, h, _);
      return;
    }
    if (w & 64) {
      T.move(c, u, h, Be);
      return;
    }
    if (T === be) {
      n(v, u, h);
      for (let N = 0; N < S.length; N++)
        it(S[N], u, h, _);
      n(c.anchor, u, h);
      return;
    }
    if (T === vn) {
      Z(c, u, h);
      return;
    }
    if (_ !== 2 && w & 1 && C)
      if (_ === 0)
        C.persisted && !v[hn] ? n(v, u, h) : (C.beforeEnter(v), n(v, u, h), Te(() => C.enter(v), y));
      else {
        const { leave: N, delayLeave: O, afterLeave: k } = C, $ = () => {
          c.ctx.isUnmounted ? i(v) : n(v, u, h);
        }, oe = () => {
          const te = v._isLeaving || !!v[hn];
          v._isLeaving && v[hn](
            !0
            /* cancelled */
          ), C.persisted && !te ? $() : N(v, () => {
            $(), k && k();
          });
        };
        O ? O(v, $, oe) : oe();
      }
    else
      n(v, u, h);
  }, He = (c, u, h, _ = !1, y = !1) => {
    const {
      type: v,
      props: T,
      ref: C,
      children: S,
      dynamicChildren: w,
      shapeFlag: R,
      patchFlag: N,
      dirs: O,
      cacheIndex: k,
      memo: $
    } = c;
    if (N === -2 && (y = !1), C != null && (pt(), ss(C, null, h, c, !0), ht()), k != null && (u.renderCache[k] = void 0), R & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const oe = R & 1 && O, te = !ns(c);
    let pe;
    if (te && (pe = T && T.onVnodeBeforeUnmount) && Ke(pe, u, c), R & 6)
      ms(c.component, h, _);
    else {
      if (R & 128) {
        c.suspense.unmount(h, _);
        return;
      }
      oe && xt(c, null, u, "beforeUnmount"), R & 64 ? c.type.remove(
        c,
        u,
        h,
        Be,
        _
      ) : w && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !w.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== be || N > 0 && N & 64) ? Le(
        w,
        u,
        h,
        !1,
        !0
      ) : (v === be && N & 384 || !y && R & 16) && Le(S, u, h), _ && gs(c);
    }
    const ve = $ != null && k == null;
    (te && (pe = T && T.onVnodeUnmounted) || oe || ve) && Te(() => {
      pe && Ke(pe, u, c), oe && xt(c, null, u, "unmounted"), ve && (c.el = null);
    }, h);
  }, gs = (c) => {
    const { type: u, el: h, anchor: _, transition: y } = c;
    if (u === be) {
      At(h, _);
      return;
    }
    if (u === vn) {
      z(c);
      return;
    }
    const v = () => {
      i(h), y && !y.persisted && y.afterLeave && y.afterLeave();
    };
    if (c.shapeFlag & 1 && y && !y.persisted) {
      const { leave: T, delayLeave: C } = y, S = () => T(h, v);
      C ? C(c.el, v, S) : S();
    } else
      v();
  }, At = (c, u) => {
    let h;
    for (; c !== u; )
      h = x(c), i(c), c = h;
    i(u);
  }, ms = (c, u, h) => {
    const { bum: _, scope: y, job: v, subTree: T, um: C, m: S, a: w } = c;
    xi(S), xi(w), _ && Ds(_), y.stop(), v && (v.flags |= 8, He(T, c, u, h)), C && Te(C, u), Te(() => {
      c.isUnmounted = !0;
    }, u);
  }, Le = (c, u, h, _ = !1, y = !1, v = 0) => {
    for (let T = v; T < c.length; T++)
      He(c[T], u, h, _, y);
  }, Ee = (c) => {
    if (c.shapeFlag & 6)
      return Ee(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = x(c.anchor || c.el), h = u && u[Ar];
    return h ? x(h) : u;
  };
  let Ot = !1;
  const vs = (c, u, h) => {
    let _;
    c == null ? u._vnode && (He(u._vnode, null, null, !0), _ = u._vnode.component) : m(
      u._vnode || null,
      c,
      u,
      null,
      null,
      null,
      h
    ), u._vnode = c, Ot || (Ot = !0, hi(_), br(), Ot = !1);
  }, Be = {
    p: m,
    um: He,
    m: it,
    r: gs,
    mt: ne,
    mc: W,
    pc: K,
    pbc: se,
    n: Ee,
    o: e
  };
  return {
    render: vs,
    hydrate: void 0,
    createApp: To(vs)
  };
}
function mn({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Tt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Bo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Kn(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (B(n) && B(i))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = ut(i[r]), o.el = l.el), !s && o.patchFlag !== -2 && Kn(l, o)), o.type === qs && (o.patchFlag === -1 && (o = i[r] = ut(o)), o.el = l.el), o.type === mt && !o.el && (o.el = l.el);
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
function xi(e) {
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
const be = /* @__PURE__ */ Symbol.for("v-fgt"), qs = /* @__PURE__ */ Symbol.for("v-txt"), mt = /* @__PURE__ */ Symbol.for("v-cmt"), vn = /* @__PURE__ */ Symbol.for("v-stc"), Et = [];
let Re = null;
function V(e = !1) {
  Et.push(Re = e ? null : []);
}
function Gr() {
  Et.pop(), Re = Et[Et.length - 1] || null;
}
let cs = 1;
function Si(e, t = !1) {
  cs += e, e < 0 && Re && t && (Re.hasOnce = !0);
}
function Ur(e) {
  return e.dynamicChildren = cs > 0 ? Re || Zt : null, Gr(), cs > 0 && Re && Re.push(e), e;
}
function X(e, t, s, n, i, r) {
  return Ur(
    I(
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
function zs(e, t, s, n, i) {
  return Ur(
    ke(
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
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xr = ({ key: e }) => e ?? null, Es = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? ge(e) || /* @__PURE__ */ Ae(e) || U(e) ? { i: Ve, r: e, k: t, f: !!s } : e : null);
function I(e, t = null, s = null, n = 0, i = null, r = e === be ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xr(t),
    ref: t && Es(t),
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
    ctx: Ve
  };
  return o ? (Zs(a, s), r & 128 && e.normalize(a)) : s && (a.shapeFlag |= ge(s) ? 8 : 16), cs > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Re && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Re.push(a), a;
}
const ke = Uo;
function Uo(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === wo) && (e = mt), Yr(e)) {
    const o = Wt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Zs(o, s), cs > 0 && !r && Re && (o.shapeFlag & 6 ? Re[Re.indexOf(e)] = o : Re.push(o)), o.patchFlag = -2, o;
  }
  if (ia(e) && (e = e.__vccOpts), t) {
    t = Yo(t);
    let { class: o, style: a } = t;
    o && !ge(o) && (t.class = Ft(o)), ue(a) && (/* @__PURE__ */ Jn(a) && !B(a) && (a = Me({}, a)), t.style = Oe(a));
  }
  const l = ge(e) ? 1 : Wr(e) ? 128 : Ks(e) ? 64 : ue(e) ? 4 : U(e) ? 2 : 0;
  return I(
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
  return e ? /* @__PURE__ */ Jn(e) || kr(e) ? Me({}, e) : e : null;
}
function Wt(e, t, s = !1, n = !1) {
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
      s && r ? B(r) ? r.concat(Es(t)) : [r, Es(t)] : Es(t)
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
    patchFlag: t && e.type !== be ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && Wt(e.ssContent),
    ssFallback: e.ssFallback && Wt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && n && Wn(
    f,
    a.clone(f)
  ), f;
}
function $e(e = " ", t = 0) {
  return ke(qs, null, e, t);
}
function he(e = "", t = !1) {
  return t ? (V(), zs(mt, null, e)) : ke(mt, null, e);
}
function et(e) {
  return e == null || typeof e == "boolean" ? ke(mt) : B(e) ? ke(
    be,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Yr(e) ? ut(e) : ke(qs, null, String(e));
}
function ut(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Wt(e);
}
function Zs(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (B(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Zs(e, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = t._;
      !i && !kr(t) ? t._ctx = Ve : i === 3 && Ve && (Ve.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (U(t)) {
    if (n & 65) {
      Zs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ve }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [$e(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Xo(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Ft([t.class, n.class]));
      else if (i === "style")
        t.style = Oe([t.style, n.style]);
      else if (Js(i)) {
        const r = t[i], l = n[i];
        l && r !== l && !(B(r) && r.includes(l)) ? t[i] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Bs(i) && (t[i] = l);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function Ke(e, t, s, n = null) {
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
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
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
const qo = () => Ne || Ve;
let Fs, us;
{
  const e = Gs(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Fs = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Ne = s
  ), us = t(
    "__VUE_SSR_SETTERS__",
    (s) => fs = s
  );
}
const hs = (e) => {
  const t = Ne;
  return Fs(e), e.scope.on(), () => {
    e.scope.off(), Fs(t);
  };
}, Ti = () => {
  Ne && Ne.scope.off(), Fs(null);
};
function Kr(e) {
  return e.vnode.shapeFlag & 4;
}
let fs = !1;
function ea(e, t = !1, s = !1) {
  t && us(t);
  const { props: n, children: i } = e.vnode, r = Kr(e);
  Ro(e, n, r, t), Zo(e, i, s || t);
  const l = r ? ta(e, t) : void 0;
  return t && us(!1), l;
}
function ta(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mo);
  const { setup: n } = s;
  if (n) {
    pt();
    const i = e.setupContext = n.length > 1 ? na(e) : null, r = hs(e), l = ps(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = Ui(l);
    if (ht(), r(), (o || e.sp) && !ns(e) && Sr(e), o) {
      if (l.then(Ti, Ti), t)
        return l.then((a) => {
          us(!0);
          try {
            Di(e, a, t);
          } finally {
            us(!1);
          }
        }).catch((a) => {
          Xs(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Di(e, l);
  } else
    $r(e);
}
function Di(e, t, s) {
  U(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ue(t) && (e.setupState = mr(t)), $r(e);
}
function $r(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || st);
  {
    const i = hs(e);
    pt();
    try {
      Io(e);
    } finally {
      ht(), i();
    }
  }
}
const sa = {
  get(e, t) {
    return _e(e, "get", ""), e[t];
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
function en(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(mr(Fl(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in is)
        return is[s](e);
    },
    has(t, s) {
      return s in t || s in is;
    }
  })) : e.proxy;
}
function ia(e) {
  return U(e) && "__vccOpts" in e;
}
const ye = (e, t) => /* @__PURE__ */ Gl(e, t, fs), ra = "3.5.42";
/**
* @vue/runtime-dom v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let zn;
const Ni = typeof window < "u" && window.trustedTypes;
if (Ni)
  try {
    zn = /* @__PURE__ */ Ni.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Qr = zn ? (e) => zn.createHTML(e) : (e) => e, la = "http://www.w3.org/2000/svg", oa = "http://www.w3.org/1998/Math/MathML", ct = typeof document < "u" ? document : null, Pi = ct && /* @__PURE__ */ ct.createElement("template"), aa = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? ct.createElementNS(la, e) : t === "mathml" ? ct.createElementNS(oa, e) : s ? ct.createElement(e, { is: s }) : ct.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
  },
  createText: (e) => ct.createTextNode(e),
  createComment: (e) => ct.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ct.querySelector(e),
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
      Pi.innerHTML = Qr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Pi.content;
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
const Vs = /* @__PURE__ */ Symbol("_vod"), qr = /* @__PURE__ */ Symbol("_vsh"), kt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Vs] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : Xt(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: n }) {
    !t != !s && (n ? t ? (n.beforeEnter(e), Xt(e, !0), n.enter(e)) : n.leave(e, () => {
      Xt(e, !1);
    }) : Xt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Xt(e, t);
  }
};
function Xt(e, t) {
  e.style.display = t ? e[Vs] : "none", e[qr] = !t;
}
const fa = /* @__PURE__ */ Symbol(""), da = /(?:^|;)\s*display\s*:/;
function pa(e, t, s) {
  const n = e.style, i = ge(s);
  let r = !1;
  if (s && !i) {
    if (t)
      if (ge(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && Qt(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && Qt(n, l, "");
    for (const l in s) {
      l === "display" && (r = !0);
      const o = s[l];
      o != null ? ga(
        e,
        l,
        !ge(t) && t ? t[l] : void 0,
        o
      ) || Qt(n, l, o) : Qt(n, l, "");
    }
  } else if (i) {
    if (t !== s) {
      const l = n[fa];
      l && (s += ";" + l), n.cssText = s, r = da.test(s);
    }
  } else t && e.removeAttribute("style");
  Vs in e && (e[Vs] = r ? n.display : "", e[qr] && (n.display = "none"));
}
const Cs = /\s*!important$/;
function Qt(e, t, s) {
  if (B(s))
    s.forEach((n) => Qt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    Cs.test(s) ? e.setProperty(t, s.replace(Cs, ""), "important") : e.setProperty(t, s);
  else {
    const n = ha(e, t);
    Cs.test(s) ? e.setProperty(
      jt(n),
      s.replace(Cs, ""),
      "important"
    ) : e[n] = s;
  }
}
const zi = ["Webkit", "Moz", "ms"], yn = {};
function ha(e, t) {
  const s = yn[t];
  if (s)
    return s;
  let n = Ge(t);
  if (n !== "filter" && n in e)
    return yn[t] = n;
  n = Ki(n);
  for (let i = 0; i < zi.length; i++) {
    const r = zi[i] + n;
    if (r in e)
      return yn[t] = r;
  }
  return t;
}
function ga(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ge(n) && s === n;
}
const Ei = "http://www.w3.org/1999/xlink";
function ji(e, t, s, n, i, r = bl(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Ei, t.slice(6, t.length)) : e.setAttributeNS(Ei, t, s) : s == null || r && !Qi(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : nt(s) ? String(s) : s
  );
}
function Oi(e, t, s, n, i) {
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
function Lt(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function ma(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Ri = /* @__PURE__ */ Symbol("_vei");
function va(e, t, s, n, i = null) {
  const r = e[Ri] || (e[Ri] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [o, a] = wa(t);
    if (n) {
      const d = r[t] = _a(
        n,
        i
      );
      Lt(e, o, d, a);
    } else l && (ma(e, o, l, a), r[t] = void 0);
  }
}
const ya = /(Once|Passive|Capture)$/, ba = /^on:?(?:Once|Passive|Capture)$/;
function wa(e) {
  let t, s;
  for (; (s = e.match(ya)) && !ba.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let bn = 0;
const Ma = /* @__PURE__ */ Promise.resolve(), Ia = () => bn || (Ma.then(() => bn = 0), bn = Date.now());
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
const ki = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Aa = (e, t, s, n, i, r) => {
  const l = i === "svg";
  t === "class" ? ua(e, n, l) : t === "style" ? pa(e, s, n) : Js(t) ? Bs(t) || va(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ca(e, t, n, l)) ? (Oi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ji(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (xa(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ge(n))) ? Oi(e, Ge(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ji(e, t, n, l));
};
function Ca(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ki(t) && U(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return ki(t) && ge(s) ? !1 : t in e;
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
const Hi = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return B(t) ? (s) => Ds(t, s) : t;
};
function Sa(e) {
  e.target.composing = !0;
}
function Li(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const xs = /* @__PURE__ */ Symbol("_assign"), Ss = /* @__PURE__ */ Symbol("_initialValue");
function wn(e, t, s) {
  return t && (e = e.trim()), s && (e = Rn(e)), e;
}
const Zi = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, i) {
    e.parentNode && (e.type === "text" ? e[Ss] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ss] = e.defaultValue.replace(/\r\n?/g, `
`))), e[xs] = Hi(i);
    const r = n || i.props && i.props.type === "number";
    Lt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[xs](wn(e.value, s, r));
    }), (s || r) && Lt(e, "change", () => {
      e.value = wn(e.value, s, r);
    }), t || (Lt(e, "compositionstart", Sa), Lt(e, "compositionend", Li), Lt(e, "change", Li));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: n } }) {
    const i = t ?? "", r = e[Ss];
    delete e[Ss], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[xs](wn(e.value, s, n)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: i, number: r } }, l) {
    if (e[xs] = Hi(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? Rn(e.value) : e.value, a = t ?? "";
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
}, Fi = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Da[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Na = /* @__PURE__ */ Me({ patchProp: Aa }, aa);
let Vi;
function Pa() {
  return Vi || (Vi = Vo(Na));
}
const za = ((...e) => {
  const t = Pa().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = ja(n);
    if (!i) return;
    const r = t._component;
    !U(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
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
  return ge(e) ? document.querySelector(e) : e;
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
function Ji(e) {
  return Array.isArray(e) && e.length === 3 && [0, 1, 2].every((t) => Number.isFinite(e[t]));
}
function Ra(e, t = {}) {
  var x, b, E;
  const s = t.camera !== !1, n = t.level === void 0 ? !0 : ((x = t.level) == null ? void 0 : x.enabled) !== !1 && t.level, i = ((b = t.theme) == null ? void 0 : b.enabled) === !1 ? !1 : t.theme, r = ((E = t.popups) == null ? void 0 : E.enabled) === !1 ? !1 : t.popups, l = [];
  function o(m, P, A) {
    for (const D of A)
      typeof (P == null ? void 0 : P[D]) != "function" && l.push("capture." + m + "." + D);
  }
  if (i !== !1 && o("theme", i, ["capture", "restore"]), n !== !0 && n !== !1 && o("level", n, ["capture", "restore"]), r !== !1)
    if (o("popups", r, ["capture", "close"]), !(r != null && r.types) || typeof r.types != "object" || Array.isArray(r.types))
      l.push("capture.popups.types");
    else
      for (const [m, P] of Object.entries(r.types))
        o("popups.types." + m, P, ["open"]);
  if (l.length) throw new TypeError("漫游采集配置缺失或无效：" + l.join("、"));
  const a = Object.entries(t.custom || {}).filter(([, m]) => m.enabled !== !1);
  async function d() {
    const m = {};
    if (i && (m.theme = await i.capture()), n && (m.level = n === !0 ? Oa(e) : await n.capture()), s && (m.camera = { position: [...e.camera.position], target: [...e.camera.target] }), r && (m.popups = await r.capture()), a.length) {
      m.custom = {};
      for (const [P, A] of a) m.custom[P] = await A.capture();
    }
    return JSON.parse(JSON.stringify(m));
  }
  function f(m) {
    var P, A;
    return (!i || m.theme != null) && (!n || m.level != null) && (!s || Ji((P = m.camera) == null ? void 0 : P.position) && Ji((A = m.camera) == null ? void 0 : A.target)) && (!r || Array.isArray(m.popups)) && a.every(([D]) => Object.hasOwn(m.custom || {}, D));
  }
  function p({ steps: m }) {
    return m.length > 0 && m.every(
      (P) => f(P) && [P.transitionMs, P.stayMs].every((A) => Number.isFinite(A) && A >= 0)
    );
  }
  return { capture: d, complete: f, canPublish: p, camera: s, level: n, theme: i, popups: r, custom: a };
}
function $n() {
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
  let t = { draft: $n(), records: [] };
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
  function f(b, E) {
    var m;
    return (m = e.Api.request) != null && m.request ? e.Api.request.request({ url: b, method: "post", data: E }) : e.Request.post(b, E);
  }
  async function p() {
    const b = await e.Api.getTwinsObjectData([r]);
    if (!b) throw new Error("未查询到漫游对象，请检查底座对象及查询权限");
    const E = (b[`${r}[]`] || []).filter((P) => P.UniqueCode.startsWith(d)).map((P) => ({
      uuid: P.uuid,
      needsFormat: !P[l].startsWith("<h3>"),
      ...La(P[l])
    })).sort((P, A) => P.order - A.order);
    return { draft: E.length ? {
      name: "园区漫游",
      groups: E.map((P) => P.group),
      steps: E.flatMap((P) => P.steps)
    } : $n(), records: E };
  }
  async function x(b, E) {
    const m = [];
    for (const A of E.records)
      b.groups.some((D) => D.id === A.group.id) || (await f("/twinx/jrm/delete", { uuid: A.uuid }), m.push(A.group.id));
    for (const [A, D] of b.groups.entries()) {
      const Z = b.steps.filter((L) => L.groupId === D.id), z = E.records.find((L) => L.group.id === D.id);
      if (z && !z.needsFormat && z.order === A && JSON.stringify(z.group) === JSON.stringify(D) && JSON.stringify(z.steps) === JSON.stringify(Z))
        continue;
      const Y = {
        schemaVersion: 4,
        group: D,
        steps: Z,
        order: A,
        published: s({ steps: Z }) ? Z : (z == null ? void 0 : z.published) ?? null,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }, j = { UniqueCode: d + D.id, [l]: Ha(Y) };
      z && (j.uuid = z.uuid), await f(z ? "/twinx/jrm/put" : "/twinx/jrm/post", { tag: r, [r]: j });
    }
    const P = await p();
    if (P.records.some((A) => m.includes(A.group.id)))
      throw new Error("路线删除未在底座生效");
    return P;
  }
  return { persistent: !0, loadRoaming: p, saveRoaming: x };
}
function Va(e, t, s, n, i = {}) {
  const { camera: r, level: l, theme: o, popups: a, custom: d } = t;
  let f, p = !1, x, b;
  const E = (Y, j, L, W) => new Promise((ee, se) => {
    j.throwIfAborted();
    const q = performance.now() + Y, me = () => Math.min(Y, Math.max(1, q - performance.now())), Ie = W && setInterval(() => W(me()), 16);
    function ne() {
      clearTimeout(Q), clearInterval(Ie), j.removeEventListener("abort", ie), L && (b = null);
    }
    const ie = () => {
      ne(), se(j.reason);
    }, H = (K) => {
      ne(), W == null || W(K), ee(K);
    }, Q = setTimeout(() => H(0), Y);
    j.addEventListener("abort", ie, { once: !0 }), L && (b = () => {
      H(me()), L();
    });
  });
  async function m(Y) {
    for (; p; )
      Y.throwIfAborted(), await new Promise((j) => {
        x = j;
      });
    Y.throwIfAborted();
  }
  async function P(Y) {
    const j = Date.now() + 3e4;
    do
      if (Y.throwIfAborted(), await E(100, Y), Date.now() > j) throw new Error("场景相机切换超时");
    while (e.camera.isFlying);
  }
  async function A(Y) {
    f = new AbortController();
    const { signal: j } = f, L = i.lockCamera && e.camera.control.enable, W = new Promise(
      (ee) => j.addEventListener("abort", () => ee([]), { once: !0 })
    );
    try {
      i.lockCamera && (e.camera.control.enable = !1);
      do {
        let ee = 0;
        n == null || n(0);
        for (let se = 0; se < Y.steps.length; se++) {
          await m(j);
          const q = Y.steps[se], me = ee + (r ? q.transitionMs : 0);
          if (s(se), await m(j), a && await Promise.race([a.close(j), W]), await m(j), o && await Promise.race([o.restore(q.theme, j), W]), await m(j), l && l !== !0 && await Promise.race([l.restore(q.level, j), W]), l === !0) {
            const ie = q.level.type === "Floor" ? [q.level.parentId, q.level.id] : [q.level.id];
            for (const H of ie) {
              await m(j);
              const Q = e.query(`#${H}`)[0];
              if (!Q) throw new Error(`未找到场景层级：${H}`);
              if (String(e.level.current.id) !== H) {
                e.level.change(Q);
                const K = Date.now() + 3e4;
                for (; String(e.level.current.id) !== H; )
                  if (await E(100, j), Date.now() > K) throw new Error("场景层级切换超时");
              }
              await P(j);
            }
            await m(j);
          }
          for (const [ie, H] of d)
            await m(j), await Promise.race([H.restore(q.custom[ie], j), W]);
          await m(j);
          const Ie = a && Promise.all(
            q.popups.map(async ({ type: ie, params: H }) => {
              var K;
              const Q = a.types[ie];
              try {
                const ze = await ((K = Q.request) == null ? void 0 : K.call(Q, H, j));
                return () => Q.open(ze, H, j);
              } catch {
                return null;
              }
            })
          );
          if (r) {
            let ie = q.transitionMs;
            if (ie === 0)
              e.camera.position = [...q.camera.position], e.camera.target = [...q.camera.target];
            else {
              for (; ie > 0; )
                await m(j), e.camera.flyTo({ position: q.camera.position, target: q.camera.target, time: ie }), ie = await E(
                  ie,
                  j,
                  () => e.camera.stopFlying(),
                  (H) => n == null ? void 0 : n(me - H)
                );
              await P(j);
            }
          }
          if (ee = me, await m(j), Ie)
            for (const ie of await Promise.race([Ie, W]))
              await m(j), ie && await Promise.race([ie(), W]);
          await m(j);
          let ne = q.stayMs;
          for (; ne > 0; )
            await m(j), ne = await E(ne, j, () => {
            });
        }
        i.loop && await E(0, j);
      } while (i.loop);
      return j.throwIfAborted(), !0;
    } catch (ee) {
      if ((r || l) && e.camera.stopFlying(), !j.aborted)
        throw f.abort(), ee;
    } finally {
      i.lockCamera && (e.camera.control.enable = L), f = null, p = !1, x = null;
    }
  }
  function D() {
    p = !0, b == null || b();
  }
  function Z() {
    p = !1, x == null || x(), x = null;
  }
  function z() {
    f && (f.abort(), Z(), (r || l) && e.camera.stopFlying());
  }
  return { play: A, pause: D, resume: Z, stop: z };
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
      s[0] || (s[0] = I("img", {
        class: "panel-title-icon",
        src: Ja,
        alt: ""
      }, null, -1)),
      I("span", Wa, ce(e.title), 1)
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
      I("path", {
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
      I("path", {
        fill: "currentColor",
        d: "M832 512a32 32 0 1 1 64 0v352a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V160a32 32 0 0 1 32-32h352a32 32 0 0 1 0 64H192v640h640z"
      }),
      I("path", {
        fill: "currentColor",
        d: "m469.952 554.24 52.8-7.552L847.104 222.4a32 32 0 1 0-45.248-45.248L477.44 501.44l-7.552 52.8zm422.4-422.4a96 96 0 0 1 0 135.808l-331.84 331.84a32 32 0 0 1-18.112 9.088L436.8 623.68a32 32 0 0 1-36.224-36.224l15.104-105.6a32 32 0 0 1 9.024-18.112l331.904-331.84a96 96 0 0 1 135.744 0z"
      })
    ]));
  }
}), $a = Ka;
const Qa = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACOElEQVR4Ae3gAZAkSZIkSRKLqpm7R0REZmZmVlVVVVV3d3d3d/fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMdHd3d3dXV1VVVVVmZkZGRIS7m5kKz0xmV3d1d3dPz8zMzMxMonghHv7H3gF4yitrj+cP8QI8/I+9s1yyA7BYsPeUV9YezwvxfDz8j72zXLLDAywW7D3llbXHc0I8l4f/sXeWS3Z4PhYL9p7yytrj2RAP8PA/9s5yyQ7PVCtvBTBN/AzPtFiw95RX1h5XIJ7p4X/sneWSHZ6pVt4q4KsBEj56mvgZnmmxYO8pr6w9AAE8/I+9s1yywzPVylsFfLWhAgimhI+eJn6GZ1os2HvKK2tPD/9j7yyX7PBMtfJWAV9tqDyAYEr46GniZ3imxYI9PfyPvbNcssMz1cJbh/gqQ+UBBFPCR08TP8MzLRbsCeDhf+yd5ZIdnqkW3jrEVxkqgGBK+Ohp4md4psWCvae8svbEMz38j72zXLLDM9XCW4f4KoCEj54mfoZnWizYe8oraw9APMDD/9g7yyU7PFMtvDXC08TP8EyLBXtPeWXtcQXiuTz8j72zXLLD87FYsPeUV9Yez4Z4Ph7+x95ZLtnhARYL9p7yytrjOSFegIf/sXeWS3YAFgv2nvLK2uN5IV6Ih/+xdwCe8sra4/njHwEcZpMDT2H+xQAAAABJRU5ErkJggg==", Ts = "data:image/svg+xml,%3csvg%20viewBox='0%200%206.14404%206'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='6.144043'%20height='6.000000'%20fill='none'%20clip-path='url(%23clipPath_8)'%20customFrame='url(%23clipPath_8)'%3e%3cdefs%3e%3cclipPath%20id='clipPath_8'%3e%3crect%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(255,255,255)'%20/%3e%3c/clipPath%3e%3c/defs%3e%3crect%20id='容器%2030'%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(0,255,206)'%20/%3e%3c/svg%3e";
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
}, yc = {
  key: 0,
  class: "roaming-workspace"
}, bc = { class: "route-info" }, wc = { class: "workspace-heading" }, Mc = ["src"], Ic = ["disabled"], _c = ["disabled"], Ac = ["onUpdate:modelValue"], Cc = ["disabled"], xc = { class: "route-layout" }, Sc = { class: "stations" }, Tc = { class: "block-heading" }, Dc = { class: "heading-title" }, Nc = ["src"], Pc = ["onClick"], zc = { class: "station-list-scroll" }, Ec = ["data-point-id", "onClick"], jc = ["src"], Oc = ["aria-label", "onPointerdown"], Rc = { class: "station-index" }, kc = { class: "station-name-wrap" }, Hc = ["onUpdate:modelValue", "onFocus"], Lc = { class: "station-name-display" }, Zc = ["aria-label"], Fc = ["aria-label", "onClick"], Vc = {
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
  props: ["options", "fields"],
  setup(e, { expose: t }) {
    var oi;
    const { app: s, coreIns: n, ui: i = {}, playback: r = {}, events: l = {} } = e.options, o = i.editable !== !1, { canPublish: a, complete: d } = e.fields, { persistent: f, loadRoaming: p, saveRoaming: x } = Fa(n, e.options.storage, a), b = /* @__PURE__ */ os({ roamingEditorOpen: !1, roamingPlaying: !1 }), E = (M) => {
      var g;
      return ((g = i[M]) == null ? void 0 : g.container) ?? i.container ?? document.body;
    }, m = /* @__PURE__ */ os({});
    function P(M, g) {
      const J = {};
      ("left" in g || "right" in g) && Object.assign(J, { left: "auto", right: "auto", transform: "none" }), ("top" in g || "bottom" in g) && Object.assign(J, { top: "auto", bottom: "auto" }), "position" in g && ["static", "relative"].includes(g.position) && Object.assign(J, { left: "auto", right: "auto", top: "auto", bottom: "auto", transform: "none" }), m[M] = { ...m[M], ...J, ...g };
    }
    for (const M of ["editor", "player", "entry"]) P(M, ((oi = i[M]) == null ? void 0 : oi.style) || {});
    const A = /* @__PURE__ */ ae($n()), D = /* @__PURE__ */ ae(null), Z = /* @__PURE__ */ ae(!1), z = /* @__PURE__ */ ae(""), Y = /* @__PURE__ */ ae(""), j = /* @__PURE__ */ ae(-1), L = /* @__PURE__ */ ae(0), W = /* @__PURE__ */ ae(!1), ee = ye(
      () => H.value && d(H.value) ? JSON.stringify(H.value, null, 2) : ""
    ), se = /* @__PURE__ */ ae(null), q = /* @__PURE__ */ ae(null), me = /* @__PURE__ */ ae(null), Ie = /* @__PURE__ */ ae(!1), ne = /* @__PURE__ */ ae("default"), ie = /* @__PURE__ */ Vl(null), H = ye(() => A.value.steps.find((M) => M.id === se.value)), Q = ye(() => A.value.groups.find((M) => M.id === ne.value)), K = ye(() => A.value.steps.filter((M) => M.groupId === ne.value)), ze = ye(() => {
      var g;
      let M = 0;
      return (((g = ie.value) == null ? void 0 : g.steps) || []).map((J) => (M += e.fields.camera ? J.transitionMs : 0, M));
    }), yt = ye(() => Math.max(1, ze.value.at(-1) ?? 0)), it = ye(
      () => {
        var M, g;
        return (g = (M = D.value) == null ? void 0 : M.records.find((J) => J.group.id === ne.value)) == null ? void 0 : g.published;
      }
    ), He = ye(() => a({ steps: o ? K.value : it.value || [] })), gs = ye(
      () => e.fields.custom.filter(([M]) => Object.hasOwn(H.value.custom || {}, M))
    ), At = /* @__PURE__ */ ae(null), ms = /* @__PURE__ */ ae(0), Le = /* @__PURE__ */ ae(0), Ee = /* @__PURE__ */ ae(0), Ot = ye(
      () => Le.value > Ee.value ? Ee.value * Ee.value / Le.value : 0
    ), vs = ye(
      () => Le.value > Ee.value ? ms.value / (Le.value - Ee.value) * (Ee.value - Ot.value) : 0
    ), Be = /* @__PURE__ */ ae(null), tn = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(0), u = /* @__PURE__ */ ae(0), h = ye(
      () => c.value > u.value ? u.value * u.value / c.value : 0
    ), _ = ye(
      () => c.value > u.value ? tn.value / (c.value - u.value) * (u.value - h.value) : 0
    ), y = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ ae(0), T = /* @__PURE__ */ ae(0), C = /* @__PURE__ */ ae(0), S = ye(
      () => T.value > C.value ? C.value * C.value / T.value : 0
    ), w = ye(
      () => T.value > C.value ? v.value / (T.value - C.value) * (C.value - S.value) : 0
    ), R = /* @__PURE__ */ ae(null), N = /* @__PURE__ */ ae(0), O = /* @__PURE__ */ ae(0), k = /* @__PURE__ */ ae(0), $ = ye(
      () => O.value > k.value ? k.value * k.value / O.value : 0
    ), oe = ye(
      () => O.value > k.value ? N.value / (O.value - k.value) * (k.value - $.value) : 0
    );
    function te() {
      ms.value = At.value.scrollTop, Le.value = At.value.scrollHeight, Ee.value = At.value.clientHeight;
    }
    function pe() {
      tn.value = Be.value.scrollTop, c.value = Be.value.scrollHeight, u.value = Be.value.clientHeight;
    }
    function ve(M, g) {
      g ? y.set(M, g) : y.delete(M);
    }
    function je() {
      const M = y.get(ne.value);
      M && (v.value = M.scrollTop, T.value = M.scrollHeight, C.value = M.clientHeight);
    }
    function Ce() {
      N.value = R.value.scrollTop, O.value = R.value.scrollHeight, k.value = R.value.clientHeight;
    }
    Dr(() => {
      At.value && te(), Be.value && pe(), je(), R.value && Ce();
    });
    function Ct() {
      const M = { id: crypto.randomUUID(), name: "新路线" };
      A.value.groups.push(M), ne.value = M.id, rn(M.id);
    }
    function ys(M) {
      var g;
      ne.value = M.id, se.value = ((g = A.value.steps.find((J) => J.groupId === M.id)) == null ? void 0 : g.id) ?? null;
    }
    function xe() {
      A.value.groups.length || A.value.groups.push({ id: crypto.randomUUID(), name: "默认线路" });
      const M = A.value.groups[0];
      ne.value = M.id;
      const g = A.value.steps.find((J) => J.groupId === M.id);
      g ? se.value = g.id : o && rn(M.id);
    }
    function Ze(M) {
      A.value.groups.splice(A.value.groups.indexOf(M), 1), A.value.steps = A.value.steps.filter((g) => g.groupId !== M.id), se.value = null, ne.value === M.id && (ne.value = A.value.groups.length ? A.value.groups[0].id : null);
    }
    const bt = Va(
      s,
      e.fields,
      (M) => {
        var g;
        j.value = M, (g = l.onStepChange) == null || g.call(l, ie.value.steps[M], M);
      },
      (M) => L.value = M,
      r
    );
    let rt = !1;
    Un(() => {
      rt = !0, Gt(), bt.stop();
    });
    async function bs(M) {
      var g;
      Z.value = !0, z.value = Y.value = "";
      try {
        return await M();
      } catch (J) {
        throw z.value = J.message, (g = l.onError) == null || g.call(l, J), J;
      } finally {
        Z.value = !1;
      }
    }
    function ws(M) {
      M().catch(() => {
      });
    }
    Ps(
      () => b.roamingEditorOpen,
      (M) => {
        var g;
        M || Gt(), (g = l.onEditorChange) == null || g.call(l, M);
      }
    );
    function sn() {
      return bs(async () => {
        const M = await p();
        rt || (D.value = M, A.value = structuredClone(M.draft), xe());
      });
    }
    const nn = sn().then(() => {
      var M;
      rt || (M = l.onReady) == null || M.call(l);
    });
    nn.catch(() => {
    });
    function rn(M) {
      const g = crypto.randomUUID();
      A.value.steps.push({
        id: g,
        groupId: M,
        name: "新点位",
        transitionMs: r.transitionMs ?? 2e3,
        stayMs: r.stayMs ?? 5e3
      }), se.value = g;
    }
    function tl(M) {
      A.value.steps.splice(A.value.steps.indexOf(M), 1), se.value === M.id && (se.value = null);
    }
    function sl(M) {
      const g = M.currentTarget.closest(".station-row").querySelector(".station-name");
      g.focus(), g.select();
    }
    function nl(M) {
      ws(
        () => bs(async () => {
          const g = await e.fields.capture();
          Object.assign(M, g);
        })
      );
    }
    let ln, Fe, lt, Qn, qn;
    function il(M, g) {
      g.preventDefault(), q.value = M.id, ln = g.pointerId, lt = g.currentTarget.closest(".station-row");
      const J = lt.getBoundingClientRect();
      Qn = g.clientX - J.left, qn = g.clientY - J.top, Fe = lt.cloneNode(!0), Fe.querySelector(".station-name").value = lt.querySelector(".station-name").value, Fe.classList.add("station-drag-preview"), Fe.setAttribute("aria-hidden", "true"), Object.assign(Fe.style, {
        left: `${J.left}px`,
        top: `${J.top}px`,
        width: `${J.width}px`,
        height: `${J.height}px`
      }), document.body.appendChild(Fe), lt.classList.add("dragging"), window.addEventListener("pointermove", on), window.addEventListener("pointerup", ei), window.addEventListener("pointercancel", Gt);
    }
    function on(M) {
      if (M.pointerId !== ln) return;
      M.preventDefault(), Fe.style.left = `${M.clientX - Qn}px`, Fe.style.top = `${M.clientY - qn}px`;
      const g = document.elementFromPoint(M.clientX, M.clientY), J = g && g.closest(".station-row");
      me.value = J && J.dataset.pointId !== q.value ? J.dataset.pointId : null, J && (Ie.value = M.clientY > J.getBoundingClientRect().top + J.getBoundingClientRect().height / 2);
    }
    function ei(M) {
      if (M.pointerId === ln) {
        if (on(M), me.value) {
          const g = A.value.steps, J = g.findIndex((wt) => wt.id === q.value), [F] = g.splice(J, 1), G = g.findIndex((wt) => wt.id === me.value);
          g.splice(G + Number(Ie.value), 0, F);
        }
        Gt();
      }
    }
    function Gt() {
      window.removeEventListener("pointermove", on), window.removeEventListener("pointerup", ei), window.removeEventListener("pointercancel", Gt), Fe == null || Fe.remove(), lt == null || lt.classList.remove("dragging"), Fe = null, lt = null, q.value = null, me.value = null;
    }
    function ti(M, g, J) {
      M[g] = J.target.value === "" ? null : Number(J.target.value);
    }
    async function rl() {
      await bs(async () => {
        var g;
        A.value.steps = A.value.groups.flatMap(
          (J) => A.value.steps.filter((F) => F.groupId === J.id)
        ), D.value = await x(A.value, D.value), (g = l.onSave) == null || g.call(l, si());
        const M = a({ steps: K.value }) ? "已保存并发布" : "草稿已保存；步骤采集完整且时间有效后可发布";
        Y.value = f ? M : M + "（仅当前实例有效）";
      });
    }
    function si() {
      var M;
      return (((M = D.value) == null ? void 0 : M.records) || []).map(({ group: g, published: J }) => ({ ...g, published: !!J }));
    }
    async function ni(M) {
      if (D.value || await nn, b.roamingPlaying || rt) return;
      const g = D.value.records.find((G) => G.group.id === M), J = M === void 0 && o ? { ...Q.value, steps: K.value } : { ...g == null ? void 0 : g.group, steps: (g == null ? void 0 : g.published) || [] }, F = b.roamingEditorOpen;
      return bs(async () => {
        var wt, We, ai;
        if (!a(J)) throw new Error("路线未发布或点位采集不完整");
        ie.value = JSON.parse(JSON.stringify(J)), b.roamingPlaying = !0, b.roamingEditorOpen = !1;
        let G;
        try {
          const cl = bt.play(ie.value);
          (wt = l.onPlay) == null || wt.call(l, ie.value), G = await cl;
        } finally {
          b.roamingPlaying = !1, j.value = -1, L.value = 0, W.value = !1, F && !rt && (b.roamingEditorOpen = !0);
        }
        rt || (G ? (We = l.onComplete) == null || We.call(l) : (ai = l.onStop) == null || ai.call(l));
      });
    }
    function ii() {
      var M;
      b.roamingPlaying && !W.value && (W.value = !0, bt.pause(), (M = l.onPause) == null || M.call(l));
    }
    function ri() {
      var M;
      W.value && (W.value = !1, bt.resume(), (M = l.onResume) == null || M.call(l));
    }
    function ll() {
      W.value ? ri() : ii();
    }
    function li() {
      bt.stop();
    }
    function ol() {
      b.roamingPlaying || (b.roamingEditorOpen = !0);
    }
    function al() {
      b.roamingEditorOpen = !1;
    }
    return t({
      ready: nn,
      open: ol,
      close: al,
      capture: e.fields.capture,
      play: ni,
      pause: ii,
      resume: ri,
      stop: li,
      reload: sn,
      getRoutes: si,
      setStyle: P
    }), (M, g) => {
      var J;
      return V(), X(be, null, [
        (V(), zs(pn, {
          to: E("entry")
        }, [
          ((J = Pe(i).entry) == null ? void 0 : J.visible) !== !1 && !b.roamingPlaying ? (V(), X("button", {
            key: 0,
            class: "roaming-entry",
            style: Oe(m.entry),
            type: "button",
            "aria-label": "漫游配置",
            "aria-expanded": b.roamingEditorOpen,
            onClick: g[0] || (g[0] = (F) => b.roamingEditorOpen = !b.roamingEditorOpen)
          }, [
            I("img", {
              src: Pe(Ya),
              alt: ""
            }, null, 8, tc)
          ], 12, ec)) : he("", !0)
        ], 8, ["to"])),
        (V(), zs(pn, {
          to: E("player")
        }, [
          b.roamingPlaying ? (V(), X("div", {
            key: 0,
            class: "roaming-playback",
            style: Oe(m.player)
          }, [
            j.value >= 0 ? (V(), X("div", sc, [
              I("div", nc, [
                I("strong", null, ce(ie.value.name), 1),
                I("span", null, ce(j.value + 1) + " / " + ce(ie.value.steps.length), 1)
              ]),
              g[12] || (g[12] = I("div", {
                class: "roaming-playback-header-line",
                "aria-hidden": "true"
              }, null, -1)),
              I("div", ic, ce(W.value ? "已暂停" : "正在播放") + "：" + ce(ie.value.steps[j.value].name), 1),
              I("div", {
                class: "roaming-playback-track",
                role: "progressbar",
                "aria-valuenow": L.value,
                "aria-valuemin": "0",
                "aria-valuemax": yt.value,
                "aria-label": "路线播放进度"
              }, [
                I("span", {
                  class: "roaming-playback-fill",
                  style: Oe({ transform: `scaleX(${L.value / yt.value})` })
                }, null, 4),
                (V(!0), X(be, null, St(ie.value.steps, (F, G) => (V(), X("span", {
                  key: F.id,
                  class: Ft(["roaming-playback-node", {
                    reached: G < j.value || G === j.value && L.value >= ze.value[G],
                    current: G === j.value
                  }]),
                  style: Oe({ left: `${ze.value[G] / yt.value * 100}%` }),
                  title: F.name
                }, null, 14, lc))), 128))
              ], 8, rc)
            ])) : he("", !0),
            I("div", oc, [
              I("button", {
                class: "primary",
                type: "button",
                onClick: ll
              }, ce(W.value ? "继续播放" : "暂停播放"), 1),
              I("button", {
                type: "button",
                onClick: li
              }, "停止播放")
            ])
          ], 4)) : he("", !0)
        ], 8, ["to"])),
        (V(), zs(pn, {
          to: E("editor")
        }, [
          b.roamingEditorOpen ? (V(), X("section", {
            key: 0,
            style: Oe(m.editor),
            class: "roaming-capture"
          }, [
            I("header", ac, [
              ke(Ua, { title: "漫游配置" }),
              I("button", {
                type: "button",
                "aria-label": "关闭漫游配置",
                onClick: g[1] || (g[1] = (F) => b.roamingEditorOpen = !1)
              }, "×")
            ]),
            I("div", cc, [
              I("div", {
                ref_key: "scrollArea",
                ref: At,
                class: "roaming-body",
                onScroll: te
              }, [
                I("div", uc, [
                  I("aside", {
                    class: "route-list",
                    style: Oe(o ? {} : { gridColumn: "1 / -1" })
                  }, [
                    I("div", fc, [
                      I("div", dc, [
                        I("img", {
                          src: Pe(Ts),
                          alt: ""
                        }, null, 8, pc),
                        g[13] || (g[13] = $e("路线列表", -1))
                      ]),
                      I("span", null, "共 " + ce(A.value.groups.length) + " 条", 1)
                    ]),
                    I("div", hc, [
                      I("div", {
                        ref_key: "routeListArea",
                        ref: Be,
                        class: "route-list-items",
                        onScroll: pe
                      }, [
                        (V(!0), X(be, null, St(A.value.groups, (F) => (V(), X("div", {
                          key: F.id,
                          class: "route-entry"
                        }, [
                          I("button", {
                            class: Ft(["route-item", { selected: ne.value === F.id }]),
                            title: F.name,
                            onClick: (G) => ys(F)
                          }, [
                            I("strong", null, ce(F.name), 1),
                            I("small", null, ce(A.value.steps.filter((G) => G.groupId === F.id).length) + " 个站点", 1)
                          ], 10, gc),
                          o ? (V(), X("button", {
                            key: 0,
                            disabled: Z.value,
                            class: "route-delete",
                            type: "button",
                            "aria-label": `删除路线${F.name}`,
                            onClick: (G) => Ze(F)
                          }, [
                            ke(Pe(Bi))
                          ], 8, mc)) : he("", !0)
                        ]))), 128))
                      ], 544),
                      at(I("div", vc, [
                        I("span", {
                          style: Oe({
                            height: `${h.value}px`,
                            transform: `translateY(${_.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [kt, c.value > u.value]
                      ])
                    ])
                  ], 4),
                  o ? (V(), X("div", yc, [
                    I("section", bc, [
                      I("div", wc, [
                        I("h3", null, [
                          I("img", {
                            src: Pe(Ts),
                            alt: ""
                          }, null, 8, Mc),
                          g[14] || (g[14] = $e("漫游路线", -1))
                        ]),
                        o ? (V(), X("button", {
                          key: 0,
                          class: "primary",
                          disabled: Z.value || !D.value,
                          onClick: Ct
                        }, " ＋ 新增路线 ", 8, Ic)) : he("", !0)
                      ]),
                      I("fieldset", {
                        disabled: Z.value || !o || !D.value
                      }, [
                        (V(!0), X(be, null, St(A.value.groups, (F) => at((V(), X("div", {
                          key: F.id
                        }, [
                          I("label", null, [
                            g[15] || (g[15] = $e("路线名称", -1)),
                            at(I("input", {
                              "onUpdate:modelValue": (G) => F.name = G
                            }, null, 8, Ac), [
                              [Zi, F.name]
                            ])
                          ])
                        ])), [
                          [kt, ne.value === F.id]
                        ])), 128))
                      ], 8, _c)
                    ]),
                    I("fieldset", {
                      disabled: Z.value || !o || !D.value
                    }, [
                      I("div", xc, [
                        (V(!0), X(be, null, St(A.value.groups, (F) => at((V(), X("div", {
                          class: "route-main",
                          key: F.id
                        }, [
                          I("section", Sc, [
                            I("div", Tc, [
                              I("div", Dc, [
                                I("img", {
                                  src: Pe(Ts),
                                  alt: ""
                                }, null, 8, Nc),
                                g[16] || (g[16] = $e("点位列表", -1))
                              ]),
                              I("button", {
                                class: "primary",
                                onClick: (G) => rn(F.id)
                              }, "＋ 新增站点", 8, Pc)
                            ]),
                            g[17] || (g[17] = I("div", { class: "station-head" }, [
                              I("span", null, "序号"),
                              I("span", null, "点位名称"),
                              I("span", null, "操作")
                            ], -1)),
                            I("div", zc, [
                              I("div", {
                                ref_for: !0,
                                ref: (G) => ve(F.id, G),
                                class: "station-list",
                                onScroll: je
                              }, [
                                (V(!0), X(be, null, St(A.value.steps.filter((G) => G.groupId === F.id), (G, wt) => (V(), X("div", {
                                  key: G.id,
                                  class: Ft(["station-row", {
                                    selected: se.value === G.id,
                                    "drop-before": me.value === G.id && !Ie.value,
                                    "drop-after": me.value === G.id && Ie.value
                                  }]),
                                  "data-point-id": G.id,
                                  onClick: (We) => se.value = G.id
                                }, [
                                  I("img", {
                                    class: "station-dot",
                                    src: Pe(Qa),
                                    alt: ""
                                  }, null, 8, jc),
                                  I("button", {
                                    class: "drag-handle",
                                    type: "button",
                                    "aria-label": `拖拽排序：${G.name}`,
                                    onPointerdown: (We) => il(G, We),
                                    onClick: g[2] || (g[2] = Fi(() => {
                                    }, ["stop"]))
                                  }, " ⠿ ", 40, Oc),
                                  I("span", Rc, ce(wt + 1), 1),
                                  I("div", kc, [
                                    at(I("input", {
                                      "onUpdate:modelValue": (We) => G.name = We,
                                      class: "station-name",
                                      "aria-label": "点位名称",
                                      onFocus: (We) => se.value = G.id
                                    }, null, 40, Hc), [
                                      [Zi, G.name]
                                    ]),
                                    at((V(), X("span", Lc, [
                                      I("span", null, ce(G.name), 1)
                                    ])), [
                                      [Pe(qa), ne.value]
                                    ])
                                  ]),
                                  I("div", {
                                    class: "station-actions",
                                    onClick: g[4] || (g[4] = Fi(() => {
                                    }, ["stop"]))
                                  }, [
                                    I("button", {
                                      type: "button",
                                      "aria-label": `编辑${G.name}`,
                                      onClick: g[3] || (g[3] = (We) => sl(We))
                                    }, [
                                      ke(Pe($a))
                                    ], 8, Zc),
                                    I("button", {
                                      type: "button",
                                      "aria-label": `删除${G.name}`,
                                      onClick: (We) => tl(G)
                                    }, [
                                      ke(Pe(Bi))
                                    ], 8, Fc)
                                  ])
                                ], 10, Ec))), 128))
                              ], 544),
                              at(I("div", Vc, [
                                I("span", {
                                  style: Oe({
                                    height: `${S.value}px`,
                                    transform: `translateY(${w.value}px)`
                                  })
                                }, null, 4)
                              ], 512), [
                                [kt, ne.value === F.id && T.value > C.value]
                              ])
                            ])
                          ])
                        ])), [
                          [kt, ne.value === F.id]
                        ])), 128))
                      ])
                    ], 8, Cc)
                  ])) : he("", !0)
                ]),
                o ? (V(), X("fieldset", {
                  key: 0,
                  disabled: Z.value || !D.value
                }, [
                  H.value ? (V(), X("section", Bc, [
                    I("div", Wc, [
                      I("div", Gc, [
                        I("img", {
                          src: Pe(Ts),
                          alt: ""
                        }, null, 8, Uc),
                        g[18] || (g[18] = $e("点位详情", -1))
                      ]),
                      I("span", null, ce(H.value.name), 1)
                    ]),
                    Pe(d)(H.value) ? (V(), X("div", Yc, [
                      e.fields.theme ? (V(), X("div", Xc, [
                        g[19] || (g[19] = I("span", null, "主题", -1)),
                        I("strong", null, [
                          $e(ce(H.value.theme.name), 1),
                          H.value.theme.subTheme ? (V(), X(be, { key: 0 }, [
                            $e(" · " + ce(H.value.theme.subTheme.name), 1)
                          ], 64)) : he("", !0)
                        ])
                      ])) : he("", !0),
                      e.fields.level ? (V(), X("div", Kc, [
                        g[20] || (g[20] = I("span", null, "层级", -1)),
                        I("strong", null, ce(H.value.level.type) + " · " + ce(H.value.level.name), 1)
                      ])) : he("", !0),
                      e.fields.popups ? (V(), X("div", $c, [
                        g[21] || (g[21] = I("span", null, "弹窗", -1)),
                        H.value.popups.length ? he("", !0) : (V(), X("strong", Qc, "未打开")),
                        (V(!0), X(be, null, St(H.value.popups, (F, G) => (V(), X("div", {
                          key: G,
                          class: "popup-snapshot"
                        }, [
                          I("strong", null, ce(F.type) + " · " + ce(JSON.stringify(F.params)), 1)
                        ]))), 128))
                      ])) : he("", !0),
                      e.fields.camera ? (V(), X("div", qc, [
                        g[22] || (g[22] = I("span", null, "相机位置", -1)),
                        I("strong", null, ce(H.value.camera.position.join(", ")), 1)
                      ])) : he("", !0),
                      e.fields.camera ? (V(), X("div", eu, [
                        g[23] || (g[23] = I("span", null, "观察目标", -1)),
                        I("strong", null, ce(H.value.camera.target.join(", ")), 1)
                      ])) : he("", !0),
                      (V(!0), X(be, null, St(gs.value, ([F, G]) => (V(), X("div", {
                        key: F,
                        class: "point-snapshot__item point-snapshot__item--wide"
                      }, [
                        I("span", null, ce(G.name || F), 1),
                        I("strong", null, ce(JSON.stringify(H.value.custom[F])), 1)
                      ]))), 128))
                    ])) : he("", !0),
                    I("div", tu, [
                      I("label", null, [
                        g[24] || (g[24] = $e("过渡时间（ms）", -1)),
                        I("input", {
                          type: "number",
                          min: "0",
                          value: H.value.transitionMs,
                          onInput: g[5] || (g[5] = (F) => ti(H.value, "transitionMs", F))
                        }, null, 40, su)
                      ]),
                      I("label", null, [
                        g[25] || (g[25] = $e("停留时间（ms）", -1)),
                        I("input", {
                          type: "number",
                          min: "0",
                          value: H.value.stayMs,
                          onInput: g[6] || (g[6] = (F) => ti(H.value, "stayMs", F))
                        }, null, 40, nu)
                      ])
                    ]),
                    I("button", {
                      class: "capture-action primary",
                      onClick: g[7] || (g[7] = (F) => nl(H.value))
                    }, ce(Pe(d)(H.value) ? "重新采集当前状态" : "采集当前状态"), 1)
                  ])) : he("", !0)
                ], 8, Jc)) : he("", !0),
                I("div", iu, [
                  D.value ? he("", !0) : (V(), X("button", {
                    key: 0,
                    disabled: Z.value,
                    onClick: g[8] || (g[8] = (F) => ws(sn))
                  }, "重新加载", 8, ru)),
                  j.value >= 0 ? (V(), X("p", lu, "正在播放第 " + ce(j.value + 1) + " 步", 1)) : he("", !0),
                  z.value ? (V(), X("p", ou, ce(z.value), 1)) : he("", !0),
                  Y.value ? (V(), X("p", au, ce(Y.value), 1)) : he("", !0),
                  o && e.options.debug !== !1 ? (V(), X("details", {
                    key: 4,
                    onToggle: Ce
                  }, [
                    g[26] || (g[26] = I("summary", null, "采集结果", -1)),
                    I("div", cu, [
                      I("textarea", {
                        ref_key: "resultArea",
                        ref: R,
                        readonly: "",
                        value: ee.value,
                        "aria-label": "采集结果",
                        onScroll: Ce,
                        onPointerup: Ce
                      }, null, 40, uu),
                      at(I("div", fu, [
                        I("span", {
                          style: Oe({
                            height: `${$.value}px`,
                            transform: `translateY(${oe.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [kt, O.value > k.value]
                      ])
                    ])
                  ], 32)) : he("", !0)
                ])
              ], 544),
              at(I("div", du, [
                I("span", {
                  style: Oe({ height: `${Ot.value}px`, transform: `translateY(${vs.value}px)` })
                }, null, 4)
              ], 512), [
                [kt, Le.value > Ee.value]
              ])
            ]),
            I("footer", pu, [
              I("button", {
                onClick: g[9] || (g[9] = (F) => b.roamingEditorOpen = !1)
              }, "取消"),
              o ? (V(), X("button", {
                key: 0,
                disabled: Z.value || !D.value,
                class: "primary",
                onClick: g[10] || (g[10] = (F) => ws(rl))
              }, " 保存配置", 8, hu)) : he("", !0),
              I("button", {
                disabled: Z.value || !D.value || !He.value,
                onClick: g[11] || (g[11] = (F) => ws(() => ni(o ? void 0 : ne.value)))
              }, " 播放路线 ", 8, gu)
            ])
          ], 4)) : he("", !0)
        ], 8, ["to"]))
      ], 64);
    };
  }
}, vu = /* @__PURE__ */ el(mu, [["__scopeId", "data-v-63ffdac0"]]);
class yu {
  constructor(t) {
    const s = Ra(t.app, t.capture), n = za(vu, { options: t, fields: s }), i = n.mount(document.createElement("div"));
    for (const r of [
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
      Object.defineProperty(this, r, { value: Reflect.get(i, r) });
    this.destroy = () => n.unmount();
  }
}
export {
  yu as Roaming
};
