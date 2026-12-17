import {
  r
} from "./chunk-QRGEESYM.js";

// node_modules/@ionic/core/components/p-BMPN55of.js
var n;
var t;
!(function(o) {
  o.Unimplemented = "UNIMPLEMENTED", o.Unavailable = "UNAVAILABLE";
})(n || (n = {})), (function(o) {
  o.Body = "body", o.Ionic = "ionic", o.Native = "native", o.None = "none";
})(t || (t = {}));
var e = { getEngine() {
  const n2 = r();
  if (n2?.isPluginAvailable("Keyboard")) return n2.Plugins.Keyboard;
}, getResizeMode() {
  const o = this.getEngine();
  return o?.getResizeMode ? o.getResizeMode().catch(((o2) => {
    if (o2.code !== n.Unimplemented) throw o2;
  })) : Promise.resolve(void 0);
} };

export {
  t,
  e
};
//# debugId=392ba7f1-1deb-5e74-8aab-4fa64e5dd7e7
//# sourceMappingURL=chunk-6S25KY2Q.js.map
