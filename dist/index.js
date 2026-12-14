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
}, Bi = () => !1, Js = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bs = (e) => e.startsWith("onUpdate:"), Ie = Object.assign, jn = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, cl = Object.prototype.hasOwnProperty, le = (e, t) => cl.call(e, t), B = Array.isArray, _t = (e) => ds(e) === "[object Map]", js = (e) => ds(e) === "[object Set]", ai = (e) => ds(e) === "[object Date]", U = (e) => typeof e == "function", ge = (e) => typeof e == "string", nt = (e) => typeof e == "symbol", ue = (e) => e !== null && typeof e == "object", Wi = (e) => (ue(e) || U(e)) && U(e.then) && U(e.catch), Gi = Object.prototype.toString, ds = (e) => Gi.call(e), ul = (e) => ds(e).slice(8, -1), Ui = (e) => ds(e) === "[object Object]", On = (e) => ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, qt = /* @__PURE__ */ En(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ws = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, fl = /-\w/g, Ge = Ws(
  (e) => e.replace(fl, (t) => t.slice(1).toUpperCase())
), dl = /\B([A-Z])/g, jt = Ws(
  (e) => e.replace(dl, "-$1").toLowerCase()
), Yi = Ws((e) => e.charAt(0).toUpperCase() + e.slice(1)), an = Ws(
  (e) => e ? `on${Yi(e)}` : ""
), tt = (e, t) => !Object.is(e, t), Ds = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Xi = (e, t, s, n = !1) => {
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
let ci;
const Gs = () => ci || (ci = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Oe(e) {
  if (B(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = ge(n) ? ml(n) : Oe(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (ge(e) || ue(e))
    return e;
}
const pl = /;(?![^(]*\))/g, hl = /:([^]+)/, gl = /\/\*[^]*?\*\//g;
function ml(e) {
  const t = {};
  return e.replace(gl, "").split(pl).forEach((s) => {
    if (s) {
      const n = s.split(hl);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Vt(e) {
  let t = "";
  if (ge(e))
    t = e;
  else if (B(e))
    for (let s = 0; s < e.length; s++) {
      const n = Vt(e[s]);
      n && (t += n + " ");
    }
  else if (ue(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const vl = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", bl = /* @__PURE__ */ En(vl);
function $i(e) {
  return !!e || e === "";
}
function yl(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++)
    s = Us(e[n], t[n]);
  return s;
}
function ui(e, t) {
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
  let s = ai(e), n = ai(t);
  if (s || n)
    return s && n ? e.getTime() === t.getTime() : !1;
  if (s = nt(e), n = nt(t), s || n)
    return e === t;
  if (s = B(e), n = B(t), s || n)
    return s && n ? yl(e, t) : !1;
  if (s = ue(e), n = ue(t), s || n) {
    if (!s || !n)
      return !1;
    if (s = _t(e), n = _t(t), s || n || (s = js(e), n = js(t), s || n))
      return s && n ? ui(e, t) : !1;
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
const Ki = (e) => !!(e && e.__v_isRef === !0), ce = (e) => ge(e) ? e : e == null ? "" : B(e) || ue(e) && (e.toString === Gi || !U(e.toString)) ? Ki(e) ? ce(e.value) : JSON.stringify(e, Qi, 2) : String(e), Qi = (e, t) => Ki(t) ? Qi(e, t.value) : _t(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, i], r) => (s[cn(n, r) + " =>"] = i, s),
    {}
  )
} : js(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => cn(s))
} : nt(t) ? cn(t) : ue(t) && !B(t) && !Ui(t) ? String(t) : t, cn = (e, t = "") => {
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
let Me;
class wl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Me && (Me.active ? (this.parent = Me, this.index = (Me.scopes || (Me.scopes = [])).push(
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
      const s = Me;
      try {
        return Me = this, t();
      } finally {
        Me = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Me, Me = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Me === this)
        Me = this.prevScope;
      else {
        let t = Me;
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
function Ml() {
  return Me;
}
let de;
const un = /* @__PURE__ */ new WeakSet();
class qi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Me && (Me.active ? Me.effects.push(this) : this.flags &= -2);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || tr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, fi(this), sr(this);
    const t = de, s = Ue;
    de = this, Ue = !0;
    try {
      return this.fn();
    } finally {
      nr(this), de = t, Ue = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ln(t);
      this.deps = this.depsTail = void 0, fi(this), this.onStop && this.onStop(), this.flags &= -2;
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
let er = 0, es, ts;
function tr(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ts, ts = e;
    return;
  }
  e.next = es, es = e;
}
function kn() {
  er++;
}
function Hn() {
  if (--er > 0)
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
function sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function nr(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), Ln(n), Il(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function Mn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ir(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ir(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rs) || (e.globalVersion = rs, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Mn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = de, n = Ue;
  de = e, Ue = !0;
  try {
    sr(e);
    const i = e.fn(e._value);
    (t.version === 0 || tt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    de = s, Ue = n, nr(e), e.flags &= -3;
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
function Il(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let Ue = !0;
const rr = [];
function pt() {
  rr.push(Ue), Ue = !1;
}
function ht() {
  const e = rr.pop();
  Ue = e === void 0 ? !0 : e;
}
function fi(e) {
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
class _l {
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
      s = this.activeLink = new _l(de, this), de.deps ? (s.prevDep = de.depsTail, de.depsTail.nextDep = s, de.depsTail = s) : de.deps = de.depsTail = s, lr(s);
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
function lr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        lr(n);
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
function Ae(e, t, s) {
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
      const u = Number(n);
      l.forEach((p, I) => {
        (I === "length" || I === ls || !nt(I) && I >= u) && o(p);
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
  return t === e ? t : (Ae(t, "iterate", ls), /* @__PURE__ */ Je(e) ? t : t.map(Ye));
}
function Ys(e) {
  return Ae(e = /* @__PURE__ */ re(e), "iterate", ls), e;
}
function qe(e, t) {
  return /* @__PURE__ */ gt(e) ? Bt(/* @__PURE__ */ zt(e) ? Ye(t) : t) : Ye(t);
}
const Al = {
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
    return di(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return di(this, "reduceRight", e, t);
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
const Cl = Array.prototype;
function ot(e, t, s, n, i, r) {
  const l = Ys(e), o = l !== e && !/* @__PURE__ */ Je(e), a = l[t];
  if (a !== Cl[t]) {
    const p = a.apply(e, r);
    return o ? Ye(p) : p;
  }
  let d = s;
  l !== e && (o ? d = function(p, I) {
    return s.call(this, qe(e, p), I, e);
  } : s.length > 2 && (d = function(p, I) {
    return s.call(this, p, I, e);
  }));
  const u = a.call(l, d, n);
  return o && i ? i(u) : u;
}
function di(e, t, s, n) {
  const i = Ys(e), r = i !== e && !/* @__PURE__ */ Je(e);
  let l = s, o = !1;
  i !== e && (r ? (o = n.length === 0, l = function(d, u, p) {
    return o && (o = !1, d = qe(e, d)), s.call(this, d, qe(e, u), p, e);
  }) : s.length > 3 && (l = function(d, u, p) {
    return s.call(this, d, u, p, e);
  }));
  const a = i[t](l, ...n);
  return o ? qe(e, a) : a;
}
function dn(e, t, s) {
  const n = /* @__PURE__ */ re(e);
  Ae(n, "iterate", ls);
  const i = n[t](...s);
  return (i === -1 || i === !1) && /* @__PURE__ */ Jn(s[0]) ? (s[0] = /* @__PURE__ */ re(s[0]), n[t](...s)) : i;
}
function Ut(e, t, s = []) {
  pt(), kn();
  const n = (/* @__PURE__ */ re(e))[t].apply(e, s);
  return Hn(), ht(), n;
}
const xl = /* @__PURE__ */ En("__proto__,__v_isRef,__isVue"), or = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nt)
);
function Sl(e) {
  nt(e) || (e = String(e));
  const t = /* @__PURE__ */ re(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class ar {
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
      return n === (i ? r ? kl : dr : r ? fr : ur).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = B(t);
    if (!i) {
      let a;
      if (l && (a = Al[s]))
        return a;
      if (s === "hasOwnProperty")
        return Sl;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ce(t) ? t : n
    );
    if ((nt(s) ? or.has(s) : xl(s)) || (i || Ae(t, "get", s), r))
      return o;
    if (/* @__PURE__ */ Ce(o)) {
      const a = l && On(s) ? o : o.value;
      return i && ue(a) ? /* @__PURE__ */ Cn(a) : a;
    }
    return ue(o) ? i ? /* @__PURE__ */ Cn(o) : /* @__PURE__ */ os(o) : o;
  }
}
class cr extends ar {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    const l = B(t) && On(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ gt(r);
      if (!/* @__PURE__ */ Je(n) && !/* @__PURE__ */ gt(n) && (r = /* @__PURE__ */ re(r), n = /* @__PURE__ */ re(n)), !l && /* @__PURE__ */ Ce(r) && !/* @__PURE__ */ Ce(n))
        return d || (r.value = n), !0;
    }
    const o = l ? Number(s) < t.length : le(t, s), a = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ Ce(t) ? t : i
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
    return (!nt(s) || !or.has(s)) && Ae(t, "has", s), n;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      B(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Tl extends ar {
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
const Dl = /* @__PURE__ */ new cr(), Nl = /* @__PURE__ */ new Tl(), Pl = /* @__PURE__ */ new cr(!0);
const An = (e) => e, Ms = (e) => Reflect.getPrototypeOf(e);
function zl(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = /* @__PURE__ */ re(i), l = _t(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = i[e](...n), u = s ? An : t ? Bt : Ye;
    return !t && Ae(
      r,
      "iterate",
      a ? _n : Pt
    ), Ie(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: p, done: I } = d.next();
          return I ? { value: p, done: I } : {
            value: o ? [u(p[0]), u(p[1])] : u(p),
            done: I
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
function El(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ re(r), o = /* @__PURE__ */ re(i);
      e || (tt(i, o) && Ae(l, "get", i), Ae(l, "get", o));
      const { has: a } = Ms(l), d = t ? An : e ? Bt : Ye;
      if (a.call(l, i))
        return d(r.get(i));
      if (a.call(l, o))
        return d(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ae(/* @__PURE__ */ re(i), "iterate", Pt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = /* @__PURE__ */ re(r), o = /* @__PURE__ */ re(i);
      return e || (tt(i, o) && Ae(l, "has", i), Ae(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = /* @__PURE__ */ re(o), d = t ? An : e ? Bt : Ye;
      return !e && Ae(a, "iterate", Pt), o.forEach((u, p) => i.call(r, d(u), d(p), l));
    }
  };
  return Ie(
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
        const u = a.call(l, i);
        return l.set(i, r), d ? tt(r, u) && ft(l, "set", i, r) : ft(l, "add", i, r), this;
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
    s[i] = zl(i, e, t);
  }), s;
}
function Vn(e, t) {
  const s = El(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    le(s, i) && i in n ? s : n,
    i,
    r
  );
}
const jl = {
  get: /* @__PURE__ */ Vn(!1, !1)
}, Ol = {
  get: /* @__PURE__ */ Vn(!1, !0)
}, Rl = {
  get: /* @__PURE__ */ Vn(!0, !1)
};
const ur = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), kl = /* @__PURE__ */ new WeakMap();
function Hl(e) {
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
  return /* @__PURE__ */ gt(e) ? e : Fn(
    e,
    !1,
    Dl,
    jl,
    ur
  );
}
// @__NO_SIDE_EFFECTS__
function Ll(e) {
  return Fn(
    e,
    !1,
    Pl,
    Ol,
    fr
  );
}
// @__NO_SIDE_EFFECTS__
function Cn(e) {
  return Fn(
    e,
    !0,
    Nl,
    Rl,
    dr
  );
}
function Fn(e, t, s, n, i) {
  if (!ue(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const l = Hl(ul(e));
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
function Zl(e) {
  return !le(e, "__v_skip") && Object.isExtensible(e) && Xi(e, "__v_skip", !0), e;
}
const Ye = (e) => ue(e) ? /* @__PURE__ */ os(e) : e, Bt = (e) => ue(e) ? /* @__PURE__ */ Cn(e) : e;
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ae(e) {
  return pr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Vl(e) {
  return pr(e, !0);
}
function pr(e, t) {
  return /* @__PURE__ */ Ce(e) ? e : new Fl(e, t);
}
class Fl {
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
function be(e) {
  return /* @__PURE__ */ Ce(e) ? e.value : e;
}
const Jl = {
  get: (e, t, s) => t === "__v_raw" ? e : be(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return /* @__PURE__ */ Ce(i) && !/* @__PURE__ */ Ce(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function hr(e) {
  return /* @__PURE__ */ zt(e) ? e : new Proxy(e, Jl);
}
class Bl {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Zn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rs - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    de !== this)
      return tr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ir(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Wl(e, t, s = !1) {
  let n, i;
  return U(e) ? n = e : (n = e.get, i = e.set), new Bl(n, i, s);
}
const _s = {}, Os = /* @__PURE__ */ new WeakMap();
let Dt;
function Gl(e, t = !1, s = Dt) {
  if (s) {
    let n = Os.get(s);
    n || Os.set(s, n = []), n.push(e);
  }
}
function Ul(e, t, s = fe) {
  const { immediate: n, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = s, d = (z) => i ? z : /* @__PURE__ */ Je(z) || i === !1 || i === 0 ? dt(z, 1) : dt(z);
  let u, p, I, m, P = !1, x = !1;
  if (/* @__PURE__ */ Ce(e) ? (p = () => e.value, P = /* @__PURE__ */ Je(e)) : /* @__PURE__ */ zt(e) ? (p = () => d(e), P = !0) : B(e) ? (x = !0, P = e.some((z) => /* @__PURE__ */ zt(z) || /* @__PURE__ */ Je(z)), p = () => e.map((z) => {
    if (/* @__PURE__ */ Ce(z))
      return z.value;
    if (/* @__PURE__ */ zt(z))
      return d(z);
    if (U(z))
      return a ? a(z, 2) : z();
  })) : U(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (I) {
      pt();
      try {
        I();
      } finally {
        ht();
      }
    }
    const z = Dt;
    Dt = u;
    try {
      return a ? a(e, 3, [m]) : e(m);
    } finally {
      Dt = z;
    }
  } : p = st, t && i) {
    const z = p, X = i === !0 ? 1 / 0 : i;
    p = () => dt(z(), X);
  }
  const Z = Ml(), T = () => {
    u.stop(), Z && Z.active && jn(Z.effects, u);
  };
  if (r && t) {
    const z = t;
    t = (...X) => {
      const E = z(...X);
      return T(), E;
    };
  }
  let N = x ? new Array(e.length).fill(_s) : _s;
  const H = (z) => {
    if (!(!(u.flags & 1) || !u.dirty && !z))
      if (t) {
        const X = u.run();
        if (z || i || P || (x ? X.some((E, L) => tt(E, N[L])) : tt(X, N))) {
          I && I();
          const E = Dt;
          Dt = u;
          try {
            const L = [
              X,
              // pass undefined as the old value when it's changed for the first time
              N === _s ? void 0 : x && N[0] === _s ? [] : N,
              m
            ];
            N = X, a ? a(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            Dt = E;
          }
        }
      } else
        u.run();
  };
  return o && o(H), u = new qi(p), u.scheduler = l ? () => l(H, !1) : H, m = (z) => Gl(z, !1, u), I = u.onStop = () => {
    const z = Os.get(u);
    if (z) {
      if (a)
        a(z, 4);
      else
        for (const X of z) X();
      Os.delete(u);
    }
  }, t ? n ? H(!0) : N = u.run() : l ? l(H.bind(null, !0), !0) : u.run(), T.pause = u.pause.bind(u), T.resume = u.resume.bind(u), T.stop = T, T;
}
function dt(e, t = 1 / 0, s) {
  if (t <= 0 || !ue(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ Ce(e))
    dt(e.value, t, s);
  else if (B(e))
    for (let n = 0; n < e.length; n++)
      dt(e[n], t, s);
  else if (js(e) || _t(e))
    e.forEach((n) => {
      dt(n, t, s);
    });
  else if (Ui(e)) {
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
    return i && Wi(i) && i.catch((r) => {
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
      const u = o.ec;
      if (u) {
        for (let p = 0; p < u.length; p++)
          if (u[p](e, a, d) === !1)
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
  Yl(e, s, i, n, l);
}
function Yl(e, t, s, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ne = [];
let Qe = -1;
const Ft = [];
let It = null, Ht = 0;
const gr = /* @__PURE__ */ Promise.resolve();
let Rs = null;
function Xl(e) {
  const t = Rs || gr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $l(e) {
  let t = Qe + 1, s = Ne.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = Ne[n], r = as(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Bn(e) {
  if (!(e.flags & 1)) {
    const t = as(e), s = Ne[Ne.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= as(s) ? Ne.push(e) : Ne.splice($l(t), 0, e), e.flags |= 1, mr();
  }
}
function mr() {
  Rs || (Rs = gr.then(br));
}
function Kl(e) {
  if (!B(e))
    It && e.id === -1 ? It.splice(Ht + 1, 0, e) : e.flags & 1 || (Ft.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Ft.push(e[t]);
  mr();
}
function pi(e, t, s = Qe + 1) {
  for (; s < Ne.length; s++) {
    const n = Ne[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      Ne.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function vr(e) {
  if (Ft.length) {
    const t = [...new Set(Ft)].sort(
      (s, n) => as(s) - as(n)
    );
    if (Ft.length = 0, It) {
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
function br(e) {
  try {
    for (Qe = 0; Qe < Ne.length; Qe++) {
      const t = Ne[Qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ps(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qe < Ne.length; Qe++) {
      const t = Ne[Qe];
      t && (t.flags &= -2);
    }
    Qe = -1, Ne.length = 0, vr(), Rs = null, (Ne.length || Ft.length) && br();
  }
}
let Fe = null, yr = null;
function ks(e) {
  const t = Fe;
  return Fe = e, yr = e && e.type.__scopeId || null, t;
}
function Ql(e, t = Fe, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && xi(-1);
    const r = ks(t), l = Et.length;
    let o;
    try {
      o = e(...i);
    } finally {
      for (let a = Et.length; a > l; a--) Br();
      ks(r), n._d && xi(1);
    }
    return o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function at(e, t) {
  if (Fe === null)
    return e;
  const s = en(Fe), n = e.dirs || (e.dirs = []);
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
function ql(e, t) {
  if (Pe) {
    let s = Pe.provides;
    const n = Pe.parent && Pe.parent.provides;
    n === s && (s = Pe.provides = Object.create(n)), s[e] = t;
  }
}
function Ns(e, t, s = !1) {
  const n = Qo();
  if (n || Jt) {
    let i = Jt ? Jt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && U(t) ? t.call(n && n.proxy) : t;
  }
}
const eo = /* @__PURE__ */ Symbol.for("v-scx"), to = () => Ns(eo);
function Ps(e, t, s) {
  return wr(e, t, s);
}
function wr(e, t, s = fe) {
  const { immediate: n, deep: i, flush: r, once: l } = s, o = Ie({}, s), a = t && n || !t && r !== "post";
  let d;
  if (fs) {
    if (r === "sync") {
      const m = to();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!a) {
      const m = () => {
      };
      return m.stop = st, m.resume = st, m.pause = st, m;
    }
  }
  const u = Pe;
  o.call = (m, P, x) => Xe(m, u, P, x);
  let p = !1;
  r === "post" ? o.scheduler = (m) => {
    De(m, u && u.suspense);
  } : r !== "sync" && (p = !0, o.scheduler = (m, P) => {
    P ? m() : Bn(m);
  }), o.augmentJob = (m) => {
    t && (m.flags |= 4), p && (m.flags |= 2, u && (m.id = u.uid, m.i = u));
  };
  const I = Ul(e, t, o);
  return fs && (d ? d.push(I) : a && I()), I;
}
function so(e, t, s) {
  const n = this.proxy, i = ge(e) ? e.includes(".") ? Mr(n, e) : () => n[e] : e.bind(n, n);
  let r;
  U(t) ? r = t : (r = t.handler, s = t);
  const l = hs(this), o = wr(i, r.bind(n), s);
  return l(), o;
}
function Mr(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < s.length && n; i++)
      n = n[s[i]];
    return n;
  };
}
const Mt = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ Symbol("_vte"), $s = (e) => e.__isTeleport, Nt = (e) => e && (e.disabled || e.disabled === ""), no = (e) => e && (e.defer || e.defer === ""), hi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, gi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, xn = (e, t) => {
  const s = e && e.to;
  return ge(s) ? t ? t(s) : null : s;
}, io = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, s, n, i, r, l, o, a, d) {
    const {
      mc: u,
      pc: p,
      pbc: I,
      o: { insert: m, querySelector: P, createText: x, createComment: Z, parentNode: T }
    } = d, N = Nt(t.props);
    let { dynamicChildren: H } = t;
    const z = (L, W, ee) => {
      L.shapeFlag & 16 && u(
        L.children,
        W,
        ee,
        i,
        r,
        l,
        o,
        a
      );
    }, X = (L = t) => {
      const W = Nt(L.props), ee = L.target = xn(L.props, P), se = Sn(ee, L, x, m);
      ee && (l !== "svg" && hi(ee) ? l = "svg" : l !== "mathml" && gi(ee) && (l = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ee), W || (z(L, ee, se), $t(L, !1)));
    }, E = (L) => {
      const W = () => {
        if (Mt.get(L) === W) {
          if (Mt.delete(L), Nt(L.props)) {
            const ee = T(L.el) || s;
            z(L, ee, L.anchor), $t(L, !0);
          }
          X(L);
        }
      };
      Mt.set(L, W), De(W, r);
    };
    if (e == null) {
      const L = t.el = x(""), W = t.anchor = x("");
      if (m(L, s, n), m(W, s, n), no(t.props) || r && r.pendingBranch) {
        E(t);
        return;
      }
      N && (z(t, s, W), $t(t, !0)), X();
    } else {
      t.el = e.el;
      const L = t.anchor = e.anchor, W = Mt.get(e);
      if (W) {
        W.flags |= 8, Mt.delete(e), E(t);
        return;
      }
      t.targetStart = e.targetStart;
      const ee = t.target = e.target, se = t.targetAnchor = e.targetAnchor, q = Nt(e.props), me = q ? s : ee, _e = q ? L : se;
      if (l === "svg" || hi(ee) ? l = "svg" : (l === "mathml" || gi(ee)) && (l = "mathml"), H ? (I(
        e.dynamicChildren,
        H,
        me,
        i,
        r,
        l,
        o
      ), $n(e, t, !0)) : a || p(
        e,
        t,
        me,
        _e,
        i,
        r,
        l,
        o,
        !1
      ), N)
        q ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : As(
          t,
          s,
          L,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ne = xn(t.props, P);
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
      $t(t, N);
    }
  },
  remove(e, t, s, { um: n, o: { remove: i } }, r) {
    const {
      shapeFlag: l,
      children: o,
      anchor: a,
      targetStart: d,
      targetAnchor: u,
      target: p,
      props: I
    } = e, m = Nt(I), P = r || !m, x = Mt.get(e);
    if (x && (x.flags |= 8, Mt.delete(e)), p && (i(d), i(u)), r && i(a), !x && (m || p) && l & 16)
      for (let Z = 0; Z < o.length; Z++) {
        const T = o[Z];
        n(
          T,
          t,
          s,
          P,
          !!T.dynamicChildren
        );
      }
  },
  move: As,
  hydrate: ro
};
function As(e, t, s, { o: { insert: n }, m: i }, r = 2) {
  r === 0 && n(e.targetAnchor, t, s);
  const { el: l, anchor: o, shapeFlag: a, children: d, props: u } = e, p = r === 2;
  if (p && n(l, t, s), !Mt.has(e) && (!p || Nt(u)) && a & 16)
    for (let I = 0; I < d.length; I++)
      i(
        d[I],
        t,
        s,
        2
      );
  p && n(o, t, s);
}
function ro(e, t, s, n, i, r, {
  o: { nextSibling: l, parentNode: o, querySelector: a, insert: d, createText: u }
}, p) {
  function I(Z, T) {
    let N = T;
    for (; N; ) {
      if (N && N.nodeType === 8) {
        if (N.data === "teleport start anchor")
          t.targetStart = N;
        else if (N.data === "teleport anchor") {
          t.targetAnchor = N, Z._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      N = l(N);
    }
  }
  function m(Z, T) {
    T.anchor = p(
      l(Z),
      T,
      o(Z),
      s,
      n,
      i,
      r
    );
  }
  const P = t.target = xn(
    t.props,
    a
  ), x = Nt(t.props);
  if (P) {
    const Z = P._lpa || P.firstChild;
    t.shapeFlag & 16 && (x ? (m(e, t), I(P, Z), t.targetAnchor || Sn(
      P,
      t,
      u,
      d,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      o(e) === P ? e : null
    )) : (t.anchor = l(e), I(P, Z), t.targetAnchor || Sn(P, t, u, d), p(
      Z && l(Z),
      t,
      P,
      s,
      n,
      i,
      r
    ))), $t(t, x);
  } else x && t.shapeFlag & 16 && (m(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const pn = io;
function $t(e, t) {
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
  return r[Ir] = l, e && (n(r, e, i), n(l, e, i)), l;
}
const hn = /* @__PURE__ */ Symbol("_leaveCb");
function lo(e) {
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
function _r(e) {
  if (!Gn(e))
    return $s(e.type) && e.children ? lo(e.children) : e;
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
      $s(s.type) && _r(s) || s,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Ar(e, t) {
  return U(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ie({ name: e.name }, t, { setup: e })
  ) : e;
}
function Cr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function mi(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const Hs = /* @__PURE__ */ new WeakMap();
function ss(e, t, s, n, i = !1) {
  if (B(e)) {
    e.forEach(
      (x, Z) => ss(
        x,
        t && (B(t) ? t[Z] : t),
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
  const r = n.shapeFlag & 4 ? en(n.component) : n.el, l = i ? null : r, { i: o, r: a } = e, d = t && t.r, u = o.refs === fe ? o.refs = {} : o.refs, p = o.setupState, I = /* @__PURE__ */ re(p), m = p === fe ? Bi : (x) => mi(u, x) ? !1 : le(I, x), P = (x, Z) => !(Z && mi(u, Z));
  if (d != null && d !== a) {
    if (vi(t), ge(d))
      u[d] = null, m(d) && (p[d] = null);
    else if (/* @__PURE__ */ Ce(d)) {
      const x = t;
      P(d, x.k) && (d.value = null), x.k && (u[x.k] = null);
    }
  }
  if (U(a))
    ps(a, o, 12, [l, u]);
  else {
    const x = ge(a), Z = /* @__PURE__ */ Ce(a);
    if (x || Z) {
      const T = () => {
        if (e.f) {
          const N = x ? m(a) ? p[a] : u[a] : P() || !e.k ? a.value : u[e.k];
          if (i)
            B(N) && jn(N, r);
          else if (B(N))
            N.includes(r) || N.push(r);
          else if (x)
            u[a] = [r], m(a) && (p[a] = u[a]);
          else {
            const H = [r];
            P(a, e.k) && (a.value = H), e.k && (u[e.k] = H);
          }
        } else x ? (u[a] = l, m(a) && (p[a] = l)) : Z && (P(a, e.k) && (a.value = l), e.k && (u[e.k] = l));
      };
      if (l) {
        const N = () => {
          T(), Hs.delete(e);
        };
        N.id = -1, Hs.set(e, N), De(N, s);
      } else
        vi(e), T();
    }
  }
}
function vi(e) {
  const t = Hs.get(e);
  t && (t.flags |= 8, Hs.delete(e));
}
Gs().requestIdleCallback;
Gs().cancelIdleCallback;
const ns = (e) => !!e.type.__asyncLoader, Gn = (e) => e.type.__isKeepAlive;
function oo(e, t) {
  xr(e, "a", t);
}
function ao(e, t) {
  xr(e, "da", t);
}
function xr(e, t, s = Pe) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = s;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (Ks(t, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      Gn(i.parent.vnode) && co(n, t, s, i), i = i.parent;
  }
}
function co(e, t, s, n) {
  const i = Ks(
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
function Ks(e, t, s = Pe, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      pt();
      const o = hs(s), a = Xe(t, s, e, l);
      return o(), ht(), a;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const vt = (e) => (t, s = Pe) => {
  (!fs || e === "sp") && Ks(e, (...n) => t(...n), s);
}, uo = vt("bm"), fo = vt("m"), po = vt(
  "bu"
), Sr = vt("u"), ho = vt(
  "bum"
), Un = vt("um"), go = vt(
  "sp"
), mo = vt("rtg"), vo = vt("rtc");
function bo(e, t = Pe) {
  Ks("ec", e, t);
}
const yo = /* @__PURE__ */ Symbol.for("v-ndc");
function St(e, t, s, n) {
  let i;
  const r = s, l = B(e);
  if (l || ge(e)) {
    const o = l && /* @__PURE__ */ zt(e);
    let a = !1, d = !1;
    o && (a = !/* @__PURE__ */ Je(e), d = /* @__PURE__ */ gt(e), e = Ys(e)), i = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      i[u] = t(
        a ? d ? Bt(Ye(e[u])) : Ye(e[u]) : e[u],
        u,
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
        const u = o[a];
        i[a] = t(e[u], u, a, r);
      }
    }
  else
    i = [];
  return i;
}
const Tn = (e) => e ? Yr(e) ? en(e) : Tn(e.parent) : null, is = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ie(/* @__PURE__ */ Object.create(null), {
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
    $options: (e) => Dr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Bn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Xl.bind(e.proxy)),
    $watch: (e) => so.bind(e)
  })
), gn = (e, t) => e !== fe && !e.__isScriptSetup && le(e, t), wo = {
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
    let u, p;
    if (d)
      return t === "$attrs" && Ae(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (u = o.__cssModules) && (u = u[t])
    )
      return u;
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
function Mo(e) {
  const t = Dr(e), s = e.proxy, n = e.ctx;
  Dn = !1, t.beforeCreate && yi(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: a,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: p,
    mounted: I,
    beforeUpdate: m,
    updated: P,
    activated: x,
    deactivated: Z,
    beforeDestroy: T,
    beforeUnmount: N,
    destroyed: H,
    unmounted: z,
    render: X,
    renderTracked: E,
    renderTriggered: L,
    errorCaptured: W,
    serverPrefetch: ee,
    // public API
    expose: se,
    inheritAttrs: q,
    // assets
    components: me,
    directives: _e,
    filters: ne
  } = t;
  if (d && Io(d, n, null), l)
    for (const Q in l) {
      const $ = l[Q];
      U($) && (n[Q] = $.bind(s));
    }
  if (i) {
    const Q = i.call(s, s);
    ue(Q) && (e.data = /* @__PURE__ */ os(Q));
  }
  if (Dn = !0, r)
    for (const Q in r) {
      const $ = r[Q], ze = U($) ? $.bind(s, s) : U($.get) ? $.get.bind(s, s) : st, bt = !U($) && U($.set) ? $.set.bind(s) : st, it = ye({
        get: ze,
        set: bt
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
      Tr(o[Q], n, s, Q);
  if (a) {
    const Q = U(a) ? a.call(s) : a;
    Reflect.ownKeys(Q).forEach(($) => {
      ql($, Q[$]);
    });
  }
  u && yi(u, e, "c");
  function k(Q, $) {
    B($) ? $.forEach((ze) => Q(ze.bind(s))) : $ && Q($.bind(s));
  }
  if (k(uo, p), k(fo, I), k(po, m), k(Sr, P), k(oo, x), k(ao, Z), k(bo, W), k(vo, E), k(mo, L), k(ho, N), k(Un, z), k(go, ee), B(se))
    if (se.length) {
      const Q = e.exposed || (e.exposed = {});
      se.forEach(($) => {
        Object.defineProperty(Q, $, {
          get: () => s[$],
          set: (ze) => s[$] = ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  X && e.render === st && (e.render = X), q != null && (e.inheritAttrs = q), me && (e.components = me), _e && (e.directives = _e), ee && Cr(e);
}
function Io(e, t, s = st) {
  B(e) && (e = Nn(e));
  for (const n in e) {
    const i = e[n];
    let r;
    ue(i) ? "default" in i ? r = Ns(
      i.from || n,
      i.default,
      !0
    ) : r = Ns(i.from || n) : r = Ns(i), /* @__PURE__ */ Ce(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[n] = r;
  }
}
function yi(e, t, s) {
  Xe(
    B(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Tr(e, t, s, n) {
  let i = n.includes(".") ? Mr(s, n) : () => s[n];
  if (ge(e)) {
    const r = t[e];
    U(r) && Ps(i, r);
  } else if (U(e))
    Ps(i, e.bind(s));
  else if (ue(e))
    if (B(e))
      e.forEach((r) => Tr(r, t, s, n));
    else {
      const r = U(e.handler) ? e.handler.bind(s) : t[e.handler];
      U(r) && Ps(i, r, e);
    }
}
function Dr(e) {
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
      const o = _o[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const _o = {
  data: wi,
  props: Mi,
  emits: Mi,
  // objects
  methods: Kt,
  computed: Kt,
  // lifecycle
  beforeCreate: Te,
  created: Te,
  beforeMount: Te,
  mounted: Te,
  beforeUpdate: Te,
  updated: Te,
  beforeDestroy: Te,
  beforeUnmount: Te,
  destroyed: Te,
  unmounted: Te,
  activated: Te,
  deactivated: Te,
  errorCaptured: Te,
  serverPrefetch: Te,
  // assets
  components: Kt,
  directives: Kt,
  // watch
  watch: Co,
  // provide / inject
  provide: wi,
  inject: Ao
};
function wi(e, t) {
  return t ? e ? function() {
    return Ie(
      U(e) ? e.call(this, this) : e,
      U(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ao(e, t) {
  return Kt(Nn(e), Nn(t));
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
function Te(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Kt(e, t) {
  return e ? Ie(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Mi(e, t) {
  return e ? B(e) && B(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ie(
    /* @__PURE__ */ Object.create(null),
    bi(e),
    bi(t ?? {})
  ) : t;
}
function Co(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = Ie(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = Te(e[n], t[n]);
  return s;
}
function Nr() {
  return {
    app: null,
    config: {
      isNativeTag: Bi,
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
let xo = 0;
function So(e, t) {
  return function(n, i = null) {
    U(n) || (n = Ie({}, n)), i != null && !ue(i) && (i = null);
    const r = Nr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const d = r.app = {
      _uid: xo++,
      _component: n,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: ia,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return l.has(u) || (u && U(u.install) ? (l.add(u), u.install(d, ...p)) : U(u) && (l.add(u), u(d, ...p))), d;
      },
      mixin(u) {
        return r.mixins.includes(u) || r.mixins.push(u), d;
      },
      component(u, p) {
        return p ? (r.components[u] = p, d) : r.components[u];
      },
      directive(u, p) {
        return p ? (r.directives[u] = p, d) : r.directives[u];
      },
      mount(u, p, I) {
        if (!a) {
          const m = d._ceVNode || ke(n, i);
          return m.appContext = r, I === !0 ? I = "svg" : I === !1 && (I = void 0), e(m, u, I), a = !0, d._container = u, u.__vue_app__ = d, en(m.component);
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        a && (Xe(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, p) {
        return r.provides[u] = p, d;
      },
      runWithContext(u) {
        const p = Jt;
        Jt = d;
        try {
          return u();
        } finally {
          Jt = p;
        }
      }
    };
    return d;
  };
}
let Jt = null;
const To = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ge(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function Do(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || fe;
  let i = s;
  const r = t.startsWith("update:"), l = r && To(n, t.slice(7));
  l && (l.trim && (i = s.map((u) => ge(u) ? u.trim() : u)), l.number && (i = i.map(Rn)));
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
const No = /* @__PURE__ */ new WeakMap();
function Pr(e, t, s = !1) {
  const n = s ? No : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!U(e)) {
    const a = (d) => {
      const u = Pr(d, t, !0);
      u && (o = !0, Ie(l, u));
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !r && !o ? (ue(e) && n.set(e, null), null) : (B(r) ? r.forEach((a) => l[a] = null) : Ie(l, r), ue(e) && n.set(e, l), l);
}
function Qs(e, t) {
  return !e || !Js(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), le(e, t[0].toLowerCase() + t.slice(1)) || le(e, jt(t)) || le(e, t));
}
function Ii(e) {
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
    renderCache: u,
    props: p,
    data: I,
    setupState: m,
    ctx: P,
    inheritAttrs: x
  } = e, Z = ks(e);
  let T, N;
  try {
    if (s.shapeFlag & 4) {
      const z = i || n, X = z;
      T = et(
        d.call(
          X,
          z,
          u,
          p,
          m,
          I,
          P
        )
      ), N = o;
    } else {
      const z = t;
      T = et(
        z.length > 1 ? z(
          p,
          { attrs: o, slots: l, emit: a }
        ) : z(
          p,
          null
        )
      ), N = t.props ? o : Po(o);
    }
  } catch (z) {
    Et.length = 0, Xs(z, e, 1), T = ke(mt);
  }
  let H = T;
  if (N && x !== !1) {
    const z = Object.keys(N), { shapeFlag: X } = H;
    z.length && X & 7 && (r && z.some(Bs) && (N = zo(
      N,
      r
    )), H = Wt(H, N, !1, !0));
  }
  if (s.dirs && (H = Wt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const z = $s(H.type) && _r(H) || H;
    Wn(z, s.transition);
  }
  return T = H, ks(Z), T;
}
const Po = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Js(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, zo = (e, t) => {
  const s = {};
  for (const n in e)
    (!Bs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Eo(e, t, s) {
  const { props: n, children: i, component: r } = e, { props: l, children: o, patchFlag: a } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return n ? _i(n, l, d) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const I = u[p];
        if (zr(l, n, I) && !Qs(d, I))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? _i(n, l, d) : !0 : !!l;
  return !1;
}
function _i(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (zr(t, e, r) && !Qs(s, r))
      return !0;
  }
  return !1;
}
function zr(e, t, s) {
  const n = e[s], i = t[s];
  return s === "style" && ue(n) && ue(i) ? !Us(n, i) : n !== i;
}
function jo({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = n, e = i), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const Er = {}, jr = () => Object.create(Er), Or = (e) => Object.getPrototypeOf(e) === Er;
function Oo(e, t, s, n = !1) {
  const i = {}, r = jr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Rr(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  s ? e.props = n ? i : /* @__PURE__ */ Ll(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Ro(e, t, s, n) {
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
      const u = e.vnode.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        let I = u[p];
        if (Qs(e.emitsOptions, I))
          continue;
        const m = t[I];
        if (a)
          if (le(r, I))
            m !== r[I] && (r[I] = m, d = !0);
          else {
            const P = Ge(I);
            i[P] = Pn(
              a,
              o,
              P,
              m,
              e,
              !1
            );
          }
        else
          m !== r[I] && (r[I] = m, d = !0);
      }
    }
  } else {
    Rr(e, t, i, r) && (d = !0);
    let u;
    for (const p in o)
      (!t || // for camelCase
      !le(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = jt(p)) === p || !le(t, u))) && (a ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[u] !== void 0) && (i[p] = Pn(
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
function Rr(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (qt(a))
        continue;
      const d = t[a];
      let u;
      i && le(i, u = Ge(a)) ? !r || !r.includes(u) ? s[u] = d : (o || (o = {}))[u] = d : Qs(e.emitsOptions, a) || (!(a in n) || d !== n[a]) && (n[a] = d, l = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ re(s), d = o || fe;
    for (let u = 0; u < r.length; u++) {
      const p = r[u];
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
          const u = hs(i);
          n = d[s] = a.call(
            null,
            t
          ), u();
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
const ko = /* @__PURE__ */ new WeakMap();
function kr(e, t, s = !1) {
  const n = s ? ko : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let a = !1;
  if (!U(e)) {
    const u = (p) => {
      a = !0;
      const [I, m] = kr(p, t, !0);
      Ie(l, I), m && o.push(...m);
    };
    !s && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !a)
    return ue(e) && n.set(e, Zt), Zt;
  if (B(r))
    for (let u = 0; u < r.length; u++) {
      const p = Ge(r[u]);
      Ai(p) && (l[p] = fe);
    }
  else if (r)
    for (const u in r) {
      const p = Ge(u);
      if (Ai(p)) {
        const I = r[u], m = l[p] = B(I) || U(I) ? { type: I } : Ie({}, I), P = m.type;
        let x = !1, Z = !0;
        if (B(P))
          for (let T = 0; T < P.length; ++T) {
            const N = P[T], H = U(N) && N.name;
            if (H === "Boolean") {
              x = !0;
              break;
            } else H === "String" && (Z = !1);
          }
        else
          x = U(P) && P.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = x, m[
          1
          /* shouldCastTrue */
        ] = Z, (x || le(m, "default")) && o.push(p);
      }
    }
  const d = [l, o];
  return ue(e) && n.set(e, d), d;
}
function Ai(e) {
  return e[0] !== "$" && !qt(e);
}
const Yn = (e) => e === "_" || e === "_ctx" || e === "$stable", Xn = (e) => B(e) ? e.map(et) : [et(e)], Ho = (e, t, s) => {
  if (t._n)
    return t;
  const n = Ql((...i) => Xn(t(...i)), s);
  return n._c = !1, n;
}, Hr = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (Yn(i)) continue;
    const r = e[i];
    if (U(r))
      t[i] = Ho(i, r, n);
    else if (r != null) {
      const l = Xn(r);
      t[i] = () => l;
    }
  }
}, Lr = (e, t) => {
  const s = Xn(t);
  e.slots.default = () => s;
}, Zr = (e, t, s) => {
  for (const n in t)
    (s || !Yn(n)) && (e[n] = t[n]);
}, Lo = (e, t, s) => {
  const n = e.slots = jr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Zr(n, t, s), s && Xi(n, "_", i, !0)) : Hr(t, n);
  } else t && Lr(e, t);
}, Zo = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, l = fe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : Zr(i, t, s) : (r = !t.$stable, Hr(t, i)), l = t;
  } else t && (Lr(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !Yn(o) && l[o] == null && delete i[o];
}, De = Wo;
function Vo(e) {
  return Fo(e);
}
function Fo(e, t) {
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
    setElementText: u,
    parentNode: p,
    nextSibling: I,
    setScopeId: m = st,
    insertStaticContent: P
  } = e, x = (c, f, h, _ = null, b = null, v = null, S = void 0, A = null, C = !!f.dynamicChildren) => {
    if (c === f)
      return;
    c && !Yt(c, f) && (_ = Ee(c), He(c, b, v, !0), c = null), f.patchFlag === -2 && (C = !1, f.dynamicChildren = null);
    const { type: y, ref: O, shapeFlag: D } = f;
    switch (y) {
      case qs:
        Z(c, f, h, _);
        break;
      case mt:
        T(c, f, h, _);
        break;
      case vn:
        c == null && N(f, h, _, S);
        break;
      case we:
        me(
          c,
          f,
          h,
          _,
          b,
          v,
          S,
          A,
          C
        );
        break;
      default:
        D & 1 ? X(
          c,
          f,
          h,
          _,
          b,
          v,
          S,
          A,
          C
        ) : D & 6 ? _e(
          c,
          f,
          h,
          _,
          b,
          v,
          S,
          A,
          C
        ) : (D & 64 || D & 128) && y.process(
          c,
          f,
          h,
          _,
          b,
          v,
          S,
          A,
          C,
          Be
        );
    }
    O != null && b ? ss(O, c && c.ref, v, f || c, !f) : O == null && c && c.ref != null && ss(c.ref, null, v, c, !0);
  }, Z = (c, f, h, _) => {
    if (c == null)
      n(
        f.el = o(f.children),
        h,
        _
      );
    else {
      const b = f.el = c.el;
      f.children !== c.children && d(b, f.children);
    }
  }, T = (c, f, h, _) => {
    c == null ? n(
      f.el = a(f.children || ""),
      h,
      _
    ) : f.el = c.el;
  }, N = (c, f, h, _) => {
    [c.el, c.anchor] = P(
      c.children,
      f,
      h,
      _,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: f }, h, _) => {
    let b;
    for (; c && c !== f; )
      b = I(c), n(c, h, _), c = b;
    n(f, h, _);
  }, z = ({ el: c, anchor: f }) => {
    let h;
    for (; c && c !== f; )
      h = I(c), i(c), c = h;
    i(f);
  }, X = (c, f, h, _, b, v, S, A, C) => {
    if (f.type === "svg" ? S = "svg" : f.type === "math" && (S = "mathml"), c == null)
      E(
        f,
        h,
        _,
        b,
        v,
        S,
        A,
        C
      );
    else {
      const y = c.el && c.el._isVueCE ? c.el : null;
      try {
        y && y._beginPatch(), ee(
          c,
          f,
          b,
          v,
          S,
          A,
          C
        );
      } finally {
        y && y._endPatch();
      }
    }
  }, E = (c, f, h, _, b, v, S, A) => {
    let C, y;
    const { props: O, shapeFlag: D, transition: j, dirs: R } = c;
    if (C = c.el = l(
      c.type,
      v,
      O && O.is,
      O
    ), D & 8 ? u(C, c.children) : D & 16 && W(
      c.children,
      C,
      null,
      _,
      b,
      mn(c, v),
      S,
      A
    ), R && xt(c, null, _, "created"), L(C, c, c.scopeId, S, _), O) {
      for (const oe in O)
        oe !== "value" && !qt(oe) && r(C, oe, null, O[oe], v, _);
      "value" in O && r(C, "value", null, O.value, v), (y = O.onVnodeBeforeMount) && $e(y, _, c);
    }
    R && xt(c, null, _, "beforeMount");
    const K = Jo(b, j);
    K && j.beforeEnter(C), n(C, f, h), ((y = O && O.onVnodeMounted) || K || R) && De(() => {
      try {
        y && $e(y, _, c), K && j.enter(C), R && xt(c, null, _, "mounted");
      } finally {
      }
    }, b);
  }, L = (c, f, h, _, b) => {
    if (h && m(c, h), _)
      for (let v = 0; v < _.length; v++)
        m(c, _[v]);
    if (b) {
      let v = b.subTree;
      if (f === v || Jr(v.type) && (v.ssContent === f || v.ssFallback === f)) {
        const S = b.vnode;
        L(
          c,
          S,
          S.scopeId,
          S.slotScopeIds,
          b.parent
        );
      }
    }
  }, W = (c, f, h, _, b, v, S, A, C = 0) => {
    for (let y = C; y < c.length; y++) {
      const O = c[y] = A ? ut(c[y]) : et(c[y]);
      x(
        null,
        O,
        f,
        h,
        _,
        b,
        v,
        S,
        A
      );
    }
  }, ee = (c, f, h, _, b, v, S) => {
    const A = f.el = c.el;
    let { patchFlag: C, dynamicChildren: y, dirs: O } = f;
    C |= c.patchFlag & 16;
    const D = c.props || fe, j = f.props || fe;
    let R;
    if (h && Tt(h, !1), (R = j.onVnodeBeforeUpdate) && $e(R, h, f, c), O && xt(f, c, h, "beforeUpdate"), h && Tt(h, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    y && (!c.dynamicChildren || c.dynamicChildren.length !== y.length) && (C = 0, S = !1, y = null), (D.innerHTML && j.innerHTML == null || D.textContent && j.textContent == null) && u(A, ""), y ? se(
      c.dynamicChildren,
      y,
      A,
      h,
      _,
      mn(f, b),
      v
    ) : S || $(
      c,
      f,
      A,
      null,
      h,
      _,
      mn(f, b),
      v,
      !1
    ), C > 0) {
      if (C & 16)
        q(A, D, j, h, b);
      else if (C & 2 && D.class !== j.class && r(A, "class", null, j.class, b), C & 4 && r(A, "style", D.style, j.style, b), C & 8) {
        const K = f.dynamicProps;
        for (let oe = 0; oe < K.length; oe++) {
          const te = K[oe], pe = D[te], ve = j[te];
          (ve !== pe || te === "value") && r(A, te, pe, ve, b, h);
        }
      }
      C & 1 && c.children !== f.children && u(A, f.children);
    } else !S && y == null && q(A, D, j, h, b);
    ((R = j.onVnodeUpdated) || O) && De(() => {
      R && $e(R, h, f, c), O && xt(f, c, h, "updated");
    }, _);
  }, se = (c, f, h, _, b, v, S) => {
    for (let A = 0; A < f.length; A++) {
      const C = c[A], y = f[A], O = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        C.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (C.type === we || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(C, y) || // - In the case of a component, it could contain anything.
        C.shapeFlag & 198) ? p(C.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      x(
        C,
        y,
        O,
        null,
        _,
        b,
        v,
        S,
        !0
      );
    }
  }, q = (c, f, h, _, b) => {
    if (f !== h) {
      if (f !== fe)
        for (const v in f)
          !qt(v) && !(v in h) && r(
            c,
            v,
            f[v],
            null,
            b,
            _
          );
      for (const v in h) {
        if (qt(v)) continue;
        const S = h[v], A = f[v];
        S !== A && v !== "value" && r(c, v, A, S, b, _);
      }
      "value" in h && r(c, "value", f.value, h.value, b);
    }
  }, me = (c, f, h, _, b, v, S, A, C) => {
    const y = f.el = c ? c.el : o(""), O = f.anchor = c ? c.anchor : o("");
    let { patchFlag: D, dynamicChildren: j, slotScopeIds: R } = f;
    R && (A = A ? A.concat(R) : R), c == null ? (n(y, h, _), n(O, h, _), W(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      h,
      O,
      b,
      v,
      S,
      A,
      C
    )) : D > 0 && D & 64 && j && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === j.length ? (se(
      c.dynamicChildren,
      j,
      h,
      b,
      v,
      S,
      A
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || b && f === b.subTree) && $n(
      c,
      f,
      !0
      /* shallow */
    )) : $(
      c,
      f,
      h,
      O,
      b,
      v,
      S,
      A,
      C
    );
  }, _e = (c, f, h, _, b, v, S, A, C) => {
    f.slotScopeIds = A, c == null ? f.shapeFlag & 512 ? b.ctx.activate(
      f,
      h,
      _,
      S,
      C
    ) : ne(
      f,
      h,
      _,
      b,
      v,
      S,
      C
    ) : ie(c, f, C);
  }, ne = (c, f, h, _, b, v, S) => {
    const A = c.component = Ko(
      c,
      _,
      b
    );
    if (Gn(c) && (A.ctx.renderer = Be), qo(A, !1, S), A.asyncDep) {
      if (b && b.registerDep(A, k, S), !c.el) {
        const C = A.subTree = ke(mt);
        T(null, C, f, h), c.placeholder = C.el;
      }
    } else
      k(
        A,
        c,
        f,
        h,
        b,
        v,
        S
      );
  }, ie = (c, f, h) => {
    const _ = f.component = c.component;
    if (Eo(c, f, h))
      if (_.asyncDep && !_.asyncResolved) {
        Q(_, f, h);
        return;
      } else
        _.next = f, _.update();
    else
      f.el = c.el, _.vnode = f;
  }, k = (c, f, h, _, b, v, S) => {
    const A = () => {
      if (c.isMounted) {
        let { next: D, bu: j, u: R, parent: K, vnode: oe } = c;
        {
          const xe = Vr(c);
          if (xe) {
            D && (D.el = oe.el, Q(c, D, S)), xe.asyncDep.then(() => {
              De(() => {
                c.isUnmounted || y();
              }, b);
            });
            return;
          }
        }
        let te = D, pe;
        Tt(c, !1), D ? (D.el = oe.el, Q(c, D, S)) : D = oe, j && Ds(j), (pe = D.props && D.props.onVnodeBeforeUpdate) && $e(pe, K, D, oe), Tt(c, !0);
        const ve = Ii(c), je = c.subTree;
        c.subTree = ve, x(
          je,
          ve,
          // parent may have changed if it's in a teleport
          p(je.el),
          // anchor may have changed if it's in a fragment
          Ee(je),
          c,
          b,
          v
        ), D.el = ve.el, te === null && jo(c, ve.el), R && De(R, b), (pe = D.props && D.props.onVnodeUpdated) && De(
          () => $e(pe, K, D, oe),
          b
        );
      } else {
        let D;
        const { el: j, props: R } = f, { bm: K, m: oe, parent: te, root: pe, type: ve } = c, je = ns(f);
        Tt(c, !1), K && Ds(K), !je && (D = R && R.onVnodeBeforeMount) && $e(D, te, f), Tt(c, !0);
        {
          pe.ce && pe.ce._hasShadowRoot() && pe.ce._injectChildStyle(
            ve,
            c.parent ? c.parent.type : void 0
          );
          const xe = c.subTree = Ii(c);
          x(
            null,
            xe,
            h,
            _,
            c,
            b,
            v
          ), f.el = xe.el;
        }
        if (oe && De(oe, b), !je && (D = R && R.onVnodeMounted)) {
          const xe = f;
          De(
            () => $e(D, te, xe),
            b
          );
        }
        (f.shapeFlag & 256 || te && ns(te.vnode) && te.vnode.shapeFlag & 256) && c.a && De(c.a, b), c.isMounted = !0, f = h = _ = null;
      }
    };
    c.scope.on();
    const C = c.effect = new qi(A);
    c.scope.off();
    const y = c.update = C.run.bind(C), O = c.job = C.runIfDirty.bind(C);
    O.i = c, O.id = c.uid, C.scheduler = () => Bn(O), Tt(c, !0), y();
  }, Q = (c, f, h) => {
    f.component = c;
    const _ = c.vnode.props;
    c.vnode = f, c.next = null, Ro(c, f.props, _, h), Zo(c, f.children, h), pt(), pi(c), ht();
  }, $ = (c, f, h, _, b, v, S, A, C = !1) => {
    const y = c && c.children, O = c ? c.shapeFlag : 0, D = f.children, { patchFlag: j, shapeFlag: R } = f;
    if (j > 0) {
      if (j & 128) {
        bt(
          y,
          D,
          h,
          _,
          b,
          v,
          S,
          A,
          C
        );
        return;
      } else if (j & 256) {
        ze(
          y,
          D,
          h,
          _,
          b,
          v,
          S,
          A,
          C
        );
        return;
      }
    }
    R & 8 ? (O & 16 && Le(y, b, v), D !== y && u(h, D)) : O & 16 ? R & 16 ? bt(
      y,
      D,
      h,
      _,
      b,
      v,
      S,
      A,
      C
    ) : Le(y, b, v, !0) : (O & 8 && u(h, ""), R & 16 && W(
      D,
      h,
      _,
      b,
      v,
      S,
      A,
      C
    ));
  }, ze = (c, f, h, _, b, v, S, A, C) => {
    c = c || Zt, f = f || Zt;
    const y = c.length, O = f.length, D = Math.min(y, O);
    let j;
    for (j = 0; j < D; j++) {
      const R = f[j] = C ? ut(f[j]) : et(f[j]);
      x(
        c[j],
        R,
        h,
        null,
        b,
        v,
        S,
        A,
        C
      );
    }
    y > O ? Le(
      c,
      b,
      v,
      !0,
      !1,
      D
    ) : W(
      f,
      h,
      _,
      b,
      v,
      S,
      A,
      C,
      D
    );
  }, bt = (c, f, h, _, b, v, S, A, C) => {
    let y = 0;
    const O = f.length;
    let D = c.length - 1, j = O - 1;
    for (; y <= D && y <= j; ) {
      const R = c[y], K = f[y] = C ? ut(f[y]) : et(f[y]);
      if (Yt(R, K))
        x(
          R,
          K,
          h,
          null,
          b,
          v,
          S,
          A,
          C
        );
      else
        break;
      y++;
    }
    for (; y <= D && y <= j; ) {
      const R = c[D], K = f[j] = C ? ut(f[j]) : et(f[j]);
      if (Yt(R, K))
        x(
          R,
          K,
          h,
          null,
          b,
          v,
          S,
          A,
          C
        );
      else
        break;
      D--, j--;
    }
    if (y > D) {
      if (y <= j) {
        const R = j + 1, K = R < O ? f[R].el : _;
        for (; y <= j; )
          x(
            null,
            f[y] = C ? ut(f[y]) : et(f[y]),
            h,
            K,
            b,
            v,
            S,
            A,
            C
          ), y++;
      }
    } else if (y > j)
      for (; y <= D; )
        He(c[y], b, v, !0), y++;
    else {
      const R = y, K = y, oe = /* @__PURE__ */ new Map();
      for (y = K; y <= j; y++) {
        const Se = f[y] = C ? ut(f[y]) : et(f[y]);
        Se.key != null && oe.set(Se.key, y);
      }
      let te, pe = 0;
      const ve = j - K + 1;
      let je = !1, xe = 0;
      const Ct = new Array(ve);
      for (y = 0; y < ve; y++) Ct[y] = 0;
      for (y = R; y <= D; y++) {
        const Se = c[y];
        if (pe >= ve) {
          He(Se, b, v, !0);
          continue;
        }
        let Ze;
        if (Se.key != null)
          Ze = oe.get(Se.key);
        else
          for (te = K; te <= j; te++)
            if (Ct[te - K] === 0 && Yt(Se, f[te])) {
              Ze = te;
              break;
            }
        Ze === void 0 ? He(Se, b, v, !0) : (Ct[Ze - K] = y + 1, Ze >= xe ? xe = Ze : je = !0, x(
          Se,
          f[Ze],
          h,
          null,
          b,
          v,
          S,
          A,
          C
        ), pe++);
      }
      const bs = je ? Bo(Ct) : Zt;
      for (te = bs.length - 1, y = ve - 1; y >= 0; y--) {
        const Se = K + y, Ze = f[Se], yt = f[Se + 1], rt = Se + 1 < O ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          yt.el || Fr(yt)
        ) : _;
        Ct[y] === 0 ? x(
          null,
          Ze,
          h,
          rt,
          b,
          v,
          S,
          A,
          C
        ) : je && (te < 0 || y !== bs[te] ? it(Ze, h, rt, 2) : te--);
      }
    }
  }, it = (c, f, h, _, b = null) => {
    const { el: v, type: S, transition: A, children: C, shapeFlag: y } = c;
    if (y & 6) {
      it(c.component.subTree, f, h, _);
      return;
    }
    if (y & 128) {
      c.suspense.move(f, h, _);
      return;
    }
    if (y & 64) {
      S.move(c, f, h, Be);
      return;
    }
    if (S === we) {
      n(v, f, h);
      for (let D = 0; D < C.length; D++)
        it(C[D], f, h, _);
      n(c.anchor, f, h);
      return;
    }
    if (S === vn) {
      H(c, f, h);
      return;
    }
    if (_ !== 2 && y & 1 && A)
      if (_ === 0)
        A.persisted && !v[hn] ? n(v, f, h) : (A.beforeEnter(v), n(v, f, h), De(() => A.enter(v), b));
      else {
        const { leave: D, delayLeave: j, afterLeave: R } = A, K = () => {
          c.ctx.isUnmounted ? i(v) : n(v, f, h);
        }, oe = () => {
          const te = v._isLeaving || !!v[hn];
          v._isLeaving && v[hn](
            !0
            /* cancelled */
          ), A.persisted && !te ? K() : D(v, () => {
            K(), R && R();
          });
        };
        j ? j(v, K, oe) : oe();
      }
    else
      n(v, f, h);
  }, He = (c, f, h, _ = !1, b = !1) => {
    const {
      type: v,
      props: S,
      ref: A,
      children: C,
      dynamicChildren: y,
      shapeFlag: O,
      patchFlag: D,
      dirs: j,
      cacheIndex: R,
      memo: K
    } = c;
    if (D === -2 && (b = !1), A != null && (pt(), ss(A, null, h, c, !0), ht()), R != null && (f.renderCache[R] = void 0), O & 256) {
      f.ctx.deactivate(c);
      return;
    }
    const oe = O & 1 && j, te = !ns(c);
    let pe;
    if (te && (pe = S && S.onVnodeBeforeUnmount) && $e(pe, f, c), O & 6)
      ms(c.component, h, _);
    else {
      if (O & 128) {
        c.suspense.unmount(h, _);
        return;
      }
      oe && xt(c, null, f, "beforeUnmount"), O & 64 ? c.type.remove(
        c,
        f,
        h,
        Be,
        _
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== we || D > 0 && D & 64) ? Le(
        y,
        f,
        h,
        !1,
        !0
      ) : (v === we && D & 384 || !b && O & 16) && Le(C, f, h), _ && gs(c);
    }
    const ve = K != null && R == null;
    (te && (pe = S && S.onVnodeUnmounted) || oe || ve) && De(() => {
      pe && $e(pe, f, c), oe && xt(c, null, f, "unmounted"), ve && (c.el = null);
    }, h);
  }, gs = (c) => {
    const { type: f, el: h, anchor: _, transition: b } = c;
    if (f === we) {
      At(h, _);
      return;
    }
    if (f === vn) {
      z(c);
      return;
    }
    const v = () => {
      i(h), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (c.shapeFlag & 1 && b && !b.persisted) {
      const { leave: S, delayLeave: A } = b, C = () => S(h, v);
      A ? A(c.el, v, C) : C();
    } else
      v();
  }, At = (c, f) => {
    let h;
    for (; c !== f; )
      h = I(c), i(c), c = h;
    i(f);
  }, ms = (c, f, h) => {
    const { bum: _, scope: b, job: v, subTree: S, um: A, m: C, a: y } = c;
    Ci(C), Ci(y), _ && Ds(_), b.stop(), v && (v.flags |= 8, He(S, c, f, h)), A && De(A, f), De(() => {
      c.isUnmounted = !0;
    }, f);
  }, Le = (c, f, h, _ = !1, b = !1, v = 0) => {
    for (let S = v; S < c.length; S++)
      He(c[S], f, h, _, b);
  }, Ee = (c) => {
    if (c.shapeFlag & 6)
      return Ee(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const f = I(c.anchor || c.el), h = f && f[Ir];
    return h ? I(h) : f;
  };
  let Ot = !1;
  const vs = (c, f, h) => {
    let _;
    c == null ? f._vnode && (He(f._vnode, null, null, !0), _ = f._vnode.component) : x(
      f._vnode || null,
      c,
      f,
      null,
      null,
      null,
      h
    ), f._vnode = c, Ot || (Ot = !0, pi(_), vr(), Ot = !1);
  }, Be = {
    p: x,
    um: He,
    m: it,
    r: gs,
    mt: ne,
    mc: W,
    pc: $,
    pbc: se,
    n: Ee,
    o: e
  };
  return {
    render: vs,
    hydrate: void 0,
    createApp: So(vs)
  };
}
function mn({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Tt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $n(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (B(n) && B(i))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = ut(i[r]), o.el = l.el), !s && o.patchFlag !== -2 && $n(l, o)), o.type === qs && (o.patchFlag === -1 && (o = i[r] = ut(o)), o.el = l.el), o.type === mt && !o.el && (o.el = l.el);
    }
}
function Bo(e) {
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
function Vr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Vr(t);
}
function Ci(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Fr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Fr(t.subTree) : null;
}
const Jr = (e) => e.__isSuspense;
function Wo(e, t) {
  t && t.pendingBranch ? B(e) ? t.effects.push(...e) : t.effects.push(e) : Kl(e);
}
const we = /* @__PURE__ */ Symbol.for("v-fgt"), qs = /* @__PURE__ */ Symbol.for("v-txt"), mt = /* @__PURE__ */ Symbol.for("v-cmt"), vn = /* @__PURE__ */ Symbol.for("v-stc"), Et = [];
let Re = null;
function V(e = !1) {
  Et.push(Re = e ? null : []);
}
function Br() {
  Et.pop(), Re = Et[Et.length - 1] || null;
}
let cs = 1;
function xi(e, t = !1) {
  cs += e, e < 0 && Re && t && (Re.hasOnce = !0);
}
function Wr(e) {
  return e.dynamicChildren = cs > 0 ? Re || Zt : null, Br(), cs > 0 && Re && Re.push(e), e;
}
function Y(e, t, s, n, i, r) {
  return Wr(
    M(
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
  return Wr(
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
function Gr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ur = ({ key: e }) => e ?? null, Es = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? ge(e) || /* @__PURE__ */ Ce(e) || U(e) ? { i: Fe, r: e, k: t, f: !!s } : e : null);
function M(e, t = null, s = null, n = 0, i = null, r = e === we ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ur(t),
    ref: t && Es(t),
    scopeId: yr,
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
const ke = Go;
function Go(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === yo) && (e = mt), Gr(e)) {
    const o = Wt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Zs(o, s), cs > 0 && !r && Re && (o.shapeFlag & 6 ? Re[Re.indexOf(e)] = o : Re.push(o)), o.patchFlag = -2, o;
  }
  if (na(e) && (e = e.__vccOpts), t) {
    t = Uo(t);
    let { class: o, style: a } = t;
    o && !ge(o) && (t.class = Vt(o)), ue(a) && (/* @__PURE__ */ Jn(a) && !B(a) && (a = Ie({}, a)), t.style = Oe(a));
  }
  const l = ge(e) ? 1 : Jr(e) ? 128 : $s(e) ? 64 : ue(e) ? 4 : U(e) ? 2 : 0;
  return M(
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
function Uo(e) {
  return e ? /* @__PURE__ */ Jn(e) || Or(e) ? Ie({}, e) : e : null;
}
function Wt(e, t, s = !1, n = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: a } = e, d = t ? Yo(i || {}, t) : i, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ur(d),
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
    patchFlag: t && e.type !== we ? l === -1 ? 16 : l | 16 : l,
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
    u,
    a.clone(u)
  ), u;
}
function Ke(e = " ", t = 0) {
  return ke(qs, null, e, t);
}
function he(e = "", t = !1) {
  return t ? (V(), zs(mt, null, e)) : ke(mt, null, e);
}
function et(e) {
  return e == null || typeof e == "boolean" ? ke(mt) : B(e) ? ke(
    we,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Gr(e) ? ut(e) : ke(qs, null, String(e));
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
      !i && !Or(t) ? t._ctx = Fe : i === 3 && Fe && (Fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (U(t)) {
    if (n & 65) {
      Zs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Fe }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [Ke(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Yo(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Vt([t.class, n.class]));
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
function $e(e, t, s, n = null) {
  Xe(e, t, 7, [
    s,
    n
  ]);
}
const Xo = Nr();
let $o = 0;
function Ko(e, t, s) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Xo, r = {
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
    scope: new wl(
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
    propsOptions: kr(n, i),
    emitsOptions: Pr(n, i),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Do.bind(null, r), e.ce && e.ce(r), r;
}
let Pe = null;
const Qo = () => Pe || Fe;
let Vs, us;
{
  const e = Gs(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Vs = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Pe = s
  ), us = t(
    "__VUE_SSR_SETTERS__",
    (s) => fs = s
  );
}
const hs = (e) => {
  const t = Pe;
  return Vs(e), e.scope.on(), () => {
    e.scope.off(), Vs(t);
  };
}, Si = () => {
  Pe && Pe.scope.off(), Vs(null);
};
function Yr(e) {
  return e.vnode.shapeFlag & 4;
}
let fs = !1;
function qo(e, t = !1, s = !1) {
  t && us(t);
  const { props: n, children: i } = e.vnode, r = Yr(e);
  Oo(e, n, r, t), Lo(e, i, s || t);
  const l = r ? ea(e, t) : void 0;
  return t && us(!1), l;
}
function ea(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, wo);
  const { setup: n } = s;
  if (n) {
    pt();
    const i = e.setupContext = n.length > 1 ? sa(e) : null, r = hs(e), l = ps(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = Wi(l);
    if (ht(), r(), (o || e.sp) && !ns(e) && Cr(e), o) {
      if (l.then(Si, Si), t)
        return l.then((a) => {
          us(!0);
          try {
            Ti(e, a, t);
          } finally {
            us(!1);
          }
        }).catch((a) => {
          Xs(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Ti(e, l);
  } else
    Xr(e);
}
function Ti(e, t, s) {
  U(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ue(t) && (e.setupState = hr(t)), Xr(e);
}
function Xr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || st);
  {
    const i = hs(e);
    pt();
    try {
      Mo(e);
    } finally {
      ht(), i();
    }
  }
}
const ta = {
  get(e, t) {
    return Ae(e, "get", ""), e[t];
  }
};
function sa(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, ta),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function en(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(hr(Zl(e.exposed)), {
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
function na(e) {
  return U(e) && "__vccOpts" in e;
}
const ye = (e, t) => /* @__PURE__ */ Wl(e, t, fs), ia = "3.5.42";
/**
* @vue/runtime-dom v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let zn;
const Di = typeof window < "u" && window.trustedTypes;
if (Di)
  try {
    zn = /* @__PURE__ */ Di.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const $r = zn ? (e) => zn.createHTML(e) : (e) => e, ra = "http://www.w3.org/2000/svg", la = "http://www.w3.org/1998/Math/MathML", ct = typeof document < "u" ? document : null, Ni = ct && /* @__PURE__ */ ct.createElement("template"), oa = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? ct.createElementNS(ra, e) : t === "mathml" ? ct.createElementNS(la, e) : s ? ct.createElement(e, { is: s }) : ct.createElement(e);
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
      Ni.innerHTML = $r(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Ni.content;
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
}, aa = /* @__PURE__ */ Symbol("_vtc");
function ca(e, t, s) {
  const n = e[aa];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Fs = /* @__PURE__ */ Symbol("_vod"), Kr = /* @__PURE__ */ Symbol("_vsh"), kt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Fs] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : Xt(e, t);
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
  e.style.display = t ? e[Fs] : "none", e[Kr] = !t;
}
const ua = /* @__PURE__ */ Symbol(""), fa = /(?:^|;)\s*display\s*:/;
function da(e, t, s) {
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
      o != null ? ha(
        e,
        l,
        !ge(t) && t ? t[l] : void 0,
        o
      ) || Qt(n, l, o) : Qt(n, l, "");
    }
  } else if (i) {
    if (t !== s) {
      const l = n[ua];
      l && (s += ";" + l), n.cssText = s, r = fa.test(s);
    }
  } else t && e.removeAttribute("style");
  Fs in e && (e[Fs] = r ? n.display : "", e[Kr] && (n.display = "none"));
}
const Cs = /\s*!important$/;
function Qt(e, t, s) {
  if (B(s))
    s.forEach((n) => Qt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    Cs.test(s) ? e.setProperty(t, s.replace(Cs, ""), "important") : e.setProperty(t, s);
  else {
    const n = pa(e, t);
    Cs.test(s) ? e.setProperty(
      jt(n),
      s.replace(Cs, ""),
      "important"
    ) : e[n] = s;
  }
}
const Pi = ["Webkit", "Moz", "ms"], bn = {};
function pa(e, t) {
  const s = bn[t];
  if (s)
    return s;
  let n = Ge(t);
  if (n !== "filter" && n in e)
    return bn[t] = n;
  n = Yi(n);
  for (let i = 0; i < Pi.length; i++) {
    const r = Pi[i] + n;
    if (r in e)
      return bn[t] = r;
  }
  return t;
}
function ha(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ge(n) && s === n;
}
const zi = "http://www.w3.org/1999/xlink";
function Ei(e, t, s, n, i, r = bl(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(zi, t.slice(6, t.length)) : e.setAttributeNS(zi, t, s) : s == null || r && !$i(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : nt(s) ? String(s) : s
  );
}
function ji(e, t, s, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? $r(s) : s);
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
    o === "boolean" ? s = $i(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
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
function ga(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Oi = /* @__PURE__ */ Symbol("_vei");
function ma(e, t, s, n, i = null) {
  const r = e[Oi] || (e[Oi] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [o, a] = ya(t);
    if (n) {
      const d = r[t] = Ia(
        n,
        i
      );
      Lt(e, o, d, a);
    } else l && (ga(e, o, l, a), r[t] = void 0);
  }
}
const va = /(Once|Passive|Capture)$/, ba = /^on:?(?:Once|Passive|Capture)$/;
function ya(e) {
  let t, s;
  for (; (s = e.match(va)) && !ba.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let yn = 0;
const wa = /* @__PURE__ */ Promise.resolve(), Ma = () => yn || (wa.then(() => yn = 0), yn = Date.now());
function Ia(e, t) {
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
  return s.value = e, s.attached = Ma(), s;
}
const Ri = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, _a = (e, t, s, n, i, r) => {
  const l = i === "svg";
  t === "class" ? ca(e, n, l) : t === "style" ? da(e, s, n) : Js(t) ? Bs(t) || ma(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Aa(e, t, n, l)) ? (ji(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ei(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Ca(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ge(n))) ? ji(e, Ge(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Ei(e, t, n, l));
};
function Aa(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ri(t) && U(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ri(t) && ge(s) ? !1 : t in e;
}
function Ca(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const n = Ge(t);
  return Array.isArray(s) ? s.some((i) => Ge(i) === n) : Object.keys(s).some((i) => Ge(i) === n);
}
const ki = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return B(t) ? (s) => Ds(t, s) : t;
};
function xa(e) {
  e.target.composing = !0;
}
function Hi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const xs = /* @__PURE__ */ Symbol("_assign"), Ss = /* @__PURE__ */ Symbol("_initialValue");
function wn(e, t, s) {
  return t && (e = e.trim()), s && (e = Rn(e)), e;
}
const Li = {
  created(e, { modifiers: { lazy: t, trim: s, number: n } }, i) {
    e.parentNode && (e.type === "text" ? e[Ss] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ss] = e.defaultValue.replace(/\r\n?/g, `
`))), e[xs] = ki(i);
    const r = n || i.props && i.props.type === "number";
    Lt(e, t ? "change" : "input", (l) => {
      l.target.composing || e[xs](wn(e.value, s, r));
    }), (s || r) && Lt(e, "change", () => {
      e.value = wn(e.value, s, r);
    }), t || (Lt(e, "compositionstart", xa), Lt(e, "compositionend", Hi), Lt(e, "change", Hi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: n } }) {
    const i = t ?? "", r = e[Ss];
    delete e[Ss], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[xs](wn(e.value, s, n)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: n, trim: i, number: r } }, l) {
    if (e[xs] = ki(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? Rn(e.value) : e.value, a = t ?? "";
    if (o === a)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (n && t === s || i && e.value.trim() === a) || (e.value = a);
  }
}, Sa = ["ctrl", "shift", "alt", "meta"], Ta = {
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
  exact: (e, t) => Sa.some((s) => e[`${s}Key`] && !t.includes(s))
}, Zi = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Ta[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Da = /* @__PURE__ */ Ie({ patchProp: _a }, oa);
let Vi;
function Na() {
  return Vi || (Vi = Vo(Da));
}
const Pa = ((...e) => {
  const t = Na().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = Ea(n);
    if (!i) return;
    const r = t._component;
    !U(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = s(i, !1, za(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function za(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ea(e) {
  return ge(e) ? document.querySelector(e) : e;
}
function ja(e) {
  let t = e.level.current;
  for (; t && !["Campus", "Building", "Floor"].includes(t.type); ) t = t.parent;
  return t ? {
    type: t.type,
    id: String(t.id),
    name: t.name,
    parentId: t.parent ? String(t.parent.id) : null
  } : null;
}
function Oa(e, t = {}) {
  var u;
  const s = t.camera !== !1, n = t.level === void 0 ? !0 : ((u = t.level) == null ? void 0 : u.enabled) !== !1 && t.level, i = t.theme && t.theme.enabled !== !1 && t.theme, r = t.popups && t.popups.enabled !== !1 && t.popups, l = Object.entries(t.custom || {}).filter(([, p]) => p.enabled !== !1);
  async function o() {
    const p = {};
    if (i && (p.theme = await i.capture()), n && (p.level = n === !0 ? ja(e) : await n.capture()), s && (p.camera = { position: [...e.camera.position], target: [...e.camera.target] }), r && (p.popups = await r.capture()), l.length) {
      p.custom = {};
      for (const [I, m] of l) p.custom[I] = await m.capture();
    }
    return JSON.parse(JSON.stringify(p));
  }
  function a(p) {
    return (!i || p.theme != null) && (!n || p.level != null) && (!s || p.camera != null) && (!r || Array.isArray(p.popups)) && l.every(([I]) => Object.hasOwn(p.custom || {}, I));
  }
  function d({ steps: p }) {
    return p.length > 0 && p.every(
      (I) => a(I) && [I.transitionMs, I.stayMs].every((m) => Number.isFinite(m) && m >= 0)
    );
  }
  return { capture: o, complete: a, canPublish: d, camera: s, level: n, theme: i, popups: r, custom: l };
}
function Qr() {
  return { name: "园区漫游", groups: [{ id: "default", name: "默认线路" }], steps: [] };
}
function Ra(e) {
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
function ka(e) {
  const t = (n) => JSON.stringify(n, null, 2).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), s = (n, i, r) => `<h3>${n}</h3><p>${i}</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${t(r)}</pre>`;
  return s("路线信息", "路线标识、名称、排序和更新时间。", {
    schemaVersion: e.schemaVersion,
    group: e.group,
    order: e.order,
    updatedAt: e.updatedAt
  }) + s("点位列表", "按播放顺序保存的点位、场景状态及过渡和停留时间。", e.steps) + s("已发布点位", "上一次完整采集并发布的点位；未发布时为 null。", e.published);
}
function Ha(e) {
  const t = Ra(e);
  if (t.schemaVersion !== 4)
    for (const s of [...t.steps, ...t.published || []])
      s.popups && (s.popups = s.popups.map(({ type: n, ...i }) => ({ type: n, params: i })));
  return t;
}
function La(e, { tag: t = "MAN_YOU_PEI_ZHI", dataField: s = "PEIZHISHUJU", businessKey: n, sceneCode: i }, r) {
  const l = i + "|" + n + "|";
  function o(u, p) {
    var I;
    return (I = e.Api.request) != null && I.request ? e.Api.request.request({ url: u, method: "post", data: p }) : e.Request.post(u, p);
  }
  async function a() {
    const u = await e.Api.getTwinsObjectData([t]);
    if (!u) throw new Error("未查询到漫游对象，请检查底座对象及查询权限");
    const p = (u[`${t}[]`] || []).filter((m) => m.UniqueCode.startsWith(l)).map((m) => ({
      uuid: m.uuid,
      needsFormat: !m[s].startsWith("<h3>"),
      ...Ha(m[s])
    })).sort((m, P) => m.order - P.order);
    return { draft: p.length ? {
      name: "园区漫游",
      groups: p.map((m) => m.group),
      steps: p.flatMap((m) => m.steps)
    } : Qr(), records: p };
  }
  async function d(u, p) {
    const I = [];
    for (const P of p.records)
      u.groups.some((x) => x.id === P.group.id) || (await o("/twinx/jrm/delete", { uuid: P.uuid }), I.push(P.group.id));
    for (const [P, x] of u.groups.entries()) {
      const Z = u.steps.filter((z) => z.groupId === x.id), T = p.records.find((z) => z.group.id === x.id);
      if (T && !T.needsFormat && T.order === P && JSON.stringify(T.group) === JSON.stringify(x) && JSON.stringify(T.steps) === JSON.stringify(Z))
        continue;
      const N = {
        schemaVersion: 4,
        group: x,
        steps: Z,
        order: P,
        published: r({ steps: Z }) ? Z : (T == null ? void 0 : T.published) ?? null,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }, H = { UniqueCode: l + x.id, [s]: ka(N) };
      T && (H.uuid = T.uuid), await o(T ? "/twinx/jrm/put" : "/twinx/jrm/post", { tag: t, [t]: H });
    }
    const m = await a();
    if (m.records.some((P) => I.includes(P.group.id)))
      throw new Error("路线删除未在底座生效");
    return m;
  }
  return { loadRoaming: a, saveRoaming: d };
}
function Za(e, t, s, n, i = {}) {
  const { camera: r, level: l, theme: o, popups: a, custom: d } = t;
  let u, p = !1, I, m;
  const P = (X, E, L, W) => new Promise((ee, se) => {
    E.throwIfAborted();
    const q = performance.now() + X, me = () => Math.min(X, Math.max(1, q - performance.now())), _e = W && setInterval(() => W(me()), 16);
    function ne() {
      clearTimeout(Q), clearInterval(_e), E.removeEventListener("abort", ie), L && (m = null);
    }
    const ie = () => {
      ne(), se(E.reason);
    }, k = ($) => {
      ne(), W == null || W($), ee($);
    }, Q = setTimeout(() => k(0), X);
    E.addEventListener("abort", ie, { once: !0 }), L && (m = () => {
      k(me()), L();
    });
  });
  async function x(X) {
    for (; p; )
      X.throwIfAborted(), await new Promise((E) => {
        I = E;
      });
    X.throwIfAborted();
  }
  async function Z(X) {
    const E = Date.now() + 3e4;
    do
      if (X.throwIfAborted(), await P(100, X), Date.now() > E) throw new Error("场景相机切换超时");
    while (e.camera.isFlying);
  }
  async function T(X) {
    u = new AbortController();
    const { signal: E } = u, L = i.lockCamera && e.camera.control.enable, W = new Promise(
      (ee) => E.addEventListener("abort", () => ee([]), { once: !0 })
    );
    try {
      i.lockCamera && (e.camera.control.enable = !1);
      do {
        let ee = 0;
        n == null || n(0);
        for (let se = 0; se < X.steps.length; se++) {
          await x(E);
          const q = X.steps[se], me = ee + (r ? q.transitionMs : 0);
          if (s(se), await x(E), a && await Promise.race([a.close(E), W]), await x(E), o && await Promise.race([o.restore(q.theme, E), W]), await x(E), l && l !== !0 && await Promise.race([l.restore(q.level, E), W]), l === !0) {
            const ie = q.level.type === "Floor" ? [q.level.parentId, q.level.id] : [q.level.id];
            for (const k of ie) {
              await x(E);
              const Q = e.query(`#${k}`)[0];
              if (!Q) throw new Error(`未找到场景层级：${k}`);
              if (String(e.level.current.id) !== k) {
                e.level.change(Q);
                const $ = Date.now() + 3e4;
                for (; String(e.level.current.id) !== k; )
                  if (await P(100, E), Date.now() > $) throw new Error("场景层级切换超时");
              }
              await Z(E);
            }
            await x(E);
          }
          for (const [ie, k] of d)
            await x(E), await Promise.race([k.restore(q.custom[ie], E), W]);
          await x(E);
          const _e = a && Promise.all(
            q.popups.map(async ({ type: ie, params: k }) => {
              var $;
              const Q = a.types[ie];
              try {
                const ze = await (($ = Q.request) == null ? void 0 : $.call(Q, k, E));
                return () => Q.open(ze, k, E);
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
                await x(E), e.camera.flyTo({ position: q.camera.position, target: q.camera.target, time: ie }), ie = await P(
                  ie,
                  E,
                  () => e.camera.stopFlying(),
                  (k) => n == null ? void 0 : n(me - k)
                );
              await Z(E);
            }
          }
          if (ee = me, await x(E), _e)
            for (const ie of await Promise.race([_e, W]))
              await x(E), ie && await Promise.race([ie(), W]);
          await x(E);
          let ne = q.stayMs;
          for (; ne > 0; )
            await x(E), ne = await P(ne, E, () => {
            });
        }
        i.loop && await P(0, E);
      } while (i.loop);
      return E.throwIfAborted(), !0;
    } catch (ee) {
      if ((r || l) && e.camera.stopFlying(), !E.aborted)
        throw u.abort(), ee;
    } finally {
      i.lockCamera && (e.camera.control.enable = L), u = null, p = !1, I = null;
    }
  }
  function N() {
    p = !0, m == null || m();
  }
  function H() {
    p = !1, I == null || I(), I = null;
  }
  function z() {
    u && (u.abort(), H(), (r || l) && e.camera.stopFlying());
  }
  return { play: T, pause: N, resume: H, stop: z };
}
const Va = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAACyklEQVR4Ae3gAZAkSZIkSRKLqpm7R0REZmZmVlVVVVV3d3d3d/fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMdHd3d3dXV1VVVVVmZkZGRIS7m5kKz0xmV3d1d3dPz8zMzMxMovjvgfjvgfjvgfjvgXgR2T4O/Bbw0jyvXeCrJX0OLxrEi8j2WwM/xQv3EEm38i9DvIhsfzfwXrxw3yXpffmXIV5Eti8Cx3nhbpX0EP5liBfC9oOB1wJeG3hv/mW7wE8BfwP8jqS/5vlDvBC2vxr4KJ6/vwZuBX4H+GvgryXt2n5t4LuAn5b0MTx/iBfA9nHg6cBxntMu8DKSbuXfDvEC2H5t4Ld4Xl8t6WN4JtungJuBmwAk/Tz/MsQLYPu3gNfmeb0O8HfAewM3ARs8p68AbgZuBo4k/SjPC/F82H4w8FfAcZ7TrqQTtl8FeG+evyNgg2f7CklP4jkhHsD2awO/xfO3C7yNpN+2/SHAS/OieZKkr+A5IR7A9ncD78Xz9zaSfhrA9ksDC150fy1pybMhHsD2ReA4z98JoABvwb/d7ZJ+A0A8k+3XBn6LF+xlgAXw3vzbnZf0qQDimWx/NfBRvGDvDfw88IX86/2cpJ/n2RDPZPvpwIN5wX5b0uvY/kLgFP86nyrpPM+GeCbbLw0c54WQ9Nu23xF4PV505yV9Ks8J8a9k+5HAx/Gi+w1JP8pzQvwb2H494M2BJfBHPK9HAo8EfgP4OUlLnhPi38D2hwAvzRU/J+nneSbbp4Av5IrzwOdJWvKcEP8Gtr8QOMUVT5T0lTyT7dcD3pFn+wpJT+I5If4NbL808I7AeeC7JZ3nmWwvgA8BbgZ+Q9LP87wQ/z0Q/z0Q/z0Q/z34R4ZqtR+HI53jAAAAAElFTkSuQmCC", qr = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [n, i] of t)
    s[n] = i;
  return s;
}, Fa = { class: "panel-title" }, Ja = { class: "panel-title-text" }, Ba = {
  __name: "PanelTitle",
  props: {
    title: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    return (t, s) => (V(), Y("div", Fa, [
      s[0] || (s[0] = M("img", {
        class: "panel-title-icon",
        src: Va,
        alt: ""
      }, null, -1)),
      M("span", Ja, ce(e.title), 1)
    ]));
  }
}, Wa = /* @__PURE__ */ qr(Ba, [["__scopeId", "data-v-9caae5be"]]), Ga = "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgNzAgNzUuMTE3NyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgd2lkdGg9IjcwLjAwMDAwMCIgaGVpZ2h0PSI3NS4xMTc2NzYiIGZpbGw9Im5vbmUiIGN1c3RvbUZyYW1lPSIjMDAwMDAwIj4KCTxkZWZzPgoJCTxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnRfbGluZWFyXzExMCIgeDE9IjM1IiB4Mj0iMzUiIHkxPSIwIiB5Mj0iNzAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDE2NywyNTUpIiBvZmZzZXQ9IjAiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDE3MCwyMzMsMjU1KSIgb2Zmc2V0PSIxIiBzdG9wLW9wYWNpdHk9IjEiIC8+CgkJPC9saW5lYXJHcmFkaWVudD4KCQk8ZyBpZD0icGl4c29fY3VzdG9tX2VmZmVjdF8zMyI+CgkJCTxlZmZlY3QgeD0iMC4wMDAwMDAiIHk9IjcuMjk0MTE3IiB2aXNpYmlsaXR5PSJ2aXNpYmxlIiBmaWxsPSJyZ2IoMCw0OCw3NykiIGZpbGwtb3BhY2l0eT0iMC4zMDAwMDAwMTIiIGVmZmVjdFR5cGU9ImRyb3BTaGFkb3ciIHN0ZERldmlhdGlvbj0iMS44MjM1MjkzNiIgcmFkaXVzPSIwIiAvPgoJCQk8ZWZmZWN0IHZpc2liaWxpdHk9InZpc2libGUiIGVmZmVjdFR5cGU9ImJhY2tncm91bmRCbHVyIiBzYXR1cmF0aW9uPSIwIiBzdGREZXZpYXRpb249IjQwLjExNzY0OTEiIC8+CgkJPC9nPgoJCTxmaWx0ZXIgaWQ9ImZpbHRlcl8zMyIgd2lkdGg9IjY1LjY0NzQ2MSIgaGVpZ2h0PSI3MS4xMTc2NzYiIHg9IjIuMTc2MjcwIiB5PSI0LjAwMDAwMCIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBjdXN0b21FZmZlY3Q9InVybCgjcGl4c29fY3VzdG9tX2VmZmVjdF8zMykiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+CgkJCTxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4IiAvPgoJCQk8ZmVDb2xvck1hdHJpeCByZXN1bHQ9ImhhcmRBbHBoYSIgaW49IlNvdXJjZUFscGhhIiB0eXBlPSJtYXRyaXgiIHZhbHVlcz0iMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMTI3IDAgIiAvPgoJCQk8ZmVPZmZzZXQgZHg9IjAuMDAwMDAwIiBkeT0iNy4yOTQxMTciIGluPSJoYXJkQWxwaGEiIC8+CgkJCTxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjAuNjA3ODQzMTAxIiAvPgoJCQk8ZmVDb21wb3NpdGUgazI9Ii0xIiBrMz0iMSIgaW4yPSJoYXJkQWxwaGEiIG9wZXJhdG9yPSJvdXQiIC8+CgkJCTxmZUNvbG9yTWF0cml4IHR5cGU9Im1hdHJpeCIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwLjE4ODIzNSAwIDAgMCAwIDAuMzAxOTYxIDAgMCAwIDAuMyAwICIgLz4KCQkJPGZlQmxlbmQgcmVzdWx0PSJlZmZlY3RfZHJvcFNoYWRvd18xIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgbW9kZT0ibm9ybWFsIiAvPgoJCQk8ZmVCbGVuZCByZXN1bHQ9InNoYXBlIiBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJlZmZlY3RfZHJvcFNoYWRvd18xIiBtb2RlPSJub3JtYWwiIC8+CgkJPC9maWx0ZXI+CgkJPGNsaXBQYXRoIGlkPSJvdXRsaW5lX21hc2tfMSIgdHJhbnNmb3JtPSJtYXRyaXgoMSwwLDAsMSwtMi4xNzYyNywtNCkiPgoJCQk8cGF0aCBkPSJNNjYgMTRDNjYgOC40NzcxNSA2MS41MjI4IDQgNTYgNEwxNCA0QzguNDc3MTUgNCA0IDguNDc3MTUgNCAxNEw0IDU2QzQgNjEuNTIyOCA4LjQ3NzE1IDY2IDE0IDY2TDU2IDY2QzYxLjUyMjggNjYgNjYgNjEuNTIyOCA2NiA1Nkw2NiAxNFoiIGZpbGw9InJnYigyNTUsMjU1LDI1NSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgLz4KCQk8L2NsaXBQYXRoPgoJCTxyYWRpYWxHcmFkaWVudCBpZD0icGFpbnRfcmFkaWFsXzAiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoNjcuNTM1NiwwLDAsNjEuODk5NiwzNSw2Ni4wMDAyKSI+CgkJCTxzdG9wIHN0b3AtY29sb3I9InJnYigyNTUsMjU1LDI1NSkiIG9mZnNldD0iMC4wMjI5MDA3NjM5IiBzdG9wLW9wYWNpdHk9IjEiIC8+CgkJCTxzdG9wIHN0b3AtY29sb3I9InJnYig2MCwxOTYsMjU1KSIgb2Zmc2V0PSIwLjIzMzMyODUwNiIgc3RvcC1vcGFjaXR5PSIxIiAvPgoJCQk8c3RvcCBzdG9wLWNvbG9yPSJyZ2IoMzQsMTQzLDI1NSkiIG9mZnNldD0iMC41NzUzNjU5MDEiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDEyMiwyNTUpIiBvZmZzZXQ9IjAuOTkyMzY2NDMzIiBzdG9wLW9wYWNpdHk9IjAuMjAwMDAwMDAzIiAvPgoJCTwvcmFkaWFsR3JhZGllbnQ+CgkJPHJhZGlhbEdyYWRpZW50IGlkPSJwYWludF9yYWRpYWxfMSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCg3Mi44NjQxLDAsMCw3Mi44NjQsMzUsNjYuMDAwMykiPgoJCQk8c3RvcCBzdG9wLWNvbG9yPSJyZ2IoMTAwLDIyNSwyMzIpIiBvZmZzZXQ9IjAiIHN0b3Atb3BhY2l0eT0iMSIgLz4KCQkJPHN0b3Agc3RvcC1jb2xvcj0icmdiKDI0LDI0MiwyNTUpIiBvZmZzZXQ9IjEiIHN0b3Atb3BhY2l0eT0iMCIgLz4KCQk8L3JhZGlhbEdyYWRpZW50PgoJCTxjbGlwUGF0aCBpZD0iY2xpcFBhdGhfMTIiPgoJCQk8cmVjdCB3aWR0aD0iNDAuMDAwMDAwIiBoZWlnaHQ9IjQwLjAwMDAwMCIgeD0iMTUuMDAwMDAwIiB5PSIxNS4wMDAwMDAiIGZpbGw9InJnYigyNTUsMjU1LDI1NSkiIC8+CgkJPC9jbGlwUGF0aD4KCTwvZGVmcz4KCTxnIGlkPSLnu4TlkIggMzM0NyI+CgkJPHJlY3QgaWQ9IuefqeW9oiAxMjgwIiB3aWR0aD0iNzAuMDAwMDAwIiBoZWlnaHQ9IjcwLjAwMDAwMCIgeD0iMC4wMDAwMDAiIHk9IjAuMDAwMDAwIiByeD0iMTEuNzQ2MDMyIiBvcGFjaXR5PSIwLjIwMDAwMDAwMyIgZmlsbD0icmdiKDI1NSwyNTUsMjU1KSIgLz4KCQk8cmVjdCBpZD0i55+p5b2iIDEyODAiIHdpZHRoPSI2OC40NDk1MjQiIGhlaWdodD0iNjguNDQ5NTI0IiB4PSIwLjc3NTIzOCIgeT0iMC43NzUyMzgiIHJ4PSIxMC45NzA3OTQiIG9wYWNpdHk9IjAuMjAwMDAwMDAzIiBzdHJva2U9InVybCgjcGFpbnRfbGluZWFyXzExMCkiIHN0cm9rZS1vcGFjaXR5PSIwIiBzdHJva2Utd2lkdGg9IjEuNTUwNDc2IiAvPgoJCTxnIGRhdGEtcGl4c28tc2tpcC1wYXJzZT0idHJ1ZSI+CgkJCTxmb3JlaWduT2JqZWN0IHdpZHRoPSI2NS42NDc0NjEiIGhlaWdodD0iNzEuMTE3Njc2IiB4PSIyLjE3NjI3MCIgeT0iNC4wMDAwMDAiPgoJCQkJPGRpdiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCIgc3R5bGU9Ii13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOmJsdXIoMjAuMDU4ODI1cHgpO3dpZHRoOjEwMCU7YmFja2Ryb3AtZmlsdGVyOmJsdXIoMjAuMDU4ODI1cHgpO2hlaWdodDoxMDAlO2NsaXAtcGF0aDp1cmwoI291dGxpbmVfbWFza18xKTsiIC8+CgkJCTwvZm9yZWlnbk9iamVjdD4KCQk8L2c+CgkJPGcgZmlsdGVyPSJ1cmwoI2ZpbHRlcl8zMykiPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI2Mi4wMDAwMDAiIGhlaWdodD0iNjIuMDAwMDAwIiB4PSI0LjAwMDAwMCIgeT0iNC4wMDAwMDAiIHJ4PSIxMC4wMDAwMDAiIGZpbGw9InVybCgjcGFpbnRfcmFkaWFsXzApIiAvPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI1OS41MDAwMDAiIGhlaWdodD0iNTkuNTAwMDAwIiB4PSI1LjI1MDAwMCIgeT0iNS4yNTAwMDAiIHJ4PSI4Ljc1MDAwMCIgc3Ryb2tlPSJyZ2IoMjU1LDI1NSwyNTUpIiBzdHJva2Utd2lkdGg9IjIuNTAwMDAwIiAvPgoJCQk8cmVjdCBpZD0i55+p5b2iIDEyODQiIHdpZHRoPSI1OS41MDAwMDAiIGhlaWdodD0iNTkuNTAwMDAwIiB4PSI1LjI1MDAwMCIgeT0iNS4yNTAwMDAiIHJ4PSI4Ljc1MDAwMCIgc3Ryb2tlPSJ1cmwoI3BhaW50X3JhZGlhbF8xKSIgc3Ryb2tlLXdpZHRoPSIyLjUwMDAwMCIgLz4KCQk8L2c+CgkJPGcgaWQ9InN2ZyA1IiBjbGlwLXBhdGg9InVybCgjY2xpcFBhdGhfMTIpIiBjdXN0b21GcmFtZT0idXJsKCNjbGlwUGF0aF8xMikiPgoJCQk8cmVjdCBpZD0ic3ZnIDUiIHdpZHRoPSI0MC4wMDAwMDAiIGhlaWdodD0iNDAuMDAwMDAwIiB4PSIxNS4wMDAwMDAiIHk9IjE1LjAwMDAwMCIgLz4KCQkJPHBhdGggaWQ9IuefoumHjyAyMTU5IiBkPSJNMTcuNTIwNSAzNy45MDk5TDUyLjUxNTEgMTkuODk4OUw0My4yNzA5IDUwLjAxNTdMMzIuOTcwNyA0NS4zMTM1TDI4LjYwNDMgNTAuMDE1N0wyOC42MDQzIDQzLjYzNDFMNDguMTQ4NyAyMy45Mjk1TDI0Ljc5NzcgNDEuNjE4OUwxNy41MjA1IDM3LjkwOTlMMTcuNTIwNSAzNy45MDk5WiIgZmlsbD0icmdiKDI1NSwyNTUsMjU1KSIgZmlsbC1vcGFjaXR5PSIwLjg5OTk5OTk3NiIgZmlsbC1ydWxlPSJub256ZXJvIiAvPgoJCTwvZz4KCTwvZz4KPC9zdmc+Cg==";
/*! Element Plus Icons Vue v2.3.2 */
var Ua = /* @__PURE__ */ Ar({
  name: "Delete",
  __name: "delete",
  setup(e) {
    return (t, s) => (V(), Y("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 1024 1024"
    }, [
      M("path", {
        fill: "currentColor",
        d: "M160 256H96a32 32 0 0 1 0-64h256V95.936a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32V192h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32zm448-64v-64H416v64zM224 896h576V256H224zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32m192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32"
      })
    ]));
  }
}), Fi = Ua, Ya = /* @__PURE__ */ Ar({
  name: "Edit",
  __name: "edit",
  setup(e) {
    return (t, s) => (V(), Y("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 1024 1024"
    }, [
      M("path", {
        fill: "currentColor",
        d: "M832 512a32 32 0 1 1 64 0v352a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V160a32 32 0 0 1 32-32h352a32 32 0 0 1 0 64H192v640h640z"
      }),
      M("path", {
        fill: "currentColor",
        d: "m469.952 554.24 52.8-7.552L847.104 222.4a32 32 0 1 0-45.248-45.248L477.44 501.44l-7.552 52.8zm422.4-422.4a96 96 0 0 1 0 135.808l-331.84 331.84a32 32 0 0 1-18.112 9.088L436.8 623.68a32 32 0 0 1-36.224-36.224l15.104-105.6a32 32 0 0 1 9.024-18.112l331.904-331.84a96 96 0 0 1 135.744 0z"
      })
    ]));
  }
}), Xa = Ya;
const $a = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACOElEQVR4Ae3gAZAkSZIkSRKLqpm7R0REZmZmVlVVVVV3d3d3d/fMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMdHd3d3dXV1VVVVVmZkZGRIS7m5kKz0xmV3d1d3dPz8zMzMxMonghHv7H3gF4yitrj+cP8QI8/I+9s1yyA7BYsPeUV9YezwvxfDz8j72zXLLDAywW7D3llbXHc0I8l4f/sXeWS3Z4PhYL9p7yytrj2RAP8PA/9s5yyQ7PVCtvBTBN/AzPtFiw95RX1h5XIJ7p4X/sneWSHZ6pVt4q4KsBEj56mvgZnmmxYO8pr6w9AAE8/I+9s1yywzPVylsFfLWhAgimhI+eJn6GZ1os2HvKK2tPD/9j7yyX7PBMtfJWAV9tqDyAYEr46GniZ3imxYI9PfyPvbNcssMz1cJbh/gqQ+UBBFPCR08TP8MzLRbsCeDhf+yd5ZIdnqkW3jrEVxkqgGBK+Ohp4md4psWCvae8svbEMz38j72zXLLDM9XCW4f4KoCEj54mfoZnWizYe8oraw9APMDD/9g7yyU7PFMtvDXC08TP8EyLBXtPeWXtcQXiuTz8j72zXLLD87FYsPeUV9Yez4Z4Ph7+x95ZLtnhARYL9p7yytrjOSFegIf/sXeWS3YAFgv2nvLK2uN5IV6Ih/+xdwCe8sra4/njHwEcZpMDT2H+xQAAAABJRU5ErkJggg==", Ts = "data:image/svg+xml,%3csvg%20viewBox='0%200%206.14404%206'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='6.144043'%20height='6.000000'%20fill='none'%20clip-path='url(%23clipPath_8)'%20customFrame='url(%23clipPath_8)'%3e%3cdefs%3e%3cclipPath%20id='clipPath_8'%3e%3crect%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(255,255,255)'%20/%3e%3c/clipPath%3e%3c/defs%3e%3crect%20id='容器%2030'%20width='6.144273'%20height='6.000000'%20x='0.000000'%20y='0.000000'%20rx='1.200000'%20fill='rgb(0,255,206)'%20/%3e%3c/svg%3e";
function Ji(e) {
  const t = e.firstElementChild.scrollWidth - e.clientWidth;
  e.style.setProperty("--roaming-overflow-scroll-distance", `${t}px`), e.classList.toggle("roaming-overflow-scroll--active", t > 0);
}
const Ka = {
  mounted(e) {
    e.classList.add("roaming-overflow-scroll"), Ji(e);
  },
  updated: Ji
}, Qa = ["aria-expanded"], qa = ["src"], ec = {
  key: 0,
  class: "roaming-playback-status"
}, tc = { class: "roaming-playback-heading" }, sc = { class: "roaming-playback-point" }, nc = ["aria-valuenow", "aria-valuemax"], ic = ["title"], rc = { class: "roaming-playback-actions" }, lc = { class: "roaming-header" }, oc = { class: "roaming-scroll-shell" }, ac = { class: "roaming-top" }, cc = { class: "block-heading" }, uc = { class: "heading-title" }, fc = ["src"], dc = { class: "route-list-scroll" }, pc = ["title", "onClick"], hc = ["disabled", "aria-label", "onClick"], gc = {
  class: "route-list-scrollbar",
  "aria-hidden": "true"
}, mc = {
  key: 0,
  class: "roaming-workspace"
}, vc = { class: "route-info" }, bc = { class: "workspace-heading" }, yc = ["src"], wc = ["disabled"], Mc = ["disabled"], Ic = ["onUpdate:modelValue"], _c = ["disabled"], Ac = { class: "route-layout" }, Cc = { class: "stations" }, xc = { class: "block-heading" }, Sc = { class: "heading-title" }, Tc = ["src"], Dc = ["onClick"], Nc = { class: "station-list-scroll" }, Pc = ["data-point-id", "onClick"], zc = ["src"], Ec = ["aria-label", "onPointerdown"], jc = { class: "station-index" }, Oc = { class: "station-name-wrap" }, Rc = ["onUpdate:modelValue", "onFocus"], kc = { class: "station-name-display" }, Hc = ["aria-label"], Lc = ["aria-label", "onClick"], Zc = {
  class: "station-list-scrollbar",
  "aria-hidden": "true"
}, Vc = ["disabled"], Fc = {
  key: 0,
  class: "station-detail"
}, Jc = { class: "block-heading" }, Bc = { class: "heading-title" }, Wc = ["src"], Gc = {
  key: 0,
  class: "point-snapshot"
}, Uc = {
  key: 0,
  class: "point-snapshot__item"
}, Yc = {
  key: 1,
  class: "point-snapshot__item"
}, Xc = {
  key: 2,
  class: "point-snapshot__item point-snapshot__item--wide"
}, $c = { key: 0 }, Kc = {
  key: 3,
  class: "point-snapshot__item point-snapshot__item--wide"
}, Qc = {
  key: 4,
  class: "point-snapshot__item point-snapshot__item--wide"
}, qc = { class: "point-times" }, eu = ["value"], tu = ["value"], su = { class: "roaming-feedback" }, nu = ["disabled"], iu = { key: 1 }, ru = {
  key: 2,
  role: "alert"
}, lu = { key: 3 }, ou = { class: "result-box" }, au = ["value"], cu = {
  class: "result-scrollbar",
  "aria-hidden": "true"
}, uu = {
  class: "roaming-scrollbar",
  "aria-hidden": "true"
}, fu = { class: "roaming-footer" }, du = ["disabled"], pu = ["disabled"], hu = {
  __name: "Roaming",
  props: ["options"],
  setup(e, { expose: t }) {
    var li;
    const { app: s, coreIns: n, ui: i = {}, playback: r = {}, events: l = {} } = e.options, o = i.editable !== !1, a = Oa(s, e.options.capture), { canPublish: d, complete: u } = a, { loadRoaming: p, saveRoaming: I } = La(n, e.options.storage, d), m = /* @__PURE__ */ os({ roamingEditorOpen: !1, roamingPlaying: !1 }), P = (w) => {
      var g;
      return ((g = i[w]) == null ? void 0 : g.container) ?? i.container ?? document.body;
    }, x = /* @__PURE__ */ os({});
    function Z(w, g) {
      const F = {};
      ("left" in g || "right" in g) && Object.assign(F, { left: "auto", right: "auto", transform: "none" }), ("top" in g || "bottom" in g) && Object.assign(F, { top: "auto", bottom: "auto" }), "position" in g && ["static", "relative"].includes(g.position) && Object.assign(F, { left: "auto", right: "auto", top: "auto", bottom: "auto", transform: "none" }), x[w] = { ...x[w], ...F, ...g };
    }
    for (const w of ["editor", "player", "entry"]) Z(w, ((li = i[w]) == null ? void 0 : li.style) || {});
    const T = /* @__PURE__ */ ae(Qr()), N = /* @__PURE__ */ ae(null), H = /* @__PURE__ */ ae(!1), z = /* @__PURE__ */ ae(""), X = /* @__PURE__ */ ae(""), E = /* @__PURE__ */ ae(-1), L = /* @__PURE__ */ ae(0), W = /* @__PURE__ */ ae(!1), ee = ye(
      () => k.value && u(k.value) ? JSON.stringify(k.value, null, 2) : ""
    ), se = /* @__PURE__ */ ae(null), q = /* @__PURE__ */ ae(null), me = /* @__PURE__ */ ae(null), _e = /* @__PURE__ */ ae(!1), ne = /* @__PURE__ */ ae("default"), ie = /* @__PURE__ */ Vl(null), k = ye(() => T.value.steps.find((w) => w.id === se.value)), Q = ye(() => T.value.groups.find((w) => w.id === ne.value)), $ = ye(() => T.value.steps.filter((w) => w.groupId === ne.value)), ze = ye(() => {
      var g;
      let w = 0;
      return (((g = ie.value) == null ? void 0 : g.steps) || []).map((F) => (w += a.camera ? F.transitionMs : 0, w));
    }), bt = ye(() => Math.max(1, ze.value.at(-1) ?? 0)), it = ye(
      () => {
        var w, g;
        return (g = (w = N.value) == null ? void 0 : w.records.find((F) => F.group.id === ne.value)) == null ? void 0 : g.published;
      }
    ), He = ye(() => d({ steps: o ? $.value : it.value || [] })), gs = ye(
      () => a.custom.filter(([w]) => Object.hasOwn(k.value.custom || {}, w))
    ), At = /* @__PURE__ */ ae(null), ms = /* @__PURE__ */ ae(0), Le = /* @__PURE__ */ ae(0), Ee = /* @__PURE__ */ ae(0), Ot = ye(
      () => Le.value > Ee.value ? Ee.value * Ee.value / Le.value : 0
    ), vs = ye(
      () => Le.value > Ee.value ? ms.value / (Le.value - Ee.value) * (Ee.value - Ot.value) : 0
    ), Be = /* @__PURE__ */ ae(null), tn = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(0), f = /* @__PURE__ */ ae(0), h = ye(
      () => c.value > f.value ? f.value * f.value / c.value : 0
    ), _ = ye(
      () => c.value > f.value ? tn.value / (c.value - f.value) * (f.value - h.value) : 0
    ), b = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ ae(0), S = /* @__PURE__ */ ae(0), A = /* @__PURE__ */ ae(0), C = ye(
      () => S.value > A.value ? A.value * A.value / S.value : 0
    ), y = ye(
      () => S.value > A.value ? v.value / (S.value - A.value) * (A.value - C.value) : 0
    ), O = /* @__PURE__ */ ae(null), D = /* @__PURE__ */ ae(0), j = /* @__PURE__ */ ae(0), R = /* @__PURE__ */ ae(0), K = ye(
      () => j.value > R.value ? R.value * R.value / j.value : 0
    ), oe = ye(
      () => j.value > R.value ? D.value / (j.value - R.value) * (R.value - K.value) : 0
    );
    function te() {
      ms.value = At.value.scrollTop, Le.value = At.value.scrollHeight, Ee.value = At.value.clientHeight;
    }
    function pe() {
      tn.value = Be.value.scrollTop, c.value = Be.value.scrollHeight, f.value = Be.value.clientHeight;
    }
    function ve(w, g) {
      g ? b.set(w, g) : b.delete(w);
    }
    function je() {
      const w = b.get(ne.value);
      w && (v.value = w.scrollTop, S.value = w.scrollHeight, A.value = w.clientHeight);
    }
    function xe() {
      D.value = O.value.scrollTop, j.value = O.value.scrollHeight, R.value = O.value.clientHeight;
    }
    Sr(() => {
      At.value && te(), Be.value && pe(), je(), O.value && xe();
    });
    function Ct() {
      const w = { id: crypto.randomUUID(), name: "新路线" };
      T.value.groups.push(w), ne.value = w.id, rn(w.id);
    }
    function bs(w) {
      var g;
      ne.value = w.id, se.value = ((g = T.value.steps.find((F) => F.groupId === w.id)) == null ? void 0 : g.id) ?? null;
    }
    function Se() {
      T.value.groups.length || T.value.groups.push({ id: crypto.randomUUID(), name: "默认线路" });
      const w = T.value.groups[0];
      ne.value = w.id;
      const g = T.value.steps.find((F) => F.groupId === w.id);
      g ? se.value = g.id : o && rn(w.id);
    }
    function Ze(w) {
      T.value.groups.splice(T.value.groups.indexOf(w), 1), T.value.steps = T.value.steps.filter((g) => g.groupId !== w.id), se.value = null, ne.value === w.id && (ne.value = T.value.groups.length ? T.value.groups[0].id : null);
    }
    const yt = Za(
      s,
      a,
      (w) => {
        var g;
        E.value = w, (g = l.onStepChange) == null || g.call(l, ie.value.steps[w], w);
      },
      (w) => L.value = w,
      r
    );
    let rt = !1;
    Un(() => {
      rt = !0, Gt(), yt.stop();
    });
    async function ys(w) {
      var g;
      H.value = !0, z.value = X.value = "";
      try {
        return await w();
      } catch (F) {
        throw z.value = F.message, (g = l.onError) == null || g.call(l, F), F;
      } finally {
        H.value = !1;
      }
    }
    function ws(w) {
      w().catch(() => {
      });
    }
    Ps(
      () => m.roamingEditorOpen,
      (w) => {
        var g;
        w || Gt(), (g = l.onEditorChange) == null || g.call(l, w);
      }
    );
    function sn() {
      return ys(async () => {
        const w = await p();
        rt || (N.value = w, T.value = structuredClone(w.draft), Se());
      });
    }
    const nn = sn().then(() => {
      var w;
      rt || (w = l.onReady) == null || w.call(l);
    });
    nn.catch(() => {
    });
    function rn(w) {
      const g = crypto.randomUUID();
      T.value.steps.push({
        id: g,
        groupId: w,
        name: "新点位",
        transitionMs: r.transitionMs ?? 2e3,
        stayMs: r.stayMs ?? 5e3
      }), se.value = g;
    }
    function el(w) {
      T.value.steps.splice(T.value.steps.indexOf(w), 1), se.value === w.id && (se.value = null);
    }
    function tl(w) {
      const g = w.currentTarget.closest(".station-row").querySelector(".station-name");
      g.focus(), g.select();
    }
    function sl(w) {
      ws(
        () => ys(async () => {
          const g = await a.capture();
          Object.assign(w, g);
        })
      );
    }
    let ln, Ve, lt, Kn, Qn;
    function nl(w, g) {
      g.preventDefault(), q.value = w.id, ln = g.pointerId, lt = g.currentTarget.closest(".station-row");
      const F = lt.getBoundingClientRect();
      Kn = g.clientX - F.left, Qn = g.clientY - F.top, Ve = lt.cloneNode(!0), Ve.querySelector(".station-name").value = lt.querySelector(".station-name").value, Ve.classList.add("station-drag-preview"), Ve.setAttribute("aria-hidden", "true"), Object.assign(Ve.style, {
        left: `${F.left}px`,
        top: `${F.top}px`,
        width: `${F.width}px`,
        height: `${F.height}px`
      }), document.body.appendChild(Ve), lt.classList.add("dragging"), window.addEventListener("pointermove", on), window.addEventListener("pointerup", qn), window.addEventListener("pointercancel", Gt);
    }
    function on(w) {
      if (w.pointerId !== ln) return;
      w.preventDefault(), Ve.style.left = `${w.clientX - Kn}px`, Ve.style.top = `${w.clientY - Qn}px`;
      const g = document.elementFromPoint(w.clientX, w.clientY), F = g && g.closest(".station-row");
      me.value = F && F.dataset.pointId !== q.value ? F.dataset.pointId : null, F && (_e.value = w.clientY > F.getBoundingClientRect().top + F.getBoundingClientRect().height / 2);
    }
    function qn(w) {
      if (w.pointerId === ln) {
        if (on(w), me.value) {
          const g = T.value.steps, F = g.findIndex((wt) => wt.id === q.value), [J] = g.splice(F, 1), G = g.findIndex((wt) => wt.id === me.value);
          g.splice(G + Number(_e.value), 0, J);
        }
        Gt();
      }
    }
    function Gt() {
      window.removeEventListener("pointermove", on), window.removeEventListener("pointerup", qn), window.removeEventListener("pointercancel", Gt), Ve == null || Ve.remove(), lt == null || lt.classList.remove("dragging"), Ve = null, lt = null, q.value = null, me.value = null;
    }
    function ei(w, g, F) {
      w[g] = F.target.value === "" ? null : Number(F.target.value);
    }
    async function il() {
      await ys(async () => {
        var w;
        T.value.steps = T.value.groups.flatMap(
          (g) => T.value.steps.filter((F) => F.groupId === g.id)
        ), N.value = await I(T.value, N.value), (w = l.onSave) == null || w.call(l, ti()), X.value = d({ steps: $.value }) ? "已保存并发布" : "草稿已保存；步骤采集完整且时间有效后可发布";
      });
    }
    function ti() {
      var w;
      return (((w = N.value) == null ? void 0 : w.records) || []).map(({ group: g, published: F }) => ({ ...g, published: !!F }));
    }
    async function si(w) {
      if (N.value || await nn, m.roamingPlaying || rt) return;
      const g = N.value.records.find((G) => G.group.id === w), F = w === void 0 && o ? { ...Q.value, steps: $.value } : { ...g == null ? void 0 : g.group, steps: (g == null ? void 0 : g.published) || [] }, J = m.roamingEditorOpen;
      return ys(async () => {
        var wt, We, oi;
        if (!d(F)) throw new Error("路线未发布或点位采集不完整");
        ie.value = JSON.parse(JSON.stringify(F)), m.roamingPlaying = !0, m.roamingEditorOpen = !1;
        let G;
        try {
          const al = yt.play(ie.value);
          (wt = l.onPlay) == null || wt.call(l, ie.value), G = await al;
        } finally {
          m.roamingPlaying = !1, E.value = -1, L.value = 0, W.value = !1, J && !rt && (m.roamingEditorOpen = !0);
        }
        rt || (G ? (We = l.onComplete) == null || We.call(l) : (oi = l.onStop) == null || oi.call(l));
      });
    }
    function ni() {
      var w;
      m.roamingPlaying && !W.value && (W.value = !0, yt.pause(), (w = l.onPause) == null || w.call(l));
    }
    function ii() {
      var w;
      W.value && (W.value = !1, yt.resume(), (w = l.onResume) == null || w.call(l));
    }
    function rl() {
      W.value ? ii() : ni();
    }
    function ri() {
      yt.stop();
    }
    function ll() {
      m.roamingPlaying || (m.roamingEditorOpen = !0);
    }
    function ol() {
      m.roamingEditorOpen = !1;
    }
    return t({
      ready: nn,
      open: ll,
      close: ol,
      capture: a.capture,
      play: si,
      pause: ni,
      resume: ii,
      stop: ri,
      reload: sn,
      getRoutes: ti,
      setStyle: Z
    }), (w, g) => {
      var F;
      return V(), Y(we, null, [
        (V(), zs(pn, {
          to: P("entry")
        }, [
          ((F = be(i).entry) == null ? void 0 : F.visible) !== !1 && !m.roamingPlaying ? (V(), Y("button", {
            key: 0,
            class: "roaming-entry",
            style: Oe(x.entry),
            type: "button",
            "aria-label": "漫游配置",
            "aria-expanded": m.roamingEditorOpen,
            onClick: g[0] || (g[0] = (J) => m.roamingEditorOpen = !m.roamingEditorOpen)
          }, [
            M("img", {
              src: be(Ga),
              alt: ""
            }, null, 8, qa)
          ], 12, Qa)) : he("", !0)
        ], 8, ["to"])),
        (V(), zs(pn, {
          to: P("player")
        }, [
          m.roamingPlaying ? (V(), Y("div", {
            key: 0,
            class: "roaming-playback",
            style: Oe(x.player)
          }, [
            E.value >= 0 ? (V(), Y("div", ec, [
              M("div", tc, [
                M("strong", null, ce(ie.value.name), 1),
                M("span", null, ce(E.value + 1) + " / " + ce(ie.value.steps.length), 1)
              ]),
              g[12] || (g[12] = M("div", {
                class: "roaming-playback-header-line",
                "aria-hidden": "true"
              }, null, -1)),
              M("div", sc, ce(W.value ? "已暂停" : "正在播放") + "：" + ce(ie.value.steps[E.value].name), 1),
              M("div", {
                class: "roaming-playback-track",
                role: "progressbar",
                "aria-valuenow": L.value,
                "aria-valuemin": "0",
                "aria-valuemax": bt.value,
                "aria-label": "路线播放进度"
              }, [
                M("span", {
                  class: "roaming-playback-fill",
                  style: Oe({ transform: `scaleX(${L.value / bt.value})` })
                }, null, 4),
                (V(!0), Y(we, null, St(ie.value.steps, (J, G) => (V(), Y("span", {
                  key: J.id,
                  class: Vt(["roaming-playback-node", {
                    reached: G < E.value || G === E.value && L.value >= ze.value[G],
                    current: G === E.value
                  }]),
                  style: Oe({ left: `${ze.value[G] / bt.value * 100}%` }),
                  title: J.name
                }, null, 14, ic))), 128))
              ], 8, nc)
            ])) : he("", !0),
            M("div", rc, [
              M("button", {
                class: "primary",
                type: "button",
                onClick: rl
              }, ce(W.value ? "继续播放" : "暂停播放"), 1),
              M("button", {
                type: "button",
                onClick: ri
              }, "停止播放")
            ])
          ], 4)) : he("", !0)
        ], 8, ["to"])),
        (V(), zs(pn, {
          to: P("editor")
        }, [
          m.roamingEditorOpen ? (V(), Y("section", {
            key: 0,
            style: Oe(x.editor),
            class: "roaming-capture"
          }, [
            M("header", lc, [
              ke(Wa, { title: "漫游配置" }),
              M("button", {
                type: "button",
                "aria-label": "关闭漫游配置",
                onClick: g[1] || (g[1] = (J) => m.roamingEditorOpen = !1)
              }, "×")
            ]),
            M("div", oc, [
              M("div", {
                ref_key: "scrollArea",
                ref: At,
                class: "roaming-body",
                onScroll: te
              }, [
                M("div", ac, [
                  M("aside", {
                    class: "route-list",
                    style: Oe(o ? {} : { gridColumn: "1 / -1" })
                  }, [
                    M("div", cc, [
                      M("div", uc, [
                        M("img", {
                          src: be(Ts),
                          alt: ""
                        }, null, 8, fc),
                        g[13] || (g[13] = Ke("路线列表", -1))
                      ]),
                      M("span", null, "共 " + ce(T.value.groups.length) + " 条", 1)
                    ]),
                    M("div", dc, [
                      M("div", {
                        ref_key: "routeListArea",
                        ref: Be,
                        class: "route-list-items",
                        onScroll: pe
                      }, [
                        (V(!0), Y(we, null, St(T.value.groups, (J) => (V(), Y("div", {
                          key: J.id,
                          class: "route-entry"
                        }, [
                          M("button", {
                            class: Vt(["route-item", { selected: ne.value === J.id }]),
                            title: J.name,
                            onClick: (G) => bs(J)
                          }, [
                            M("strong", null, ce(J.name), 1),
                            M("small", null, ce(T.value.steps.filter((G) => G.groupId === J.id).length) + " 个站点", 1)
                          ], 10, pc),
                          o ? (V(), Y("button", {
                            key: 0,
                            disabled: H.value,
                            class: "route-delete",
                            type: "button",
                            "aria-label": `删除路线${J.name}`,
                            onClick: (G) => Ze(J)
                          }, [
                            ke(be(Fi))
                          ], 8, hc)) : he("", !0)
                        ]))), 128))
                      ], 544),
                      at(M("div", gc, [
                        M("span", {
                          style: Oe({
                            height: `${h.value}px`,
                            transform: `translateY(${_.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [kt, c.value > f.value]
                      ])
                    ])
                  ], 4),
                  o ? (V(), Y("div", mc, [
                    M("section", vc, [
                      M("div", bc, [
                        M("h3", null, [
                          M("img", {
                            src: be(Ts),
                            alt: ""
                          }, null, 8, yc),
                          g[14] || (g[14] = Ke("漫游路线", -1))
                        ]),
                        o ? (V(), Y("button", {
                          key: 0,
                          class: "primary",
                          disabled: H.value || !N.value,
                          onClick: Ct
                        }, " ＋ 新增路线 ", 8, wc)) : he("", !0)
                      ]),
                      M("fieldset", {
                        disabled: H.value || !o || !N.value
                      }, [
                        (V(!0), Y(we, null, St(T.value.groups, (J) => at((V(), Y("div", {
                          key: J.id
                        }, [
                          M("label", null, [
                            g[15] || (g[15] = Ke("路线名称", -1)),
                            at(M("input", {
                              "onUpdate:modelValue": (G) => J.name = G
                            }, null, 8, Ic), [
                              [Li, J.name]
                            ])
                          ])
                        ])), [
                          [kt, ne.value === J.id]
                        ])), 128))
                      ], 8, Mc)
                    ]),
                    M("fieldset", {
                      disabled: H.value || !o || !N.value
                    }, [
                      M("div", Ac, [
                        (V(!0), Y(we, null, St(T.value.groups, (J) => at((V(), Y("div", {
                          class: "route-main",
                          key: J.id
                        }, [
                          M("section", Cc, [
                            M("div", xc, [
                              M("div", Sc, [
                                M("img", {
                                  src: be(Ts),
                                  alt: ""
                                }, null, 8, Tc),
                                g[16] || (g[16] = Ke("点位列表", -1))
                              ]),
                              M("button", {
                                class: "primary",
                                onClick: (G) => rn(J.id)
                              }, "＋ 新增站点", 8, Dc)
                            ]),
                            g[17] || (g[17] = M("div", { class: "station-head" }, [
                              M("span", null, "序号"),
                              M("span", null, "点位名称"),
                              M("span", null, "操作")
                            ], -1)),
                            M("div", Nc, [
                              M("div", {
                                ref_for: !0,
                                ref: (G) => ve(J.id, G),
                                class: "station-list",
                                onScroll: je
                              }, [
                                (V(!0), Y(we, null, St(T.value.steps.filter((G) => G.groupId === J.id), (G, wt) => (V(), Y("div", {
                                  key: G.id,
                                  class: Vt(["station-row", {
                                    selected: se.value === G.id,
                                    "drop-before": me.value === G.id && !_e.value,
                                    "drop-after": me.value === G.id && _e.value
                                  }]),
                                  "data-point-id": G.id,
                                  onClick: (We) => se.value = G.id
                                }, [
                                  M("img", {
                                    class: "station-dot",
                                    src: be($a),
                                    alt: ""
                                  }, null, 8, zc),
                                  M("button", {
                                    class: "drag-handle",
                                    type: "button",
                                    "aria-label": `拖拽排序：${G.name}`,
                                    onPointerdown: (We) => nl(G, We),
                                    onClick: g[2] || (g[2] = Zi(() => {
                                    }, ["stop"]))
                                  }, " ⠿ ", 40, Ec),
                                  M("span", jc, ce(wt + 1), 1),
                                  M("div", Oc, [
                                    at(M("input", {
                                      "onUpdate:modelValue": (We) => G.name = We,
                                      class: "station-name",
                                      "aria-label": "点位名称",
                                      onFocus: (We) => se.value = G.id
                                    }, null, 40, Rc), [
                                      [Li, G.name]
                                    ]),
                                    at((V(), Y("span", kc, [
                                      M("span", null, ce(G.name), 1)
                                    ])), [
                                      [be(Ka), ne.value]
                                    ])
                                  ]),
                                  M("div", {
                                    class: "station-actions",
                                    onClick: g[4] || (g[4] = Zi(() => {
                                    }, ["stop"]))
                                  }, [
                                    M("button", {
                                      type: "button",
                                      "aria-label": `编辑${G.name}`,
                                      onClick: g[3] || (g[3] = (We) => tl(We))
                                    }, [
                                      ke(be(Xa))
                                    ], 8, Hc),
                                    M("button", {
                                      type: "button",
                                      "aria-label": `删除${G.name}`,
                                      onClick: (We) => el(G)
                                    }, [
                                      ke(be(Fi))
                                    ], 8, Lc)
                                  ])
                                ], 10, Pc))), 128))
                              ], 544),
                              at(M("div", Zc, [
                                M("span", {
                                  style: Oe({
                                    height: `${C.value}px`,
                                    transform: `translateY(${y.value}px)`
                                  })
                                }, null, 4)
                              ], 512), [
                                [kt, ne.value === J.id && S.value > A.value]
                              ])
                            ])
                          ])
                        ])), [
                          [kt, ne.value === J.id]
                        ])), 128))
                      ])
                    ], 8, _c)
                  ])) : he("", !0)
                ]),
                o ? (V(), Y("fieldset", {
                  key: 0,
                  disabled: H.value || !N.value
                }, [
                  k.value ? (V(), Y("section", Fc, [
                    M("div", Jc, [
                      M("div", Bc, [
                        M("img", {
                          src: be(Ts),
                          alt: ""
                        }, null, 8, Wc),
                        g[18] || (g[18] = Ke("点位详情", -1))
                      ]),
                      M("span", null, ce(k.value.name), 1)
                    ]),
                    be(u)(k.value) ? (V(), Y("div", Gc, [
                      be(a).theme ? (V(), Y("div", Uc, [
                        g[19] || (g[19] = M("span", null, "主题", -1)),
                        M("strong", null, [
                          Ke(ce(k.value.theme.name), 1),
                          k.value.theme.subTheme ? (V(), Y(we, { key: 0 }, [
                            Ke(" · " + ce(k.value.theme.subTheme.name), 1)
                          ], 64)) : he("", !0)
                        ])
                      ])) : he("", !0),
                      be(a).level ? (V(), Y("div", Yc, [
                        g[20] || (g[20] = M("span", null, "层级", -1)),
                        M("strong", null, ce(k.value.level.type) + " · " + ce(k.value.level.name), 1)
                      ])) : he("", !0),
                      be(a).popups ? (V(), Y("div", Xc, [
                        g[21] || (g[21] = M("span", null, "弹窗", -1)),
                        k.value.popups.length ? he("", !0) : (V(), Y("strong", $c, "未打开")),
                        (V(!0), Y(we, null, St(k.value.popups, (J, G) => (V(), Y("div", {
                          key: G,
                          class: "popup-snapshot"
                        }, [
                          M("strong", null, ce(J.type) + " · " + ce(JSON.stringify(J.params)), 1)
                        ]))), 128))
                      ])) : he("", !0),
                      be(a).camera ? (V(), Y("div", Kc, [
                        g[22] || (g[22] = M("span", null, "相机位置", -1)),
                        M("strong", null, ce(k.value.camera.position.join(", ")), 1)
                      ])) : he("", !0),
                      be(a).camera ? (V(), Y("div", Qc, [
                        g[23] || (g[23] = M("span", null, "观察目标", -1)),
                        M("strong", null, ce(k.value.camera.target.join(", ")), 1)
                      ])) : he("", !0),
                      (V(!0), Y(we, null, St(gs.value, ([J, G]) => (V(), Y("div", {
                        key: J,
                        class: "point-snapshot__item point-snapshot__item--wide"
                      }, [
                        M("span", null, ce(G.name || J), 1),
                        M("strong", null, ce(JSON.stringify(k.value.custom[J])), 1)
                      ]))), 128))
                    ])) : he("", !0),
                    M("div", qc, [
                      M("label", null, [
                        g[24] || (g[24] = Ke("过渡时间（ms）", -1)),
                        M("input", {
                          type: "number",
                          min: "0",
                          value: k.value.transitionMs,
                          onInput: g[5] || (g[5] = (J) => ei(k.value, "transitionMs", J))
                        }, null, 40, eu)
                      ]),
                      M("label", null, [
                        g[25] || (g[25] = Ke("停留时间（ms）", -1)),
                        M("input", {
                          type: "number",
                          min: "0",
                          value: k.value.stayMs,
                          onInput: g[6] || (g[6] = (J) => ei(k.value, "stayMs", J))
                        }, null, 40, tu)
                      ])
                    ]),
                    M("button", {
                      class: "capture-action primary",
                      onClick: g[7] || (g[7] = (J) => sl(k.value))
                    }, ce(be(u)(k.value) ? "重新采集当前状态" : "采集当前状态"), 1)
                  ])) : he("", !0)
                ], 8, Vc)) : he("", !0),
                M("div", su, [
                  N.value ? he("", !0) : (V(), Y("button", {
                    key: 0,
                    disabled: H.value,
                    onClick: g[8] || (g[8] = (J) => ws(sn))
                  }, "重新加载", 8, nu)),
                  E.value >= 0 ? (V(), Y("p", iu, "正在播放第 " + ce(E.value + 1) + " 步", 1)) : he("", !0),
                  z.value ? (V(), Y("p", ru, ce(z.value), 1)) : he("", !0),
                  X.value ? (V(), Y("p", lu, ce(X.value), 1)) : he("", !0),
                  o && e.options.debug !== !1 ? (V(), Y("details", {
                    key: 4,
                    onToggle: xe
                  }, [
                    g[26] || (g[26] = M("summary", null, "采集结果", -1)),
                    M("div", ou, [
                      M("textarea", {
                        ref_key: "resultArea",
                        ref: O,
                        readonly: "",
                        value: ee.value,
                        "aria-label": "采集结果",
                        onScroll: xe,
                        onPointerup: xe
                      }, null, 40, au),
                      at(M("div", cu, [
                        M("span", {
                          style: Oe({
                            height: `${K.value}px`,
                            transform: `translateY(${oe.value}px)`
                          })
                        }, null, 4)
                      ], 512), [
                        [kt, j.value > R.value]
                      ])
                    ])
                  ], 32)) : he("", !0)
                ])
              ], 544),
              at(M("div", uu, [
                M("span", {
                  style: Oe({ height: `${Ot.value}px`, transform: `translateY(${vs.value}px)` })
                }, null, 4)
              ], 512), [
                [kt, Le.value > Ee.value]
              ])
            ]),
            M("footer", fu, [
              M("button", {
                onClick: g[9] || (g[9] = (J) => m.roamingEditorOpen = !1)
              }, "取消"),
              o ? (V(), Y("button", {
                key: 0,
                disabled: H.value || !N.value,
                class: "primary",
                onClick: g[10] || (g[10] = (J) => ws(il))
              }, " 保存配置", 8, du)) : he("", !0),
              M("button", {
                disabled: H.value || !N.value || !He.value,
                onClick: g[11] || (g[11] = (J) => ws(() => si(o ? void 0 : ne.value)))
              }, " 播放路线 ", 8, pu)
            ])
          ], 4)) : he("", !0)
        ], 8, ["to"]))
      ], 64);
    };
  }
}, gu = /* @__PURE__ */ qr(hu, [["__scopeId", "data-v-97e6e58e"]]);
class mu {
  constructor(t) {
    const s = Pa(gu, { options: t }), n = s.mount(document.createElement("div"));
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
  mu as Roaming
};
