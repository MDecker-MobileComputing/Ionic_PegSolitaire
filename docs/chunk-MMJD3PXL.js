import {
  h
} from "./chunk-24KA7WDU.js";
import {
  d
} from "./chunk-T3766TML.js";

// node_modules/@ionic/core/components/p-Bg09nEQP.js
var t;
var i = (e, o, i2) => {
  const n2 = o.startsWith("animation") ? (r3 = e, void 0 === t && (t = void 0 === r3.style.animationName && void 0 !== r3.style.webkitAnimationName ? "-webkit-" : ""), t) : "";
  var r3;
  e.style.setProperty(n2 + o, i2);
};
var n = (e = [], o) => {
  if (void 0 !== o) {
    const t3 = Array.isArray(o) ? o : [o];
    return [...e, ...t3];
  }
  return e;
};
var r = (t3) => {
  let r3, a, s2, d2, f, l2, c2, v, m, u, p, y = [], g = [], A = [], b = false, C = {}, E = [], h2 = [], S = {}, k = 0, R = false, j = false, w = true, D = false, T = true, F = false;
  const P = t3, W = [], I = [], K = [], M = [], Z = [], x = [], z = [], H = [], q = [], B = [], G = [], J = "function" == typeof AnimationEffect || void 0 !== d && "function" == typeof d.AnimationEffect, L = "function" == typeof Element && "function" == typeof Element.prototype.animate && J, N = () => G, O = (e, o) => {
    const t4 = o.findIndex(((o2) => o2.c === e));
    t4 > -1 && o.splice(t4, 1);
  }, Q = (e, o) => ((o?.oneTimeCallback ? I : W).push({ c: e, o }), p), U = () => {
    L && (G.forEach(((e) => {
      e.cancel();
    })), G.length = 0);
  }, V = () => {
    x.forEach(((e) => {
      e?.parentNode && e.parentNode.removeChild(e);
    })), x.length = 0;
  }, X = () => void 0 !== f ? f : c2 ? c2.getFill() : "both", Y = () => void 0 !== v ? v : void 0 !== l2 ? l2 : c2 ? c2.getDirection() : "normal", $2 = () => R ? "linear" : void 0 !== s2 ? s2 : c2 ? c2.getEasing() : "linear", _ = () => j ? 0 : void 0 !== m ? m : void 0 !== a ? a : c2 ? c2.getDuration() : 0, ee = () => void 0 !== d2 ? d2 : c2 ? c2.getIterations() : 1, oe = () => void 0 !== u ? u : void 0 !== r3 ? r3 : c2 ? c2.getDelay() : 0, te = () => {
    0 !== k && (k--, 0 === k && ((() => {
      q.forEach(((e2) => e2())), B.forEach(((e2) => e2()));
      const e = w ? 1 : 0, o = E, t4 = h2, n2 = S;
      M.forEach(((e2) => {
        const r4 = e2.classList;
        o.forEach(((e3) => r4.add(e3))), t4.forEach(((e3) => r4.remove(e3)));
        for (const o2 in n2) n2.hasOwnProperty(o2) && i(e2, o2, n2[o2]);
      })), m = void 0, v = void 0, u = void 0, W.forEach(((o2) => o2.c(e, p))), I.forEach(((o2) => o2.c(e, p))), I.length = 0, T = true, w && (D = true), w = true;
    })(), c2 && c2.animationFinish()));
  }, ie = () => {
    (() => {
      z.forEach(((e2) => e2())), H.forEach(((e2) => e2()));
      const e = g, o = A, t4 = C;
      M.forEach(((n2) => {
        const r4 = n2.classList;
        e.forEach(((e2) => r4.add(e2))), o.forEach(((e2) => r4.remove(e2)));
        for (const e2 in t4) t4.hasOwnProperty(e2) && i(n2, e2, t4[e2]);
      }));
    })(), y.length > 0 && L && (M.forEach(((e) => {
      const o = e.animate(y, { id: P, delay: oe(), duration: _(), easing: $2(), iterations: ee(), fill: X(), direction: Y() });
      o.pause(), G.push(o);
    })), G.length > 0 && (G[0].onfinish = () => {
      te();
    })), b = true;
  }, ne = (e) => {
    e = Math.min(Math.max(e, 0), 0.9999), L && G.forEach(((o) => {
      o.currentTime = o.effect.getComputedTiming().delay + _() * e, o.pause();
    }));
  }, re = (e) => {
    G.forEach(((e2) => {
      e2.effect.updateTiming({ delay: oe(), duration: _(), easing: $2(), iterations: ee(), fill: X(), direction: Y() });
    })), void 0 !== e && ne(e);
  }, ae = (e = false, o = true, t4) => (e && Z.forEach(((i2) => {
    i2.update(e, o, t4);
  })), L && re(t4), p), se = () => {
    b && (L ? G.forEach(((e) => {
      e.pause();
    })) : M.forEach(((e) => {
      i(e, "animation-play-state", "paused");
    })), F = true);
  }, de = (e) => new Promise(((o) => {
    e?.sync && (j = true, Q((() => j = false), { oneTimeCallback: true })), b || ie(), D && (L && (ne(0), re()), D = false), T && (k = Z.length + 1, T = false);
    const t4 = () => {
      O(i2, I), o();
    }, i2 = () => {
      O(t4, K), o();
    };
    Q(i2, { oneTimeCallback: true }), K.push({ c: t4, o: { oneTimeCallback: true } }), Z.forEach(((e2) => {
      e2.play();
    })), L ? (G.forEach(((e2) => {
      e2.play();
    })), 0 !== y.length && 0 !== M.length || te()) : te(), F = false;
  })), fe = (e, o) => {
    const t4 = y[0];
    return void 0 === t4 || void 0 !== t4.offset && 0 !== t4.offset ? y = [{ offset: 0, [e]: o }, ...y] : t4[e] = o, p;
  };
  return p = { parentAnimation: c2, elements: M, childAnimations: Z, id: P, animationFinish: te, from: fe, to: (e, o) => {
    const t4 = y[y.length - 1];
    return void 0 === t4 || void 0 !== t4.offset && 1 !== t4.offset ? y = [...y, { offset: 1, [e]: o }] : t4[e] = o, p;
  }, fromTo: (e, o, t4) => fe(e, o).to(e, t4), parent: (e) => (c2 = e, p), play: de, pause: () => (Z.forEach(((e) => {
    e.pause();
  })), se(), p), stop: () => {
    Z.forEach(((e) => {
      e.stop();
    })), b && (U(), b = false), R = false, j = false, T = true, v = void 0, m = void 0, u = void 0, k = 0, D = false, w = true, F = false, K.forEach(((e) => e.c(0, p))), K.length = 0;
  }, destroy: (e) => (Z.forEach(((o) => {
    o.destroy(e);
  })), ((e2) => {
    U(), e2 && V();
  })(e), M.length = 0, Z.length = 0, y.length = 0, W.length = 0, I.length = 0, b = false, T = true, p), keyframes: (e) => {
    const o = y !== e;
    return y = e, o && ((e2) => {
      L && N().forEach(((o2) => {
        const t4 = o2.effect;
        if (t4.setKeyframes) t4.setKeyframes(e2);
        else {
          const i2 = new KeyframeEffect(t4.target, e2, t4.getTiming());
          o2.effect = i2;
        }
      }));
    })(y), p;
  }, addAnimation: (e) => {
    if (null != e) if (Array.isArray(e)) for (const o of e) o.parent(p), Z.push(o);
    else e.parent(p), Z.push(e);
    return p;
  }, addElement: (o) => {
    if (null != o) if (1 === o.nodeType) M.push(o);
    else if (o.length >= 0) for (let e = 0; e < o.length; e++) M.push(o[e]);
    else h("createAnimation - Invalid addElement value.");
    return p;
  }, update: ae, fill: (e) => (f = e, ae(true), p), direction: (e) => (l2 = e, ae(true), p), iterations: (e) => (d2 = e, ae(true), p), duration: (e) => (L || 0 !== e || (e = 1), a = e, ae(true), p), easing: (e) => (s2 = e, ae(true), p), delay: (e) => (r3 = e, ae(true), p), getWebAnimations: N, getKeyframes: () => y, getFill: X, getDirection: Y, getDelay: oe, getIterations: ee, getEasing: $2, getDuration: _, afterAddRead: (e) => (q.push(e), p), afterAddWrite: (e) => (B.push(e), p), afterClearStyles: (e = []) => {
    for (const o of e) S[o] = "";
    return p;
  }, afterStyles: (e = {}) => (S = e, p), afterRemoveClass: (e) => (h2 = n(h2, e), p), afterAddClass: (e) => (E = n(E, e), p), beforeAddRead: (e) => (z.push(e), p), beforeAddWrite: (e) => (H.push(e), p), beforeClearStyles: (e = []) => {
    for (const o of e) C[o] = "";
    return p;
  }, beforeStyles: (e = {}) => (C = e, p), beforeRemoveClass: (e) => (A = n(A, e), p), beforeAddClass: (e) => (g = n(g, e), p), onFinish: Q, isRunning: () => 0 !== k && !F, progressStart: (e = false, o) => (Z.forEach(((t4) => {
    t4.progressStart(e, o);
  })), se(), R = e, b || ie(), ae(false, true, o), p), progressStep: (e) => (Z.forEach(((o) => {
    o.progressStep(e);
  })), ne(e), p), progressEnd: (e, o, t4) => (R = false, Z.forEach(((i2) => {
    i2.progressEnd(e, o, t4);
  })), void 0 !== t4 && (m = t4), D = false, w = true, 0 === e ? (v = "reverse" === Y() ? "normal" : "reverse", "reverse" === v && (w = false), L ? (ae(), ne(1 - o)) : (u = (1 - o) * _() * -1, ae(false, false))) : 1 === e && (L ? (ae(), ne(o)) : (u = o * _() * -1, ae(false, false))), void 0 === e || c2 || de(), p) };
};

// node_modules/@ionic/core/components/p-B00A59pk.js
var t2 = "ionViewWillEnter";
var r2 = "ionViewDidEnter";
var s = "ionViewWillLeave";
var c = "ionViewDidLeave";
var l = "ionViewWillUnload";
var $ = (n2) => {
  if (n2.classList.contains("ion-page")) return n2;
  return n2.querySelector(":scope > .ion-page, :scope > ion-nav, :scope > ion-tabs") || n2;
};

export {
  r,
  t2 as t,
  r2,
  s,
  c,
  l,
  $
};
//# debugId=21a919e5-4ede-5be9-a3a1-d0e0ce5a027f
//# sourceMappingURL=chunk-MMJD3PXL.js.map
