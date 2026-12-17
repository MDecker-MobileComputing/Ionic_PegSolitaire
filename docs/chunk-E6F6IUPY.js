import {
  r as r3
} from "./chunk-QRGEESYM.js";
import {
  B,
  CommonModule,
  Component,
  D,
  FormsModule,
  H,
  Injectable,
  IonButton,
  IonButtons,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonRow,
  IonText,
  IonTitle,
  IonToolbar,
  IonicModule,
  J as J2,
  N,
  NgForOf,
  NgModule,
  NgSwitch,
  NgSwitchCase,
  NgSwitchDefault,
  OverlayBaseController,
  P,
  Q,
  RouterModule,
  S,
  U,
  Z,
  _,
  an,
  b,
  cn,
  dn,
  ln,
  n,
  nn as nn2,
  o as o2,
  o2 as o3,
  r as r2,
  rn,
  s,
  setClassMetadata,
  sn,
  w,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-PGBIM7SE.js";
import "./chunk-FQ7J264Q.js";
import "./chunk-7LMOOPPB.js";
import "./chunk-IIOITVLC.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-N4OPLRAL.js";
import "./chunk-PHQPVYV3.js";
import "./chunk-FHIB7OHC.js";
import "./chunk-5EDXZMIZ.js";
import {
  r
} from "./chunk-MMJD3PXL.js";
import {
  f,
  m
} from "./chunk-CRJ3OXZC.js";
import {
  o
} from "./chunk-2B4L22FJ.js";
import "./chunk-5VEYSBTI.js";
import {
  A,
  G,
  J,
  Kn,
  Rt,
  Vn,
  Y,
  _t,
  d,
  e,
  h,
  nn,
  re
} from "./chunk-24KA7WDU.js";
import {
  d as d2
} from "./chunk-T3766TML.js";
import "./chunk-NZ34PQKG.js";
import "./chunk-TKTKPGRR.js";
import "./chunk-G5UKHE6E.js";
import "./chunk-AZ3CMDHS.js";
import "./chunk-5DYE6KGD.js";
import "./chunk-BQWXFW4R.js";
import "./chunk-FBJ556VV.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-7YUSMMVB.js";
import "./chunk-MCUATDZU.js";
import "./chunk-QHYK3LJO.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-pREgPdoe.js
var s2;
var c = (o7, t2, n4, i2, e3) => (n4 = "ios" === (n4 && h2(n4)) ? "ios" : "md", i2 && "ios" === n4 ? o7 = h2(i2) : e3 && "md" === n4 ? o7 = h2(e3) : (o7 || !t2 || a(t2) || (o7 = t2), d3(o7) && (o7 = h2(o7))), d3(o7) && "" !== o7.trim() ? "" !== o7.replace(/[a-z]|-|\d/gi, "") ? null : o7 : null);
var l = (o7) => d3(o7) && (o7 = o7.trim(), a(o7)) ? o7 : null;
var a = (o7) => o7.length > 0 && /(\/|\.)/.test(o7);
var d3 = (o7) => "string" == typeof o7;
var h2 = (o7) => o7.toLowerCase();
var f2 = (o7) => {
  for (let t2 = o7.children.length - 1; t2 >= 0; t2--) {
    const n4 = o7.children[t2];
    "foreignobject" === n4.nodeName.toLowerCase() ? n4.remove() : f2(n4);
  }
};
var u = /* @__PURE__ */ new Set(["script", "foreignobject", "iframe", "embed", "object"]);
var m2 = (o7) => o7.replace(/[\u0000-\u0020]/g, "").toLowerCase().includes("javascript:");
var p = (o7) => {
  if (1 === o7.nodeType) {
    if ("http://www.w3.org/2000/svg" !== o7.namespaceURI || u.has(o7.nodeName.toLowerCase())) return false;
    for (let t2 = 0; t2 < o7.attributes.length; t2++) {
      const { name: n4, value: i2 } = o7.attributes[t2];
      if (d3(n4) && 0 === n4.toLowerCase().indexOf("on")) return false;
      if (d3(i2) && m2(i2)) return false;
    }
    for (let t2 = 0; t2 < o7.childNodes.length; t2++) if (!p(o7.childNodes[t2])) return false;
  }
  return true;
};
var g = /* @__PURE__ */ new Map();
var b2 = /* @__PURE__ */ new Map();
var w2;
var v = (o7, t2) => `${false !== t2 ? "sanitized" : "unsanitized"}:${o7}`;
var y = (o7, t2) => ((o8, t3) => {
  const n4 = document.createElement("template");
  n4.innerHTML = o8;
  const i2 = n4.content;
  for (let o9 = i2.childNodes.length - 1; o9 >= 0; o9--) "svg" !== i2.childNodes[o9].nodeName.toLowerCase() && i2.removeChild(i2.childNodes[o9]);
  const e3 = i2.firstElementChild;
  if (e3 && "svg" === e3.nodeName.toLowerCase()) {
    const o9 = e3.getAttribute("class") || "";
    if (e3.setAttribute("class", (o9 + " s-ion-icon").trim()), f2(e3), 1 === i2.children.length && p(e3)) return n4.innerHTML;
    null == t3 || t3();
  }
  return "";
})(t2, (() => {
  const t3 = o7.length > 100 ? `${o7.slice(0, 100)}...` : o7;
  console.warn(`[Ionicons Warning]: The SVG from "${t3}" was not rendered because it failed sanitization. Only set sanitize="false" for SVG content from a trusted source.`);
}));
function k(o7) {
  return g.set(o7, ""), "";
}
var x = Kn(class extends A {
  constructor(o7) {
    super(), false !== o7 && this.__registerHost(), this.__attachShadow(), this.iconName = null, this.inheritedAttributes = {}, this.didLoadIcon = false, this.isVisible = false, this.mode = z(), this.lazy = false, this.sanitize = true;
  }
  componentWillLoad() {
    this.inheritedAttributes = ((o7, t2 = []) => {
      const n4 = {};
      return t2.forEach(((t3) => {
        o7.hasAttribute(t3) && (null !== o7.getAttribute(t3) && (n4[t3] = o7.getAttribute(t3)), o7.removeAttribute(t3));
      })), n4;
    })(this.el, ["aria-label"]);
  }
  connectedCallback() {
    this.waitUntilVisible(this.el, "50px", (() => {
      this.isVisible = true, this.loadIcon();
    }));
  }
  componentDidLoad() {
    this.didLoadIcon || this.loadIcon();
  }
  disconnectedCallback() {
    this.io && (this.io.disconnect(), this.io = void 0);
  }
  waitUntilVisible(o7, t2, n4) {
    if (!Boolean(this.lazy && "undefined" != typeof window && window.IntersectionObserver)) return n4();
    const i2 = this.io = new window.IntersectionObserver(((o8) => {
      o8[0].isIntersecting && (i2.disconnect(), this.io = void 0, n4());
    }), { rootMargin: t2 });
    i2.observe(o7);
  }
  loadIcon() {
    if (this.isVisible) {
      const t2 = ((t3) => {
        let n4 = l(t3.src);
        if (n4) return n4;
        if (n4 = c(t3.name, t3.icon, t3.mode, t3.ios, t3.md), n4) return ((t4, n5) => {
          const i2 = (() => {
            if ("undefined" == typeof window) return /* @__PURE__ */ new Map();
            if (!s2) {
              const o7 = window;
              o7.Ionicons = o7.Ionicons || {}, s2 = o7.Ionicons.map = o7.Ionicons.map || /* @__PURE__ */ new Map();
            }
            return s2;
          })().get(t4);
          if (i2) return i2;
          try {
            return G(`svg/${t4}.svg`);
          } catch (o7) {
            console.log("e", o7), console.warn(`[Ionicons Warning]: Could not load icon with name "${t4}". Ensure that the icon is registered using addIcons or that the icon SVG data is passed directly to the icon component.`, n5);
          }
        })(n4, t3);
        if (t3.icon) {
          if (n4 = l(t3.icon), n4) return n4;
          if (n4 = l(t3.icon[t3.mode]), n4) return n4;
        }
        return null;
      })(this);
      if (t2) {
        const o7 = v(t2, this.sanitize);
        g.has(o7) ? this.svgContent = g.get(o7) : ((o8, t3) => {
          const n4 = v(o8, t3);
          return b2.get(n4) || ("undefined" != typeof fetch && "undefined" != typeof document ? ((o9) => o9.startsWith("data:image/svg+xml"))(o8) && ((o9) => -1 !== o9.indexOf(";utf8,"))(o8) ? Promise.resolve((function(o9, t4) {
            w2 || (w2 = new DOMParser());
            const n5 = w2.parseFromString(o9, "text/html").querySelector("svg");
            if (n5) {
              const i2 = false !== t4 ? y(o9, n5.outerHTML) : n5.outerHTML;
              return g.set(v(o9, t4), i2), i2;
            }
            throw new Error(`Could not parse svg from ${o9}`);
          })(o8, t3)) : (function(o9, t4) {
            const n5 = v(o9, t4), i2 = fetch(o9).then(((i3) => i3.text().then(((i4) => {
              i4 && false !== t4 && (i4 = y(o9, i4));
              const e3 = i4 || "";
              return g.set(n5, e3), e3;
            })).catch((() => k(n5))))).catch((() => k(n5)));
            return b2.set(n5, i2), i2;
          })(o8, t3) : Promise.resolve(k(n4)));
        })(t2, this.sanitize).then((() => this.svgContent = g.get(o7))), this.didLoadIcon = true;
      }
    }
    this.iconName = c(this.name, this.icon, this.mode, this.ios, this.md);
  }
  render() {
    const { flipRtl: o7, iconName: t2, inheritedAttributes: n4, el: r5 } = this, s7 = this.mode || "md", c4 = !!t2 && (t2.includes("arrow") || t2.includes("chevron")) && false !== o7, l4 = o7 || c4;
    return Rt(_t, Object.assign({ key: "d2d2ba17fc8933d6e411bb95a1dc89accb12b909", role: "img", class: Object.assign(Object.assign({ [s7]: true }, I(this.color)), { [`icon-${this.size}`]: !!this.size, "flip-rtl": l4, "icon-rtl": l4 && (a5 = r5, a5 && "" !== a5.dir ? "rtl" === a5.dir.toLowerCase() : "rtl" === (null === document || void 0 === document ? void 0 : document.dir.toLowerCase())) }) }, n4), this.svgContent ? Rt("div", { class: "icon-inner", innerHTML: this.svgContent }) : Rt("div", { class: "icon-inner" }, Rt("slot", null)));
    var a5;
  }
  static get assetsDirs() {
    return ["svg"];
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] };
  }
  static get style() {
    return ":host{display:inline-block;width:1em;height:1em;font-size:1em;contain:layout style;fill:currentColor;-webkit-box-sizing:content-box !important;box-sizing:content-box !important}:host .ionicon{stroke:currentColor}.ionicon-fill-none{fill:none}.ionicon-stroke-width{stroke-width:var(--ionicon-stroke-width, 32px)}.icon-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%}.ionicon,svg{display:block;height:100%;width:100%}::slotted(*){font-size:inherit !important}@supports (background: -webkit-named-image(i)){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}@supports not selector(:dir(rtl)) and selector(:host-context([dir='rtl'])){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}:host(.flip-rtl):host-context([dir='rtl']) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}@supports selector(:dir(rtl)){:host(.flip-rtl:dir(rtl)) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}:host(.flip-rtl:dir(ltr)) .icon-inner{-webkit-transform:scaleX(1);transform:scaleX(1)}}:host(.icon-small){font-size:1.125rem !important}:host(.icon-large){font-size:2rem !important}:host(.ion-color){color:var(--ion-color-base) !important}:host(.ion-color-primary){--ion-color-base:var(--ion-color-primary, #3880ff)}:host(.ion-color-secondary){--ion-color-base:var(--ion-color-secondary, #0cd1e8)}:host(.ion-color-tertiary){--ion-color-base:var(--ion-color-tertiary, #f4a942)}:host(.ion-color-success){--ion-color-base:var(--ion-color-success, #10dc60)}:host(.ion-color-warning){--ion-color-base:var(--ion-color-warning, #ffce00)}:host(.ion-color-danger){--ion-color-base:var(--ion-color-danger, #f14141)}:host(.ion-color-light){--ion-color-base:var(--ion-color-light, #f4f5f8)}:host(.ion-color-medium){--ion-color-base:var(--ion-color-medium, #989aa2)}:host(.ion-color-dark){--ion-color-base:var(--ion-color-dark, #222428)}";
  }
}, [257, "ion-icon", { mode: [1025], color: [1], ios: [1], md: [1], flipRtl: [4, "flip-rtl"], name: [513], src: [1], icon: [8], size: [1], lazy: [4], sanitize: [4], svgContent: [32], isVisible: [32] }, void 0, { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] }]);
var z = () => "undefined" != typeof document && document.documentElement.getAttribute("mode") || "md";
var I = (o7) => o7 ? { "ion-color": true, [`ion-color-${o7}`]: true } : null;
function X() {
  "undefined" != typeof customElements && ["ion-icon"].forEach(((o7) => {
    "ion-icon" === o7 && (customElements.get(re(o7)) || customElements.define(re(o7), x));
  }));
}

// node_modules/@ionic/core/components/p-C7MB5Ifi.js
var m3 = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.__attachShadow(), this.type = "bounded";
  }
  async addRipple(t2, n4) {
    return new Promise(((e3) => {
      J((() => {
        const i2 = this.el.getBoundingClientRect(), o7 = i2.width, r5 = i2.height, s7 = Math.sqrt(o7 * o7 + r5 * r5), m4 = Math.max(r5, o7), u3 = this.unbounded ? m4 : s7 + f3, p3 = Math.floor(m4 * l2), d4 = u3 / p3;
        let b3 = t2 - i2.left, k2 = n4 - i2.top;
        this.unbounded && (b3 = 0.5 * o7, k2 = 0.5 * r5);
        const w3 = b3 - 0.5 * p3, y2 = k2 - 0.5 * p3, h3 = 0.5 * o7 - b3, g2 = 0.5 * r5 - k2;
        Y((() => {
          const t3 = document.createElement("div");
          t3.classList.add("ripple-effect");
          const n5 = t3.style;
          n5.top = y2 + "px", n5.left = w3 + "px", n5.width = n5.height = p3 + "px", n5.setProperty("--final-scale", `${d4}`), n5.setProperty("--translate-end", `${h3}px, ${g2}px`), (this.el.shadowRoot || this.el).appendChild(t3), setTimeout((() => {
            e3((() => {
              c2(t3);
            }));
          }), 325);
        }));
      }));
    }));
  }
  get unbounded() {
    return "unbounded" === this.type;
  }
  render() {
    const t2 = P(this);
    return Rt(_t, { key: "2302f087ab1c6755355736e4ca77309c5fdcf185", role: "presentation", class: { [t2]: true, unbounded: this.unbounded } });
  }
  get el() {
    return this;
  }
  static get style() {
    return ":host{left:0;right:0;top:0;bottom:0;position:absolute;contain:strict;pointer-events:none}:host(.unbounded){contain:layout size style}.ripple-effect{border-radius:50%;position:absolute;background-color:currentColor;color:inherit;contain:strict;opacity:0;-webkit-animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;will-change:transform, opacity;pointer-events:none}.fade-out{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1));-webkit-animation:150ms fadeOutAnimation forwards;animation:150ms fadeOutAnimation forwards}@-webkit-keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@-webkit-keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@-webkit-keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}@keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}";
  }
}, [1, "ion-ripple-effect", { type: [1], addRipple: [64] }]);
var c2 = (t2) => {
  t2.classList.add("fade-out"), setTimeout((() => {
    t2.remove();
  }), 200);
};
var f3 = 10;
var l2 = 0.5;
function u2() {
  "undefined" != typeof customElements && ["ion-ripple-effect"].forEach(((t2) => {
    "ion-ripple-effect" === t2 && (customElements.get(re(t2)) || customElements.define(re(t2), m3));
  }));
}

// node_modules/@ionic/core/components/p-B-hirT0v.js
var t = () => {
  let t2;
  return { lock: async () => {
    const e3 = t2;
    let n4;
    return t2 = new Promise(((t3) => n4 = t3)), void 0 !== e3 && await e3, n4;
  } };
};

// node_modules/@ionic/core/components/p-Dw85BH3u.js
var s3 = ({ overlay: s7, edge: n4 }) => Rt("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (o7) => ((o8, s8, n5) => {
  const e3 = o8.shadowRoot ? o8 : o8.querySelector(".ion-overlay-wrapper");
  if (!e3) return;
  const t2 = s8.relatedTarget, i2 = null !== t2 && t2 !== o8 && (o8.contains(t2) || true === o8.shadowRoot?.contains(t2));
  ("start" === n5 ? !i2 : i2) ? b(e3, o8) : w(e3, o8);
})(s7, o7, n4) });

// node_modules/@ionic/core/components/p-BahxLw_F.js
var c3 = Kn(class extends A {
  constructor(o7) {
    super(), false !== o7 && this.__registerHost(), this.__attachShadow(), this.ionBackdropTap = nn(this, "ionBackdropTap", 7), this.visible = true, this.tappable = true, this.stopPropagation = true;
  }
  onMouseDown(o7) {
    this.emitTap(o7);
  }
  emitTap(o7) {
    this.stopPropagation && (o7.preventDefault(), o7.stopPropagation()), this.tappable && this.ionBackdropTap.emit();
  }
  render() {
    const o7 = P(this);
    return Rt(_t, { key: "14141148f4a22371b8ad7cb9dcdc32398ec109aa", "aria-hidden": "true", class: { [o7]: true, "backdrop-hide": !this.visible, "backdrop-no-tappable": !this.tappable } });
  }
  static get style() {
    return { ios: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}", md: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}" };
  }
}, [33, "ion-backdrop", { visible: [4], tappable: [4], stopPropagation: [4, "stop-propagation"] }, [[2, "click", "onMouseDown"]]]);
function e2() {
  "undefined" != typeof customElements && ["ion-backdrop"].forEach(((o7) => {
    "ion-backdrop" === o7 && (customElements.get(re(o7)) || customElements.define(re(o7), c3));
  }));
}

// node_modules/@ionic/core/components/p-CVjyHLt4.js
var s4;
var n2;
!(function(t2) {
  t2.Heavy = "HEAVY", t2.Medium = "MEDIUM", t2.Light = "LIGHT";
})(s4 || (s4 = {})), (function(t2) {
  t2.Success = "SUCCESS", t2.Warning = "WARNING", t2.Error = "ERROR";
})(n2 || (n2 = {}));
var i = { getEngine() {
  const t2 = r3();
  if (t2?.isPluginAvailable("Haptics")) return t2.Plugins.Haptics;
}, available() {
  if (!this.getEngine()) return false;
  const t2 = r3();
  return "web" !== t2?.getPlatform() || "undefined" != typeof navigator && void 0 !== navigator.vibrate;
}, impact(t2) {
  const e3 = this.getEngine();
  e3 && e3.impact({ style: t2.style });
}, notification(t2) {
  const e3 = this.getEngine();
  e3 && e3.notification({ type: t2.type });
}, selection() {
  this.impact({ style: s4.Light });
}, selectionStart() {
  const t2 = this.getEngine();
  t2 && t2.selectionStart();
}, selectionChanged() {
  const t2 = this.getEngine();
  t2 && t2.selectionChanged();
}, selectionEnd() {
  const t2 = this.getEngine();
  t2 && t2.selectionEnd();
} };
var o4 = () => !!e.getBoolean("haptics", true) && i.available();
var a2 = (t2, e3) => {
  const s7 = new CustomEvent("ionHaptic", { bubbles: true, composed: true, cancelable: true, detail: e3 });
  return t2.dispatchEvent(s7), !s7.defaultPrevented && o4();
};
var l3 = (t2) => {
  a2(t2, { type: "selectionStart" }) && i.selectionStart();
};
var p2 = (t2) => {
  a2(t2, { type: "selectionChanged" }) && i.selectionChanged();
};
var r4 = (t2) => {
  a2(t2, { type: "selectionEnd" }), o4() && i.selectionEnd();
};

// node_modules/@ionic/core/components/p-CZZqW4mT.js
var s5 = (s7, a5, i2) => {
  let c4, d4;
  const m4 = (t2, o7, e3) => {
    if ("undefined" == typeof document) return;
    const n4 = document.elementFromPoint(t2, o7);
    n4 && i2(n4) && !n4.disabled ? n4 !== c4 && (u3(), p3(n4, e3)) : u3();
  }, p3 = (o7, e3) => {
    c4 = o7, d4 || (d4 = c4);
    const n4 = c4;
    Y((() => n4.classList.add("ion-activated"))), e3(s7);
  }, u3 = (o7 = false) => {
    if (!c4) return;
    const e3 = c4;
    Y((() => e3.classList.remove("ion-activated"))), o7 && d4 !== c4 && c4.click(), c4 = void 0;
  };
  return o({ el: a5, gestureName: "buttonActiveDrag", threshold: 0, onStart: (t2) => m4(t2.currentX, t2.currentY, l3), onMove: (t2) => m4(t2.currentX, t2.currentY, p2), onEnd: () => {
    u3(true), r4(s7), d4 = void 0;
  } });
};

// node_modules/@ionic/core/components/p-C4pmUq0F.js
var s6 = (e3, n4, o7) => {
  if (e3.nodeType === Node.TEXT_NODE) return e3.textContent ?? "";
  if (e3.nodeType !== Node.ELEMENT_NODE) return null;
  const r5 = e3, c4 = r5.tagName.toLowerCase(), i2 = `${n4}-${o7}`, l4 = { key: i2 };
  for (let t2 = 0; t2 < r5.attributes.length; t2++) {
    const e4 = r5.attributes.item(t2);
    l4[e4.name] = e4.value;
  }
  const $ = Array.from(r5.childNodes).map(((t2, e4) => s6(t2, i2, e4))).filter(((t2) => null !== t2));
  return Rt(c4, l4, $);
};
var n3 = (n4, o7, r5, c4 = false) => {
  const i2 = c4 ? "span" : "div", l4 = `${r5}-${n4}`;
  return n(o7), Rt(i2, { class: r5, key: l4 }, Array.from(o7.childNodes).map(((t2, e3) => s6(t2, l4, e3))));
};
var o5 = (e3, s7, o7 = false) => {
  const { id: r5, label: c4, startContent: i2, endContent: l4, description: $ } = e3, a5 = !!i2 || !!l4 || !!$, p3 = o7 ? "span" : "div";
  if (!(a5 || "string" != typeof c4 && c4)) return Rt(p3, { class: s7, key: `${s7}-${r5}` }, c4);
  const y2 = "string" != typeof c4 && c4 ? n3(r5, c4, `${s7}-text`, o7) : Rt(p3, { key: `${s7}-label-${r5}` }, c4);
  return a5 ? Rt(p3, { class: `${s7} ${s7}-has-rich-content`, key: `${s7}-${r5}` }, i2 && n3(r5, i2, "select-option-start", o7), Rt(p3, { class: "select-option-content", key: `${s7}-content-${r5}` }, y2, $ && Rt(p3, { class: "select-option-description", key: `${s7}-desc-${r5}` }, $)), l4 && n3(r5, l4, "select-option-end", o7)) : Rt(p3, { class: s7, key: `${s7}-${r5}` }, y2);
};

// node_modules/@ionic/core/components/p-BSQPZ79H.js
var a3 = (a5, o7, s7) => "ios" === a5 && "radio" === o7 && "modal" !== s7 ? "start" : "end";
var o6 = (a5, o7, s7) => "ios" === a5 && "radio" === o7 && "modal" !== s7 ? "space-between" : "start";

// node_modules/@ionic/core/components/p-CYrzCaGh.js
var P2 = (t2) => {
  const e3 = r(), i2 = r(), o7 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o7.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(1.1)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e3.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o7]);
};
var R = (t2) => {
  const e3 = r(), i2 = r(), o7 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o7.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: 0.99, transform: "scale(1)" }, { offset: 1, opacity: 0, transform: "scale(0.9)" }]), e3.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o7]);
};
var T = (t2) => {
  const e3 = r(), i2 = r(), o7 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o7.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(0.9)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e3.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o7]);
};
var M = (t2) => {
  const e3 = r(), i2 = r(), o7 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o7.addElement(t2.querySelector(".alert-wrapper")).fromTo("opacity", 0.99, 0), e3.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o7]);
};
var q = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.didPresent = nn(this, "ionAlertDidPresent", 7), this.willPresent = nn(this, "ionAlertWillPresent", 7), this.willDismiss = nn(this, "ionAlertWillDismiss", 7), this.didDismiss = nn(this, "ionAlertDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = dn(this), this.lockController = t(), this.triggerController = cn(), this.cancelButtonController = ln(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s), this.processedInputs = [], this.processedButtons = [], this.isButtonGroupWrapped = false, this.presented = false, this.hasController = false, this.keyboardClose = true, this.buttons = [], this.inputs = [], this.backdropDismiss = true, this.translucent = false, this.animated = true, this.isOpen = false, this.onCheckboxKeydown = (t3) => {
      "Enter" === t3.key && t3.preventDefault();
    }, this.onBackdropTap = () => {
      this.dismiss(void 0, an);
    }, this.dispatchCancelHandler = (t3) => {
      if (U(t3.detail.role)) {
        const t4 = this.cancelButtonController.getCancelButton(this.processedButtons);
        this.callButtonHandler(t4);
      }
    };
  }
  onIsOpenChange(t2, e3) {
    true === t2 && false === e3 ? this.present() : false === t2 && true === e3 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t2, el: e3, triggerController: i2 } = this;
    t2 && i2.addClickListener(e3, t2);
  }
  onKeydown(t2) {
    const e3 = new Set(this.processedInputs.map(((t3) => t3.type)));
    if (t2.target.classList.contains("alert-wrapper") && "Tab" === t2.key && t2.shiftKey) {
      t2.preventDefault();
      const e4 = this.wrapperEl?.querySelector(".alert-button:last-child");
      return void e4.focus();
    }
    if (!e3.has("radio") || t2.target && !this.el.contains(t2.target) || t2.target.classList.contains("alert-button")) return;
    const i2 = this.el.querySelectorAll(".alert-radio"), o7 = Array.from(i2).filter(((t3) => !t3.disabled)), r5 = o7.findIndex(((e4) => e4.id === t2.target.id));
    let a5;
    if (["ArrowDown", "ArrowRight"].includes(t2.key) && (a5 = r5 === o7.length - 1 ? o7[0] : o7[r5 + 1]), ["ArrowUp", "ArrowLeft"].includes(t2.key) && (a5 = 0 === r5 ? o7[o7.length - 1] : o7[r5 - 1]), a5 && o7.includes(a5)) {
      const t3 = this.processedInputs.find(((t4) => t4.id === a5?.id));
      t3 && (this.rbClick(t3), a5.focus());
    }
  }
  buttonsChanged() {
    this.processedButtons = this.buttons.map(((t2) => "string" == typeof t2 ? { text: t2, role: "cancel" === t2.toLowerCase() ? "cancel" : void 0 } : t2)), this.isButtonGroupWrapped = false, this.checkButtonGroupWrap();
  }
  inputsChanged() {
    const t2 = this.inputs, e3 = t2.find(((t3) => !t3.disabled)), i2 = t2.find(((t3) => t3.checked && !t3.disabled)) || e3, o7 = new Set(t2.map(((t3) => t3.type)));
    o7.has("checkbox") && o7.has("radio") && d(`[ion-alert] - Alert cannot mix input types: ${Array.from(o7.values()).join("/")}. Please see alert docs for more info.`), this.inputType = o7.values().next().value, this.processedInputs = t2.map(((t3, e4) => __spreadProps(__spreadValues({}, t3), { type: t3.type || "text", name: t3.name || `${e4}`, placeholder: t3.placeholder || "", checked: !!t3.checked, disabled: !!t3.disabled, id: t3.id || `alert-input-${this.overlayIndex}-${e4}`, cssClass: t3.cssClass ?? "", attributes: t3.attributes || {}, tabindex: "radio" === t3.type && t3 !== i2 ? -1 : 0 })));
  }
  connectedCallback() {
    N(this.el), this.triggerChanged(), this.setupButtonGroupResizeObserver(), this.setupButtonActiveGesture(), this.presented && Z(this.el);
  }
  componentWillLoad() {
    this.htmlAttributes?.id || S(this.el), this.inputsChanged(), this.buttonsChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener(), this.gesture && (this.gesture.destroy(), this.gesture = void 0), this.presented && J2(), this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = void 0;
  }
  setupButtonActiveGesture() {
    !this.gesture && "ios" === P(this) && this.wrapperEl && (this.gesture = s5(this.el, this.wrapperEl, ((t2) => t2.classList.contains("alert-button"))), this.gesture.enable(true));
  }
  componentWillRender() {
    const t2 = document.activeElement;
    this.focusedButton = t2 && this.buttonGroupEl?.contains(t2) ? t2 : void 0;
  }
  componentDidRender() {
    const { focusedButton: t2 } = this;
    t2?.isConnected && document.activeElement !== t2 && t2.focus(), this.focusedButton = void 0;
  }
  componentDidLoad() {
    this.setupButtonActiveGesture(), this.setupButtonGroupResizeObserver(), true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const t2 = await this.lockController.lock();
    await this.delegateController.attachViewToDom(), await _(this, "alertEnter", P2, T).then((() => {
      if (1 === this.buttons.length && 0 === this.inputs.length) {
        const t3 = this.wrapperEl?.querySelector(".alert-button");
        t3.focus();
      } else this.wrapperEl?.focus();
    })), t2();
  }
  async dismiss(t2, e3) {
    const i2 = await this.lockController.lock(), o7 = await H(this, t2, e3, "alertLeave", R, M);
    return o7 && this.delegateController.removeViewFromDom(), i2(), o7;
  }
  onDidDismiss() {
    return Q(this.el, "ionAlertDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionAlertWillDismiss");
  }
  rbClick(t2) {
    for (const e3 of this.processedInputs) e3.checked = e3 === t2, e3.tabindex = e3 === t2 ? 0 : -1;
    this.activeId = t2.id, nn2(t2.handler, t2), Vn(this);
  }
  cbClick(t2) {
    t2.checked = !t2.checked, nn2(t2.handler, t2), Vn(this);
  }
  async buttonClick(t2) {
    const e3 = t2.role, i2 = this.getValues();
    if (U(e3)) return this.cancelButtonController.setPressedButton(t2), this.dismiss({ values: i2 }, e3);
    const o7 = await this.callButtonHandler(t2, i2);
    return false !== o7 && this.dismiss(__spreadValues({ values: i2 }, o7), t2.role);
  }
  async callButtonHandler(t2, e3) {
    if (t2?.handler) {
      const i2 = await nn2(t2.handler, e3);
      if (false === i2) return false;
      if ("object" == typeof i2) return i2;
    }
    return {};
  }
  getValues() {
    if (0 === this.processedInputs.length) return;
    if ("radio" === this.inputType) {
      const t3 = this.processedInputs.find(((t4) => !!t4.checked));
      return t3 ? t3.value : void 0;
    }
    if ("checkbox" === this.inputType) return this.processedInputs.filter(((t3) => t3.checked)).map(((t3) => t3.value));
    const t2 = {};
    return this.processedInputs.forEach(((e3) => {
      t2[e3.name] = e3.value || "";
    })), t2;
  }
  renderAlertInputs() {
    switch (this.inputType) {
      case "checkbox":
        return this.renderCheckbox();
      case "radio":
        return this.renderRadio();
      default:
        return this.renderInput();
    }
  }
  renderCheckbox() {
    const t2 = this.processedInputs, e3 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-checkbox-group" }, t2.map(((t3) => {
      const i2 = t3, o7 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a3(e3, "checkbox"), a5 = o6(e3, "checkbox");
      return Rt("button", { type: "button", onClick: () => this.cbClick(t3), onKeyDown: this.onCheckboxKeydown, "aria-checked": `${t3.checked}`, id: t3.id, disabled: t3.disabled, tabIndex: t3.tabindex, role: "checkbox", class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-tappable": true, "alert-checkbox": true, "alert-checkbox-button": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-checkbox-button-disabled": t3.disabled || false }) }, Rt("div", { class: { "alert-button-inner": true, [`checkbox-label-placement-${i2.labelPlacement ?? r5}`]: true, [`checkbox-justify-${i2.justify ?? a5}`]: true } }, Rt("div", { class: "alert-checkbox-icon" }, Rt("div", { class: "alert-checkbox-inner" })), o5(o7, "alert-checkbox-label")), "md" === e3 && Rt("ion-ripple-effect", null));
    })));
  }
  renderRadio() {
    const t2 = this.processedInputs, e3 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-radio-group", role: "radiogroup", "aria-activedescendant": this.activeId }, t2.map(((t3) => {
      const i2 = t3, o7 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a3(e3, "radio"), a5 = o6(e3, "radio");
      return Rt("button", { type: "button", onClick: () => this.rbClick(t3), "aria-checked": `${t3.checked}`, disabled: t3.disabled, id: t3.id, tabIndex: t3.tabindex, class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-radio-button": true, "alert-tappable": true, "alert-radio": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-radio-button-disabled": t3.disabled || false }), role: "radio" }, Rt("div", { class: { "alert-button-inner": true, [`radio-label-placement-${i2.labelPlacement ?? r5}`]: true, [`radio-justify-${i2.justify ?? a5}`]: true } }, Rt("div", { class: "alert-radio-icon" }, Rt("div", { class: "alert-radio-inner" })), o5(o7, "alert-radio-label")));
    })));
  }
  renderInput() {
    const t2 = this.processedInputs;
    return 0 === t2.length ? null : Rt("div", { class: "alert-input-group" }, t2.map(((t3) => Rt("div", { class: "alert-input-wrapper" }, "textarea" === t3.type ? Rt("textarea", __spreadProps(__spreadValues({ placeholder: t3.placeholder, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: G2(t3), onInput: (e3) => {
      t3.value = e3.target.value, t3.attributes?.onInput && t3.attributes.onInput(e3);
    } })) : Rt("input", __spreadProps(__spreadValues({ placeholder: t3.placeholder, type: t3.type, min: t3.min, max: t3.max, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: G2(t3), onInput: (e3) => {
      t3.value = e3.target.value, t3.attributes?.onInput && t3.attributes.onInput(e3);
    } }))))));
  }
  setupButtonGroupResizeObserver() {
    this.buttonGroupEl && "undefined" != typeof ResizeObserver && (this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = new ResizeObserver((() => this.checkButtonGroupWrap())), this.buttonGroupResizeObserver.observe(this.buttonGroupEl), this.checkButtonGroupWrap());
  }
  checkButtonGroupWrap() {
    f((() => {
      if (!this.buttonGroupResizeObserver) return;
      const t2 = this.buttonGroupEl;
      if (!t2) return;
      const e3 = Array.from(t2.querySelectorAll(".alert-button"));
      if (e3.length < 2) return void (this.isButtonGroupWrapped = false);
      const i2 = e3[0].offsetTop;
      this.isButtonGroupWrapped = e3.some(((t3) => t3.offsetTop !== i2));
    }));
  }
  renderAlertButtons() {
    const { processedButtons: t2, isButtonGroupWrapped: e3 } = this, i2 = P(this), o7 = t2.length > 2 || e3, r5 = { "alert-button-group": true, "alert-button-group-vertical": o7 }, a5 = o7 ? [...t2.filter(((t3) => "cancel" !== t3.role)), ...t2.filter(((t3) => "cancel" === t3.role))] : t2;
    return Rt("div", { class: r5, ref: (t3) => this.buttonGroupEl = t3 }, a5.map(((e4) => Rt("button", __spreadProps(__spreadValues({}, e4.htmlAttributes), { key: t2.indexOf(e4), type: "button", id: e4.id, class: V(e4), tabIndex: 0, onClick: () => this.buttonClick(e4) }), Rt("span", { class: "alert-button-inner" }, e4.text), "md" === i2 && Rt("ion-ripple-effect", null)))));
  }
  renderAlertMessage(t2) {
    const { customHTMLEnabled: e3, message: i2 } = this;
    return e3 ? Rt("div", { id: t2, class: "alert-message", innerHTML: o2(i2) }) : Rt("div", { id: t2, class: "alert-message" }, i2);
  }
  render() {
    const { overlayIndex: t2, header: e3, subHeader: i2, message: o7, htmlAttributes: r5 } = this, a5 = P(this), l4 = `alert-${t2}-hdr`, c4 = `alert-${t2}-msg`, d4 = `alert-${t2}-sub-hdr`, p3 = this.inputs.length > 0 || this.buttons.length > 0 ? "alertdialog" : "alert", b3 = e3 && i2 ? `${l4} ${d4}` : e3 ? l4 : i2 ? d4 : null;
    return Rt(_t, { key: "d5070acf01a3d0e287ab7be5af54920dfa677d6c", tabindex: "-1", style: { zIndex: `${2e4 + t2}` }, class: __spreadProps(__spreadValues({}, r2(this.cssClass)), { [a5]: true, "overlay-hidden": true, "alert-translucent": this.translucent }), onIonAlertWillDismiss: this.dispatchCancelHandler, onIonBackdropTap: this.onBackdropTap }, Rt("ion-backdrop", { key: "2a02c4b2df04842959b0c56bc57ba8d26600ceb1", tappable: this.backdropDismiss }), Rt(s3, { key: "f9cc9c69b388e2b6d8aa45a74e53688e2c516a10", overlay: this.el, edge: "start" }), Rt("div", __spreadValues({ key: "8fc7c25bfd1d5334fc3ae474b955116aaabcd0ac", class: "alert-wrapper ion-overlay-wrapper", role: p3, "aria-modal": "true", "aria-labelledby": b3, "aria-describedby": void 0 !== o7 ? c4 : null, tabindex: "0", ref: (t3) => this.wrapperEl = t3 }, r5), Rt("div", { key: "2da0798ee5f639ccdeb4ead44088ca0313f3be48", class: "alert-head" }, e3 && Rt("h2", { key: "9d8f25b518ff3657c8471fdba793251a5e59c446", id: l4, class: "alert-title" }, e3), i2 && !e3 && Rt("h2", { key: "69512cb67b41b7b09434ee6e2812e939f8218fb4", id: d4, class: "alert-sub-title" }, i2), i2 && e3 && Rt("h3", { key: "9c458e780390bae1cfc2f949d593ae1935cc9534", id: d4, class: "alert-sub-title" }, i2)), this.renderAlertMessage(c4), this.renderAlertInputs(), this.renderAlertButtons()), Rt(s3, { key: "627c71394a504e15b07ade9635f0db1f23286c21", overlay: this.el, edge: "end" }));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] };
  }
  static get style() {
    return { ios: '.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-ios,.alert-checkbox-label-text.sc-ion-alert-ios,.alert-radio-label-text.sc-ion-alert-ios,.select-option-label-text.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-ios:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>svg.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>svg.sc-ion-alert-ios{width:44px;height:44px}.select-option-start.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios{font-size:28px}.action-sheet-button-label-text.sc-ion-alert-ios{-ms-flex-pack:center;justify-content:center}.select-option-has-rich-content.sc-ion-alert-ios{-webkit-padding-end:16px;padding-inline-end:16px}.sc-ion-alert-ios-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-ios-h{display:none}.alert-top.sc-ion-alert-ios-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-ios,.alert-radio-label.sc-ion-alert-ios{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-message.sc-ion-alert-ios::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap;width:100%}.alert-button-group-vertical.sc-ion-alert-ios{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-ios,.alert-tappable.ion-focused.sc-ion-alert-ios{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-ios,.checkbox-label-placement-start.sc-ion-alert-ios{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-ios,.checkbox-label-placement-end.sc-ion-alert-ios{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-ios,.checkbox-justify-start.sc-ion-alert-ios{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-ios,.checkbox-justify-end.sc-ion-alert-ios{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-ios,.checkbox-justify-space-between.sc-ion-alert-ios{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-ios,.alert-checkbox-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios,.alert-radio-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-ios,.alert-checkbox.sc-ion-alert-ios,.alert-input.sc-ion-alert-ios,.alert-radio.sc-ion-alert-ios{outline:none}.alert-radio-icon.sc-ion-alert-ios,.alert-checkbox-icon.sc-ion-alert-ios,.alert-checkbox-inner.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-ios{min-height:37px;resize:none}.sc-ion-alert-ios-h{--background:var(--ion-overlay-background-color, var(--ion-color-step-100, var(--ion-background-color-step-100, #f9f9f9)));--max-width:clamp(270px, 16.875rem, 324px);--backdrop-opacity:var(--ion-backdrop-opacity, 0.3);font-size:max(14px, 0.875rem)}.alert-wrapper.sc-ion-alert-ios{border-radius:13px;-webkit-box-shadow:none;box-shadow:none;overflow:hidden}.alert-button.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{pointer-events:none}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){.alert-translucent.sc-ion-alert-ios-h .alert-wrapper.sc-ion-alert-ios{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.9);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}}.alert-head.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:12px;padding-bottom:7px;text-align:center}.alert-title.sc-ion-alert-ios{margin-top:8px;color:var(--ion-text-color, #000);font-size:max(17px, 1.0625rem);font-weight:600}.alert-sub-title.sc-ion-alert-ios{color:var(--ion-color-step-600, var(--ion-text-color-step-400, #666666));font-size:max(14px, 0.875rem)}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0;padding-bottom:21px;color:var(--ion-text-color, #000);font-size:max(13px, 0.8125rem);text-align:center}.alert-message.sc-ion-alert-ios{max-height:240px}.alert-message.sc-ion-alert-ios:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:12px}.alert-input.sc-ion-alert-ios{border-radius:7px;margin-top:10px;-webkit-padding-start:7px;padding-inline-start:7px;-webkit-padding-end:7px;padding-inline-end:7px;padding-top:7px;padding-bottom:7px;border:0.55px solid var(--ion-color-step-250, var(--ion-background-color-step-250, #bfbfbf));background-color:var(--ion-background-color, #fff);-webkit-appearance:none;-moz-appearance:none;appearance:none;font-size:1rem}.alert-input.sc-ion-alert-ios::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-clear{display:none}.alert-input.sc-ion-alert-ios::-webkit-date-and-time-value{height:18px}.alert-radio-group.sc-ion-alert-ios,.alert-checkbox-group.sc-ion-alert-ios{-ms-scroll-chaining:none;overscroll-behavior:contain;max-height:240px;border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);overflow-y:auto;-webkit-overflow-scrolling:touch}.alert-tappable.sc-ion-alert-ios{min-height:44px}.alert-radio-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}[aria-checked=true].sc-ion-alert-ios .alert-radio-label.sc-ion-alert-ios{color:var(--ion-color-primary, #0054e9)}.alert-radio-icon.sc-ion-alert-ios{position:relative;-ms-flex-negative:0;flex-shrink:0;min-width:30px}[aria-checked=true].sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{top:-7px;position:absolute;width:6px;height:12px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-end.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-end:7px}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-start.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-start:7px}.alert-checkbox-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}.alert-checkbox-icon.sc-ion-alert-ios{border-radius:50%;margin-top:10px;margin-bottom:10px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:min(1.375rem, 55.836px);height:min(1.375rem, 55.836px);border-width:0.125rem;border-style:solid;border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-250, var(--ion-background-color-step-250, #c8c7cc))));background-color:var(--ion-item-background, var(--ion-background-color, #fff));contain:strict}.checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:6px;margin-inline-end:6px}.checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:6px;margin-inline-start:6px;-webkit-margin-end:16px;margin-inline-end:16px}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{top:calc(min(1.375rem, 55.836px) / 8);position:absolute;width:calc(min(1.375rem, 55.836px) / 6 + 1px);height:calc(min(1.375rem, 55.836px) * 0.5);-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:0.125rem;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-background-color, #fff)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-start:calc(min(1.375rem, 55.836px) / 3)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-end:calc(min(1.375rem, 55.836px) / 3)}.alert-button-group.sc-ion-alert-ios{-webkit-margin-end:-0.55px;margin-inline-end:-0.55px}.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios{border-right:none}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}}[dir=rtl].sc-ion-alert-ios .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}@supports selector(:dir(rtl)){.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:none}}.alert-button.sc-ion-alert-ios{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;border-radius:0;-ms-flex:1 1 auto;flex:1 1 auto;min-width:50%;height:max(44px, 2.75rem);border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);background-color:transparent;color:var(--ion-color-primary, #0054e9);font-size:max(17px, 1.0625rem);overflow:hidden}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child{border-right:0}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:first-child{border-right:0}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:first-child:dir(rtl){border-right:0}}.alert-button.sc-ion-alert-ios:last-child{border-right:0;font-weight:bold}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}.alert-button.ion-activated.sc-ion-alert-ios{background-color:rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.1)}.alert-button-role-destructive.sc-ion-alert-ios,.alert-button-role-destructive.ion-activated.sc-ion-alert-ios,.alert-button-role-destructive.ion-focused.sc-ion-alert-ios{color:var(--ion-color-danger, #c5000f)}', md: '.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-md,.alert-checkbox-label-text.sc-ion-alert-md,.alert-radio-label-text.sc-ion-alert-md,.select-option-label-text.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-md,.select-option-end.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-md:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-md [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-md [part~="label"],.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-md>ion-avatar.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-avatar.sc-ion-alert-md{width:40px;height:40px}.select-option-start.sc-ion-alert-md>ion-icon.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-icon.sc-ion-alert-md{font-size:24px}.select-option-start.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md{width:56px;height:56px}.select-option-start.sc-ion-alert-md>video.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>video.sc-ion-alert-md{width:114px;height:56px}.sc-ion-alert-md-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-md-h{display:none}.alert-top.sc-ion-alert-md-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-md,.alert-radio-label.sc-ion-alert-md{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-md::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-md::-webkit-scrollbar,.alert-message.sc-ion-alert-md::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap;width:100%}.alert-button-group-vertical.sc-ion-alert-md{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-md,.alert-tappable.ion-focused.sc-ion-alert-md{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-md,.checkbox-label-placement-start.sc-ion-alert-md{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-md,.checkbox-label-placement-end.sc-ion-alert-md{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-md,.checkbox-justify-start.sc-ion-alert-md{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-md,.checkbox-justify-end.sc-ion-alert-md{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-md,.checkbox-justify-space-between.sc-ion-alert-md{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-md,.alert-checkbox-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md,.alert-radio-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-md,.alert-checkbox.sc-ion-alert-md,.alert-input.sc-ion-alert-md,.alert-radio.sc-ion-alert-md{outline:none}.alert-radio-icon.sc-ion-alert-md,.alert-checkbox-icon.sc-ion-alert-md,.alert-checkbox-inner.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-md{min-height:37px;resize:none}.sc-ion-alert-md-h{--background:var(--ion-overlay-background-color, var(--ion-background-color, #fff));--max-width:280px;--backdrop-opacity:var(--ion-backdrop-opacity, 0.32);font-size:0.875rem}.alert-wrapper.sc-ion-alert-md{border-radius:4px;-webkit-box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12)}.alert-head.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:15px;text-align:start}.alert-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1.25rem;font-weight:500}.alert-sub-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1rem}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:20px;color:var(--ion-color-step-550, var(--ion-text-color-step-450, #737373))}.alert-message.sc-ion-alert-md{font-size:1rem}@media screen and (max-width: 767px){.alert-message.sc-ion-alert-md{max-height:266px}}.alert-message.sc-ion-alert-md:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-head.sc-ion-alert-md+.alert-message.sc-ion-alert-md{padding-top:0}.alert-input.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:5px;border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));color:var(--ion-text-color, #000)}.alert-input.sc-ion-alert-md::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-clear{display:none}.alert-input.sc-ion-alert-md:focus{margin-bottom:4px;border-bottom:2px solid var(--ion-color-primary, #0054e9)}.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{position:relative;border-top:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));overflow:auto}@media screen and (max-width: 767px){.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{max-height:266px}}.alert-tappable.sc-ion-alert-md{position:relative;min-height:48px}.alert-radio-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 20px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.radio-label-placement-end.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-radio-icon.sc-ion-alert-md{top:0;border-radius:50%;display:block;position:relative;-ms-flex-negative:0;flex-shrink:0;width:20px;height:20px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373))}.radio-label-placement-end.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-start:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-end:24px}.alert-radio-inner.sc-ion-alert-md{top:3px;border-radius:50%;position:absolute;width:10px;height:10px;-webkit-transform:scale3d(0, 0, 0);transform:scale3d(0, 0, 0);-webkit-transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);background-color:var(--ion-color-primary, #0054e9)}.alert-radio-inner.sc-ion-alert-md{inset-inline-start:3px}[aria-checked=true].sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626))}[aria-checked=true].sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-radio-inner.sc-ion-alert-md{-webkit-transform:scale3d(1, 1, 1);transform:scale3d(1, 1, 1)}.alert-checkbox-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 16px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-checkbox-icon.sc-ion-alert-md{top:0;border-radius:2px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:16px;height:16px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373));contain:strict}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-start:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-end:24px}[aria-checked=true].sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{top:0;position:absolute;width:6px;height:10px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary-contrast, #fff)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{inset-inline-start:3px}.alert-button-group.sc-ion-alert-md{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;padding-top:8px;padding-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-pack:end;justify-content:flex-end}.alert-button.sc-ion-alert-md{border-radius:2px;-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:8px;margin-inline-end:8px;margin-top:0;margin-bottom:0;-webkit-padding-start:10px;padding-inline-start:10px;-webkit-padding-end:10px;padding-inline-end:10px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;color:var(--ion-color-primary, #0054e9);font-weight:500;text-align:end;text-transform:uppercase;overflow:hidden}.alert-button-group.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{-ms-flex-pack:end;justify-content:flex-end}@media screen and (min-width: 768px){.sc-ion-alert-md-h{--max-width:min(100vw - 96px, 560px);--max-height:min(100vh - 96px, 560px)}}' };
  }
}, [34, "ion-alert", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], keyboardClose: [4, "keyboard-close"], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], header: [1], subHeader: [1, "sub-header"], message: [1], buttons: [16], inputs: [1040], backdropDismiss: [4, "backdrop-dismiss"], translucent: [4], animated: [4], htmlAttributes: [16], isOpen: [4, "is-open"], trigger: [1], isButtonGroupWrapped: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, [[4, "keydown", "onKeydown"]], { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] }]);
var G2 = (t2) => __spreadValues(__spreadValues({ "alert-input": true, "alert-input-disabled": (t2.attributes?.disabled ?? t2.disabled) || false }, r2(t2.cssClass)), r2(t2.attributes ? t2.attributes.class?.toString() : ""));
var V = (t2) => __spreadValues({ "alert-button": true, "ion-focusable": true, "ion-activatable": true, [`alert-button-role-${t2.role}`]: void 0 !== t2.role }, r2(t2.cssClass));
function Z2() {
  "undefined" != typeof customElements && ["ion-alert", "ion-backdrop", "ion-ripple-effect"].forEach(((t2) => {
    switch (t2) {
      case "ion-alert":
        customElements.get(re(t2)) || customElements.define(re(t2), q);
        break;
      case "ion-backdrop":
        customElements.get(re(t2)) || e2();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t2)) || u2();
    }
  }));
}

// node_modules/@ionic/core/components/ion-alert.js
var a4 = Z2;

// node_modules/@ionic/angular/dist/standalone/providers/alert-controller.js
var AlertController = class _AlertController extends OverlayBaseController {
  constructor() {
    super(B);
    a4();
  }
  /** @nocollapse */
  static \u0275fac = function AlertController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AlertController,
    factory: _AlertController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// node_modules/@ionic/core/components/ion-toast.js
var A2 = (t2, o7) => Math.floor(t2 / 2 - o7 / 2);
var W = (t2, o7) => {
  const e3 = r(), i2 = r(), { position: a5, top: s7, bottom: n4 } = o7, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a5) {
    case "top":
      i2.fromTo("transform", "translateY(-100%)", `translateY(${s7})`);
      break;
    case "middle":
      const o8 = A2(t2.clientHeight, r5.clientHeight);
      r5.style.top = o8 + "px", i2.fromTo("opacity", 0.01, 1);
      break;
    default:
      i2.fromTo("transform", "translateY(100%)", `translateY(${n4})`);
  }
  return e3.easing("cubic-bezier(.155,1.105,.295,1.12)").duration(400).addAnimation(i2);
};
var H2 = (t2, o7) => {
  const e3 = r(), i2 = r(), { position: a5, top: s7, bottom: n4 } = o7, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a5) {
    case "top":
      i2.fromTo("transform", `translateY(${s7})`, "translateY(-100%)");
      break;
    case "middle":
      i2.fromTo("opacity", 0.99, 0);
      break;
    default:
      i2.fromTo("transform", `translateY(${n4})`, "translateY(100%)");
  }
  return e3.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(i2);
};
var O = (t2, o7) => {
  const e3 = r(), i2 = r(), { position: a5, top: s7, bottom: n4 } = o7, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a5) {
    case "top":
      r5.style.setProperty("transform", `translateY(${s7})`), i2.fromTo("opacity", 0.01, 1);
      break;
    case "middle":
      const o8 = A2(t2.clientHeight, r5.clientHeight);
      r5.style.top = o8 + "px", i2.fromTo("opacity", 0.01, 1);
      break;
    default:
      r5.style.setProperty("transform", `translateY(${n4})`), i2.fromTo("opacity", 0.01, 1);
  }
  return e3.easing("cubic-bezier(.36,.66,.04,1)").duration(400).addAnimation(i2);
};
var B2 = (t2) => {
  const o7 = r(), e3 = r(), i2 = m(t2).querySelector(".toast-wrapper");
  return e3.addElement(i2).fromTo("opacity", 0.99, 0), o7.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(e3);
};
var G3 = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.__attachShadow(), this.didPresent = nn(this, "ionToastDidPresent", 7), this.willPresent = nn(this, "ionToastWillPresent", 7), this.willDismiss = nn(this, "ionToastWillDismiss", 7), this.didDismiss = nn(this, "ionToastDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = dn(this), this.lockController = t(), this.triggerController = cn(), this.cancelButtonController = ln(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s), this.presented = false, this.revealContentToScreenReader = false, this.hasController = false, this.duration = e.getNumber("toastDuration", 0), this.layout = "baseline", this.keyboardClose = false, this.position = "bottom", this.translucent = false, this.animated = true, this.isOpen = false, this.dispatchCancelHandler = (t3) => {
      if (U(t3.detail.role)) {
        const t4 = this.cancelButtonController.getCancelButton(this.getButtons());
        this.callButtonHandler(t4);
      }
    }, this.createSwipeGesture = (t3) => {
      const o7 = this.gesture = ((t4, o8, e3) => {
        const i2 = m(t4).querySelector(".toast-wrapper"), a5 = t4.clientHeight, s7 = i2.getBoundingClientRect();
        let n4 = 0;
        const r5 = "middle" === t4.position ? 0.5 : 0, d4 = "top" === t4.position ? -1 : 1, l4 = A2(a5, s7.height), c4 = [{ offset: 0, transform: `translateY(-${l4 + s7.height}px)` }, { offset: 0.5, transform: "translateY(0px)" }, { offset: 1, transform: `translateY(${l4 + s7.height}px)` }], h3 = r("toast-swipe-to-dismiss-animation").addElement(i2).duration(100);
        switch (t4.position) {
          case "middle":
            n4 = a5 + s7.height, h3.keyframes(c4), h3.progressStart(true, 0.5);
            break;
          case "top":
            n4 = s7.bottom, h3.keyframes([{ offset: 0, transform: `translateY(${o8.top})` }, { offset: 1, transform: "translateY(-100%)" }]), h3.progressStart(true, 0);
            break;
          default:
            n4 = a5 - s7.top, h3.keyframes([{ offset: 0, transform: `translateY(${o8.bottom})` }, { offset: 1, transform: "translateY(100%)" }]), h3.progressStart(true, 0);
        }
        const b3 = (t5) => t5 * d4 / n4, u3 = o({ el: i2, gestureName: "toast-swipe-to-dismiss", gesturePriority: rn, direction: "y", onMove: (t5) => {
          const o9 = r5 + b3(t5.deltaY);
          h3.progressStep(o9);
        }, onEnd: (o9) => {
          const a6 = o9.velocityY, s8 = (o9.deltaY + 1e3 * a6) / n4 * d4;
          u3.enable(false);
          let r6 = true, p3 = 1, m4 = 0, g2 = 0;
          if ("middle" === t4.position) {
            r6 = s8 >= 0.25 || s8 <= -0.25, p3 = 1, m4 = 0;
            const t5 = i2.getBoundingClientRect(), e4 = t5.top - l4, a7 = (l4 + t5.height) * (o9.deltaY <= 0 ? -1 : 1);
            h3.keyframes([{ offset: 0, transform: `translateY(${e4 + "px"})` }, { offset: 1, transform: `translateY(${r6 ? a7 + "px" : "0px"})` }]), g2 = a7 - e4;
          } else r6 = s8 >= 0.5, p3 = r6 ? 1 : 0, m4 = b3(o9.deltaY), g2 = (r6 ? 1 - m4 : m4) * n4;
          const f4 = Math.min(Math.abs(g2) / Math.abs(a6), 200);
          h3.onFinish((() => {
            r6 ? (e3(), h3.destroy()) : ("middle" === t4.position ? h3.keyframes(c4).progressStart(true, 0.5) : h3.progressStart(true, 0), u3.enable(true));
          }), { oneTimeCallback: true }).progressEnd(p3, m4, f4);
        } });
        return u3;
      })(this.el, t3, (() => {
        this.dismiss(void 0, sn);
      }));
      o7.enable(true);
    }, this.destroySwipeGesture = () => {
      const { gesture: t3 } = this;
      void 0 !== t3 && (t3.destroy(), this.gesture = void 0);
    }, this.prefersSwipeGesture = () => {
      const { swipeGesture: t3 } = this;
      return "vertical" === t3;
    };
  }
  swipeGestureChanged() {
    this.destroySwipeGesture(), this.presented && this.prefersSwipeGesture() && this.createSwipeGesture(this.lastPresentedPosition);
  }
  onIsOpenChange(t2, o7) {
    true === t2 && false === o7 ? this.present() : false === t2 && true === o7 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t2, el: o7, triggerController: e3 } = this;
    t2 && e3.addClickListener(o7, t2);
  }
  connectedCallback() {
    N(this.el), this.triggerChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener();
  }
  componentWillLoad() {
    this.htmlAttributes?.id || S(this.el);
  }
  componentDidLoad() {
    true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const o7 = await this.lockController.lock();
    await this.delegateController.attachViewToDom();
    const { el: e3, position: i2 } = this, a5 = (function(o8, e4, i3, a6) {
      let s7;
      if (s7 = "md" === i3 ? "top" === o8 ? 8 : -8 : "top" === o8 ? 10 : -10, e4 && d2) {
        !(function(o9, e5) {
          null === o9.offsetParent && d("[ion-toast] - The positionAnchor element for ion-toast was found in the DOM, but appears to be hidden. This may lead to unexpected positioning of the toast.", e5);
        })(e4, a6);
        const i4 = e4.getBoundingClientRect();
        return "top" === o8 ? s7 += i4.bottom : "bottom" === o8 && (s7 -= d2.innerHeight - i4.top), { top: s7 + "px", bottom: s7 + "px" };
      }
      return { top: `calc(${s7}px + var(--ion-safe-area-top, 0px))`, bottom: `calc(${s7}px - var(--ion-safe-area-bottom, 0px))` };
    })(i2, this.getAnchorElement(), P(this), e3);
    this.lastPresentedPosition = a5, await _(this, "toastEnter", W, O, { position: i2, top: a5.top, bottom: a5.bottom }), this.revealContentToScreenReader = true, this.duration > 0 && (this.durationTimeout = setTimeout((() => this.dismiss(void 0, "timeout")), this.duration)), this.prefersSwipeGesture() && this.createSwipeGesture(a5), o7();
  }
  async dismiss(t2, o7) {
    const e3 = await this.lockController.lock(), { durationTimeout: i2, position: a5, lastPresentedPosition: s7 } = this;
    i2 && clearTimeout(i2);
    const n4 = await H(this, t2, o7, "toastLeave", H2, B2, { position: a5, top: s7?.top ?? "", bottom: s7?.bottom ?? "" });
    return n4 && (this.delegateController.removeViewFromDom(), this.revealContentToScreenReader = false), this.lastPresentedPosition = void 0, this.destroySwipeGesture(), e3(), n4;
  }
  onDidDismiss() {
    return Q(this.el, "ionToastDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionToastWillDismiss");
  }
  getButtons() {
    return this.buttons ? this.buttons.map(((t2) => "string" == typeof t2 ? { text: t2 } : t2)) : [];
  }
  getAnchorElement() {
    const { position: o7, positionAnchor: i2, el: a5 } = this;
    if (void 0 !== i2) if ("middle" !== o7 || void 0 === i2) {
      if ("string" == typeof i2) {
        const o8 = document.getElementById(i2);
        return null === o8 ? void d(`[ion-toast] - An anchor element with an ID of "${i2}" was not found in the DOM.`, a5) : o8;
      }
      if (i2 instanceof A) return i2;
      d("[ion-toast] - Invalid positionAnchor value:", i2, a5);
    } else d('[ion-toast] - The positionAnchor property is ignored when using position="middle".', this.el);
  }
  async buttonClick(t2) {
    const o7 = t2.role;
    return U(o7) ? (this.cancelButtonController.setPressedButton(t2), this.dismiss(void 0, o7)) : await this.callButtonHandler(t2) ? this.dismiss(void 0, o7) : Promise.resolve();
  }
  async callButtonHandler(t2) {
    if (t2?.handler) try {
      if (false === await nn2(t2.handler)) return false;
    } catch (t3) {
      h("[ion-toast] - Exception in callButtonHandler:", t3);
    }
    return true;
  }
  renderButtons(t2, o7) {
    if (0 === t2.length) return;
    const e3 = P(this);
    return Rt("div", { class: { "toast-button-group": true, ["toast-button-group-" + o7]: true } }, t2.map(((t3) => Rt("button", __spreadProps(__spreadValues({}, t3.htmlAttributes), { type: "button", class: L(t3), tabIndex: 0, onClick: () => this.buttonClick(t3), part: R2(t3) }), Rt("div", { class: "toast-button-inner" }, t3.icon && Rt("ion-icon", { "aria-hidden": "true", icon: t3.icon, slot: void 0 === t3.text ? "icon-only" : void 0, class: "toast-button-icon" }), t3.text), "md" === e3 && Rt("ion-ripple-effect", { type: void 0 !== t3.icon && void 0 === t3.text ? "unbounded" : "bounded" })))));
  }
  renderToastMessage(t2, o7 = null) {
    const { customHTMLEnabled: e3, message: i2 } = this;
    return e3 ? Rt("div", { key: t2, "aria-hidden": o7, class: "toast-message", part: "message", innerHTML: o2(i2) }) : Rt("div", { key: t2, "aria-hidden": o7, class: "toast-message", part: "message" }, i2);
  }
  renderHeader(t2, o7 = null) {
    return Rt("div", { key: t2, class: "toast-header", "aria-hidden": o7, part: "header" }, this.header);
  }
  render() {
    const { layout: o7, el: e3, revealContentToScreenReader: i2, header: a5, message: s7 } = this, d4 = this.getButtons(), l4 = d4.filter(((t2) => "start" === t2.side)), p3 = d4.filter(((t2) => "start" !== t2.side)), c4 = P(this), h3 = { "toast-wrapper": true, ["toast-" + this.position]: true, ["toast-layout-" + o7]: true };
    return "stacked" === o7 && l4.length > 0 && p3.length > 0 && d("[ion-toast] - This toast is using start and end buttons with the stacked toast layout. We recommend following the best practice of using either start or end buttons with the stacked toast layout.", e3), Rt(_t, __spreadProps(__spreadValues({ key: "0f9584d20e110965100fd14f90bb8c22dba885f9", tabindex: "-1" }, this.htmlAttributes), { style: { zIndex: "" + (6e4 + this.overlayIndex) }, class: o3(this.color, __spreadProps(__spreadValues({ [c4]: true }, r2(this.cssClass)), { "overlay-hidden": true, "toast-translucent": this.translucent })), onIonToastWillDismiss: this.dispatchCancelHandler }), Rt("div", { key: "29d99bb085ce1f000ce6fe6db207502dc020b55b", class: h3, part: "wrapper" }, Rt("div", { key: "915ea476bf2cf9bbbd1e555b016202de67150bb5", class: "toast-container", part: "container" }, this.renderButtons(l4, "start"), void 0 !== this.icon && Rt("ion-icon", { key: "a07aae4c41aa8abf8f45186267b6c3aceb3cebed", class: "toast-icon", part: "icon", icon: this.icon, lazy: false, "aria-hidden": "true" }), Rt("div", { key: "4730a5b6b29a28be79649c0882092030f4656477", class: "toast-content", part: "content", role: "status", "aria-atomic": "true", "aria-live": "polite" }, !i2 && void 0 !== a5 && this.renderHeader("oldHeader", "true"), !i2 && void 0 !== s7 && this.renderToastMessage("oldMessage", "true"), i2 && void 0 !== a5 && this.renderHeader("header"), i2 && void 0 !== s7 && this.renderToastMessage("header")), this.renderButtons(p3, "end"))));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] };
  }
  static get style() {
    return { ios: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;display:block;position:absolute;top:0;right:var(--ion-safe-area-right, 0px);left:var(--ion-safe-area-left, 0px);height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-50, var(--ion-background-color-step-50, #f2f2f2));--border-radius:14px;--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));--max-width:700px;--max-height:478px;--start:10px;--end:10px;font-size:clamp(14px, 0.875rem, 43.4px)}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;z-index:10}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){:host(.toast-translucent) .toast-wrapper{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.8);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}:host(.ion-color.toast-translucent) .toast-wrapper{background:rgba(var(--ion-color-base-rgb), 0.8)}}.toast-wrapper.toast-middle{opacity:0.01}.toast-content{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:15px;padding-bottom:15px}.toast-header{margin-bottom:2px;font-weight:500}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;min-height:44px;-webkit-transition:background-color, opacity 100ms linear;transition:background-color, opacity 100ms linear;border:0;background-color:transparent;font-family:var(--ion-font-family);font-size:clamp(17px, 1.0625rem, 21.998px);font-weight:500;overflow:hidden}.toast-button.ion-activated{opacity:0.4}@media (any-hover: hover){.toast-button:hover{opacity:0.6}}", md: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;display:block;position:absolute;top:0;right:var(--ion-safe-area-right, 0px);left:var(--ion-safe-area-left, 0px);height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-800, var(--ion-background-color-step-800, #333333));--border-radius:4px;--box-shadow:0 3px 5px -1px rgba(0, 0, 0, 0.2), 0 6px 10px 0 rgba(0, 0, 0, 0.14), 0 1px 18px 0 rgba(0, 0, 0, 0.12);--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-50, var(--ion-text-color-step-950, #f2f2f2));--max-width:700px;--start:8px;--end:8px;font-size:0.875rem}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;opacity:0.01;z-index:10}.toast-content{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:14px;padding-bottom:14px}.toast-header{margin-bottom:2px;font-weight:500;line-height:1.25rem}.toast-message{line-height:1.25rem}.toast-layout-baseline .toast-button-group-start{-webkit-margin-start:8px;margin-inline-start:8px}.toast-layout-stacked .toast-button-group-start{-webkit-margin-end:8px;margin-inline-end:8px;margin-top:8px}.toast-layout-baseline .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px}.toast-layout-stacked .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px;margin-bottom:8px}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;font-family:var(--ion-font-family);font-size:0.875rem;font-weight:500;letter-spacing:0.84px;text-transform:uppercase;overflow:hidden}.toast-button-cancel{color:var(--ion-color-step-100, var(--ion-text-color-step-900, #e6e6e6))}.toast-button-icon-only{border-radius:50%;-webkit-padding-start:9px;padding-inline-start:9px;-webkit-padding-end:9px;padding-inline-end:9px;padding-top:9px;padding-bottom:9px;width:36px;height:36px}@media (any-hover: hover){.toast-button:hover{background-color:rgba(var(--ion-color-primary-rgb, 0, 84, 233), 0.08)}.toast-button-cancel:hover{background-color:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.08)}}" };
  }
}, [33, "ion-toast", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], color: [513], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], duration: [2], header: [1], layout: [1], message: [1], keyboardClose: [4, "keyboard-close"], position: [1], positionAnchor: [1, "position-anchor"], buttons: [16], translucent: [4], animated: [4], icon: [1], htmlAttributes: [16], swipeGesture: [1, "swipe-gesture"], isOpen: [4, "is-open"], trigger: [1], revealContentToScreenReader: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, void 0, { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] }]);
var L = (t2) => ({ "toast-button": true, "toast-button-icon-only": void 0 !== t2.icon && void 0 === t2.text, ["toast-button-" + t2.role]: void 0 !== t2.role, "ion-focusable": true, "ion-activatable": true });
var R2 = (t2) => U(t2.role) ? "button cancel" : "button";
var q2 = function() {
  "undefined" != typeof customElements && ["ion-toast", "ion-icon", "ion-ripple-effect"].forEach(((t2) => {
    switch (t2) {
      case "ion-toast":
        customElements.get(re(t2)) || customElements.define(re(t2), G3);
        break;
      case "ion-icon":
        customElements.get(re(t2)) || X();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t2)) || u2();
    }
  }));
};

// node_modules/@ionic/angular/dist/standalone/providers/toast-controller.js
var ToastController = class _ToastController extends OverlayBaseController {
  constructor() {
    super(D);
    q2();
  }
  /** @nocollapse */
  static \u0275fac = function ToastController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _ToastController,
    factory: _ToastController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/spielfeldindex.ts
var Spielfeldindex = class {
  constructor(indexZeile, indexSpalte) {
    this.indexZeile = indexZeile;
    this.indexSpalte = indexSpalte;
  }
};

// src/app/sfsEnum.ts
var Sfs;
(function(Sfs2) {
  Sfs2[Sfs2["KEIN_FELD"] = 0] = "KEIN_FELD";
  Sfs2[Sfs2["LEER"] = 1] = "LEER";
  Sfs2[Sfs2["BESETZT"] = 2] = "BESETZT";
})(Sfs || (Sfs = {}));

// src/app/home/home.page.ts
function HomePage_ion_row_9_ion_col_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span");
  }
}
function HomePage_ion_row_9_ion_col_1_ion_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-button", 10);
    \u0275\u0275listener("click", function HomePage_ion_row_9_ion_col_1_ion_button_3_Template_ion_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const indexSpalte_r2 = \u0275\u0275nextContext().index;
      const indexZeile_r3 = \u0275\u0275nextContext().index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSpielsteinKlick(indexZeile_r3, indexSpalte_r2));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const indexSpalte_r2 = \u0275\u0275nextContext().index;
    const indexZeile_r3 = \u0275\u0275nextContext().index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r3.disabledArray[indexZeile_r3][indexSpalte_r2]);
  }
}
function HomePage_ion_row_9_ion_col_1_ion_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ion-button", 11);
    \u0275\u0275listener("click", function HomePage_ion_row_9_ion_col_1_ion_button_4_Template_ion_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const indexSpalte_r2 = \u0275\u0275nextContext().index;
      const indexZeile_r3 = \u0275\u0275nextContext().index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onLeerFeldKlick(indexZeile_r3, indexSpalte_r2));
    });
    \u0275\u0275elementEnd();
  }
}
function HomePage_ion_row_9_ion_col_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "???");
    \u0275\u0275elementEnd();
  }
}
function HomePage_ion_row_9_ion_col_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-col")(1, "div", 5);
    \u0275\u0275template(2, HomePage_ion_row_9_ion_col_1_span_2_Template, 1, 0, "span", 6)(3, HomePage_ion_row_9_ion_col_1_ion_button_3_Template, 1, 1, "ion-button", 7)(4, HomePage_ion_row_9_ion_col_1_ion_button_4_Template, 1, 0, "ion-button", 8)(5, HomePage_ion_row_9_ion_col_1_span_5_Template, 2, 0, "span", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitch", element_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", ctx_r3.SfsEnum.KEIN_FELD);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", ctx_r3.SfsEnum.BESETZT);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", ctx_r3.SfsEnum.LEER);
  }
}
function HomePage_ion_row_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-row");
    \u0275\u0275template(1, HomePage_ion_row_9_ion_col_1_Template, 6, 4, "ion-col", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const zeile_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", zeile_r7);
  }
}
var _HomePage = class _HomePage {
  /**
   * Konstruktor für Dependency Injection, initialisiert Spielfeld.
   */
  constructor(alertController, toastController) {
    this.alertController = alertController;
    this.toastController = toastController;
    this.SfsEnum = Sfs;
    this.SPIELFELD_VORLAGE = [
      [Sfs.KEIN_FELD, Sfs.KEIN_FELD, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.KEIN_FELD, Sfs.KEIN_FELD],
      [Sfs.KEIN_FELD, Sfs.KEIN_FELD, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.KEIN_FELD, Sfs.KEIN_FELD],
      [Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT],
      [Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.LEER, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT],
      [Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT],
      [Sfs.KEIN_FELD, Sfs.KEIN_FELD, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.KEIN_FELD, Sfs.KEIN_FELD],
      [Sfs.KEIN_FELD, Sfs.KEIN_FELD, Sfs.BESETZT, Sfs.BESETZT, Sfs.BESETZT, Sfs.KEIN_FELD, Sfs.KEIN_FELD]
    ];
    this.spielfeldArray = [[]];
    this.disabledArray = [[]];
    this.anzahlSpielsteine = 0;
    this.startPosition = null;
    this.initialisiereSpielfeld();
  }
  /**
   * Spielfeld in Ausgangszustand versetzen. Kopiert `SPIELFELD_VORLAGE` in`spielfeldArray`.
   * Auch die Variable `anzahlSpielsteine` wird neu gesetzt.
   */
  initialisiereSpielfeld() {
    this.anzahlSpielsteine = 0;
    this.spielfeldArray = new Array();
    this.disabledArray = new Array();
    for (let zeile = 0; zeile < this.SPIELFELD_VORLAGE.length; zeile++) {
      this.spielfeldArray[zeile] = new Array();
      this.disabledArray[zeile] = new Array();
      for (let spalte = 0; spalte < this.SPIELFELD_VORLAGE[zeile].length; spalte++) {
        this.spielfeldArray[zeile][spalte] = this.SPIELFELD_VORLAGE[zeile][spalte];
        this.disabledArray[zeile][spalte] = false;
        if (this.SPIELFELD_VORLAGE[zeile][spalte] === Sfs.BESETZT) {
          this.anzahlSpielsteine++;
        }
      }
    }
    this.resetStartPosition();
    console.log(`Spielfeld wurde initialisiert, Anzahl Spielsteine: ${this.anzahlSpielsteine}`);
  }
  /**
   * Setzt Startposition nach erfolgreichem oder abgebrochenem Spielzug zurück
   * (inkl. Array für disabled Button).
   */
  resetStartPosition() {
    if (this.startPosition !== null) {
      this.disabledArray[this.startPosition.indexZeile][this.startPosition.indexSpalte] = false;
    }
    this.startPosition = null;
  }
  /**
   * Event-Handler-Methode für Klick auf Spielstein für Start Spielzug.
   */
  async onSpielsteinKlick(indexZeile, indexSpalte) {
    console.log(`Klick auf Spielstein: indexZeile=${indexZeile}, indexSpalte=${indexSpalte}.`);
    if (this.startPosition) {
      this.zeigeToast("Es wurde schon ein Startfeld gew\xE4hlt.");
      this.resetStartPosition();
    } else {
      this.startPosition = new Spielfeldindex(indexZeile, indexSpalte);
      this.disabledArray[indexZeile][indexSpalte] = true;
    }
  }
  /**
   * Event-Handler-Methode für Klick auf leeres Spielfeld für Beendigung Spielzug.
   */
  async onLeerFeldKlick(indexZeile, indexSpalte) {
    console.log(`Klick auf leeres Feld: indexZeile=${indexZeile}, indexSpalte=${indexSpalte}.`);
    if (this.startPosition === null) {
      this.zeigeToast("Leeres Feld kann kein Startfeld sein.");
    } else {
      const zielPosition = new Spielfeldindex(indexZeile, indexSpalte);
      const uebersprungenPos = this.bestimmeUebersprungenePosition(this.startPosition, zielPosition);
      if (uebersprungenPos === null) {
        this.zeigeToast("Ung\xFCltiger Zug.");
        this.resetStartPosition();
        return;
      }
      const statusUebersprungenePos = this.spielfeldArray[uebersprungenPos.indexZeile][uebersprungenPos.indexSpalte];
      if (statusUebersprungenePos === Sfs.BESETZT) {
        this.sprungDurchfuehren(this.startPosition, uebersprungenPos, zielPosition);
      } else {
        console.log("\xDCbersprungene Position enth\xE4lt keinen Spielstein.");
        this.resetStartPosition();
        this.zeigeToast("Ung\xFCltiger Zug.");
      }
    }
  }
  /**
   * Führt Sprung durch. Diese Methode darf nur für gültige Züge aufgerufen werden!
   * Es wird auch überprüft, ob das Spiel gewonnen wurde, also nur ein Stein übrigt
   * ist.
   */
  sprungDurchfuehren(startPos, uebersprungPos, zielPos) {
    this.spielfeldArray[startPos.indexZeile][startPos.indexSpalte] = Sfs.LEER;
    this.spielfeldArray[uebersprungPos.indexZeile][uebersprungPos.indexSpalte] = Sfs.LEER;
    this.spielfeldArray[zielPos.indexZeile][zielPos.indexSpalte] = Sfs.BESETZT;
    this.resetStartPosition();
    this.anzahlSpielsteine--;
    if (this.anzahlSpielsteine === 1) {
      this.zeigeDialog("Erfolg", "Sie haben das Spiel gewonnen!");
    }
  }
  /**
   * Event-Handler für Button "Neues Spiel" in Toolbar.
   */
  async onNeuesSpielButton() {
    const jaButton = {
      text: "Ja",
      handler: () => {
        this.initialisiereSpielfeld();
      }
    };
    const neinButton = {
      text: "Nein",
      role: "Cancel"
    };
    const alert = await this.alertController.create({
      header: "Sicherheitsabfrage",
      message: "Wollen Sie wirklich ein neues Spiel beginnen?",
      backdropDismiss: false,
      buttons: [jaButton, neinButton]
    });
    alert.present();
  }
  /**
   * Gültigkeit des Zugs und übersprungenen Spielstein bestimmen.
   * Es muss danach noch überprüft werden, ob an der übersprüngenen
   * Position sich tatsächlich ein Spielstein befindet.
   *
   * @returns Übersprungenes Spielfeld mit Stein, oder `null` wenn
   *          kein gültiger Zug.
   */
  bestimmeUebersprungenePosition(start, ziel) {
    if (start.indexSpalte === ziel.indexSpalte) {
      const deltaZeile = ziel.indexZeile - start.indexZeile;
      if (Math.abs(deltaZeile) != 2) {
        console.log(`Vertikaler Sprung mit unzul\xE4ssiger Sprungweite ${deltaZeile}.`);
        return null;
      }
      const uebersprungeneZeile = start.indexZeile + deltaZeile / 2;
      return new Spielfeldindex(uebersprungeneZeile, start.indexSpalte);
    } else if (start.indexZeile === ziel.indexZeile) {
      const deltaSpalte = ziel.indexSpalte - start.indexSpalte;
      if (Math.abs(deltaSpalte) != 2) {
        console.log(`Horizontaler Sprung mit unzul\xE4ssiger Sprungweite ${deltaSpalte}.`);
        return null;
      }
      const uebersprungenSpalte = start.indexSpalte + deltaSpalte / 2;
      return new Spielfeldindex(start.indexZeile, uebersprungenSpalte);
    } else {
      console.log("Diagonale Z\xFCge sind nicht zul\xE4ssig.");
      return null;
    }
  }
  /**
   * Hilfsmethode um Toast anzuzeigen.
   *
   * @param nachricht  Nachricht auf Toast.
   */
  async zeigeToast(nachricht) {
    const toast = await this.toastController.create({
      message: nachricht,
      duration: 2e3
      // 2000 ms = 2 Sekunden
    });
    await toast.present();
  }
  /**
   * Hilfsmethode um Dialog anzuzeigen.
   *
   * @param titel Titel von Dialog
   *
   * @param nachricht  Nachricht auf Dialog
   */
  async zeigeDialog(titel, nachricht) {
    const meinAlert = await this.alertController.create({
      header: titel,
      message: nachricht,
      buttons: ["Ok"]
    });
    await meinAlert.present();
  }
};
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePage)(\u0275\u0275directiveInject(AlertController), \u0275\u0275directiveInject(ToastController));
};
_HomePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], standalone: false, decls: 12, vars: 4, consts: [[3, "translucent"], ["slot", "primary"], ["fill", "solid", 3, "click"], [1, "ion-padding", 3, "fullscreen"], [4, "ngFor", "ngForOf"], [3, "ngSwitch"], [4, "ngSwitchCase"], ["color", "danger", 3, "disabled", "click", 4, "ngSwitchCase"], ["color", "dark", 3, "click", 4, "ngSwitchCase"], [4, "ngSwitchDefault"], ["color", "danger", 3, "click", "disabled"], ["color", "dark", 3, "click"]], template: function HomePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1)(3, "ion-button", 2);
    \u0275\u0275listener("click", function HomePage_Template_ion_button_click_3_listener() {
      return ctx.onNeuesSpielButton();
    });
    \u0275\u0275text(4, "Neues Spiel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "ion-title");
    \u0275\u0275text(6, "Peg Solitaire");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "ion-content", 3)(8, "ion-grid");
    \u0275\u0275template(9, HomePage_ion_row_9_Template, 2, 1, "ion-row", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ion-text");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(7);
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx.spielfeldArray);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Spielsteine: ", ctx.anzahlSpielsteine);
  }
}, dependencies: [NgForOf, NgSwitch, NgSwitchCase, NgSwitchDefault, IonButton, IonButtons, IonCol, IonContent, IonGrid, IonHeader, IonRow, IonText, IonTitle, IonToolbar], styles: ["\n#container[_ngcontent-%COMP%] {\n  text-align: center;\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 50%;\n  transform: translateY(-50%);\n}\n#container[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  line-height: 26px;\n}\n#container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 22px;\n  color: #8c8c8c;\n  margin: 0;\n}\n#container[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\nion-grid[_ngcontent-%COMP%] {\n  max-width: 500px;\n  border: 1px solid #e0e0e0;\n}\nion-text[_ngcontent-%COMP%] {\n  display: block;\n  text-align: center;\n  margin-top: 1em;\n}\n/*# sourceMappingURL=home.page.css.map */"] });
var HomePage = _HomePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: false, template: '<ion-header [translucent]="true">\n  <ion-toolbar>\n    <ion-buttons slot="primary">\n      <ion-button fill="solid" (click)="onNeuesSpielButton()">Neues Spiel</ion-button>\n    </ion-buttons>\n    <ion-title>Peg Solitaire</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content [fullscreen]="true" class="ion-padding">\n\n  <ion-grid>\n\n    <ion-row *ngFor="let zeile of spielfeldArray, index as indexZeile">\n\n      <ion-col *ngFor="let element of zeile, index as indexSpalte">\n\n        <div [ngSwitch]="element">\n\n          <span *ngSwitchCase="SfsEnum.KEIN_FELD"></span>\n\n          <ion-button *ngSwitchCase="SfsEnum.BESETZT"\n                      color="danger"\n                      [disabled]="disabledArray[indexZeile][indexSpalte]"\n                      (click)="onSpielsteinKlick(indexZeile,indexSpalte)"></ion-button>\n\n          <ion-button *ngSwitchCase="SfsEnum.LEER"\n                      color="dark"\n                      (click)="onLeerFeldKlick(indexZeile,indexSpalte)"></ion-button>\n\n          <span *ngSwitchDefault>???</span>\n\n        </div>\n\n      </ion-col>\n\n    </ion-row>\n\n  </ion-grid>\n\n  <ion-text>Spielsteine: {{anzahlSpielsteine}}</ion-text>\n\n</ion-content>\n', styles: ["/* src/app/home/home.page.scss */\n#container {\n  text-align: center;\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 50%;\n  transform: translateY(-50%);\n}\n#container strong {\n  font-size: 20px;\n  line-height: 26px;\n}\n#container p {\n  font-size: 16px;\n  line-height: 22px;\n  color: #8c8c8c;\n  margin: 0;\n}\n#container a {\n  text-decoration: none;\n}\nion-grid {\n  max-width: 500px;\n  border: 1px solid #e0e0e0;\n}\nion-text {\n  display: block;\n  text-align: center;\n  margin-top: 1em;\n}\n/*# sourceMappingURL=home.page.css.map */\n"] }]
  }], () => [{ type: AlertController }, { type: ToastController }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/home/home.page.ts", lineNumber: 15 });
})();

// src/app/home/home-routing.module.ts
var routes = [
  {
    path: "",
    component: HomePage
  }
];
var _HomePageRoutingModule = class _HomePageRoutingModule {
};
_HomePageRoutingModule.\u0275fac = function HomePageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageRoutingModule)();
};
_HomePageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageRoutingModule });
_HomePageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var HomePageRoutingModule = _HomePageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/home/home.module.ts
var _HomePageModule = class _HomePageModule {
};
_HomePageModule.\u0275fac = function HomePageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageModule)();
};
_HomePageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageModule });
_HomePageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  HomePageRoutingModule
] });
var HomePageModule = _HomePageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        HomePageRoutingModule
      ],
      declarations: [HomePage]
    }]
  }], null, null);
})();
export {
  HomePageModule
};
//# debugId=f632be44-d01c-5a20-8b0f-78932afd88d0
//# sourceMappingURL=chunk-E6F6IUPY.js.map
