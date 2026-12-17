import {
  getCapacitor
} from "./chunk-OAEEFKJK.js";
import {
  config
} from "./chunk-MCUATDZU.js";

// node_modules/@ionic/core/dist/esm/haptic-D7E4cP46.js
var ImpactStyle;
(function(ImpactStyle2) {
  ImpactStyle2["Heavy"] = "HEAVY";
  ImpactStyle2["Medium"] = "MEDIUM";
  ImpactStyle2["Light"] = "LIGHT";
})(ImpactStyle || (ImpactStyle = {}));
var NotificationType;
(function(NotificationType2) {
  NotificationType2["Success"] = "SUCCESS";
  NotificationType2["Warning"] = "WARNING";
  NotificationType2["Error"] = "ERROR";
})(NotificationType || (NotificationType = {}));
var HapticEngine = {
  getEngine() {
    const capacitor = getCapacitor();
    if (capacitor?.isPluginAvailable("Haptics")) {
      return capacitor.Plugins.Haptics;
    }
    return void 0;
  },
  available() {
    const engine = this.getEngine();
    if (!engine) {
      return false;
    }
    const capacitor = getCapacitor();
    if (capacitor?.getPlatform() === "web") {
      return typeof navigator !== "undefined" && navigator.vibrate !== void 0;
    }
    return true;
  },
  impact(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.impact({ style: options.style });
  },
  notification(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.notification({ type: options.type });
  },
  selection() {
    this.impact({ style: ImpactStyle.Light });
  },
  selectionStart() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionStart();
  },
  selectionChanged() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionChanged();
  },
  selectionEnd() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    engine.selectionEnd();
  }
};
var hapticAvailable = () => {
  if (!config.getBoolean("haptics", true)) {
    return false;
  }
  return HapticEngine.available();
};
var emitHaptic = (el, detail) => {
  const ev = new CustomEvent("ionHaptic", {
    bubbles: true,
    composed: true,
    cancelable: true,
    detail
  });
  el.dispatchEvent(ev);
  return !ev.defaultPrevented && hapticAvailable();
};
var hapticSelection = (el) => {
  emitHaptic(el, { type: "selection" }) && HapticEngine.selection();
};
var hapticSelectionStart = (el) => {
  emitHaptic(el, { type: "selectionStart" }) && HapticEngine.selectionStart();
};
var hapticSelectionChanged = (el) => {
  emitHaptic(el, { type: "selectionChanged" }) && HapticEngine.selectionChanged();
};
var hapticSelectionEnd = (el) => {
  emitHaptic(el, { type: "selectionEnd" });
  hapticAvailable() && HapticEngine.selectionEnd();
};
var hapticImpact = (el, options) => {
  emitHaptic(el, { type: "impact", style: options.style }) && HapticEngine.impact(options);
};

export {
  ImpactStyle,
  hapticSelection,
  hapticSelectionStart,
  hapticSelectionChanged,
  hapticSelectionEnd,
  hapticImpact
};
//# debugId=a66780b0-2465-5183-b4d8-41bf4f8da3cb
//# sourceMappingURL=chunk-PTIS7LPU.js.map
