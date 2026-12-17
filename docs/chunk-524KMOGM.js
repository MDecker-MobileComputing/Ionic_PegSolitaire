import {
  raf,
  win
} from "./chunk-FBJ556VV.js";
import {
  isRTL
} from "./chunk-NZ66OLFN.js";

// node_modules/@ionic/core/dist/esm/slot-mutation-controller-XrnsdzRn.js
var createNotchController = (el, getNotchSpacerEl, getLabelSlot) => {
  let notchVisibilityIO;
  const needsExplicitNotchWidth = () => {
    const notchSpacerEl = getNotchSpacerEl();
    if (
      /**
       * If the notch is not being used
       * then we do not need to set the notch width.
       */
      notchSpacerEl === void 0 || /**
       * If either the label property is being
       * used or the label slot is not defined,
       * then we do not need to estimate the notch width.
       */
      el.label !== void 0 || getLabelSlot() === null
    ) {
      return false;
    }
    return true;
  };
  const calculateNotchWidth = () => {
    if (needsExplicitNotchWidth()) {
      raf(() => {
        setNotchWidth();
      });
    }
  };
  const setNotchWidth = () => {
    const notchSpacerEl = getNotchSpacerEl();
    if (notchSpacerEl === void 0) {
      return;
    }
    if (!needsExplicitNotchWidth()) {
      notchSpacerEl.style.removeProperty("width");
      return;
    }
    const width = getLabelSlot().scrollWidth;
    if (
      /**
       * If the computed width of the label is 0
       * and notchSpacerEl's offsetParent is null
       * then that means the element is hidden.
       * As a result, we need to wait for the element
       * to become visible before setting the notch width.
       *
       * We do not check el.offsetParent because
       * that can be null if the host element has
       * position: fixed applied to it.
       * notchSpacerEl does not have position: fixed.
       */
      width === 0 && notchSpacerEl.offsetParent === null && win !== void 0 && "IntersectionObserver" in win
    ) {
      if (notchVisibilityIO !== void 0) {
        return;
      }
      const io = notchVisibilityIO = new IntersectionObserver(
        (ev) => {
          if (ev[0].intersectionRatio === 1) {
            setNotchWidth();
            io.disconnect();
            notchVisibilityIO = void 0;
          }
        },
        /**
         * Set the root to be the host element
         * This causes the IO callback
         * to be fired in WebKit as soon as the element
         * is visible. If we used the default root value
         * then WebKit would only fire the IO callback
         * after any animations (such as a modal transition)
         * finished, and there would potentially be a flicker.
         */
        { threshold: 0.01, root: el }
      );
      io.observe(notchSpacerEl);
      return;
    }
    notchSpacerEl.style.setProperty("width", `${width * 0.75}px`);
  };
  const destroy = () => {
    if (notchVisibilityIO) {
      notchVisibilityIO.disconnect();
      notchVisibilityIO = void 0;
    }
  };
  return {
    calculateNotchWidth,
    destroy
  };
};
var SKIP_LABEL_TRANSITION_CLASS = "skip-label-transition";
var START_CONTAINER_ADJUSTMENT_VAR = "--internal-start-container-adjustment";
var START_END_CONTAINER_WIDTH_VAR = "--internal-start-end-container-width";
var createStartEndContainerController = (el, getStartContainer, getEndContainer, shouldMeasure) => {
  let resizeObserver;
  let observedStartContainer;
  let observedEndContainer;
  let measurementRaf;
  let transitionRaf;
  let appliedAdjustment;
  let appliedStartEndWidth;
  const roundWidth = (width) => Math.round(width * 10) / 10;
  const measureContainers = () => {
    const startContainer = getStartContainer();
    if (!startContainer || !shouldMeasure()) {
      return { adjustment: "", startEndWidth: "" };
    }
    const startContainerWidth = roundWidth(startContainer.getBoundingClientRect().width);
    const endContainerWidth = roundWidth(getEndContainer()?.getBoundingClientRect().width ?? 0);
    const sign = isRTL(el) ? "" : "-";
    return {
      adjustment: startContainerWidth ? `${sign}${startContainerWidth}px` : "0px",
      startEndWidth: `${roundWidth(startContainerWidth + endContainerWidth)}px`
    };
  };
  const scheduleMeasurement = () => {
    if (measurementRaf !== void 0) {
      return;
    }
    measurementRaf = raf(() => {
      measurementRaf = void 0;
      const { adjustment, startEndWidth } = measureContainers();
      if (startEndWidth !== appliedStartEndWidth) {
        el.style.setProperty(START_END_CONTAINER_WIDTH_VAR, startEndWidth);
        appliedStartEndWidth = startEndWidth;
      }
      if (adjustment !== appliedAdjustment) {
        if (transitionRaf !== void 0) {
          cancelAnimationFrame(transitionRaf);
        }
        el.classList.add(SKIP_LABEL_TRANSITION_CLASS);
        el.style.setProperty(START_CONTAINER_ADJUSTMENT_VAR, adjustment);
        appliedAdjustment = adjustment;
        transitionRaf = raf(() => {
          transitionRaf = void 0;
          el.classList.remove(SKIP_LABEL_TRANSITION_CLASS);
        });
      }
      setupResizeObserver();
    });
  };
  const disconnectResizeObserver = () => {
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = void 0;
      observedStartContainer = void 0;
      observedEndContainer = void 0;
    }
  };
  const setupResizeObserver = () => {
    const startContainer = getStartContainer();
    const endContainer = getEndContainer();
    if (!startContainer || !shouldMeasure()) {
      disconnectResizeObserver();
      return;
    }
    if (typeof ResizeObserver !== "function" || resizeObserver && observedStartContainer === startContainer && observedEndContainer === endContainer) {
      return;
    }
    disconnectResizeObserver();
    resizeObserver = new ResizeObserver(() => {
      scheduleMeasurement();
    });
    observedStartContainer = startContainer;
    resizeObserver.observe(startContainer);
    if (endContainer) {
      observedEndContainer = endContainer;
      resizeObserver.observe(endContainer);
    }
  };
  const calculateContainerWidths = () => {
    scheduleMeasurement();
  };
  const destroy = () => {
    disconnectResizeObserver();
    if (measurementRaf !== void 0) {
      cancelAnimationFrame(measurementRaf);
      measurementRaf = void 0;
    }
    if (transitionRaf !== void 0) {
      cancelAnimationFrame(transitionRaf);
      transitionRaf = void 0;
      el.classList.remove(SKIP_LABEL_TRANSITION_CLASS);
    }
    appliedAdjustment = void 0;
    appliedStartEndWidth = void 0;
  };
  return {
    calculateContainerWidths,
    destroy
  };
};
var getSlottedClickContent = (ev, el) => {
  const slotted = ev.target.closest('[slot="start"], [slot="end"]');
  return slotted !== null && slotted !== el && el.contains(slotted) ? slotted : null;
};
var isSlottedClick = (ev, el) => getSlottedClickContent(ev, el) !== null;
var createClickController = (el, getNativeInput) => {
  let hasSlottedClick = false;
  const handleClickCapture = (ev) => {
    if (isSlottedClick(ev, el)) {
      hasSlottedClick = true;
      raf(() => hasSlottedClick = false);
      return;
    }
    if (getNativeInput === void 0) {
      if (hasSlottedClick) {
        ev.stopPropagation();
        hasSlottedClick = false;
      }
      return;
    }
    const nativeInput = getNativeInput();
    if (nativeInput !== void 0 && ev.target === nativeInput) {
      ev.stopPropagation();
      if (!hasSlottedClick) {
        el.click();
      }
      hasSlottedClick = false;
    }
  };
  return { handleClickCapture };
};
var createSlotMutationController = (el, slotName, mutationCallback) => {
  let hostMutationObserver;
  let slottedContentMutationObserver;
  if (win !== void 0 && "MutationObserver" in win) {
    const slots = Array.isArray(slotName) ? slotName : [slotName];
    hostMutationObserver = new MutationObserver((entries) => {
      for (const entry of entries) {
        for (const node of entry.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE && slots.includes(node.slot)) {
            mutationCallback();
            raf(() => watchForSlotChange(node));
            return;
          }
        }
      }
    });
    hostMutationObserver.observe(el, {
      childList: true,
      /**
       * This fixes an issue with the `ion-input` and
       * `ion-textarea` not re-rendering in some cases
       * when using the label slot functionality.
       *
       * HTML element patches in Stencil that are enabled
       * by the `experimentalSlotFixes` flag in Stencil v4
       * result in DOM manipulations that won't trigger
       * the current mutation observer configuration and
       * callback.
       */
      subtree: true
    });
  }
  const watchForSlotChange = (slottedEl) => {
    if (slottedContentMutationObserver) {
      slottedContentMutationObserver.disconnect();
      slottedContentMutationObserver = void 0;
    }
    slottedContentMutationObserver = new MutationObserver((entries) => {
      mutationCallback();
      for (const entry of entries) {
        for (const node of entry.removedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE && node.slot === slotName) {
            destroySlottedContentObserver();
          }
        }
      }
    });
    slottedContentMutationObserver.observe(slottedEl.parentElement ?? slottedEl, { subtree: true, childList: true });
  };
  const destroy = () => {
    if (hostMutationObserver) {
      hostMutationObserver.disconnect();
      hostMutationObserver = void 0;
    }
    destroySlottedContentObserver();
  };
  const destroySlottedContentObserver = () => {
    if (slottedContentMutationObserver) {
      slottedContentMutationObserver.disconnect();
      slottedContentMutationObserver = void 0;
    }
  };
  return {
    destroy
  };
};

export {
  createNotchController,
  createStartEndContainerController,
  getSlottedClickContent,
  createClickController,
  createSlotMutationController
};
//# debugId=bc198d8e-8618-5025-92e5-b829399d3a5e
//# sourceMappingURL=chunk-524KMOGM.js.map
