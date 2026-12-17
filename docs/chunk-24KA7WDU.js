import {
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-D5PHz5l0.js
var t = "hydrated";
var n = class {
  constructor() {
    this.m = /* @__PURE__ */ new Map();
  }
  reset(t3) {
    this.m = new Map(Object.entries(t3));
  }
  get(t3, n2) {
    const e2 = this.m.get(t3);
    return void 0 !== e2 ? e2 : n2;
  }
  getBoolean(t3, n2 = false) {
    const e2 = this.m.get(t3);
    return void 0 === e2 ? n2 : "string" == typeof e2 ? "true" === e2 : !!e2;
  }
  getNumber(t3, n2) {
    const e2 = parseFloat(this.m.get(t3));
    return isNaN(e2) ? void 0 !== n2 ? n2 : NaN : e2;
  }
  set(t3, n2) {
    this.m.set(t3, n2);
  }
};
var e = new n();
var u;
!(function(t3) {
  t3.OFF = "OFF", t3.ERROR = "ERROR", t3.WARN = "WARN", t3.DEBUG = "DEBUG";
})(u || (u = {}));
var f = { [u.OFF]: 0, [u.ERROR]: 1, [u.WARN]: 2, [u.DEBUG]: 3 };
var a = (t3) => {
  const n2 = String(e.get("logLevel", u.WARN)).toUpperCase();
  return f[n2] >= f[t3];
};
var d = (t3, ...n2) => {
  if (a(u.WARN)) return console.warn(`[Ionic Warning]: ${t3}`, ...n2);
};
var h = (t3, ...n2) => {
  if (a(u.ERROR)) return console.error(`[Ionic Error]: ${t3}`, ...n2);
};
var b = ((t3) => (t3.Undefined = "undefined", t3.Null = "null", t3.String = "string", t3.Number = "number", t3.SpecialNumber = "number", t3.Boolean = "boolean", t3.BigInt = "bigint", t3))(b || {});
var $ = ((t3) => (t3.Array = "array", t3.Date = "date", t3.Map = "map", t3.Object = "object", t3.RegularExpression = "regexp", t3.Set = "set", t3.Channel = "channel", t3.Symbol = "symbol", t3))($ || {});
var g = "type";
var m = "value";
var y = "serialized:";
function w(t3, n2, e2) {
  const o = "undefined" != typeof HTMLElement ? HTMLElement.prototype : null;
  for (; t3 && t3 !== o; ) {
    const o2 = Object.getOwnPropertyDescriptor(t3, n2);
    if (o2 && (!e2 || o2.get)) return o2;
    t3 = Object.getPrototypeOf(t3);
  }
}
var j;
var O = (t3, n2) => {
  var e2;
  Object.entries(null != (e2 = n2.o.t) ? e2 : {}).map((([e3, [o]]) => {
    if (31 & o || 32 & o) {
      const o2 = t3[e3], s = w(Object.getPrototypeOf(t3), e3, true) || Object.getOwnPropertyDescriptor(t3, e3);
      s && Object.defineProperty(t3, e3, { get() {
        return s.get.call(this);
      }, set(t4) {
        s.set.call(this, t4);
      }, configurable: true, enumerable: true }), n2.l.has(e3) ? t3[e3] = n2.l.get(e3) : void 0 !== o2 && (t3[e3] = o2);
    }
  }));
};
var S = (t3) => {
  if (t3.__stencil__getHostRef) return t3.__stencil__getHostRef();
};
var N = (t3, n2) => n2 in t3;
var x = (t3, n2) => (0, console.error)(t3, n2);
var E = /* @__PURE__ */ new Map();
var k = [];
var C = "s-id";
var M = "sty-id";
var I = "c-id";
var T = "http://www.w3.org/1999/xlink";
var L = "undefined" != typeof window ? window : {};
var A = L.HTMLElement || class {
};
var R = { i: 0, u: "", jmp: (t3) => t3(), raf: (t3) => requestAnimationFrame(t3), ael: (t3, n2, e2, o) => t3.addEventListener(n2, e2, o), rel: (t3, n2, e2, o) => t3.removeEventListener(n2, e2, o), ce: (t3, n2) => new CustomEvent(t3, n2) };
var B = (() => {
  var t3;
  let n2 = false;
  try {
    null == (t3 = L.document) || t3.addEventListener("e", null, Object.defineProperty({}, "passive", { get() {
      n2 = true;
    } }));
  } catch (t4) {
  }
  return n2;
})();
var _ = (() => {
  try {
    return !!L.document.adoptedStyleSheets && (new CSSStyleSheet(), "function" == typeof new CSSStyleSheet().replaceSync);
  } catch (t3) {
  }
  return false;
})();
var F = !!_ && (() => !!L.document && Object.getOwnPropertyDescriptor(L.document.adoptedStyleSheets, "length").writable)();
var U = false;
var D = [];
var H = [];
var W = () => {
  var t3;
  return (null == (t3 = L.document) ? void 0 : t3.hidden) ? setTimeout(q, 16) : R.raf(q);
};
var V = (t3, n2) => (e2) => {
  t3.push(e2), U || (U = true, n2 && 4 & R.i ? z(q) : W());
};
var P = (t3) => {
  for (let n2 = 0; n2 < t3.length; n2++) try {
    t3[n2](performance.now());
  } catch (t4) {
    x(t4);
  }
  t3.length = 0;
};
var q = () => {
  P(D), P(H), (U = D.length > 0) && W();
};
var z = (t3) => Promise.resolve(void 0).then(t3);
var J = V(D, false);
var Y = V(H, true);
var G = (t3) => {
  const n2 = new URL(t3, R.u);
  return n2.origin !== L.location.origin ? n2.href : n2.pathname;
};
function K(t3) {
  const n2 = { mode: "open" };
  n2.delegatesFocus = !!(16 & t3.i);
  const e2 = this.attachShadow(n2);
  void 0 === j && (j = null), j && (F ? e2.adoptedStyleSheets.push(j) : e2.adoptedStyleSheets = [...e2.adoptedStyleSheets, j]);
}
var Q = (t3) => {
  const n2 = Ct(t3, "childNodes");
  t3.tagName && t3.tagName.includes("-") && t3["s-cr"] && "SLOT-FB" !== t3.tagName && tt(n2, t3.tagName).forEach(((t4) => {
    1 === t4.nodeType && "SLOT-FB" === t4.tagName && (t4.hidden = !!nt(t4, st(t4), false).length);
  }));
  let e2 = 0;
  for (e2 = 0; e2 < n2.length; e2++) {
    const t4 = n2[e2];
    1 === t4.nodeType && Ct(t4, "childNodes").length && Q(t4);
  }
};
var X = (t3) => {
  const n2 = [];
  for (let e2 = 0; e2 < t3.length; e2++) {
    const o = t3[e2]["s-nr"] || void 0;
    o && o.isConnected && n2.push(o);
  }
  return n2;
};
function tt(t3, n2, e2) {
  let o, s = 0, l = [];
  for (; s < t3.length; s++) {
    if (o = t3[s], o["s-sr"] && (!n2 || o["s-hn"] === n2) && (void 0 === e2 || st(o) === e2) && (l.push(o), void 0 !== e2)) return l;
    if (l = [...l, ...tt(Ct(o, "childNodes"), n2, e2)], void 0 !== e2 && l.length) return l;
  }
  return l;
}
var nt = (t3, n2, e2 = true) => {
  const o = [];
  (e2 && t3["s-sr"] || !t3["s-sr"]) && o.push(t3);
  let s = t3;
  for (; s = s.nextSibling; ) st(s) !== n2 || !e2 && s["s-sr"] || o.push(s);
  return o;
};
var et = (t3, n2) => 1 === t3.nodeType ? null === t3.getAttribute("slot") && "" === n2 || t3.getAttribute("slot") === n2 : t3["s-sn"] === n2 || "" === n2;
var ot = (t3, n2, e2, o) => {
  if (t3["s-ol"] && t3["s-ol"].isConnected) return;
  const s = document.createTextNode("");
  if (s["s-nr"] = t3, !n2["s-cr"] || !n2["s-cr"].parentNode) return;
  const l = n2["s-cr"].parentNode, i = Ct(l, e2 ? "prepend" : "appendChild");
  if (void 0 !== o) {
    s["s-oo"] = o;
    const t4 = Ct(l, "childNodes"), n3 = [s];
    t4.forEach(((t5) => {
      t5["s-nr"] && n3.push(t5);
    })), n3.sort(((t5, n4) => !t5["s-oo"] || t5["s-oo"] < (n4["s-oo"] || 0) ? -1 : !n4["s-oo"] || n4["s-oo"] < t5["s-oo"] ? 1 : 0)), n3.forEach(((t5) => i.call(l, t5)));
  } else i.call(l, s);
  t3["s-ol"] = s, t3["s-sh"] = n2["s-hn"];
};
var st = (t3) => "string" == typeof t3["s-sn"] ? t3["s-sn"] : 1 === t3.nodeType && t3.getAttribute("slot") || void 0;
function lt(t3) {
  if (t3.assignedElements || t3.assignedNodes || !t3["s-sr"]) return;
  const n2 = (n3) => (function(t4) {
    const e2 = [], o = this["s-sn"];
    (null == t4 ? void 0 : t4.flatten) && console.error("\n          Flattening is not supported for Stencil non-shadow slots.\n          You can use `.childNodes` to nested slot fallback content.\n          If you have a particular use case, please open an issue on the Stencil repo.\n        ");
    const s = this["s-cr"].parentElement;
    return (s.__childNodes ? s.childNodes : X(s.childNodes)).forEach(((t5) => {
      o === st(t5) && e2.push(t5);
    })), n3 ? e2.filter(((t5) => 1 === t5.nodeType)) : e2;
  }).bind(t3);
  t3.assignedElements = n2(true), t3.assignedNodes = n2(false);
}
function it(t3) {
  t3.dispatchEvent(new CustomEvent("slotchange", { bubbles: false, cancelable: false, composed: false }));
}
function rt(t3, n2) {
  var e2;
  if (!(n2 = n2 || (null == (e2 = t3["s-ol"]) ? void 0 : e2.parentElement))) return { slotNode: null, slotName: "" };
  const o = t3["s-sn"] = st(t3) || "";
  return { slotNode: tt(Ct(n2, "childNodes"), n2.tagName, o)[0], slotName: o };
}
var ct = (t3) => {
  if (t3.__cloneNode) return;
  const n2 = t3.__cloneNode = t3.cloneNode;
  t3.cloneNode = function(t4) {
    const e2 = this.shadowRoot && true, o = n2.call(this, !!e2 && t4);
    if (!e2 && t4) {
      let t5, n3, e3 = 0;
      const s = ["s-id", "s-cr", "s-lr", "s-rc", "s-sc", "s-p", "s-cn", "s-sr", "s-sn", "s-hn", "s-ol", "s-nr", "s-si", "s-rf", "s-scs"], l = this.__childNodes || this.childNodes;
      for (; e3 < l.length; e3++) t5 = l[e3]["s-nr"], n3 = s.every(((t6) => !l[e3][t6])), t5 && (o.__appendChild ? o.__appendChild(t5.cloneNode(true)) : o.appendChild(t5.cloneNode(true))), n3 && o.appendChild(l[e3].cloneNode(true));
    }
    return o;
  };
};
var ut = (t3) => {
  t3.__appendChild || (t3.__appendChild = t3.appendChild, t3.appendChild = function(t4) {
    const { slotName: n2, slotNode: e2 } = rt(t4, this);
    if (e2) {
      ot(t4, e2);
      const o = nt(e2, n2), s = o[o.length - 1], l = o.every(((t5) => t5["s-sr"])), i = Ct(s, "parentNode"), r = Ct(i, "insertBefore")(t4, s.nextSibling);
      return it(e2), l && Q(this), r;
    }
    return this.__appendChild(t4);
  });
};
var ft = (t3) => {
  t3.__removeChild || (t3.__removeChild = t3.removeChild, t3.removeChild = function(t4) {
    return t4 && void 0 !== t4["s-sn"] && tt(this.__childNodes || this.childNodes, this.tagName, t4["s-sn"])[0] && t4.isConnected ? (t4.remove(), void Q(this)) : this.__removeChild(t4);
  });
};
var at = (t3) => {
  t3.__prepend || (t3.__prepend = t3.prepend, t3.prepend = function(...n2) {
    n2.forEach(((n3) => {
      "string" == typeof n3 && (n3 = this.ownerDocument.createTextNode(n3));
      const e2 = (n3["s-sn"] = st(n3)) || "", o = tt(Ct(this, "childNodes"), this.tagName, e2)[0];
      if (o) {
        ot(n3, o, true);
        const t4 = nt(o, e2)[0], s = Ct(t4, "parentNode"), l = Ct(s, "insertBefore")(n3, Ct(t4, "nextSibling"));
        return it(o), l;
      }
      return 1 === n3.nodeType && n3.getAttribute("slot") && (n3.hidden = true), t3.__prepend.call(this, n3);
    }));
  });
};
var dt = (t3) => {
  t3.__append || (t3.__append = t3.append, t3.append = function(...t4) {
    t4.forEach(((t5) => {
      "string" == typeof t5 && (t5 = this.ownerDocument.createTextNode(t5)), this.appendChild(t5);
    }));
  });
};
var ht = (t3) => {
  if (t3.__insertAdjacentHTML) return;
  const n2 = t3.insertAdjacentHTML;
  t3.insertAdjacentHTML = function(t4, e2) {
    if ("afterbegin" !== t4 && "beforeend" !== t4) return n2.call(this, t4, e2);
    const o = this.ownerDocument.createElement("_");
    let s;
    if (o.innerHTML = e2, "afterbegin" === t4) for (; s = o.firstChild; ) this.prepend(s);
    else if ("beforeend" === t4) for (; s = o.firstChild; ) this.append(s);
  };
};
var vt = (t3) => {
  if (t3.__insertAdjacentText) return;
  const n2 = t3.__insertAdjacentText = t3.insertAdjacentText;
  t3.insertAdjacentText = function(t4, e2) {
    "afterbegin" === t4 ? this.prepend(this.ownerDocument.createTextNode(String(e2))) : "beforeend" === t4 ? this.append(this.ownerDocument.createTextNode(String(e2))) : n2.call(this, t4, e2);
  };
};
var pt = (t3) => {
  t3.__insertBefore || t3.__insertBefore || (t3.__insertBefore = t3.insertBefore, t3.insertBefore = function(t4, n2) {
    const { slotName: e2, slotNode: o } = rt(t4, this);
    if (o) {
      if (null === n2) return this.appendChild(t4), t4;
      if ((this.__childNodes ? this.childNodes : X(this.childNodes)).includes(n2)) {
        if (e2 !== n2["s-sn"]) this.appendChild(t4);
        else {
          ot(t4, o);
          const e3 = Ct(n2, "parentNode");
          Ct(e3, "insertBefore")(t4, n2), it(o);
        }
        return t4;
      }
    }
    const s = null == n2 ? void 0 : n2.__parentNode;
    return s && !this.isSameNode(s) ? this.appendChild(t4) : this.__insertBefore(t4, n2);
  });
};
var bt = (t3) => {
  if (t3.__insertAdjacentElement) return;
  const n2 = t3.insertAdjacentElement;
  t3.insertAdjacentElement = function(t4, e2) {
    return "afterbegin" !== t4 && "beforeend" !== t4 ? n2.call(this, t4, e2) : "afterbegin" === t4 ? (this.prepend(e2), e2) : "beforeend" === t4 ? (this.append(e2), e2) : e2;
  };
};
var $t = (t3) => {
  kt("textContent", t3), Object.defineProperty(t3, "textContent", { get: function() {
    let t4 = "";
    return (this.__childNodes ? this.childNodes : X(this.childNodes)).forEach(((n2) => t4 += n2.textContent || "")), t4;
  }, set: function(t4) {
    mt(this), null != t4 && "" !== t4 && this.append(this.ownerDocument.createTextNode(String(t4)));
  } });
};
var gt = (t3) => {
  if (!globalThis.HTMLElement) return;
  const n2 = (n3, e2, o) => {
    var s;
    const l = null == (s = Object.getOwnPropertyDescriptor(n3, e2)) ? void 0 : s.get;
    l && Object.defineProperty(t3, e2, { get: l, set: function(t4) {
      mt(this), Array.from(Ct(this, "childNodes")).forEach(((t5) => {
        t5["s-cn"] || t5["s-nr"] || t5["s-hn"] === this.tagName || t5.remove();
      })), o(this, null != t4 ? t4 : "");
    } });
  };
  n2(Element.prototype, "innerHTML", ((t4, n3) => t4.insertAdjacentHTML("beforeend", n3))), n2(HTMLElement.prototype, "innerText", ((t4, n3) => t4.append(n3)));
};
var mt = (t3) => {
  (t3.__childNodes ? t3.childNodes : X(t3.childNodes)).forEach(((t4) => {
    t4["s-ol"] && t4["s-ol"].remove(), t4.remove();
  }));
};
var yt = (t3) => {
  class n2 extends Array {
    item(t4) {
      return this[t4];
    }
  }
  kt("children", t3), Object.defineProperty(t3, "children", { get() {
    return this.childNodes.filter(((t4) => 1 === t4.nodeType));
  } }), Object.defineProperty(t3, "childElementCount", { get() {
    return this.children.length;
  } }), kt("firstChild", t3), Object.defineProperty(t3, "firstChild", { get() {
    return this.childNodes[0] || null;
  } }), kt("lastChild", t3), Object.defineProperty(t3, "lastChild", { get() {
    return this.childNodes[this.childNodes.length - 1] || null;
  } }), kt("childNodes", t3), Object.defineProperty(t3, "childNodes", { get() {
    const t4 = new n2();
    return t4.push(...X(this.__childNodes)), t4;
  } });
};
var wt = (t3) => {
  t3 && !t3.__nextSibling && (kt("nextSibling", t3), Object.defineProperty(t3, "nextSibling", { get: function() {
    var t4;
    const n2 = null == (t4 = this["s-ol"]) ? void 0 : t4.parentNode.childNodes, e2 = null == n2 ? void 0 : n2.indexOf(this);
    return n2 && e2 > -1 ? n2[e2 + 1] || null : this.__nextSibling;
  } }));
};
var jt = (t3) => {
  t3 && !t3.__nextElementSibling && (kt("nextElementSibling", t3), Object.defineProperty(t3, "nextElementSibling", { get: function() {
    var t4;
    const n2 = null == (t4 = this["s-ol"]) ? void 0 : t4.parentNode.children, e2 = null == n2 ? void 0 : n2.indexOf(this);
    return n2 && e2 > -1 ? n2[e2 + 1] || null : this.__nextElementSibling;
  } }));
};
var Ot = (t3) => {
  t3 && !t3.__previousSibling && (kt("previousSibling", t3), Object.defineProperty(t3, "previousSibling", { get: function() {
    var t4;
    const n2 = null == (t4 = this["s-ol"]) ? void 0 : t4.parentNode.childNodes, e2 = null == n2 ? void 0 : n2.indexOf(this);
    return n2 && e2 > -1 ? n2[e2 - 1] || null : this.__previousSibling;
  } }));
};
var St = (t3) => {
  t3 && !t3.__previousElementSibling && (kt("previousElementSibling", t3), Object.defineProperty(t3, "previousElementSibling", { get: function() {
    var t4;
    const n2 = null == (t4 = this["s-ol"]) ? void 0 : t4.parentNode.children, e2 = null == n2 ? void 0 : n2.indexOf(this);
    return n2 && e2 > -1 ? n2[e2 - 1] || null : this.__previousElementSibling;
  } }));
};
var Nt = (t3) => {
  t3 && !t3.__parentNode && (kt("parentNode", t3), Object.defineProperty(t3, "parentNode", { get: function() {
    var t4;
    return (null == (t4 = this["s-ol"]) ? void 0 : t4.parentNode) || this.__parentNode;
  }, set: function(t4) {
    this.__parentNode = t4;
  } }));
};
var xt = ["children", "nextElementSibling", "previousElementSibling"];
var Et = ["childNodes", "firstChild", "lastChild", "nextSibling", "previousSibling", "textContent", "parentNode"];
function kt(t3, n2) {
  if (!globalThis.Node || !globalThis.Element) return;
  let e2;
  xt.includes(t3) ? e2 = Object.getOwnPropertyDescriptor(Element.prototype, t3) : Et.includes(t3) && (e2 = Object.getOwnPropertyDescriptor(Node.prototype, t3)), e2 || (e2 = Object.getOwnPropertyDescriptor(n2, t3)), e2 && Object.defineProperty(n2, "__" + t3, e2);
}
function Ct(t3, n2) {
  if ("__" + n2 in t3) {
    const e2 = t3["__" + n2];
    return "function" != typeof e2 ? e2 : e2.bind(t3);
  }
  return "function" != typeof t3[n2] ? t3[n2] : t3[n2].bind(t3);
}
var Mt = /* @__PURE__ */ new WeakMap();
var It = (t3, n2, e2) => {
  let o = E.get(t3);
  _ && e2 ? (o = o || new CSSStyleSheet(), "string" == typeof o ? o = n2 : o.replaceSync(n2)) : o = n2, E.set(t3, o);
};
var Tt = (t3, n2, e2) => {
  var o, s, l;
  const i = Lt(n2, e2), r = E.get(i);
  if (!L.document) return i;
  if (t3 = 11 === t3.nodeType ? t3 : L.document, r) if ("string" == typeof r) {
    let e3, l2 = Mt.get(t3 = t3.head || t3);
    if (l2 || Mt.set(t3, l2 = /* @__PURE__ */ new Set()), t3.querySelector(`[${M}="${i}"]`)) l2.add(i);
    else if (!l2.has(i)) {
      e3 = L.document.createElement("style"), e3.textContent = r;
      const c = null != (o = R.h) ? o : (function() {
        var t4, n3, e4;
        return null != (e4 = null == (n3 = null == (t4 = L.document.head) ? void 0 : t4.querySelector('meta[name="csp-nonce"]')) ? void 0 : n3.getAttribute("content")) ? e4 : void 0;
      })();
      if (null != c && e3.setAttribute("nonce", c), !(1 & n2.i)) if ("HEAD" === t3.nodeName) {
        const n3 = t3.querySelectorAll("link[rel=preconnect]"), o2 = n3.length > 0 ? n3[n3.length - 1].nextSibling : t3.querySelector("style");
        t3.insertBefore(e3, (null == o2 ? void 0 : o2.parentNode) === t3 ? o2 : null);
      } else if ("host" in t3) if (_) {
        const n3 = new (null != (s = t3.defaultView) ? s : t3.ownerDocument.defaultView).CSSStyleSheet();
        n3.replaceSync(r), F ? t3.adoptedStyleSheets.unshift(n3) : t3.adoptedStyleSheets = [n3, ...t3.adoptedStyleSheets];
      } else {
        const n3 = t3.querySelector("style");
        n3 ? n3.textContent = r + n3.textContent : t3.prepend(e3);
      }
      else t3.append(e3);
      1 & n2.i && t3.insertBefore(e3, null), 4 & n2.i && (e3.textContent += "slot-fb{display:contents}slot-fb[hidden]{display:none}"), l2 && l2.add(i);
    }
  } else {
    let n3 = Mt.get(t3);
    if (n3 || Mt.set(t3, n3 = /* @__PURE__ */ new Set()), !n3.has(i)) {
      const e3 = null != (l = t3.defaultView) ? l : t3.ownerDocument.defaultView;
      let o2;
      if (r.constructor === e3.CSSStyleSheet) o2 = r;
      else {
        o2 = new e3.CSSStyleSheet();
        for (let t4 = 0; t4 < r.cssRules.length; t4++) o2.insertRule(r.cssRules[t4].cssText, t4);
      }
      if (F ? t3.adoptedStyleSheets.push(o2) : t3.adoptedStyleSheets = [...t3.adoptedStyleSheets, o2], n3.add(i), "host" in t3) {
        const n4 = t3.querySelector(`[${M}="${i}"]`);
        n4 && Y((() => n4.remove()));
      }
    }
  }
  return i;
};
var Lt = (t3, n2) => "sc-" + (n2 && 32 & t3.i ? t3.v + "-" + n2 : t3.v);
var At = (t3) => "object" == (t3 = typeof t3) || "function" === t3;
var Rt = (t3, n2, ...e2) => {
  let o = null, s = null, l = null, i = false, r = false;
  const c = [], u2 = (n3) => {
    for (let e3 = 0; e3 < n3.length; e3++) if (o = n3[e3], Array.isArray(o)) u2(o);
    else if (null != o && "boolean" != typeof o) {
      if (i = "function" != typeof t3 && !At(o)) o = String(o);
      else if ("function" != typeof t3 && void 0 === o.i) {
        x("Invalid vNode child");
        continue;
      }
      i && r ? c[c.length - 1].p += o : c.push(i ? Bt(null, o) : o), r = i;
    }
  };
  if (u2(e2), n2) {
    n2.key && (s = n2.key), n2.name && (l = n2.name);
    {
      const t4 = n2.className || n2.class;
      t4 && (n2.class = "object" != typeof t4 ? t4 : Object.keys(t4).filter(((n3) => t4[n3])).join(" "));
    }
  }
  if ("function" == typeof t3) return t3(null === n2 ? {} : n2, c, Ft);
  const f2 = Bt(t3, null);
  return f2.$ = n2, c.length > 0 && (f2.j = c), f2.O = s, f2.S = l, f2;
};
var Bt = (t3, n2) => ({ i: 0, N: t3, p: null != n2 ? n2 : null, k: null, j: null, $: null, O: null, S: null });
var _t = {};
var Ft = { forEach: (t3, n2) => t3.map(Ut).forEach(n2), map: (t3, n2) => t3.map(Ut).map(n2).map(Dt) };
var Ut = (t3) => ({ vattrs: t3.$, vchildren: t3.j, vkey: t3.O, vname: t3.S, vtag: t3.N, vtext: t3.p });
var Dt = (t3) => {
  if ("function" == typeof t3.vtag) {
    const n3 = __spreadValues({}, t3.vattrs);
    return t3.vkey && (n3.key = t3.vkey), t3.vname && (n3.name = t3.vname), Rt(t3.vtag, n3, ...t3.vchildren || []);
  }
  const n2 = Bt(t3.vtag, t3.vtext);
  return n2.$ = t3.vattrs, n2.j = t3.vchildren, n2.O = t3.vkey, n2.S = t3.vname, n2;
};
var Ht = (t3, n2, e2, o, s, l, i, r = []) => {
  let c, u2, f2, a2;
  const d2 = s["s-sc"];
  if (1 === l.nodeType) {
    if (c = l.getAttribute(I), c && l !== s && (u2 = c.split("."), u2[0] === i || "0" === u2[0])) {
      f2 = Vt({ i: 0, C: u2[0], M: u2[1], I: u2[2], T: u2[3], N: l.tagName.toLowerCase(), k: l, $: { class: l.className || "" } }), n2.push(f2), l.removeAttribute(I), t3.j || (t3.j = []), d2 && u2[0] === i && (l["s-si"] = d2, f2.$.class += " " + d2);
      const s2 = f2.k.getAttribute("s-sn");
      "string" == typeof s2 && ("slot-fb" === f2.N && (Pt(s2, u2[2], f2, l, t3, n2, e2, o, r), d2 && l.classList.add(d2)), f2.k["s-sn"] = s2, f2.k.removeAttribute("s-sn")), void 0 !== f2.T && (t3.j[f2.T] = f2), t3 = f2, o && "0" === f2.I && (o[f2.T] = f2.k);
    }
    if (l.shadowRoot) for (a2 = l.shadowRoot.childNodes.length - 1; a2 >= 0; a2--) Ht(t3, n2, e2, o, s, l.shadowRoot.childNodes[a2], i, r);
    const h2 = l.__childNodes || l.childNodes;
    for (a2 = h2.length - 1; a2 >= 0; a2--) Ht(t3, n2, e2, o, s, h2[a2], i, r);
  } else if (8 === l.nodeType) u2 = l.nodeValue.split("."), (u2[1] === i || "0" === u2[1]) && (c = u2[0], f2 = Vt({ C: u2[1], M: u2[2], I: u2[3], T: u2[4] || "0", k: l, $: null, j: null, O: null, S: null, N: null, p: null }), "t" === c ? (f2.k = zt(l, 3), f2.k && 3 === f2.k.nodeType && (f2.p = f2.k.textContent, n2.push(f2), l.remove(), i === f2.C && (t3.j || (t3.j = []), t3.j[f2.T] = f2), o && "0" === f2.I && (o[f2.T] = f2.k))) : "c" === c ? (f2.k = zt(l, 8), f2.k && 8 === f2.k.nodeType && (n2.push(f2), l.remove())) : f2.C === i && ("s" === c ? Pt(l["s-sn"] = u2[5] || "", u2[2], f2, l, t3, n2, e2, o, r) : "r" === c && (o ? l.remove() : (s["s-cr"] = l, l["s-cn"] = true))));
  else if (t3 && "style" === t3.N) {
    const n3 = Bt(null, l.textContent);
    n3.k = l, n3.T = "0", t3.j = [n3];
  }
  return t3;
};
var Wt = (t3, n2) => {
  if (1 === t3.nodeType) {
    const e2 = t3[C] || t3.getAttribute(C);
    e2 && n2.set(e2, t3);
    let o = 0;
    if (t3.shadowRoot) for (; o < t3.shadowRoot.childNodes.length; o++) Wt(t3.shadowRoot.childNodes[o], n2);
    const s = t3.__childNodes || t3.childNodes;
    for (o = 0; o < s.length; o++) Wt(s[o], n2);
  } else if (8 === t3.nodeType) {
    const e2 = t3.nodeValue.split(".");
    "o" === e2[0] && (n2.set(e2[1] + "." + e2[2], t3), t3.nodeValue = "", t3["s-en"] = e2[3]);
  }
};
var Vt = (t3) => __spreadValues({ i: 0, C: null, M: null, I: null, T: "0", k: null, $: null, j: null, O: null, S: null, N: null, p: null }, t3);
function Pt(t3, n2, e2, o, s, l, i, r, c) {
  o["s-sr"] = true, e2.S = t3 || null, e2.N = "slot";
  const u2 = (null == s ? void 0 : s.k) ? s.k["s-id"] || s.k.getAttribute("s-id") : "";
  if (r && L.document) {
    const l2 = e2.k = L.document.createElement(e2.N);
    e2.S && e2.k.setAttribute("name", t3), s.k.shadowRoot && u2 && u2 !== e2.C ? Ct(s.k, "insertBefore")(l2, Ct(s.k, "children")[0]) : Ct(Ct(o, "parentNode"), "insertBefore")(l2, o), qt(c, n2, t3, o, e2.C), o.remove(), "0" === e2.I && (r[e2.T] = e2.k);
  } else {
    const l2 = e2.k, i2 = u2 && u2 !== e2.C && s.k.shadowRoot;
    qt(c, n2, t3, o, i2 ? u2 : e2.C), lt(o), i2 && s.k.insertBefore(l2, s.k.children[0]);
  }
  l.push(e2), i.push(e2), s.j || (s.j = []), s.j[e2.T] = e2;
}
var qt = (t3, n2, e2, o, s) => {
  var l, i;
  let r = o.nextSibling;
  if (t3[n2] = t3[n2] || [], r && !(null == (l = r.nodeValue) ? void 0 : l.startsWith("s."))) do {
    !r || (r.getAttribute && r.getAttribute("slot") || r["s-sn"]) !== e2 && ("" !== e2 || r["s-sn"] || r.getAttribute && r.getAttribute("slot") || 8 !== r.nodeType && 3 !== r.nodeType) || (r["s-sn"] = e2, t3[n2].push({ slot: o, node: r, hostId: s })), r = null == r ? void 0 : r.nextSibling;
  } while (r && !(null == (i = r.nodeValue) ? void 0 : i.startsWith("s.")));
};
var zt = (t3, n2) => {
  let e2 = t3;
  do {
    e2 = e2.nextSibling;
  } while (e2 && (e2.nodeType !== n2 || !e2.nodeValue));
  return e2;
};
var Yt = (t3) => {
  var n2;
  return null == (n2 = S(t3)) ? void 0 : n2.L;
};
var Gt = (t3) => {
  if (!t3) return;
  const n2 = Object.keys(t3);
  if (0 === n2.length) return;
  let e2 = false;
  for (const o2 of n2) {
    if (e2) break;
    for (const n3 of t3[o2]) if ("string" == typeof n3) {
      e2 = true;
      break;
    }
  }
  if (!e2) return t3;
  const o = {};
  for (const e3 of n2) o[e3] = t3[e3].map(((t4) => "string" == typeof t4 ? { [t4]: 0 } : t4));
  return o;
};
var Zt = class t2 {
  static fromLocalValue(n2) {
    const e2 = n2[g], o = m in n2 ? n2[m] : void 0;
    switch (e2) {
      case "string":
      case "boolean":
        return o;
      case "bigint":
        return BigInt(o);
      case "undefined":
        return;
      case "null":
        return null;
      case "number":
        return "NaN" === o ? NaN : "-0" === o ? -0 : "Infinity" === o ? 1 / 0 : "-Infinity" === o ? -1 / 0 : o;
      case "array":
        return o.map(((n4) => t2.fromLocalValue(n4)));
      case "date":
        return new Date(o);
      case "map":
        const n3 = /* @__PURE__ */ new Map();
        for (const [e3, s2] of o) {
          const o2 = "object" == typeof e3 && null !== e3 ? t2.fromLocalValue(e3) : e3, l2 = t2.fromLocalValue(s2);
          n3.set(o2, l2);
        }
        return n3;
      case "object":
        const s = {};
        for (const [n4, e3] of o) s[n4] = t2.fromLocalValue(e3);
        return s;
      case "regexp":
        const { pattern: l, flags: i } = o;
        return new RegExp(l, i);
      case "set":
        const r = /* @__PURE__ */ new Set();
        for (const n4 of o) r.add(t2.fromLocalValue(n4));
        return r;
      case "symbol":
        return Symbol(o);
      default:
        throw new Error(`Unsupported type: ${e2}`);
    }
  }
  static fromLocalValueArray(n2) {
    return n2.map(((n3) => t2.fromLocalValue(n3)));
  }
  static isLocalValueObject(t3) {
    if ("object" != typeof t3 || null === t3) return false;
    if (!t3.hasOwnProperty(g)) return false;
    const n2 = t3[g];
    return !!Object.values(__spreadValues(__spreadValues({}, b), $)).includes(n2) && ("null" === n2 || "undefined" === n2 || t3.hasOwnProperty(m));
  }
};
var Kt;
var Qt;
var Xt;
var tn = (t3, n2) => {
  return "string" == typeof t3 && t3.startsWith(y) ? t3 = "string" == typeof (e2 = t3) && e2.startsWith(y) ? Zt.fromLocalValue(JSON.parse((function(t4) {
    const n3 = atob(t4), e3 = new Uint8Array(n3.length);
    for (let t5 = 0; t5 < n3.length; t5++) e3[t5] = n3.charCodeAt(t5);
    return new TextDecoder().decode(e3);
  })(e2.slice(11)))) : e2 : null == t3 || At(t3) ? t3 : 4 & n2 ? "false" !== t3 && ("" === t3 || !!t3) : 2 & n2 ? "string" == typeof t3 ? parseFloat(t3) : "number" == typeof t3 ? t3 : NaN : 1 & n2 ? String(t3) : t3;
  var e2;
};
var nn = (t3, n2, e2) => {
  const o = t3;
  return { emit: (t4) => en(o, n2, { bubbles: !!(4 & e2), composed: !!(2 & e2), cancelable: !!(1 & e2), detail: t4 }) };
};
var en = (t3, n2, e2) => {
  const o = R.ce(n2, e2);
  return t3.dispatchEvent(o), o;
};
var on = (t3, n2, e2, o, s, l, i) => {
  if (e2 === o) return;
  let r = N(t3, n2), c = n2.toLowerCase();
  if ("class" === n2) {
    const n3 = t3.classList, s2 = un(e2);
    let r2 = un(o);
    if ((t3["s-si"] || t3["s-sc"]) && i) {
      const e3 = t3["s-sc"] || t3["s-si"];
      r2.push(e3), s2.forEach(((t4) => {
        t4.startsWith(e3) && r2.push(t4);
      })), r2 = [...new Set(r2)].filter(((t4) => t4)), n3.add(...r2);
    } else {
      let e3 = s2.filter(((t4) => t4 && !r2.includes(t4)));
      if (i && !(4 & l)) {
        const n4 = cn(t3);
        e3 = e3.filter(((t4) => !n4.includes(t4)));
      }
      n3.remove(...e3), n3.add(...r2.filter(((t4) => t4 && !s2.includes(t4))));
    }
  } else if ("style" === n2) {
    for (const n3 in e2) o && null != o[n3] || (n3.includes("-") ? t3.style.removeProperty(n3) : t3.style[n3] = "");
    for (const n3 in o) e2 && o[n3] === e2[n3] || (n3.includes("-") ? t3.style.setProperty(n3, o[n3]) : t3.style[n3] = o[n3]);
  } else if ("key" === n2) ;
  else if ("ref" === n2) o && In(o, t3);
  else if (t3.__lookupSetter__(n2) || "o" !== n2[0] || "n" !== n2[1]) {
    if ("a" === n2[0] && n2.startsWith("attr:")) {
      const e3 = n2.slice(5);
      let s2;
      {
        const n3 = S(t3);
        if (n3 && n3.o && n3.o.t) {
          const t4 = n3.o.t[e3];
          t4 && t4[1] && (s2 = t4[1]);
        }
      }
      return s2 || (s2 = e3.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()), void (null == o || false === o ? false === o && "" !== t3.getAttribute(s2) || t3.removeAttribute(s2) : t3.setAttribute(s2, true === o ? "" : o));
    }
    if ("p" === n2[0] && n2.startsWith("prop:")) {
      const e3 = n2.slice(5);
      try {
        t3[e3] = o;
      } catch (t4) {
      }
      return;
    }
    {
      const i2 = At(o);
      if ((r || i2 && null !== o) && !s) try {
        if (t3.tagName.includes("-")) t3[n2] !== o && (t3[n2] = o);
        else {
          const s2 = null == o ? "" : o;
          "list" === n2 ? r = false : null != e2 && t3[n2] === s2 || ("function" == typeof t3.__lookupSetter__(n2) ? t3[n2] = s2 : t3.setAttribute(n2, s2));
        }
      } catch (t4) {
      }
      let u2 = false;
      c !== (c = c.replace(/^xlink\:?/, "")) && (n2 = c, u2 = true), null == o || false === o ? (false !== o || "" === t3.getAttribute(n2) || 4 & l && !ln(n2)) && (u2 ? t3.removeAttributeNS(T, n2) : t3.removeAttribute(n2)) : (!r || 4 & l || s) && !i2 && 1 === t3.nodeType && (o = true === o ? "" : o, u2 ? t3.setAttributeNS(T, n2, o) : t3.setAttribute(n2, o));
    }
  } else if (n2 = "-" === n2[2] ? n2.slice(3) : N(L, c) ? c.slice(2) : c[2] + n2.slice(3), e2 || o) {
    const s2 = n2.endsWith(fn);
    n2 = n2.replace(an, ""), e2 && R.rel(t3, n2, e2, s2), o && R.ael(t3, n2, o, s2);
  }
};
var sn = /* @__PURE__ */ new Set(["draggable", "contenteditable", "spellcheck"]);
var ln = (t3) => sn.has(t3) || t3.startsWith("aria-");
var rn = /\s/;
var cn = (n2) => {
  var e2, o, s;
  const l = S(n2);
  if (!(l && 2 & l.i)) return [];
  const i = un(null == (o = null == (e2 = l.A) ? void 0 : e2.$) ? void 0 : o.class);
  return i.push(null != (s = t) ? s : "hydrated"), i;
};
var un = (t3) => ("object" == typeof t3 && t3 && "baseVal" in t3 && (t3 = t3.baseVal), t3 && "string" == typeof t3 ? t3.split(rn) : []);
var fn = "Capture";
var an = new RegExp(fn + "$");
var dn = (t3, n2, e2, o) => {
  const s = 11 === n2.k.nodeType && n2.k.host ? n2.k.host : n2.k, l = t3 && t3.$ || {}, i = n2.$ || {};
  for (const t4 of hn(Object.keys(l))) t4 in i || on(s, t4, l[t4], void 0, e2, n2.i, o);
  for (const t4 of hn(Object.keys(i))) on(s, t4, l[t4], i[t4], e2, n2.i, o);
};
function hn(t3) {
  return t3.includes("ref") ? [...t3.filter(((t4) => "ref" !== t4)), "ref"] : t3;
}
var vn = false;
var pn = false;
var bn = false;
var $n = false;
var gn = [];
var mn = [];
var yn = (t3, n2, e2) => {
  var o;
  const s = n2.j[e2];
  let l, i, r, c = 0;
  if (vn || (bn = true, "slot" === s.N && (s.i |= s.j ? 2 : 1)), null != s.p) l = s.k = L.document.createTextNode(s.p);
  else if (1 & s.i) l = s.k = L.document.createTextNode(""), dn(null, s, $n);
  else {
    if ($n || ($n = "svg" === s.N), !L.document) throw new Error("You are trying to render a Stencil component in an environment that doesn't support the DOM.");
    if (l = s.k = L.document.createElementNS($n ? "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", !vn && 2 & s.i ? "slot-fb" : s.N), $n && "foreignObject" === s.N && ($n = false), dn(null, s, $n), null != (u2 = Kt) && void 0 !== u2 && l["s-si"] !== Kt && l.classList.add(l["s-si"] = Kt), s.j) {
      const n3 = "template" === s.N ? l.content : l;
      for (c = 0; c < s.j.length; ++c) i = yn(t3, s, c), i && n3.appendChild(i);
    }
    "svg" === s.N ? $n = false : "foreignObject" === l.tagName && ($n = true);
  }
  var u2;
  return l["s-hn"] = Xt, 3 & s.i && (l["s-sr"] = true, l["s-cr"] = Qt, l["s-sn"] = s.S || "", l["s-rf"] = null == (o = s.$) ? void 0 : o.ref, lt(l), r = t3 && t3.j && t3.j[e2], r && r.N === s.N && t3.k && wn(t3.k), Ln(Qt, l, n2.k, null == t3 ? void 0 : t3.k)), l;
};
var wn = (t3) => {
  R.i |= 1;
  const n2 = t3.closest(Xt.toLowerCase());
  if (null != n2) {
    const e2 = Array.from(n2.__childNodes || n2.childNodes).find(((t4) => t4["s-cr"])), o = Array.from(t3.__childNodes || t3.childNodes);
    for (const t4 of e2 ? o.reverse() : o) null != t4["s-sh"] && (Tn(n2, t4, null != e2 ? e2 : null), t4["s-sh"] = void 0, bn = true);
  }
  R.i &= -2;
};
var jn = (t3, n2) => {
  R.i |= 1;
  const e2 = Array.from(t3.__childNodes || t3.childNodes);
  if (t3["s-sr"]) {
    let n3 = t3;
    for (; n3 = n3.nextSibling; ) n3 && n3["s-sn"] === t3["s-sn"] && n3["s-sh"] === Xt && e2.push(n3);
  }
  for (let t4 = e2.length - 1; t4 >= 0; t4--) {
    const o = e2[t4];
    o["s-hn"] !== Xt && o["s-ol"] && (Tn(xn(o).parentNode, o, xn(o)), o["s-ol"].remove(), o["s-ol"] = void 0, o["s-sh"] = void 0, bn = true), n2 && jn(o, n2);
  }
  R.i &= -2;
};
var On = (t3, n2, e2, o, s, l) => {
  let i, r = t3["s-cr"] && t3["s-cr"].parentNode || t3;
  for (r.shadowRoot && r.tagName === Xt && (r = r.shadowRoot), "template" === e2.N && (r = r.content); s <= l; ++s) o[s] && (i = yn(null, e2, s), i && (o[s].k = i, Tn(r, i, xn(n2))));
};
var Sn = (t3, n2, e2) => {
  for (let o = n2; o <= e2; ++o) {
    const n3 = t3[o];
    if (n3) {
      const t4 = n3.k;
      Mn(n3), t4 && (pn = true, t4["s-ol"] ? t4["s-ol"].remove() : jn(t4, true), t4.remove());
    }
  }
};
var Nn = (t3, n2, e2 = false) => t3.N === n2.N && ("slot" === t3.N ? t3.S === n2.S : e2 ? (e2 && !t3.O && n2.O && (t3.O = n2.O), true) : t3.O === n2.O);
var xn = (t3) => t3 && t3["s-ol"] || t3;
var En = (t3, n2, e2 = false) => {
  const o = n2.k = t3.k, s = t3.j, l = n2.j, i = n2.N, r = n2.p;
  let c;
  null == r ? ($n = "svg" === i || "foreignObject" !== i && $n, "slot" !== i || vn || t3.S !== n2.S && (n2.k["s-sn"] = n2.S || "", wn(n2.k.parentElement)), dn(t3, n2, $n, e2), null !== s && null !== l ? ((t4, n3, e3, o2, s2 = false) => {
    let l2, i2, r2 = 0, c2 = 0, u2 = 0, f2 = 0, a2 = n3.length - 1, d2 = n3[0], h2 = n3[a2], v = o2.length - 1, p = o2[0], b2 = o2[v];
    const $2 = "template" === e3.N ? t4.content : t4;
    for (; r2 <= a2 && c2 <= v; ) if (null == d2) d2 = n3[++r2];
    else if (null == h2) h2 = n3[--a2];
    else if (null == p) p = o2[++c2];
    else if (null == b2) b2 = o2[--v];
    else if (Nn(d2, p, s2)) En(d2, p, s2), d2 = n3[++r2], p = o2[++c2];
    else if (Nn(h2, b2, s2)) En(h2, b2, s2), h2 = n3[--a2], b2 = o2[--v];
    else if (Nn(d2, b2, s2)) "slot" !== d2.N && "slot" !== b2.N || jn(d2.k.parentNode, false), En(d2, b2, s2), Tn($2, d2.k, h2.k.nextSibling), d2 = n3[++r2], b2 = o2[--v];
    else if (Nn(h2, p, s2)) "slot" !== d2.N && "slot" !== b2.N || jn(h2.k.parentNode, false), En(h2, p, s2), Tn($2, h2.k, d2.k), h2 = n3[--a2], p = o2[++c2];
    else {
      for (u2 = -1, f2 = r2; f2 <= a2; ++f2) if (n3[f2] && null !== n3[f2].O && n3[f2].O === p.O) {
        u2 = f2;
        break;
      }
      u2 >= 0 ? (i2 = n3[u2], i2.N !== p.N ? l2 = yn(n3 && n3[c2], e3, c2) : (En(i2, p, s2), n3[u2] = void 0, l2 = i2.k), p = o2[++c2]) : (l2 = yn(n3 && n3[c2], e3, c2), p = o2[++c2]), l2 && Tn(xn(d2.k).parentNode, l2, xn(d2.k));
    }
    r2 > a2 ? On(t4, null == o2[v + 1] ? null : o2[v + 1].k, e3, o2, c2, v) : c2 > v && Sn(n3, r2, a2);
  })(o, s, n2, l, e2) : null !== l ? (null !== t3.p && (o.textContent = ""), On(o, null, n2, l, 0, l.length - 1)) : e2 || null === s ? e2 && null !== s && null === l && (n2.j = s) : Sn(s, 0, s.length - 1), $n && "svg" === i && ($n = false)) : (c = o["s-cr"]) ? c.parentNode.textContent = r : t3.p !== r && (o.data = r);
};
var kn = [];
var Cn = (t3) => {
  let n2, e2, o;
  const s = t3.__childNodes || t3.childNodes;
  for (const t4 of s) {
    if (t4["s-sr"] && (n2 = t4["s-cr"]) && n2.parentNode) {
      e2 = n2.parentNode.__childNodes || n2.parentNode.childNodes;
      const s2 = t4["s-sn"];
      for (o = e2.length - 1; o >= 0; o--) if (n2 = e2[o], !n2["s-cn"] && !n2["s-nr"] && n2["s-hn"] !== t4["s-hn"] && (!n2["s-sh"] || n2["s-sh"] !== t4["s-hn"] || "" !== s2 && st(n2) === s2)) if (et(n2, s2)) {
        let e3 = kn.find(((t5) => t5.R === n2));
        pn = true, n2["s-sn"] = n2["s-sn"] || s2, e3 ? (e3.R["s-sh"] = t4["s-hn"], e3.B = t4) : (n2["s-sh"] = t4["s-hn"], kn.push({ B: t4, R: n2 })), n2["s-sr"] && kn.map(((t5) => {
          et(t5.R, n2["s-sn"]) && (e3 = kn.find(((t6) => t6.R === n2)), e3 && !t5.B && (t5.B = e3.B));
        }));
      } else kn.some(((t5) => t5.R === n2)) || kn.push({ R: n2 });
    }
    1 === t4.nodeType && Cn(t4);
  }
};
var Mn = (t3) => {
  t3.$ && t3.$.ref && gn.push((() => t3.$.ref(null))), t3.j && t3.j.map(Mn);
};
var In = (t3, n2) => {
  mn.push((() => t3(n2)));
};
var Tn = (t3, n2, e2, o) => {
  if ("string" == typeof n2["s-sn"] && n2["s-sr"] && n2["s-cr"]) Ln(n2["s-cr"], n2, t3, n2.parentElement);
  else if ("string" == typeof n2["s-sn"]) {
    11 !== t3.getRootNode().nodeType && Nt(n2), t3.insertBefore(n2, e2);
    const { slotNode: s } = rt(n2);
    return s && !o && it(s), n2;
  }
  return (null == t3 ? void 0 : t3.__insertBefore) ? t3.__insertBefore(n2, e2) : null == t3 ? void 0 : t3.insertBefore(n2, e2);
};
function Ln(t3, n2, e2, o) {
  var s, l;
  let i;
  if (t3 && "string" == typeof n2["s-sn"] && n2["s-sr"] && t3.parentNode && t3.parentNode["s-sc"] && (i = n2["s-si"] || t3.parentNode["s-sc"])) {
    const t4 = n2["s-sn"], r = n2["s-hn"];
    if (null == (s = e2.classList) || s.add(i + "-s"), o && (null == (l = o.classList) ? void 0 : l.contains(i + "-s"))) {
      let n3 = (o.__childNodes || o.childNodes)[0], e3 = false;
      for (; n3; ) {
        if (n3["s-sn"] !== t4 && n3["s-hn"] === r && n3["s-sr"]) {
          e3 = true;
          break;
        }
        n3 = n3.nextSibling;
      }
      e3 || o.classList.remove(i + "-s");
    }
  }
}
var An = (t3, n2, e2 = false) => {
  var o, s, l, i, r;
  const c = t3.$hostElement$, u2 = t3.o, f2 = t3.A || Bt(null, null);
  var a2;
  const d2 = (a2 = n2) && a2.N === _t ? n2 : Rt(null, null, n2);
  if (Xt = c.tagName, u2._ && (d2.$ = d2.$ || {}, u2._.forEach((([t4, n3]) => {
    d2.$[n3] = c[t4];
  }))), e2 && d2.$) for (const t4 of Object.keys(d2.$)) c.hasAttribute(t4) && !["key", "ref", "style", "class"].includes(t4) && (d2.$[t4] = c[t4]);
  if (d2.N = null, d2.i |= 4, t3.A = d2, d2.k = f2.k = c.shadowRoot || c, Kt = c["s-sc"], vn = !(!(1 & u2.i) || 128 & u2.i), Qt = c["s-cr"], pn = false, En(f2, d2, e2), R.i |= 1, bn) {
    Cn(d2.k);
    for (const t4 of kn) {
      const n3 = t4.R;
      if (!n3["s-ol"] && L.document) {
        const t5 = L.document.createTextNode("");
        t5["s-nr"] = n3, Tn(n3.parentNode, n3["s-ol"] = t5, n3, e2);
      }
    }
    for (const t4 of kn) {
      const n3 = t4.R, r2 = t4.B;
      if (1 === n3.nodeType && e2 && (n3["s-ih"] = null != (o = n3.hidden) && o), r2) {
        const t5 = r2.parentNode;
        let o2 = r2.nextSibling;
        if (o2 && 1 === o2.nodeType) {
          let e3 = null == (s = n3["s-ol"]) ? void 0 : s.previousSibling;
          for (; e3; ) {
            let s2 = null != (l = e3["s-nr"]) ? l : null;
            if (s2 && s2["s-sn"] === n3["s-sn"] && t5 === (s2.__parentNode || s2.parentNode)) {
              for (s2 = s2.nextSibling; s2 === n3 || (null == s2 ? void 0 : s2["s-sr"]); ) s2 = null == s2 ? void 0 : s2.nextSibling;
              if (!s2 || !s2["s-nr"]) {
                o2 = s2;
                break;
              }
            }
            e3 = e3.previousSibling;
          }
        }
        if ((!o2 && t5 !== (n3.__parentNode || n3.parentNode) || (n3.__nextSibling || n3.nextSibling) !== o2) && n3 !== o2) {
          if (Tn(t5, n3, o2, e2), 8 === n3.nodeType && n3.nodeValue.startsWith("s-nt-")) {
            const t6 = L.document.createTextNode(n3.nodeValue.replace(/^s-nt-/, ""));
            t6["s-hn"] = n3["s-hn"], t6["s-sn"] = n3["s-sn"], t6["s-sh"] = n3["s-sh"], t6["s-sr"] = n3["s-sr"], t6["s-ol"] = n3["s-ol"], t6["s-ol"]["s-nr"] = t6, Tn(n3.parentNode, t6, n3, e2), n3.parentNode.removeChild(n3);
          }
          1 === n3.nodeType && "SLOT-FB" !== n3.tagName && (n3.hidden = null != (i = n3["s-ih"]) && i);
        }
        n3 && "function" == typeof r2["s-rf"] && r2["s-rf"](r2);
      } else 1 === n3.nodeType && (n3.hidden = true);
    }
  }
  if (pn && Q(d2.k), R.i &= -2, kn.length = 0, !vn && !(1 & u2.i) && c["s-cr"]) {
    const t4 = d2.k.__childNodes || d2.k.childNodes;
    for (const n3 of t4) if (n3["s-hn"] !== Xt && !n3["s-sh"]) {
      if (e2 && null == n3["s-ih"] && (n3["s-ih"] = null != (r = n3.hidden) && r), 1 === n3.nodeType) n3.hidden = true;
      else if (3 === n3.nodeType && n3.nodeValue.trim()) {
        const t5 = L.document.createComment("s-nt-" + n3.nodeValue);
        t5["s-sn"] = n3["s-sn"], Tn(n3.parentNode, t5, n3, e2), n3.parentNode.removeChild(n3);
      }
    }
  }
  Qt = void 0, gn.forEach(((t4) => t4())), gn.length = 0, mn.forEach(((t4) => t4())), mn.length = 0;
};
var Rn = (t3, n2) => {
  if (n2 && !t3.F && n2["s-p"]) {
    const e2 = n2["s-p"].push(new Promise(((o) => t3.F = () => {
      n2["s-p"].splice(e2 - 1, 1), o();
    })));
  }
};
var Bn = (t3, n2) => {
  if (t3.i |= 16, 4 & t3.i) return void (t3.i |= 512);
  Rn(t3, t3.U);
  const e2 = () => _n(t3, n2);
  if (!n2) return Y(e2);
  queueMicrotask((() => {
    e2();
  }));
};
var _n = (t3, n2) => {
  const e2 = t3.$hostElement$, o = e2;
  if (!o) throw new Error(`Can't render component <${e2.tagName.toLowerCase()} /> with invalid Stencil runtime! Make sure this imported component is compiled with a \`externalRuntime: true\` flag. For more information, please refer to https://stenciljs.com/docs/custom-elements#externalruntime`);
  let s;
  return s = qn(o, n2 ? "componentWillLoad" : "componentWillUpdate", void 0, e2), s = Fn(s, (() => qn(o, "componentWillRender", void 0, e2))), Fn(s, (() => Dn(t3, o, n2)));
};
var Fn = (t3, n2) => Un(t3) ? t3.then(n2).catch(((t4) => {
  console.error(t4), n2();
})) : n2();
var Un = (t3) => t3 instanceof Promise || t3 && t3.then && "function" == typeof t3.then;
var Dn = async (t3, n2, e2) => {
  var o;
  const s = t3.$hostElement$, l = s["s-rc"];
  e2 && ((t4) => {
    const n3 = t4.o, e3 = t4.$hostElement$, o2 = n3.i, s2 = Tt(e3.shadowRoot ? e3.shadowRoot : e3.getRootNode(), n3, t4.L);
    10 & o2 && (e3["s-sc"] = s2, e3.classList.add(s2 + "-h"));
  })(t3);
  Hn(t3, n2, s, e2), l && (l.map(((t4) => t4())), s["s-rc"] = void 0);
  {
    const n3 = null != (o = s["s-p"]) ? o : [], e3 = () => Wn(t3);
    0 === n3.length ? e3() : (Promise.all(n3).then(e3).catch(e3), t3.i |= 4, n3.length = 0);
  }
};
var Hn = (t3, n2, e2, o) => {
  try {
    n2 = n2.render && n2.render(), t3.i &= -17, t3.i |= 2, An(t3, n2, o);
  } catch (n3) {
    x(n3, t3.$hostElement$);
  }
  return null;
};
var Wn = (t3) => {
  const n2 = t3.$hostElement$, e2 = n2, o = t3.U;
  qn(e2, "componentDidRender", void 0, n2), 64 & t3.i ? qn(e2, "componentDidUpdate", void 0, n2) : (t3.i |= 64, zn(n2), qn(e2, "componentDidLoad", void 0, n2), t3.D(n2), o || Pn()), t3.F && (t3.F(), t3.F = void 0), 512 & t3.i && z((() => Bn(t3, false))), t3.i &= -517;
};
var Vn = (t3) => {
  var n2;
  {
    const e2 = S(t3), o = null == (n2 = null == e2 ? void 0 : e2.$hostElement$) ? void 0 : n2.isConnected;
    return o && 2 == (18 & e2.i) && Bn(e2, false), o;
  }
};
var Pn = () => {
  var t3;
  z((() => en(L, "appload", { detail: { namespace: "ionic" } }))), (null == (t3 = R.H) ? void 0 : t3.size) && R.H.clear();
};
var qn = (t3, n2, e2, o) => {
  if (t3 && t3[n2]) try {
    return t3[n2](e2);
  } catch (t4) {
    x(t4, o);
  }
};
var zn = (n2) => {
  var e2;
  return n2.classList.add(null != (e2 = t) ? e2 : "hydrated");
};
var Jn = (t3, n2, e2, o) => {
  const s = S(t3);
  if (!s) return;
  const l = t3, i = s.l.get(n2), r = s.i, c = l;
  e2 = tn(e2, o.t[n2][0]);
  const u2 = Number.isNaN(i) && Number.isNaN(e2);
  if (e2 !== i && !u2) {
    if (s.l.set(n2, e2), o.W) {
      const t4 = o.W[n2];
      t4 && t4.map(((t5) => {
        try {
          const [[o2, l2]] = Object.entries(t5);
          (128 & r || 1 & l2) && (c ? c[o2](e2, i, n2) : s.V.push((() => {
            s.P[o2](e2, i, n2);
          })));
        } catch (t6) {
          x(t6, l);
        }
      }));
    }
    if (2 & r) {
      if (c.componentShouldUpdate && false === c.componentShouldUpdate(e2, i, n2) && !(16 & r)) return;
      16 & r || Bn(s, false);
    }
  }
};
var Yn = (t3, n2) => {
  var e2, o;
  const s = t3.prototype;
  {
    t3.watchers && !n2.W && (n2.W = Gt(t3.watchers)), t3.deserializers && !n2.q && (n2.q = t3.deserializers), t3.serializers && !n2.J && (n2.J = t3.serializers);
    const l = Object.entries(null != (e2 = n2.t) ? e2 : {});
    l.map((([t4, [e3]]) => {
      if (31 & e3 || 32 & e3) {
        const { get: o2, set: l2 } = w(s, t4) || {};
        o2 && (n2.t[t4][0] |= 2048), l2 && (n2.t[t4][0] |= 4096), Object.defineProperty(s, t4, { get() {
          return o2 ? o2.apply(this) : (n3 = t4, S(this).l.get(n3));
          var n3;
        }, configurable: true, enumerable: true }), Object.defineProperty(s, t4, { set(o3) {
          const s2 = S(this);
          if (s2) {
            if (l2) return void 0 === (32 & e3 ? this[t4] : s2.$hostElement$[t4]) && s2.l.get(t4) && (o3 = s2.l.get(t4)), l2.apply(this, [tn(o3, e3)]), void Jn(this, t4, o3 = 32 & e3 ? this[t4] : s2.$hostElement$[t4], n2);
            Jn(this, t4, o3, n2);
          }
        } });
      }
    }));
    {
      const e3 = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(t4, o2, i) {
        R.jmp((() => {
          var r;
          const c = e3.get(t4), u2 = S(this);
          if (this.hasOwnProperty(c), s.hasOwnProperty(c) && "number" == typeof this[c] && this[c] == i) return;
          if (null == c) {
            const e4 = null == u2 ? void 0 : u2.i;
            if (u2 && e4 && !(8 & e4) && i !== o2) {
              const s2 = this, l2 = null == (r = n2.W) ? void 0 : r[t4];
              null == l2 || l2.forEach(((n3) => {
                const [[l3, r2]] = Object.entries(n3);
                null != (null == s2 ? void 0 : s2[l3]) && (128 & e4 || 1 & r2) && s2[l3].call(s2, i, o2, t4);
              }));
            }
            return;
          }
          const f2 = l.find((([t5]) => t5 === c)), a2 = f2 ? f2[1][0] : 0, d2 = 4 & a2;
          if (512 & a2 && 8 & a2 && !At(this[c]) && (null == (h2 = this[c]) || false === h2 ? null : true === h2 ? "" : String(h2)) === i) return;
          var h2;
          const v = d2 && null === i && void 0 === this[c];
          d2 && (i = null !== i && "false" !== i);
          const p = Object.getOwnPropertyDescriptor(s, c);
          v || i === this[c] || null == i && null == this[c] || p.get && !p.set || (this[c] = i);
        }));
      }, t3.observedAttributes = Array.from(/* @__PURE__ */ new Set([...Object.keys(null != (o = n2.W) ? o : {}), ...l.filter((([t4, n3]) => 31 & n3[0])).map((([t4, o2]) => {
        var s2;
        const l2 = o2[1] || t4;
        return e3.set(l2, t4), 512 & o2[0] && (null == (s2 = n2._) || s2.push([t4, l2])), l2;
      }))]));
    }
  }
  return t3;
};
var Gn = async (t3, n2, e2) => {
  let o;
  try {
    if (!(32 & n2.i) && (n2.i |= 32, n2.i &= -1025, o = t3.constructor, customElements.whenDefined(t3.localName).then((() => n2.i |= 128)), o && o.style)) {
      let s2;
      "string" == typeof o.style ? s2 = o.style : "string" != typeof o.style && (n2.L = ((t4) => k.map(((n3) => n3(t4))).find(((t5) => !!t5)))(t3), n2.L && (s2 = o.style[n2.L]));
      const l2 = Lt(e2, n2.L);
      if (!E.has(l2)) {
        const t4 = () => {
        };
        It(l2, s2, !!(1 & e2.i)), t4();
      }
    }
    const s = n2.U, l = () => Bn(n2, true);
    s && s["s-rc"] ? s["s-rc"].push(l) : l();
  } catch (e3) {
    x(e3, t3), n2.F && (n2.F(), n2.F = void 0), !n2.D || 1024 & n2.i || n2.D(t3);
  }
};
var Zn = (t3) => {
  if (!L.document) return;
  const n2 = t3["s-cr"] = L.document.createComment("");
  n2["s-cn"] = true, Tn(t3, n2, t3.firstChild);
};
var Kn = (t3, n2) => {
  const e2 = { i: n2[0], v: n2[1] };
  try {
    e2.t = n2[2], e2.Y = n2[3], e2.W = Gt(t3.W), e2.q = t3.q, e2.J = t3.J, e2._ = [], !(1 & e2.i) && 256 & e2.i ? (ct(o = t3.prototype), ut(o), dt(o), at(o), bt(o), ht(o), vt(o), pt(o), $t(o), gt(o), yt(o), ft(o)) : ct(t3.prototype), ((t4) => {
      if (!L.document) return;
      const n3 = L.document.querySelectorAll(`[${M}]`);
      let e3 = 0;
      for (; e3 < n3.length; e3++) {
        const o2 = n3[e3].getAttribute(M);
        t4.some(((t5) => {
          const n4 = "sc-" + t5.v;
          return 1 & t5.i && (o2 === n4 || 32 & t5.i && o2.startsWith(n4 + "-"));
        })) && It(o2, n3[e3].innerHTML.replace(/\/\*!@([^\/]+)\*\/[^\{]+\{/g, "$1{"), true);
      }
    })([e2]);
    const s = t3.prototype.connectedCallback, l = t3.prototype.disconnectedCallback;
    return Object.assign(t3.prototype, { __hasHostListenerAttached: false, __registerHost() {
      ((t4, n3) => {
        const e3 = { i: 0, $hostElement$: t4, o: n3, l: /* @__PURE__ */ new Map(), G: /* @__PURE__ */ new Map() };
        e3.Z = new Promise(((t5) => e3.D = t5)), t4["s-p"] = [], t4["s-rc"] = [];
        const o2 = e3;
        t4.__stencil__getHostRef = () => o2, 512 & n3.i && O(t4, e3);
      })(this, e2);
    }, connectedCallback() {
      if (!this.__hasHostListenerAttached) {
        const t4 = S(this);
        if (!t4) return;
        Xn(this, t4, e2.Y), this.__hasHostListenerAttached = true;
      }
      ((t4) => {
        if (!(1 & R.i)) {
          const n3 = S(t4);
          if (!n3) return;
          const e3 = n3.o, o2 = () => {
          };
          if (1 & n3.i) Xn(t4, n3, e3.Y), (null == n3 ? void 0 : n3.P) || (1024 & n3.i ? setTimeout((() => Gn(t4, n3, e3)), 1e3) : (null == n3 ? void 0 : n3.Z) && n3.Z.then((() => {
          })));
          else {
            let o3;
            if (n3.i |= 1, o3 = t4.getAttribute(C), o3) {
              if (1 & e3.i) {
                const n4 = Tt(t4.shadowRoot, e3, t4.getAttribute("s-mode"));
                t4.classList.remove(n4 + "-h", n4 + "-s");
              } else if (2 & e3.i) {
                const n4 = Lt(e3, t4.getAttribute("s-mode"));
                t4["s-sc"] = n4;
              }
              ((t5, n4, e4, o4) => {
                var s2, l2, i, r;
                const c = t5.shadowRoot, u2 = [], f2 = [], a2 = [], d2 = c ? [] : null, h2 = Bt(n4, null);
                let v;
                h2.k = t5;
                {
                  const n5 = o4.o;
                  n5 && 10 & n5.i && t5["s-sc"] ? (v = t5["s-sc"], t5.classList.add(v + "-h")) : t5["s-sc"] && delete t5["s-sc"];
                }
                !L.document || R.H && R.H.size || Wt(L.document.body, R.H = /* @__PURE__ */ new Map()), t5[C] = e4, t5.removeAttribute(C), o4.A = Ht(h2, u2, f2, d2, t5, t5, e4, a2);
                let p = 0;
                const b2 = u2.length;
                let $2;
                for (; p < b2; p++) {
                  $2 = u2[p];
                  const e5 = $2.C + "." + $2.M, o5 = R.H.get(e5), l3 = $2.k;
                  if (c) {
                    if ((null == (s2 = $2.N) ? void 0 : s2.toString().includes("-")) && "slot-fb" !== $2.N && !$2.k.shadowRoot) {
                      const t6 = S($2.k);
                      if (t6) {
                        const n5 = Lt(t6.o, $2.k.getAttribute("s-mode")), e6 = L.document.querySelector(`style[sty-id="${n5}"]`);
                        e6 && d2.unshift(e6.cloneNode(true));
                      }
                    }
                  } else l3["s-hn"] = n4.toUpperCase(), "slot" === $2.N && (l3["s-cr"] = t5["s-cr"]);
                  "slot" === $2.N && ($2.S = $2.k["s-sn"] || $2.k.name || null, $2.j ? ($2.i |= 2, $2.k.childNodes.length || $2.j.forEach(((t6) => {
                    $2.k.appendChild(t6.k);
                  }))) : $2.i |= 1), o5 && o5.isConnected && (o5.parentElement.shadowRoot && "" === o5["s-en"] && o5.parentNode.insertBefore(l3, o5.nextSibling), o5.parentNode.removeChild(o5), c || (l3["s-oo"] = parseInt($2.M))), o5 && !o5["s-id"] && R.H.delete(e5);
                }
                const g2 = [], m2 = a2.length;
                let y2, w2, j2, O2, N2 = 0, x2 = 0;
                for (; N2 < m2; N2++) if (y2 = a2[N2], y2 && y2.length) for (j2 = y2.length, w2 = 0; w2 < j2; w2++) {
                  if (O2 = y2[w2], g2[O2.hostId] || (g2[O2.hostId] = R.H.get(O2.hostId)), !g2[O2.hostId]) continue;
                  const t6 = g2[O2.hostId];
                  t6.shadowRoot && O2.node.parentElement !== t6 && t6.insertBefore(O2.node, null == (i = null == (l2 = y2[w2 - 1]) ? void 0 : l2.node) ? void 0 : i.nextSibling), t6.shadowRoot && c || (O2.slot["s-cr"] || (O2.slot["s-cr"] = t6["s-cr"], O2.slot["s-cr"] = !O2.slot["s-cr"] && t6.shadowRoot ? t6 : (t6.__childNodes || t6.childNodes)[0]), ot(O2.node, O2.slot, false, O2.node["s-oo"] || x2), (null == (r = O2.node.parentElement) ? void 0 : r.shadowRoot) && O2.node.getAttribute && O2.node.getAttribute("slot") && O2.node.removeAttribute("slot"), (E2 = O2.node) && void 0 === E2.__nextSibling && globalThis.Node && (wt(E2), Ot(E2), Nt(E2), E2.nodeType === Node.ELEMENT_NODE && (jt(E2), St(E2)))), x2 = (O2.node["s-oo"] || x2) + 1;
                }
                var E2;
                if (v && f2.length && f2.forEach(((t6) => {
                  t6.k.parentElement.classList.add(v + "-s");
                })), c && !c.childNodes.length) {
                  let n5 = 0;
                  const e5 = d2.length;
                  if (e5) {
                    for (; n5 < e5; n5++) {
                      const t6 = d2[n5];
                      t6 && c.appendChild(t6);
                    }
                    Array.from(t5.childNodes).forEach(((t6) => {
                      "string" != typeof t6["s-en"] && "string" != typeof t6["s-sn"] && (1 === t6.nodeType && t6.slot && t6.hidden ? t6.removeAttribute("hidden") : 8 !== t6.nodeType || t6.nodeValue || t6.parentNode.removeChild(t6));
                    }));
                  }
                }
                o4.$hostElement$ = t5;
              })(t4, e3.v, o3, n3);
            }
            o3 || 12 & e3.i && Zn(t4);
            {
              let e4 = t4;
              for (; e4 = e4.parentNode || e4.host; ) if (1 === e4.nodeType && e4.hasAttribute("s-id") && e4["s-p"] || e4["s-p"]) {
                Rn(n3, n3.U = e4);
                break;
              }
            }
            e3.t && Object.entries(e3.t).map((([n4, [e4]]) => {
              if (31 & e4 && Object.prototype.hasOwnProperty.call(t4, n4)) {
                const e5 = t4[n4];
                delete t4[n4], t4[n4] = e5;
              }
            })), Gn(t4, n3, e3);
          }
          o2();
        }
      })(this), s && s.call(this);
    }, disconnectedCallback() {
      (async (t4) => {
        if (!(1 & R.i)) {
          const n3 = S(t4);
          (null == n3 ? void 0 : n3.K) && (n3.K.map(((t5) => t5())), n3.K = void 0);
        }
        Mt.has(t4) && Mt.delete(t4), t4.shadowRoot && Mt.has(t4.shadowRoot) && Mt.delete(t4.shadowRoot);
      })(this), l && l.call(this);
    }, __attachShadow() {
      if (this.shadowRoot) {
        if ("open" !== this.shadowRoot.mode) throw new Error(`Unable to re-use existing shadow root for ${e2.v}! Mode is set to ${this.shadowRoot.mode} but Stencil only supports open shadow roots.`);
      } else K.call(this, e2);
    } }), Object.defineProperty(t3, "is", { value: e2.v, configurable: true }), Yn(t3, e2);
  } catch (n3) {
    return x(n3), t3;
  }
  var o;
};
var Xn = (t3, n2, e2) => {
  e2 && L.document && e2.map((([e3, o, s]) => {
    const l = ne(L.document, t3, e3), i = te(n2, s), r = ee(e3);
    R.ael(l, o, i, r), (n2.K = n2.K || []).push((() => R.rel(l, o, i, r)));
  }));
};
var te = (t3, n2) => (e2) => {
  try {
    t3.$hostElement$[n2](e2);
  } catch (n3) {
    x(n3, t3.$hostElement$);
  }
};
var ne = (t3, n2, e2) => 4 & e2 ? t3 : 8 & e2 ? L : 16 & e2 ? t3.body : n2;
var ee = (t3) => B ? { passive: !!(1 & t3), capture: !!(2 & t3) } : !!(2 & t3);
function re(t3) {
  return t3;
}

export {
  e,
  d,
  h,
  A,
  J,
  Y,
  G,
  Rt,
  _t,
  Yt,
  nn,
  Vn,
  Kn,
  re
};
//# debugId=c8461899-3540-5f76-b9af-447d1e34eb25
//# sourceMappingURL=chunk-24KA7WDU.js.map
