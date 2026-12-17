// node_modules/@ionic/core/dist/esm/overlay-control-label-BSQPZ79H.js
var getOverlayLabelPlacement = (mode, control, interfaceType) => {
  if (mode === "ios" && control === "radio" && interfaceType !== "modal") {
    return "start";
  }
  return "end";
};
var getOverlayLabelJustify = (mode, control, interfaceType) => {
  if (mode === "ios" && control === "radio" && interfaceType !== "modal") {
    return "space-between";
  }
  return "start";
};

export {
  getOverlayLabelPlacement,
  getOverlayLabelJustify
};
//# debugId=5c5c4e74-5d0f-5985-aff7-a3d6afc9d860
//# sourceMappingURL=chunk-TQIFJJCM.js.map
