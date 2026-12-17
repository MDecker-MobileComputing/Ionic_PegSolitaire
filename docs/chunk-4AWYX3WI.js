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

// node_modules/@ionic/core/dist/esm/ion-avatar_3.entry.js
var avatarIosCss = () => `:host{border-radius:var(--border-radius);display:block}::slotted(ion-img),::slotted(img){border-radius:var(--border-radius);width:100%;height:100%;-o-object-fit:cover;object-fit:cover;overflow:hidden}:host{--border-radius:50%;width:48px;height:48px}`;
var avatarMdCss = () => `:host{border-radius:var(--border-radius);display:block}::slotted(ion-img),::slotted(img){border-radius:var(--border-radius);width:100%;height:100%;-o-object-fit:cover;object-fit:cover;overflow:hidden}:host{--border-radius:50%;width:64px;height:64px}`;
var Avatar = class {
  constructor(hostRef) {
    if (new.target === Avatar)
      registerInstance(this, hostRef);
  }
  render() {
    return h(Host, { key: "998217066084f966bf5d356fed85bcbd451f675a", class: getIonMode(this) }, h("slot", { key: "1a6f7c9d4dc6a875f86b5b3cda6d59cb39587f22" }));
  }
};
Avatar.style = {
  ios: avatarIosCss(),
  md: avatarMdCss()
};
var badgeIosCss = () => `:host{--background:var(--ion-color-primary, #0054e9);--color:var(--ion-color-primary-contrast, #fff);--padding-top:3px;--padding-end:8px;--padding-bottom:3px;--padding-start:8px;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);display:inline-block;min-width:10px;background:var(--background);color:var(--color);font-family:var(--ion-font-family, inherit);font-size:0.8125rem;font-weight:bold;line-height:1;text-align:center;white-space:nowrap;contain:content;vertical-align:baseline}:host(.ion-color){background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(:empty){display:none}:host{border-radius:10px;font-size:max(13px, 0.8125rem)}`;
var badgeMdCss = () => `:host{--background:var(--ion-color-primary, #0054e9);--color:var(--ion-color-primary-contrast, #fff);--padding-top:3px;--padding-end:8px;--padding-bottom:3px;--padding-start:8px;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);display:inline-block;min-width:10px;background:var(--background);color:var(--color);font-family:var(--ion-font-family, inherit);font-size:0.8125rem;font-weight:bold;line-height:1;text-align:center;white-space:nowrap;contain:content;vertical-align:baseline}:host(.ion-color){background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(:empty){display:none}:host{--padding-top:3px;--padding-end:4px;--padding-bottom:4px;--padding-start:4px;border-radius:4px}`;
var Badge = class {
  constructor(hostRef) {
    if (new.target === Badge)
      registerInstance(this, hostRef);
  }
  render() {
    const mode = getIonMode(this);
    return h(Host, { key: "1a2d39c5deec771a2f2196447627b62a7d4c8389", class: createColorClasses(this.color, {
      [mode]: true
    }) }, h("slot", { key: "fc1b6587f1ed24715748eb6785e7fb7a57cdd5cd" }));
  }
};
Badge.style = {
  ios: badgeIosCss(),
  md: badgeMdCss()
};
var thumbnailCss = () => `:host{--size:48px;--border-radius:0;border-radius:var(--border-radius);display:block;width:var(--size);height:var(--size)}::slotted(ion-img),::slotted(img){border-radius:var(--border-radius);width:100%;height:100%;-o-object-fit:cover;object-fit:cover;overflow:hidden}`;
var Thumbnail = class {
  constructor(hostRef) {
    if (new.target === Thumbnail)
      registerInstance(this, hostRef);
  }
  render() {
    return h(Host, { key: "0396aae5f545bbf7ebe1cbb05bc25f9181d2afe3", class: getIonMode(this) }, h("slot", { key: "bf01dbadd4042a4b45ce24a8ce408f15e7647a03" }));
  }
};
Thumbnail.style = thumbnailCss();
export {
  Avatar as ion_avatar,
  Badge as ion_badge,
  Thumbnail as ion_thumbnail
};
//# debugId=9d880ff5-12c4-596d-8a84-bc0fe8b9b021
//# sourceMappingURL=chunk-4AWYX3WI.js.map
