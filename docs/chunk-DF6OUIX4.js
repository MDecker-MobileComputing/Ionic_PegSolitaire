import {
  findClosestIonContent,
  scrollToTop
} from "./chunk-Q2UBAZE2.js";
import {
  componentOnReady
} from "./chunk-FBJ556VV.js";
import "./chunk-NZ66OLFN.js";
import {
  readTask,
  writeTask
} from "./chunk-MCUATDZU.js";
import "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/dist/esm/status-tap-EGLsrFas.js
var startStatusTap = () => {
  const win = window;
  win.addEventListener("statusTap", () => {
    readTask(() => {
      const width = win.innerWidth;
      const height = win.innerHeight;
      const el = document.elementFromPoint(width / 2, height / 2);
      if (!el) {
        return;
      }
      const contentEl = findClosestIonContent(el);
      if (contentEl) {
        new Promise((resolve) => componentOnReady(contentEl, resolve)).then(() => {
          writeTask(async () => {
            contentEl.style.setProperty("--overflow", "hidden");
            await scrollToTop(contentEl, 300);
            contentEl.style.removeProperty("--overflow");
          });
        });
      }
    });
  });
};
export {
  startStatusTap
};
//# debugId=2364bf25-cfd8-5a4e-b2e2-ca49eac244e0
//# sourceMappingURL=chunk-DF6OUIX4.js.map
