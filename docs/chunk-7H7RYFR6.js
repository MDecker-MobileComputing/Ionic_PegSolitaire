import {
  r,
  w
} from "./chunk-CRJ3OXZC.js";
import {
  o
} from "./chunk-2B4L22FJ.js";
import "./chunk-24KA7WDU.js";
import "./chunk-T3766TML.js";
import "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-DQIk47ka.js
var s = (s2, e, n, a, c) => {
  const i = s2.ownerDocument.defaultView;
  let p = r(s2);
  const m = (t) => p ? -t.deltaX : t.deltaX;
  return o({ el: s2, gestureName: "goback-swipe", gesturePriority: 101, threshold: 10, canStart: (t) => (p = r(s2), ((t2) => {
    const { startX: o2 } = t2;
    return p ? o2 >= i.innerWidth - 50 : o2 <= 50;
  })(t) && e()), onStart: n, onMove: (t) => {
    const o2 = m(t);
    a(o2 / i.innerWidth);
  }, onEnd: (o2) => {
    const r2 = m(o2), s3 = i.innerWidth, e2 = r2 / s3, n2 = ((t) => p ? -t.velocityX : t.velocityX)(o2), a2 = n2 >= 0 && (n2 > 0.2 || r2 > s3 / 2), f = (a2 ? 1 - e2 : e2) * s3;
    let g = 0;
    if (f > 5) {
      const t = f / Math.abs(n2);
      g = Math.min(t, 540);
    }
    c(a2, e2 <= 0 ? 0.01 : w(0, e2, 0.9999), g);
  } });
};
export {
  s as createSwipeBackGesture
};
//# debugId=c0e0120e-45f9-5ea5-a3db-fb4cc6ee7d70
//# sourceMappingURL=chunk-7H7RYFR6.js.map
