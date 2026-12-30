#!/bin/sh
# Compile the Hiddify/sing-box binary rule-sets (.srs) from the JSON sources.
# Hiddify downloads URLset files through the proxy and its own lists are .srs;
# some Hiddify versions reject source .json in URLset, so ship .srs too.
set -eu
cd "$(dirname "$0")"
command -v sing-box >/dev/null || { echo "install sing-box first: https://sing-box.sagernet.org/installation/"; exit 1; }
sing-box rule-set compile geosite-myanmar-proxy.json
sing-box rule-set compile geoip-myanmar-proxy.json
sing-box rule-set compile sr_myanmar_singbox.json
ls -l geosite-myanmar-proxy.srs geoip-myanmar-proxy.srs sr_myanmar_singbox.srs
