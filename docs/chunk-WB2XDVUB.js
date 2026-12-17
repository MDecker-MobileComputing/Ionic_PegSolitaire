import {
  attachComponent
} from "./chunk-BQWXFW4R.js";
import "./chunk-FBJ556VV.js";
import "./chunk-NZ66OLFN.js";
import {
  Host,
  createEvent,
  getElement,
  h,
  printIonError,
  registerInstance
} from "./chunk-MCUATDZU.js";
import "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/dist/esm/ion-tab_2.entry.js
var tabCss = () => `:host(.tab-hidden){display:none !important}`;
var Tab = class {
  constructor(hostRef) {
    if (new.target === Tab)
      registerInstance(this, hostRef);
    this.active = false;
  }
  async componentWillLoad() {
    if (this.active) {
      await this.setActive();
    }
  }
  /** Set the active component for the tab */
  async setActive() {
    await this.prepareLazyLoaded();
    this.active = true;
  }
  changeActive(isActive) {
    if (isActive) {
      this.prepareLazyLoaded().catch((e) => {
        printIonError("[ion-tab] - Exception in prepareLazyLoaded:", e);
      });
    }
  }
  prepareLazyLoaded() {
    if (this.component == null) {
      return Promise.resolve(void 0);
    }
    if (this.loadPromise === void 0) {
      this.loadPromise = attachComponent(this.delegate, this.el, this.component, ["ion-page"]).catch((e) => {
        this.loadPromise = void 0;
        throw e;
      });
    }
    return this.loadPromise;
  }
  render() {
    const { tab, active, component } = this;
    return h(Host, { key: "8c16ed02c7b4e2839866ee1bacb2ba423df7a0ea", role: "tabpanel", "aria-hidden": !active ? "true" : null, "aria-labelledby": `tab-button-${tab}`, class: {
      "ion-page": component === void 0,
      "tab-hidden": !active
    } }, h("slot", { key: "27cef38176016a1d5eb7de578f131978e78b6e1c" }));
  }
  get el() {
    return getElement(this);
  }
  static get watchers() {
    return {
      "active": [{
        "changeActive": 0
      }]
    };
  }
};
Tab.style = tabCss();
var tabsCss = () => `:host{left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-direction:column;flex-direction:column;width:100%;height:100%;contain:layout size style;z-index:0}.tabs-inner{position:relative;-ms-flex:1;flex:1;contain:layout size style}`;
var Tabs = class {
  constructor(hostRef) {
    if (new.target === Tabs)
      registerInstance(this, hostRef);
    this.ionNavWillLoad = createEvent(this, "ionNavWillLoad", 7);
    this.ionTabsWillChange = createEvent(this, "ionTabsWillChange", 3);
    this.ionTabsDidChange = createEvent(this, "ionTabsDidChange", 3);
    this.transitioning = false;
    this.useRouter = false;
    this.onTabClicked = (ev) => {
      const { href, tab } = ev.detail;
      if (this.useRouter && href !== void 0) {
        const router = document.querySelector("ion-router");
        if (router) {
          router.push(href);
        }
      } else {
        this.select(tab);
      }
    };
  }
  async componentWillLoad() {
    if (!this.useRouter) {
      this.useRouter = (!!this.el.querySelector("ion-router-outlet") || !!document.querySelector("ion-router")) && !this.el.closest("[no-router]");
    }
    if (!this.useRouter) {
      const tabs = this.tabs;
      if (tabs.length > 0) {
        await this.select(tabs[0]);
      }
    }
    this.ionNavWillLoad.emit();
  }
  componentDidLoad() {
    this.updateTabBar();
  }
  componentDidUpdate() {
    this.updateTabBar();
  }
  updateTabBar() {
    const tabBar = this.el.querySelector("ion-tab-bar");
    if (!tabBar) {
      return;
    }
    const tab = this.selectedTab ? this.selectedTab.tab : void 0;
    if (tab === void 0) {
      return;
    }
    if (tabBar.selectedTab === tab) {
      return;
    }
    tabBar.selectedTab = tab;
  }
  /**
   * Select a tab by the value of its `tab` property or an element reference.
   *
   * In React and Vue, this method only works when tabs are used without a router outlet. With a router outlet,
   * tabs are coupled to the framework's router, so navigate with the router instead.
   *
   * @param tab The tab instance to select. If passed a string, it should be the value of the tab's `tab` property.
   */
  async select(tab) {
    const selectedTab = getTab(this.tabs, tab);
    if (!this.shouldSwitch(selectedTab)) {
      return false;
    }
    await this.setActive(selectedTab);
    await this.notifyRouter();
    this.tabSwitch();
    return true;
  }
  /**
   * Get a specific tab by the value of its `tab` property or an element reference.
   *
   * In React and Vue, this method only works when tabs are used without a router outlet.
   *
   * @param tab The tab instance to get. If passed a string, it should be the value of the tab's `tab` property.
   */
  async getTab(tab) {
    return getTab(this.tabs, tab);
  }
  /**
   * Get the currently selected tab.
   *
   * In React and Vue, this method only works when tabs are used without a router outlet.
   */
  getSelected() {
    return Promise.resolve(this.selectedTab ? this.selectedTab.tab : void 0);
  }
  /** @internal */
  async setRouteId(id) {
    const selectedTab = getTab(this.tabs, id);
    if (!this.shouldSwitch(selectedTab)) {
      return { changed: false, element: this.selectedTab };
    }
    await this.setActive(selectedTab);
    return {
      changed: true,
      element: this.selectedTab,
      markVisible: () => this.tabSwitch()
    };
  }
  /** @internal */
  async getRouteId() {
    const tabId = this.selectedTab?.tab;
    return tabId !== void 0 ? { id: tabId, element: this.selectedTab } : void 0;
  }
  setActive(selectedTab) {
    if (this.transitioning) {
      return Promise.reject("transitioning already happening");
    }
    this.transitioning = true;
    this.leavingTab = this.selectedTab;
    this.selectedTab = selectedTab;
    this.ionTabsWillChange.emit({ tab: selectedTab.tab });
    selectedTab.active = true;
    this.updateTabBar();
    return Promise.resolve();
  }
  tabSwitch() {
    const selectedTab = this.selectedTab;
    const leavingTab = this.leavingTab;
    this.leavingTab = void 0;
    this.transitioning = false;
    if (!selectedTab) {
      return;
    }
    if (leavingTab !== selectedTab) {
      if (leavingTab) {
        leavingTab.active = false;
      }
      this.ionTabsDidChange.emit({ tab: selectedTab.tab });
    }
  }
  notifyRouter() {
    if (this.useRouter) {
      const router = document.querySelector("ion-router");
      if (router) {
        return router.navChanged("forward");
      }
    }
    return Promise.resolve(false);
  }
  shouldSwitch(selectedTab) {
    const leavingTab = this.selectedTab;
    return selectedTab !== void 0 && selectedTab !== leavingTab && !this.transitioning;
  }
  get tabs() {
    return Array.from(this.el.querySelectorAll("ion-tab"));
  }
  render() {
    return h(Host, { key: "7f7e1637882fc869297f4b451e7992391b04a873", onIonTabButtonClick: this.onTabClicked }, h("slot", { key: "e6ef941a6484937a1779d71e18e440cc328b170e", name: "top" }), h("div", { key: "f053b1544f5595a7150975c2ebe4e4cc2ad71b7e", class: "tabs-inner" }, h("slot", { key: "ffcf9517db609fbff2e356a753ef31cf2362464f" })), h("slot", { key: "7602c6258d1d4c5d28f78a2d07e31f6e5a0c4c55", name: "bottom" }));
  }
  get el() {
    return getElement(this);
  }
};
var getTab = (tabs, tab) => {
  const tabEl = typeof tab === "string" ? tabs.find((t) => t.tab === tab) : tab;
  if (!tabEl) {
    printIonError(`[ion-tabs] - Tab with id: "${tab}" does not exist`);
  }
  return tabEl;
};
Tabs.style = tabsCss();
export {
  Tab as ion_tab,
  Tabs as ion_tabs
};
//# debugId=5ce255e7-958e-5168-b945-3c722dd0641c
//# sourceMappingURL=chunk-WB2XDVUB.js.map
