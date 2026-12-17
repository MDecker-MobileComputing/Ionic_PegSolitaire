// node_modules/@ionic/core/dist/esm/lock-controller-B-hirT0v.js
var createLockController = () => {
  let waitPromise;
  const lock = async () => {
    const p = waitPromise;
    let resolve;
    waitPromise = new Promise((r) => resolve = r);
    if (p !== void 0) {
      await p;
    }
    return resolve;
  };
  return {
    lock
  };
};

export {
  createLockController
};
//# debugId=fe16186c-3144-5993-8c5c-92d0eb447560
//# sourceMappingURL=chunk-HXEHCI2N.js.map
