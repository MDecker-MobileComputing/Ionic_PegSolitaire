import {
  focusFirstDescendant,
  focusLastDescendant
} from "./chunk-5DYE6KGD.js";
import {
  h
} from "./chunk-MCUATDZU.js";

// node_modules/@ionic/core/dist/esm/overlay-focus-boundary-C7QqCyBy.js
var onBoundaryFocus = (overlay, ev, edge) => {
  const container = overlay.shadowRoot ? overlay : overlay.querySelector(".ion-overlay-wrapper");
  if (!container) {
    return;
  }
  const from = ev.relatedTarget;
  const fromInside = from !== null && from !== overlay && (overlay.contains(from) || overlay.shadowRoot?.contains(from) === true);
  const focusFirst = edge === "start" ? !fromInside : fromInside;
  if (focusFirst) {
    focusFirstDescendant(container, overlay);
  } else {
    focusLastDescendant(container, overlay);
  }
};
var OverlayFocusBoundary = ({ overlay, edge }) => h("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (ev) => onBoundaryFocus(overlay, ev, edge) });

export {
  OverlayFocusBoundary
};
//# debugId=ff91189c-cbdf-57c2-9c31-629aa3de71fc
//# sourceMappingURL=chunk-QVBYCBLQ.js.map
