/* Safe optional loader for an approved WEBSITE ad provider. */
(function () {
  function init() {
    const cfg = window.STX_AD_CONFIG || {};
    const slot = document.getElementById("homeBannerAd");
    if (!slot) return;
    if (!cfg.enabled || !cfg.scriptUrl) {
      if (cfg.showPlaceholder === false) {
        slot.hidden = true;
      }
      return;
    }
    if (document.querySelector('script[data-stx-ad-script="1"]')) return;
    try {
      const url = new URL(cfg.scriptUrl, location.href);
      if (url.protocol !== "https:") {
        console.warn("SMART TOOLS X: Ad script URL must use HTTPS.");
        return;
      }
      const script = document.createElement("script");
      script.async = true;
      script.src = url.href;
      script.crossOrigin = "anonymous";
      script.dataset.stxAdScript = "1";
      script.onerror = () => console.warn("SMART TOOLS X: Ad script could not be loaded.");
      document.head.appendChild(script);
    } catch (error) {
      console.warn("SMART TOOLS X ad setup:", error);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
