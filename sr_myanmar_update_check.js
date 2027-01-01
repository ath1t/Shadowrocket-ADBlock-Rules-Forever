// Myanmar split - daily update check (Shadowrocket cron script)
// Version: 2026-12-30.2
// Fetches the remote PROXY rule-set, compares its Version stamp with the
// last seen one, and notifies only when it changes. Routing itself is
// updated automatically by the RULE-SET line in sr_myanmar.conf - this
// script never changes rules, it only tells you a new version exists so
// you can re-download the .conf if you want the inline fallback refreshed.
const RULES_URL = "https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/sr_myanmar_rules.list";
const STORE_KEY = "sr_myanmar_rules_version";

function finish() {
  if (typeof $done === "function") $done();
}

try {
  $httpClient.get({ url: RULES_URL, timeout: 20 }, function (error, response, data) {
    try {
      if (error || !data) { finish(); return; }
      var match = String(data).match(/#\s*Version:\s*(\S+)/);
      if (!match) { finish(); return; }
      var version = match[1];
      var seen = null;
      if (typeof $persistentStore !== "undefined") {
        seen = $persistentStore.read(STORE_KEY);
      }
      if (seen && seen !== version && typeof $notification !== "undefined") {
        $notification.post(
          "Myanmar split rules updated",
          "Version " + seen + " -> " + version,
          "RULE-SET refreshes automatically. Re-download sr_myanmar.conf to refresh the inline fallback too."
        );
      }
      if (typeof $persistentStore !== "undefined") {
        $persistentStore.write(version, STORE_KEY);
      }
    } catch (e) {}
    finish();
  });
} catch (e) {
  finish();
}
