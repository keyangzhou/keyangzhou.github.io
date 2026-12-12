/* Aggregate website statistics only; no advertising or individual tracking. */
(function () {
  "use strict";
  var key = "dkz-web-analytics-optout-v1", legacy = "dkz-analytics-preference-v1";
  var control = document.getElementById("analytics-toggle");
  if (!control) return;
  // Retire the previous Google Analytics integration and its first-party cookies.
  window["ga-disable-G-G2X84MV89X"] = true;
  document.cookie.split(";").forEach(function (part) {
    var name = part.split("=")[0].trim();
    if (/^(_ga(?:_|$)|_gid$|_gat(?:_|$))/.test(name)) {
      ["", "; domain=" + location.hostname, "; domain=." + location.hostname].forEach(function (domain) {
        document.cookie = name + "=; Max-Age=0; path=/" + domain + "; SameSite=Lax";
      });
    }
  });
  var optedOut = true, available = false;
  try {
    var preference = localStorage.getItem(key);
    optedOut = preference === "off" || (preference === null && localStorage.getItem(legacy) === "denied");
    available = true;
  } catch (_) {}
  var signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1";
  if (!available || signal) {
    control.textContent = "Analytics disabled in this browser";
    control.disabled = true;
    return;
  }
  control.textContent = optedOut ? "Enable analytics" : "Opt out of analytics";
  control.addEventListener("click", function () {
    try {
      localStorage.setItem(key, optedOut ? "on" : "off");
      location.reload();
    } catch (_) { control.textContent = "Preference could not be saved"; }
  });
  if (!optedOut) {
    var beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({token:"6ebd906cddbb48fba04190e05b7bbdfb"}));
    document.body.appendChild(beacon);
  }
})();