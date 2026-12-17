import {
  createColorClasses
} from "./chunk-G5UKHE6E.js";
import {
  getIonMode
} from "./chunk-7YUSMMVB.js";
import {
  Host,
  h,
  registerInstance
} from "./chunk-MCUATDZU.js";
import "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/dist/esm/ion-text.entry.js
var textCss = () => `:host(.ion-color){color:var(--ion-color-base)}`;
var Text = class {
  constructor(hostRef) {
    if (new.target === Text)
      registerInstance(this, hostRef);
  }
  render() {
    const mode = getIonMode(this);
    return h(Host, { key: "54fc089c6b77f7c4a8e0c4441d06507e7a0489c4", class: createColorClasses(this.color, {
      [mode]: true
    }) }, h("slot", { key: "308480aa067e52eb4bf7dc619fb7e3b89fcdb62b" }));
  }
};
Text.style = textCss();
export {
  Text as ion_text
};
//# debugId=dba583e9-52b9-5218-8231-08b12bdcd33d
//# sourceMappingURL=chunk-PTR45MLX.js.map
