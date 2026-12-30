# Shadowrocket ADBlock Rules Forever

[中文说明](README.zh.md) · **English**

A comprehensive set of routing and ad-blocking rules for [Shadowrocket](https://liguangming.com/Shadowrocket) on iOS.

> These are plain-text rule files. They decide which sites connect directly and which use your proxy — they do not provide a proxy/VPN service by themselves. You still need your own proxy nodes/subscription.

This project continues the work of [h2y/Shadowrocket-ADBlock-Rules](https://github.com/h2y/Shadowrocket-ADBlock-Rules) after the original author stopped maintaining it. Rules are regenerated and published daily at **08:00 Beijing time (UTC+8)**.

> **For users in Myanmar:** start with the [Myanmar split](#myanmar-split) config below. It sends firewall-blocked sites, all major AI services (ChatGPT, Claude, Gemini, Perplexity, Grok, DeepSeek, …), Muse / Meta AI (muse.ai), Meta and Google (incl. YouTube) through your proxy, while everything else goes direct, including `.mm` sites, Myanmar banks/wallets and local services. That keeps local apps working normally and proxy traffic low. Download `https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/sr_myanmar.conf` in Shadowrocket (**Config → + → Download**), select it, and set Global Routing to **Config**. You still need your own proxy node/subscription — this config only decides routing.
>
> မြန်မာ user တွေအတွက် — ပိတ်ဆို့ထားတဲ့ site တွေကိုပဲ proxy ကနေသွားပြီး ကျန်တာအားလုံး direct သွားအောင်လုပ်ထားပါတယ်။

## Features

- Blocklist automatically converted from the latest [GFWList](https://github.com/gfwlist/gfwlist)
- Blocked domains detected by [GreatFire Analyzer](https://github.com/Loyalsoldier/cn-blocked-domain)
- Ad/tracker rules converted and deduplicated from EasyList, EasyList China, Peter Lowe's ad & privacy domain list, and Chengfeng rules
- Custom rules for iOS web ads, in-app ads, and video ads
- Multiple rule variants — download several and switch freely
- Built specifically for Shadowrocket compatibility
- Optimized Apple and Apple CDN domains
- Works with iOS Shortcuts automation for daily auto-updates
- "Lazy" configs, including a version with proxy groups
- LAN requests always connect directly in every variant

## Rule variants

| Rule | Proxied | Direct |
| --- | --- | --- |
| [Blocklist + ad blocking](#blocklist--ad-blocking) | Blocked sites (GFWList) | Everything else |
| [Blocklist](#blocklist) | Blocked sites (GFWList) | Everything else |
| [Allowlist + ad blocking](#allowlist--ad-blocking) | Everything else | Reachable top-500 sites, China sites |
| [Allowlist](#allowlist) | Everything else | Reachable top-500 sites, China sites |
| [China / overseas split + ad blocking](#china--overseas-split--ad-blocking) | Overseas sites | China sites |
| [China / overseas split](#china--overseas-split) | Overseas sites | China sites |
| [Direct + ad blocking](#direct--ad-blocking) | — | Everything |
| [Proxy + ad blocking](#proxy--ad-blocking) | Everything | LAN only |
| [Back-to-China + ad blocking](#back-to-china--ad-blocking) | China sites | Overseas sites |
| [Back-to-China](#back-to-china) | China sites | Overseas sites |
| [Ad blocking only](#ad-blocking-only) | — | — |
| [Lazy config](#lazy-config) | Overseas sites | China sites |
| [Lazy config with proxy groups](#lazy-config-with-proxy-groups) | Overseas sites | China sites |
| [Myanmar split](#myanmar-split) | Firewall-blocked + AI + Muse/Meta + Google | Everything else (incl. Myanmar sites & services) |

**Which one should I pick?** The blocklist and allowlist variants are the most common. They differ in how *unknown* sites are handled: blocklist defaults to direct, allowlist defaults to proxy. If unsure, download both and switch as needed.

## How to use

1. In Shadowrocket, open **Config**, tap **+** in the top-right, paste a rule URL below, and tap **Download**.
   (Or scan the QR code in the [Chinese README](README.zh.md) with Safari/Shadowrocket.)
2. Select the downloaded config.
3. Disconnect and reconnect Shadowrocket once so the new rules take effect.

## Auto-update (iOS Shortcuts)

1. Install the [auto-update Shortcut](https://www.icloud.com/shortcuts/20bd590bc99e4ef0a157d2fe6e8c273d) and fill in your rule file URL.
2. In **Shortcuts → Automation**, create a personal automation at a specific time — **08:05 Beijing time or later** (rule generation takes a little time).
3. Add the action **Run Shortcut → Shadowrocket rule auto-update**, turn off "Ask Before Running" if you like, and save.

If Safari stops redirecting `google.cn` requests after an update, open the rule's ⓘ page, toggle **HTTPS Decryption** off and back on.

## Rule URLs

### Blocklist + ad blocking
Unknown sites go direct; blocked sites (GFWList) use the proxy. Includes ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_top500_banlist_ad.conf`

### Allowlist + ad blocking
Reachable top-500 and China sites go direct; everything else uses the proxy. Includes ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_top500_whitelist_ad.conf`

### Blocklist
Same as blocklist + ad blocking, without ad filtering (lighter if your browser already blocks ads).
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_top500_banlist.conf`

### Allowlist
Same as allowlist + ad blocking, without ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_top500_whitelist.conf`

### China / overseas split + ad blocking
China sites direct, overseas sites proxied. Includes ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_cnip_ad.conf`

### China / overseas split
Same split, without ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_cnip.conf`

### Direct + ad blocking
Everything direct — use Shadowrocket purely as a system-wide iOS ad blocker.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_direct_banad.conf`

### Proxy + ad blocking
Everything proxied except LAN — global proxy plus ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_proxy_banad.conf`

### Back-to-China
For users outside China who want China sites proxied (e.g. to access domestic services) and overseas sites direct. No ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_backcn.conf`

### Back-to-China + ad blocking
Same as above, with ad filtering.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_backcn_ad.conf`

### Ad blocking only
Ad rules only, no routing rules — combine with other configs.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/sr_ad_only.conf`

### Lazy config
Ready to use out of the box: clean config, broad coverage, per-app routing for common China/overseas apps. Synced from [LOWERTOP/Shadowrocket](https://github.com/LOWERTOP/Shadowrocket), generated from [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script).
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/lazy.conf`

### Lazy config with proxy groups
Same as the lazy config, plus proxy groups (configure under ⓘ → Proxy Groups), including automatic lowest-latency node selection and flexible streaming-service routing.
`https://johnshall.github.io/Shadowrocket-ADBlock-Rules-Forever/lazy_group.conf`

### Myanmar split
For users in Myanmar: sites blocked by Myanmar's firewall — Facebook / Messenger / Instagram / WhatsApp / X / Signal, Wikipedia, independent media (Myanmar Now, Mizzima, The Irrawaddy, DVB, Frontier Myanmar, RFA, VOA, BBC Burmese, …) and VPN/circumvention sites — plus all major AI services (OpenAI/ChatGPT, Anthropic/Claude, Gemini, Perplexity, Grok, DeepSeek, Qwen, Kimi, Mistral, Hugging Face, Cursor, …), Muse / Meta AI (muse.ai + related agent/hatch domains), Meta and Google (incl. YouTube, Gmail, Google APIs) are forced through the proxy by explicit rules placed before the direct rules, so they can never fall through to `GEOIP,MM` direct. Everything else goes direct (`FINAL,DIRECT`) — including Myanmar sites and services: all `.mm` domains (MPT / ATOM / U9 / Mytel, shop.com.mm, `.gov.mm`, …), Myanmar banks & wallets on foreign domains (KBZPay, WavePay, AYA Pay, …), and anything hosted on a Myanmar IP (`GEOIP,MM`). Only the sites above use the proxy. No ad filtering in this variant. Hand-maintained in this fork, so it is served from the fork instead of the upstream Pages site:
`https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/sr_myanmar.conf`

The config also references a remote rule-set (`sr_myanmar_rules.list`, same PROXY rules, refreshed automatically by Shadowrocket via `RULE-SET`) and a daily 09:00 update-check script (`sr_myanmar_update_check.js`, notifies only when the rule-set version changes). The inline rules in the `.conf` remain as an offline/first-run fallback.

#### Hiddify / sing-box

The same PROXY rules are published as sing-box rule-sets, **split in two** (Hiddify treats them differently: a `geoip-` set is kept out of DNS rules, a mixed domain+IP set is not):

- `geosite-myanmar-proxy.json` — 227 `domain_suffix` rules
- `geoip-myanmar-proxy.json` — 8 Telegram `ip_cidr` ranges
- `sr_myanmar_singbox.json` — both combined, for plain sing-box configs

In **Hiddify**: connect the proxy first (Hiddify downloads URLset files *through* the proxy — if the download fails, the whole rule silently does nothing), then **Settings → Routing → + (Add rule)**, name it `Myanmar proxy`, set **Outbound if match** to **Proxy**, and paste **both** raw URLs into **URLset** (one per line):

```
https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/geosite-myanmar-proxy.json
https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/geoip-myanmar-proxy.json
```

If `raw.githubusercontent.com` is unreachable on your network, use the jsDelivr mirrors instead (same files):

```
https://cdn.jsdelivr.net/gh/ath1t/Shadowrocket-ADBlock-Rules-Forever@release/geosite-myanmar-proxy.json
https://cdn.jsdelivr.net/gh/ath1t/Shadowrocket-ADBlock-Rules-Forever@release/geoip-myanmar-proxy.json
```

Keep this rule **above** any broader direct/block rule (first match wins), set **Region** to **Other** (a set region adds its own direct rules that can override yours), and to match the Shadowrocket behaviour (only listed sites use the proxy, everything else direct) set **Other traffic / default outbound** to **Direct** where your Hiddify version offers it — otherwise unmatched traffic follows the app default (proxy). Disconnect and reconnect after saving. You still need your own proxy node/subscription — this rule-set only decides routing.

Some Hiddify versions only accept the compiled binary form in URLset. Build it with `./build_hiddify_srs.sh` (needs `sing-box`) to get `geosite-myanmar-proxy.srs` / `geoip-myanmar-proxy.srs`, host the `.srs` files, and use those URLs in URLset instead.

In a **sing-box** config, reference the combined set as a remote rule-set and route it to your proxy outbound:

```json
{
  "route": {
    "rule_set": [
      {
        "type": "remote",
        "tag": "myanmar-proxy",
        "format": "source",
        "url": "https://raw.githubusercontent.com/ath1t/Shadowrocket-ADBlock-Rules-Forever/release/sr_myanmar_singbox.json",
        "update_interval": "1d"
      }
    ],
    "rules": [
      { "rule_set": "myanmar-proxy", "outbound": "proxy" }
    ],
    "final": "direct"
  }
}
```

## FAQ

**Will thousands of rules slow me down?**
No. Shadowrocket builds a search tree (a DFA over reversed hostnames) when loading rules and caches match results, so matching is effectively O(1) — a 2,000-line rule set costs about the same as a 50-line one.

**Ads aren't fully blocked?**
No rule set blocks 100% of ads, especially video ads: apps change their ad strategies with updates, and YouTube ads can't be fully removed by URL matching alone.

**Apple Podcasts (non-China) won't load?**
Route `podcasts.apple.com`, `bookkeeper.itunes.apple.com`, `play.itunes.apple.com`, and `xp.apple.com` through the proxy. See [DivineEngine/Profiles#214](https://github.com/DivineEngine/Profiles/issues/214).

## Feedback & contributing

- Report problems in [Issues](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever/issues). Checking Shadowrocket's log for which domain went direct/proxy incorrectly helps a lot.
- To contribute rules, edit the `manual_*.txt` files under `factory/` and send pull requests to the **build** branch.
- For your own customized rules: fork the repo (uncheck "Copy the release branch only") and enable GitHub Actions in your fork.
- This project does not accept donations.

## Credits & sources

- [@h2y](https://github.com/h2y) and the [Shadowrocket-ADBlock-Rules](https://github.com/h2y/Shadowrocket-ADBlock-Rules) community
- The maintainers of the lazy configs, and [@hfdem](https://github.com/hfdem)
- [gfwlist](https://github.com/gfwlist/gfwlist) · [GreatFire Analyzer](https://github.com/Loyalsoldier/cn-blocked-domain) · [Chengfeng ad rules](https://github.com/xinggsf/Adblock-Plus-Rule) · [EasyList China](https://adblockplus.org/) · [Peter Lowe's list](https://pgl.yoyo.org/) · [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) · [LOWERTOP/Shadowrocket](https://github.com/LOWERTOP/Shadowrocket)

See the [Chinese README](README.zh.md) for QR codes and the full original documentation. License: see [LICENSE](LICENSE).
