import {
  raf
} from "./chunk-FBJ556VV.js";

// node_modules/@ionic/core/dist/esm/page-restore-DoqjPCFK.js
var PAGE_RESTORE_CHECK_DURATION = 500;
var syncValueOnPageRestore = (ev, nativeInput, getValue, onPasswordCleared) => {
  if (!ev.persisted || !nativeInput) {
    return;
  }
  const start = Date.now();
  const check = () => {
    const value = getValue();
    if (nativeInput.value !== value) {
      if (nativeInput.type === "password") {
        onPasswordCleared(nativeInput.value);
      } else {
        nativeInput.value = value;
      }
      return;
    }
    if (Date.now() - start < PAGE_RESTORE_CHECK_DURATION) {
      raf(check);
    }
  };
  raf(check);
};

export {
  syncValueOnPageRestore
};
//# debugId=d876aa85-f9bb-5c8c-ac41-d4b3477b170e
//# sourceMappingURL=chunk-TPKG7K2Y.js.map
