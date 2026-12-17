import {
  printIonError
} from "./chunk-MCUATDZU.js";

// node_modules/@ionic/core/dist/esm/input.utils-DW8iX3hh.js
var getCounterText = (value, maxLength, counterFormatter) => {
  const valueLength = value == null ? 0 : value.toString().length;
  const defaultCounterText = defaultCounterFormatter(valueLength, maxLength);
  if (counterFormatter === void 0) {
    return defaultCounterText;
  }
  try {
    return counterFormatter(valueLength, maxLength);
  } catch (e) {
    printIonError("[ion-input] - Exception in provided `counterFormatter`:", e);
    return defaultCounterText;
  }
};
var defaultCounterFormatter = (length, maxlength) => {
  return `${length} / ${maxlength}`;
};

export {
  getCounterText
};
//# debugId=48b19eec-53c8-5042-a3fd-ae6f77226107
//# sourceMappingURL=chunk-Z7GZ64B3.js.map
