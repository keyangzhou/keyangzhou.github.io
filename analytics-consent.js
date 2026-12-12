/* Optional first-party consent preference; GA4 is loaded only after opt-in. */
(function () {
  "use strict";
  var id = "G-G2X84MV89X", key = "dkz-analytics-preference-v1";
  var loaded = false, panel, settings;
  function read() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function save(value) { try { localStorage.setItem(key, value); } catch (_) {} }
  function enable() {
    if (loaded) return;
    loaded = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("consent", "update", {analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("js", new Date());
    window.gtag("config", id, {allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin + location.pathname});
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(";").forEach(function (part) {
      var name = part.split("=")[0].trim();
      if (/^(_ga(?:_|$)|_gid$|_gat(?:_|$))/.test(name)) {
        ["", "; domain=" + location.hostname, "; domain=." + location.hostname].forEach(function (domain) {
          document.cookie = name + "=; Max-Age=0; path=/" + domain + "; SameSite=Lax";
        });
      }
    });
  }
  function choose(value) {
    save(value);
    panel.hidden = true;
    if (value === "granted") { enable(); }
    else {
      window["ga-disable-" + id] = true;
      clearAnalyticsCookies();
      if (loaded) { location.reload(); return; }
    }
    settings.focus({preventScroll:true});
  }
  function init() {
    settings = document.getElementById("analytics-settings");
    if (!settings) return;
    var css = document.createElement("style");
    css.textContent = "#analytics-settings{font:inherit;color:var(--green,#275849);background:none;border:0;padding:0;text-decoration:underline;text-underline-offset:3px;cursor:pointer}#analytics-panel{position:fixed;bottom:14px;right:14px;left:auto;width:min(420px,calc(100% - 28px));z-index:9999;background:#f8f8f5;color:#222822;border:1px solid #aab7ad;box-shadow:0 4px 20px #0002;border-radius:6px;padding:15px 17px;font:14px/1.5 system-ui,sans-serif}#analytics-panel[hidden]{display:none}#analytics-panel p{margin:6px 0 10px}#analytics-panel .analytics-actions{display:flex;flex-wrap:wrap;gap:8px}#analytics-panel button{flex:1;font:inherit;font-weight:600;cursor:pointer;padding:7px 10px;border:1px solid #275849;border-radius:3px;background:#fff;color:#275849}#analytics-panel a{color:#275849}#analytics-panel button:focus-visible,#analytics-settings:focus-visible{outline:2px solid #275849;outline-offset:3px}";
    document.head.appendChild(css);
    panel = document.createElement("aside");
    panel.id = "analytics-panel";
    panel.setAttribute("aria-label", "Optional website analytics");
    panel.hidden = true;
    panel.innerHTML = '<strong>Optional website analytics</strong><p>I use Google Analytics to understand visits, approximate locations and interactions such as CV link clicks. If you accept, Google receives usage and device information and may set analytics cookies. No advertising tracking is enabled by this site. You can decline without affecting access, or change your choice using Privacy &amp; analytics in the footer.</p><p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a> · Contact: <a href="mailto:keyang.zhou@manchester.ac.uk">keyang.zhou@manchester.ac.uk</a></p><div class="analytics-actions"><button type="button" data-choice="denied">Decline analytics</button><button type="button" data-choice="granted">Accept analytics</button></div>';
    document.body.appendChild(panel);
    panel.querySelectorAll("button").forEach(function (button) { button.addEventListener("click", function () { choose(button.dataset.choice); }); });
    settings.addEventListener("click", function () { panel.hidden = !panel.hidden; if (!panel.hidden) panel.querySelector("button").focus({preventScroll:true}); });
    var choice = read();
    if (choice === "granted") enable();
    else { window["ga-disable-" + id] = true; /* No automatic popup; visitors may opt in through the footer. */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();