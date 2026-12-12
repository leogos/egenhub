const STORAGE_KEY = "egenhub-page-loader";
const MIN_DURATION = 1000;
const MAX_DURATION = 1200;
const EXIT_DURATION = 500;

export function getPageLoaderScript(oncePerSession: boolean) {
  return `(function () {
  var root = document.documentElement;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (${oncePerSession}) {
      if (sessionStorage.getItem("${STORAGE_KEY}")) return;
      sessionStorage.setItem("${STORAGE_KEY}", "1");
    }
  } catch (error) {
    return;
  }
  root.dataset.pageLoader = "active";
  var start = Date.now();
  var finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    var wait = Math.max(0, ${MIN_DURATION} - (Date.now() - start));
    setTimeout(function () {
      root.dataset.pageLoader = "leaving";
      window.dispatchEvent(new Event("egenhub:page-loader-leave"));
      setTimeout(function () {
        root.dataset.pageLoader = "done";
        window.dispatchEvent(new Event("egenhub:page-loader-done"));
      }, ${EXIT_DURATION});
    }, wait);
  }
  setTimeout(finish, ${MAX_DURATION});
  var ready = [
    new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    }),
  ];
  if (document.fonts && document.fonts.ready) ready.push(document.fonts.ready);
  Promise.all(ready).then(finish, finish);
})();`;
}
