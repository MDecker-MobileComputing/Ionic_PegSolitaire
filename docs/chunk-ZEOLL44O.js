import {
  hapticSelectionChanged,
  hapticSelectionEnd,
  hapticSelectionStart
} from "./chunk-PTIS7LPU.js";
import "./chunk-OAEEFKJK.js";
import {
  createColorClasses
} from "./chunk-G5UKHE6E.js";
import {
  doc,
  raf
} from "./chunk-FBJ556VV.js";
import "./chunk-NZ66OLFN.js";
import {
  getIonMode,
  isPlatform
} from "./chunk-7YUSMMVB.js";
import {
  Host,
  createEvent,
  getElement,
  h,
  registerInstance
} from "./chunk-MCUATDZU.js";
import "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/dist/esm/ion-picker-column.entry.js
var pickerColumnCss = () => `:host{display:-ms-flexbox;display:flex;position:relative;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;max-width:100%;height:200px;font-size:22px;text-align:center}.assistive-focusable{left:0;right:0;top:0;bottom:0;position:absolute;z-index:1;pointer-events:none}.assistive-focusable:focus{outline:none}.picker-opts{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0px;padding-bottom:0px;min-width:26px;max-height:200px;outline:none;text-align:inherit;-webkit-scroll-snap-type:y mandatory;-ms-scroll-snap-type:y mandatory;scroll-snap-type:y mandatory;overflow-x:hidden;overflow-y:scroll;scrollbar-width:none}.picker-item-empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;width:100%;height:34px;border:0px;outline:none;background:transparent;color:inherit;font-family:var(--ion-font-family, inherit);font-size:inherit;line-height:34px;text-align:inherit;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.picker-opts::-webkit-scrollbar{display:none}::slotted(ion-picker-column-option){display:block;scroll-snap-align:center}.picker-item-empty,:host(:not([disabled])) ::slotted(ion-picker-column-option.option-disabled){scroll-snap-align:none}::slotted([slot=prefix]),::slotted([slot=suffix]){max-width:200px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}::slotted([slot=prefix]){-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0;padding-bottom:0;-ms-flex-pack:end;justify-content:end}::slotted([slot=suffix]){-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0;padding-bottom:0;-ms-flex-pack:start;justify-content:start}:host(.picker-column-disabled) .picker-opts{overflow-y:hidden}:host(.picker-column-disabled) ::slotted(ion-picker-column-option){cursor:default;opacity:0.4;pointer-events:none}@media (any-hover: hover){:host(:focus) .picker-opts{outline:none;background:rgba(var(--ion-color-primary-rgb, 0, 84, 233), 0.2)}:host(.ion-color:focus) .picker-opts{background:rgba(var(--ion-color-base-rgb), 0.2)}}`;
var PickerColumn = class {
  constructor(hostRef) {
    if (new.target === PickerColumn)
      registerInstance(this, hostRef);
    this.ionChange = createEvent(this, "ionChange", 7);
    this.isScrolling = false;
    this.isColumnVisible = false;
    this.canExitInputMode = true;
    this.updateValueTextOnScroll = false;
    this.isUserScroll = false;
    this.enableHaptics = false;
    this.ariaLabel = null;
    this.isActive = false;
    this.disabled = false;
    this.numericInput = false;
    this.centerPickerItemInView = (target, smooth = true, canExitInputMode = true) => {
      const { isColumnVisible, scrollEl } = this;
      if (isColumnVisible && scrollEl) {
        const top = target.offsetTop - 3 * target.clientHeight + target.clientHeight / 2;
        if (scrollEl.scrollTop !== top) {
          this.canExitInputMode = canExitInputMode;
          this.updateValueTextOnScroll = false;
          this.isUserScroll = false;
          this.stopWatchingForOutsidePress();
          scrollEl.scroll({
            top,
            left: 0,
            behavior: smooth ? "smooth" : void 0
          });
        }
      }
    };
    this.setPickerItemActiveState = (item, isActive) => {
      if (isActive) {
        item.classList.add(PICKER_ITEM_ACTIVE_CLASS);
      } else {
        item.classList.remove(PICKER_ITEM_ACTIVE_CLASS);
      }
    };
    this.inputModeChange = (ev) => {
      if (!this.numericInput) {
        return;
      }
      const { useInputMode, inputModeColumn } = ev.detail;
      const isColumnActive = inputModeColumn === void 0 || inputModeColumn === this.el;
      if (!useInputMode || !isColumnActive) {
        this.setInputModeActive(false);
        return;
      }
      this.setInputModeActive(true);
    };
    this.setInputModeActive = (state) => {
      if (this.isScrolling) {
        this.scrollEndCallback = () => {
          this.isActive = state;
        };
        return;
      }
      this.isActive = state;
    };
    this.clearScrollEndTimeout = () => {
      if (this.scrollEndTimeout) {
        clearTimeout(this.scrollEndTimeout);
        this.scrollEndTimeout = void 0;
      }
    };
    this.resetScrollEndTimeout = () => {
      this.clearScrollEndTimeout();
      this.scrollEndTimeout = setTimeout(this.settle, SCROLL_END_DELAY);
    };
    this.watchForOutsidePress = () => {
      doc?.addEventListener("pointerdown", this.onPointerDownOutside, { capture: true });
    };
    this.stopWatchingForOutsidePress = () => {
      doc?.removeEventListener("pointerdown", this.onPointerDownOutside, { capture: true });
    };
    this.discardScroll = () => {
      this.stopWatchingForOutsidePress();
      this.clearScrollEndTimeout();
      this.scrollEndCallback = void 0;
      this.centeredOption = void 0;
      this.haltedAtScrollTop = void 0;
      this.isScrolling = false;
      this.isUserScroll = false;
      this.canExitInputMode = true;
    };
    this.settle = () => {
      const { centeredOption } = this;
      this.clearScrollEndTimeout();
      this.stopWatchingForOutsidePress();
      this.isUserScroll = false;
      this.isScrolling = false;
      this.updateValueTextOnScroll = true;
      this.enableHaptics && hapticSelectionEnd(this.el);
      const { scrollEndCallback } = this;
      if (scrollEndCallback) {
        scrollEndCallback();
        this.scrollEndCallback = void 0;
      }
      this.canExitInputMode = true;
      if (centeredOption !== void 0) {
        this.centeredOption = void 0;
        if (centeredOption.isConnected) {
          this.setValue(centeredOption.value);
        }
      }
    };
    this.onPointerDownOutside = (ev) => {
      const { centeredOption, parentEl, scrollEl } = this;
      if (!this.isScrolling) {
        return;
      }
      const path = ev.composedPath();
      if (path.includes(this.el) || parentEl != null && path.includes(parentEl)) {
        return;
      }
      if (centeredOption !== void 0 && centeredOption.isConnected) {
        this.centerPickerItemInView(centeredOption, false, false);
        this.haltedAtScrollTop = scrollEl?.scrollTop;
      }
      this.settle();
    };
    this.initializeScrollListener = () => {
      this.enableHaptics = isPlatform("ios");
      const { el, scrollEl } = this;
      let activeEl = this.activeItem;
      const scrollCallback = () => {
        raf(() => {
          if (!this.el.isConnected || !this.isColumnVisible || !scrollEl)
            return;
          const { haltedAtScrollTop } = this;
          if (haltedAtScrollTop !== void 0) {
            if (Math.abs(scrollEl.scrollTop - haltedAtScrollTop) <= HALT_TOLERANCE)
              return;
            this.haltedAtScrollTop = void 0;
          }
          this.resetScrollEndTimeout();
          if (!this.isScrolling) {
            this.enableHaptics && hapticSelectionStart(this.el);
            this.isScrolling = true;
          }
          if (this.isUserScroll) {
            this.watchForOutsidePress();
          }
          const bbox = scrollEl.getBoundingClientRect();
          const centerX = bbox.x + bbox.width / 2;
          const centerY = bbox.y + bbox.height / 2;
          const rootNode = el.getRootNode();
          const hasParentShadow = rootNode instanceof ShadowRoot;
          const referenceNode = hasParentShadow ? rootNode : doc;
          if (referenceNode === void 0) {
            return;
          }
          const elementsAtPoint = referenceNode.elementsFromPoint(centerX, centerY);
          let newActiveElement = elementsAtPoint.find((el2) => el2.tagName === "ION-PICKER-COLUMN-OPTION");
          if (newActiveElement === void 0) {
            const fallbackActiveElement = referenceNode.elementFromPoint(centerX, centerY);
            if (fallbackActiveElement?.tagName === "ION-PICKER-COLUMN-OPTION") {
              newActiveElement = fallbackActiveElement;
            }
          }
          if (newActiveElement === void 0 || newActiveElement.disabled) {
            return;
          }
          if (activeEl !== void 0) {
            this.setPickerItemActiveState(activeEl, false);
          }
          if (newActiveElement !== activeEl) {
            this.enableHaptics && hapticSelectionChanged(this.el);
            if (this.canExitInputMode) {
              this.exitInputMode();
            }
          }
          activeEl = newActiveElement;
          this.setPickerItemActiveState(newActiveElement, true);
          if (this.updateValueTextOnScroll) {
            this.assistiveFocusable?.setAttribute("aria-valuetext", this.getOptionValueText(newActiveElement));
          }
          this.centeredOption = newActiveElement;
        });
      };
      const userScrollCallback = () => {
        this.isUserScroll = true;
        this.haltedAtScrollTop = void 0;
      };
      raf(() => {
        if (!scrollEl)
          return;
        scrollEl.addEventListener("scroll", scrollCallback);
        scrollEl.addEventListener("pointerdown", userScrollCallback);
        scrollEl.addEventListener("wheel", userScrollCallback, { passive: true });
        scrollEl.addEventListener("touchmove", userScrollCallback, { passive: true });
        this.destroyScrollListener = () => {
          scrollEl.removeEventListener("scroll", scrollCallback);
          scrollEl.removeEventListener("pointerdown", userScrollCallback);
          scrollEl.removeEventListener("wheel", userScrollCallback);
          scrollEl.removeEventListener("touchmove", userScrollCallback);
        };
      });
    };
    this.exitInputMode = () => {
      const { parentEl } = this;
      if (parentEl == null)
        return;
      parentEl.exitInputMode();
      this.el.classList.remove("picker-column-active");
    };
    this.findNextOption = (stride = 1) => {
      const { activeItem } = this;
      if (!activeItem)
        return null;
      let prevNode = activeItem;
      let node = activeItem.nextElementSibling;
      while (node != null) {
        if (stride > 0) {
          stride--;
        }
        if (node.tagName === "ION-PICKER-COLUMN-OPTION" && !node.disabled && stride === 0) {
          return node;
        }
        prevNode = node;
        node = node.nextElementSibling;
      }
      return prevNode;
    };
    this.findPreviousOption = (stride = 1) => {
      const { activeItem } = this;
      if (!activeItem)
        return null;
      let nextNode = activeItem;
      let node = activeItem.previousElementSibling;
      while (node != null) {
        if (stride > 0) {
          stride--;
        }
        if (node.tagName === "ION-PICKER-COLUMN-OPTION" && !node.disabled && stride === 0) {
          return node;
        }
        nextNode = node;
        node = node.previousElementSibling;
      }
      return nextNode;
    };
    this.onKeyDown = (ev) => {
      const mobile = isPlatform("mobile");
      let newOption = null;
      switch (ev.key) {
        case "ArrowDown":
          newOption = mobile ? this.findPreviousOption() : this.findNextOption();
          break;
        case "ArrowUp":
          newOption = mobile ? this.findNextOption() : this.findPreviousOption();
          break;
        case "PageUp":
          newOption = mobile ? this.findNextOption(5) : this.findPreviousOption(5);
          break;
        case "PageDown":
          newOption = mobile ? this.findPreviousOption(5) : this.findNextOption(5);
          break;
        case "Home":
          newOption = this.el.querySelector("ion-picker-column-option:first-of-type");
          break;
        case "End":
          newOption = this.el.querySelector("ion-picker-column-option:last-of-type");
          break;
      }
      if (newOption !== null) {
        this.setValue(newOption.value);
        ev.preventDefault();
      }
    };
    this.getOptionValueText = (el) => {
      return el ? el.getAttribute("aria-label") ?? el.innerText : "";
    };
  }
  ariaLabelChanged(newValue) {
    this.ariaLabel = newValue;
  }
  valueChange() {
    if (this.isColumnVisible) {
      this.scrollActiveItemIntoView(true);
    }
  }
  /**
   * Only setup scroll listeners
   * when the picker is visible, otherwise
   * the container will have a scroll
   * height of 0px.
   */
  componentWillLoad() {
    const parentEl = this.parentEl = this.el.closest("ion-picker");
    const visibleCallback = (entries) => {
      const ev = entries[entries.length - 1];
      if (ev.isIntersecting) {
        const { activeItem, el } = this;
        this.isColumnVisible = true;
        const oldActive = el.querySelector(`.${PICKER_ITEM_ACTIVE_CLASS}`);
        if (oldActive) {
          this.setPickerItemActiveState(oldActive, false);
        }
        this.scrollActiveItemIntoView();
        if (activeItem) {
          this.setPickerItemActiveState(activeItem, true);
        }
        this.initializeScrollListener();
      } else {
        this.isColumnVisible = false;
        this.stopWatchingForOutsidePress();
        this.centeredOption = void 0;
        this.haltedAtScrollTop = void 0;
        if (this.destroyScrollListener) {
          this.destroyScrollListener();
          this.destroyScrollListener = void 0;
        }
      }
    };
    new IntersectionObserver(visibleCallback, { threshold: 1e-3, root: this.parentEl }).observe(this.el);
    if (parentEl !== null) {
      parentEl.addEventListener("ionInputModeChange", (ev) => this.inputModeChange(ev));
    }
  }
  componentDidRender() {
    const { el, activeItem, isColumnVisible, value } = this;
    if (isColumnVisible && !activeItem) {
      const firstOption = el.querySelector("ion-picker-column-option");
      if (firstOption !== null && firstOption.value !== value) {
        this.setValue(firstOption.value);
      }
    }
  }
  /** @internal  */
  async scrollActiveItemIntoView(smooth = false) {
    const activeEl = this.activeItem;
    if (activeEl) {
      this.centerPickerItemInView(activeEl, smooth, false);
    }
  }
  /**
   * Sets the value prop and fires the ionChange event.
   * This is used when we need to fire ionChange from
   * user-generated events that cannot be caught with normal
   * input/change event listeners.
   * @internal
   */
  async setValue(value) {
    if (this.disabled === true || this.value === value) {
      return;
    }
    this.value = value;
    this.ionChange.emit({ value });
  }
  /**
   * Sets focus on the scrollable container within the picker column.
   * Use this method instead of the global `pickerColumn.focus()`.
   */
  async setFocus() {
    if (this.assistiveFocusable) {
      this.assistiveFocusable.focus();
    }
  }
  connectedCallback() {
    this.ariaLabel = this.el.getAttribute("aria-label") ?? "Select a value";
  }
  disconnectedCallback() {
    this.discardScroll();
  }
  get activeItem() {
    const { value } = this;
    const options = Array.from(this.el.querySelectorAll("ion-picker-column-option"));
    return options.find((option) => {
      if (!this.disabled && option.disabled) {
        return false;
      }
      return option.value === value;
    });
  }
  render() {
    const { color, disabled, isActive, numericInput } = this;
    const mode = getIonMode(this);
    return h(Host, { key: "e4c806d149fe2ca105338c8675df6eb9b0a87569", class: createColorClasses(color, {
      [mode]: true,
      ["picker-column-active"]: isActive,
      ["picker-column-numeric-input"]: numericInput,
      ["picker-column-disabled"]: disabled
    }) }, h("slot", { key: "33b2c3c4b316f813172e598f3637f11f7b169e79", name: "prefix" }), h("div", { key: "cada94ef06092cfa7faa246c37f4a6829de62631", class: "picker-opts", ref: (el) => {
      this.scrollEl = el;
    }, role: "slider", tabindex: this.disabled ? void 0 : 0, "aria-label": this.ariaLabel, "aria-valuemin": 0, "aria-valuemax": 0, "aria-valuenow": 0, "aria-valuetext": this.getOptionValueText(this.activeItem), "aria-orientation": "vertical", onKeyDown: (ev) => this.onKeyDown(ev) }, h("div", { key: "7ba2a42e9067b5d4947b85e8313834e465ad3e45", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0"), h("div", { key: "a118eb713b74c449aa44138f14cf3288b3c3c65c", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0"), h("div", { key: "3673a1ed9a128a8c52ea2ac5d27e6ebaae159fa7", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0"), h("slot", { key: "1967180c94807d76aaff07f21c545b89a51408db" }), h("div", { key: "4738b0509efa002f4343e80164c1b46b4370cb0f", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0"), h("div", { key: "11ea15841ba8d1ccef7b2f3f4f817bc897900526", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0"), h("div", { key: "4c3bbb2c7bf1518679789edd3c03de6e6fbec8a7", class: "picker-item-empty", "aria-hidden": "true" }, "\xA0")), h("slot", { key: "8e2df2f9e8dc0eb165afb47bf83366c0832e8624", name: "suffix" }));
  }
  get el() {
    return getElement(this);
  }
  static get watchers() {
    return {
      "aria-label": [{
        "ariaLabelChanged": 0
      }],
      "value": [{
        "valueChange": 0
      }]
    };
  }
};
var PICKER_ITEM_ACTIVE_CLASS = "option-active";
var SCROLL_END_DELAY = 250;
var HALT_TOLERANCE = 2;
PickerColumn.style = pickerColumnCss();
export {
  PickerColumn as ion_picker_column
};
//# debugId=ea4dbaca-8402-5ee1-a7c8-e4e87779fc89
//# sourceMappingURL=chunk-ZEOLL44O.js.map
