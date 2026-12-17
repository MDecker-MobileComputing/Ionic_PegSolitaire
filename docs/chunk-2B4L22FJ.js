import {
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-B_gJaBk0.js
var t = class {
  constructor(t3, s3, i3, h2, e) {
    this.id = s3, this.name = i3, this.disableScroll = e, this.priority = 1e6 * h2 + s3, this.ctrl = t3;
  }
  canStart() {
    return !!this.ctrl && this.ctrl.canStart(this.name);
  }
  start() {
    return !!this.ctrl && this.ctrl.start(this.name, this.id, this.priority);
  }
  capture() {
    if (!this.ctrl) return false;
    const t3 = this.ctrl.capture(this.name, this.id, this.priority);
    return t3 && this.disableScroll && this.ctrl.disableScroll(this.id), t3;
  }
  release() {
    this.ctrl && (this.ctrl.release(this.id), this.disableScroll && this.ctrl.enableScroll(this.id));
  }
  destroy() {
    this.release(), this.ctrl = void 0;
  }
};
var s = class {
  constructor(t3, s3, i3, h2) {
    this.id = s3, this.disable = i3, this.disableScroll = h2, this.ctrl = t3;
  }
  block() {
    if (this.ctrl) {
      if (this.disable) for (const t3 of this.disable) this.ctrl.disableGesture(t3, this.id);
      this.disableScroll && this.ctrl.disableScroll(this.id);
    }
  }
  unblock() {
    if (this.ctrl) {
      if (this.disable) for (const t3 of this.disable) this.ctrl.enableGesture(t3, this.id);
      this.disableScroll && this.ctrl.enableScroll(this.id);
    }
  }
  destroy() {
    this.unblock(), this.ctrl = void 0;
  }
};
var i = "backdrop-no-scroll";
var h = new class {
  constructor() {
    this.gestureId = 0, this.requestedStart = /* @__PURE__ */ new Map(), this.disabledGestures = /* @__PURE__ */ new Map(), this.disabledScroll = /* @__PURE__ */ new Set();
  }
  createGesture(s3) {
    return new t(this, this.newID(), s3.name, s3.priority ?? 0, !!s3.disableScroll);
  }
  createBlocker(t3 = {}) {
    return new s(this, this.newID(), t3.disable, !!t3.disableScroll);
  }
  start(t3, s3, i3) {
    return this.canStart(t3) ? (this.requestedStart.set(s3, i3), true) : (this.requestedStart.delete(s3), false);
  }
  capture(t3, s3, i3) {
    if (!this.start(t3, s3, i3)) return false;
    const h2 = this.requestedStart;
    let e = -1e4;
    if (h2.forEach(((t4) => {
      e = Math.max(e, t4);
    })), e === i3) {
      this.capturedId = s3, h2.clear();
      const i4 = new CustomEvent("ionGestureCaptured", { detail: { gestureName: t3 } });
      return document.dispatchEvent(i4), true;
    }
    return h2.delete(s3), false;
  }
  release(t3) {
    this.requestedStart.delete(t3), this.capturedId === t3 && (this.capturedId = void 0);
  }
  disableGesture(t3, s3) {
    let i3 = this.disabledGestures.get(t3);
    void 0 === i3 && (i3 = /* @__PURE__ */ new Set(), this.disabledGestures.set(t3, i3)), i3.add(s3);
  }
  enableGesture(t3, s3) {
    const i3 = this.disabledGestures.get(t3);
    void 0 !== i3 && i3.delete(s3);
  }
  disableScroll(t3) {
    this.disabledScroll.add(t3), 1 === this.disabledScroll.size && document.body.classList.add(i);
  }
  enableScroll(t3) {
    this.disabledScroll.delete(t3), 0 === this.disabledScroll.size && document.body.classList.remove(i);
  }
  canStart(t3) {
    return void 0 === this.capturedId && !this.isDisabled(t3);
  }
  isCaptured() {
    return void 0 !== this.capturedId;
  }
  isScrollDisabled() {
    return this.disabledScroll.size > 0;
  }
  isDisabled(t3) {
    const s3 = this.disabledGestures.get(t3);
    return !!(s3 && s3.size > 0);
  }
  newID() {
    return this.gestureId++, this.gestureId;
  }
}();

// node_modules/@ionic/core/components/p-D4T9-RFH.js
var t2 = (e, t3, n2, o2) => {
  const r2 = { capture: false, passive: !!o2.passive };
  let s3, i3;
  return e.__zone_symbol__addEventListener ? (s3 = "__zone_symbol__addEventListener", i3 = "__zone_symbol__removeEventListener") : (s3 = "addEventListener", i3 = "removeEventListener"), e[s3](t3, n2, r2), () => {
    e[i3](t3, n2, r2);
  };
};
var n = (e) => e instanceof Document ? e : e.ownerDocument;
var o = (o2) => {
  let c = false, a = false, u = true, d = false;
  const v = __spreadValues({ direction: "x", passive: true, maxAngle: 40, threshold: 10 }, o2), m = v.canStart, l = v.onWillStart, p = v.onStart, f = v.onEnd, _ = v.notCaptured, h2 = v.onMove, y = v.threshold, b = v.passive, x = v.blurOnStart, D = { type: "pan", startX: 0, startY: 0, startTime: 0, currentX: 0, currentY: 0, velocityX: 0, velocityY: 0, deltaX: 0, deltaY: 0, currentTime: 0, event: void 0, data: void 0 }, E = ((e, t3, n2) => {
    const o3 = n2 * (Math.PI / 180), r2 = "x" === e, s3 = Math.cos(o3), i3 = t3 * t3;
    let c2 = 0, a2 = 0, u2 = false, d2 = 0;
    return { start(e2, t4) {
      c2 = e2, a2 = t4, d2 = 0, u2 = true;
    }, detect(e2, t4) {
      if (!u2) return false;
      const n3 = e2 - c2, o4 = t4 - a2, v2 = n3 * n3 + o4 * o4;
      if (v2 < i3) return false;
      const m2 = Math.sqrt(v2), l2 = (r2 ? n3 : o4) / m2;
      return d2 = l2 > s3 ? 1 : l2 < -s3 ? -1 : 0, u2 = false, true;
    }, isGesture: () => 0 !== d2, getDirection: () => d2 };
  })(v.direction, v.threshold, v.maxAngle), L = h.createGesture({ name: o2.gestureName, priority: o2.gesturePriority, disableScroll: o2.disableScroll }), X = () => {
    c && (d = false, h2 && h2(D));
  }, Y = () => !!L.capture() && (c = true, u = false, D.startX = D.currentX, D.startY = D.currentY, D.startTime = D.currentTime, l ? l(D).then(g) : g(), true), g = () => {
    x && (() => {
      if ("undefined" != typeof document) {
        const e = document.activeElement;
        e?.blur && e.blur();
      }
    })(), p && p(D), u = true;
  }, M = () => {
    c = false, a = false, d = false, u = true, L.release();
  }, z = (e) => {
    const t3 = c, n2 = u;
    M(), n2 && (r(D, e), t3 ? f && f(D) : _ && _(D));
  }, A = /* @__PURE__ */ ((e, o3, r2, s3, i3) => {
    let c2, a2, u2, d2, v2, m2, l2, p2, f2 = 0;
    const _2 = (n2) => {
      f2 = Date.now() + 2e3, o3(n2) && (!a2 && r2 && (a2 = t2(e, "touchmove", r2, i3)), u2 || (u2 = t2(n2.target, "touchend", y2, i3)), d2 || (d2 = t2(n2.target, "touchcancel", y2, i3)));
    }, h3 = (s4) => {
      f2 > Date.now() || s4.button > 0 || o3(s4) && (!m2 && r2 && (m2 = t2(n(e), "mousemove", r2, i3)), l2 || (l2 = t2(n(e), "mouseup", b2, i3)), p2 || (p2 = t2(n(e), "contextmenu", b2, i3)));
    }, y2 = (e2) => {
      x2(), s3 && s3(e2);
    }, b2 = (e2) => {
      D2(), s3 && s3(e2);
    }, x2 = () => {
      a2 && a2(), u2 && u2(), d2 && d2(), a2 = u2 = d2 = void 0;
    }, D2 = () => {
      m2 && m2(), l2 && l2(), p2 && p2(), m2 = l2 = p2 = void 0;
    }, E2 = () => {
      x2(), D2();
    }, L2 = (n2 = true) => {
      n2 ? (c2 || (c2 = t2(e, "touchstart", _2, i3)), v2 || (v2 = t2(e, "mousedown", h3, i3))) : (c2 && c2(), v2 && v2(), c2 = v2 = void 0, E2());
    };
    return { enable: L2, stop: E2, destroy: () => {
      L2(false), s3 = r2 = o3 = void 0;
    } };
  })(v.el, ((e) => {
    const t3 = i2(e);
    return !(a || !u) && (s2(e, D), D.startX = D.currentX, D.startY = D.currentY, D.startTime = D.currentTime = t3, D.velocityX = D.velocityY = D.deltaX = D.deltaY = 0, D.event = e, (!m || false !== m(D)) && (L.release(), !!L.start() && (a = true, 0 === y ? Y() : (E.start(D.startX, D.startY), true))));
  }), ((e) => {
    c ? !d && u && (d = true, r(D, e), requestAnimationFrame(X)) : (r(D, e), E.detect(D.currentX, D.currentY) && (E.isGesture() && Y() || B()));
  }), z, { passive: b }), B = () => {
    M(), A.stop(), _ && _(D);
  };
  return { enable(e = true) {
    e || (c && z(void 0), M()), A.enable(e);
  }, destroy() {
    L.destroy(), A.destroy();
  } };
};
var r = (e, t3) => {
  if (!t3) return;
  const n2 = e.currentX, o2 = e.currentY, r2 = e.currentTime;
  s2(t3, e);
  const c = e.currentX, a = e.currentY, u = (e.currentTime = i2(t3)) - r2;
  if (u > 0 && u < 100) {
    const t4 = (a - o2) / u;
    e.velocityX = (c - n2) / u * 0.7 + 0.3 * e.velocityX, e.velocityY = 0.7 * t4 + 0.3 * e.velocityY;
  }
  e.deltaX = c - e.startX, e.deltaY = a - e.startY, e.event = t3;
};
var s2 = (e, t3) => {
  let n2 = 0, o2 = 0;
  if (e) {
    const t4 = e.changedTouches;
    if (t4 && t4.length > 0) {
      const e2 = t4[0];
      n2 = e2.clientX, o2 = e2.clientY;
    } else void 0 !== e.pageX && (n2 = e.pageX, o2 = e.pageY);
  }
  t3.currentX = n2, t3.currentY = o2;
};
var i2 = (e) => e.timeStamp || Date.now();

export {
  i,
  h,
  o
};
//# debugId=6c151c9b-5ae3-5206-a75f-3d0dc20e7920
//# sourceMappingURL=chunk-2B4L22FJ.js.map
