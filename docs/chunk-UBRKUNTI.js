import {
  ariaAttributes,
  inheritAttributes,
  win
} from "./chunk-FBJ556VV.js";
import {
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/dist/esm/attribute-controller-DeVzsroq.js
var hostNamingAttributes = ["aria-label", "aria-description", "role"];
var createAttributeController = (el, attributes, onChange, hostOwnedAttributes = [], moveFromHost, keepOnHost = () => false) => {
  let inherited = inheritAttributes(el, attributes);
  let observer;
  const staysOnHost = (name, value) => moveFromHost !== void 0 && value != null && !moveFromHost(name, value);
  const watchedAttributes = attributes.filter((attr) => !hostOwnedAttributes.includes(attr));
  const hostWritten = /* @__PURE__ */ new Set();
  const replaced = /* @__PURE__ */ new Set();
  const setPresence = (name, value) => {
    if (value === null) {
      hostWritten.delete(name);
    } else {
      hostWritten.add(name);
    }
  };
  const moveOffHost = (changed) => {
    if (moveFromHost === void 0) {
      return;
    }
    for (const [name, value] of Object.entries(changed)) {
      if (value != null && !staysOnHost(name, value)) {
        el.removeAttribute(name);
        hostWritten.delete(name);
      }
    }
  };
  const replaceOnHost = (written) => {
    const keep = keepOnHost();
    for (const [name, value] of Object.entries(written)) {
      if (keep || value === null || value === "" || !hostNamingAttributes.includes(name)) {
        replaced.delete(name);
        continue;
      }
      el.setAttribute(name, "");
      replaced.add(name);
    }
    observer?.takeRecords();
  };
  const restoreOnHost = () => {
    for (const name of replaced) {
      el.setAttribute(name, inherited[name]);
    }
    replaced.clear();
    observer?.takeRecords();
  };
  for (const [name, value] of Object.entries(inherited)) {
    if (staysOnHost(name, value)) {
      el.setAttribute(name, value);
      hostWritten.add(name);
    }
  }
  const readMissedChanges = () => {
    const written = {};
    const changed = {};
    for (const name of watchedAttributes) {
      const value = el.getAttribute(name);
      const wasOnHost = hostWritten.has(name);
      setPresence(name, value);
      if (value === null && !wasOnHost) {
        continue;
      }
      written[name] = value;
      if (value !== inherited[name]) {
        changed[name] = value;
      }
    }
    moveOffHost(changed);
    replaceOnHost(written);
    if (Object.keys(changed).length > 0) {
      inherited = __spreadValues(__spreadValues({}, inherited), changed);
      onChange();
    }
  };
  const handleRecords = (mutations) => {
    const changed = {};
    for (const mutation of mutations) {
      const name = mutation.attributeName;
      const value = el.getAttribute(name);
      setPresence(name, value);
      changed[name] = value;
    }
    moveOffHost(changed);
    inherited = __spreadValues(__spreadValues({}, inherited), changed);
    replaceOnHost(changed);
    onChange();
  };
  const init = () => {
    if (observer !== void 0 || watchedAttributes.length === 0 || win === void 0 || !("MutationObserver" in win)) {
      return;
    }
    readMissedChanges();
    observer = new MutationObserver(handleRecords);
    observer.observe(el, { attributeFilter: watchedAttributes });
  };
  const destroy = () => {
    if (observer === void 0) {
      return;
    }
    const pending = observer.takeRecords();
    if (pending.length > 0) {
      handleRecords(pending);
    }
    observer.disconnect();
    observer = void 0;
    restoreOnHost();
  };
  const applyMoveFromHost = () => {
    for (const [name, value] of Object.entries(inherited)) {
      if (value == null) {
        continue;
      }
      const onHost = el.hasAttribute(name);
      if (staysOnHost(name, value) && !onHost) {
        el.setAttribute(name, value);
        hostWritten.add(name);
      } else if (!staysOnHost(name, value) && onHost) {
        el.removeAttribute(name);
        hostWritten.delete(name);
      }
    }
  };
  const refresh = () => {
    if (observer === void 0) {
      if (moveFromHost !== void 0) {
        readMissedChanges();
        applyMoveFromHost();
      }
      return;
    }
    const pending = observer.takeRecords();
    if (pending.length > 0) {
      handleRecords(pending);
    }
    if (moveFromHost !== void 0) {
      applyMoveFromHost();
    }
    if (keepOnHost()) {
      restoreOnHost();
    } else {
      const written = {};
      for (const name of hostWritten) {
        if (!replaced.has(name)) {
          written[name] = el.getAttribute(name);
        }
      }
      replaceOnHost(written);
    }
    observer.takeRecords();
  };
  init();
  return {
    get attributes() {
      if (moveFromHost === void 0) {
        return inherited;
      }
      const moved = {};
      for (const [name, value] of Object.entries(inherited)) {
        if (!staysOnHost(name, value)) {
          moved[name] = value;
        }
      }
      return moved;
    },
    init,
    destroy,
    refresh
  };
};
var createAriaAttributeController = (el, onChange, hostOwnedAttributes = []) => {
  return createAttributeController(el, ariaAttributes, onChange, hostOwnedAttributes);
};
var createTabindexController = (el, onChange, hasNativeElement = () => true) => {
  return createAttributeController(el, ["tabindex"], onChange, [], (_, value) => hasNativeElement() && parseInt(value, 10) >= 0);
};

export {
  createAttributeController,
  createAriaAttributeController,
  createTabindexController
};
//# debugId=6b60be66-a48e-57ce-b196-bf2c524fe866
//# sourceMappingURL=chunk-UBRKUNTI.js.map
