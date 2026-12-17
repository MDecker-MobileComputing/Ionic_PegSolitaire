// node_modules/@ionic/core/dist/esm/dir-Dj4J3LkD.js
var isRTL = (hostEl) => {
  for (let el = hostEl; el; el = el.parentElement) {
    const dir = el.getAttribute("dir")?.toLowerCase();
    if (dir === "rtl") {
      return true;
    }
    if (dir === "ltr") {
      return false;
    }
  }
  return hostEl.ownerDocument?.dir?.toLowerCase() === "rtl";
};

export {
  isRTL
};
//# debugId=96263f0f-23df-58fa-923c-ea9891742e10
//# sourceMappingURL=chunk-NZ66OLFN.js.map
