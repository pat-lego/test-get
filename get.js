#!/usr/bin/env node
/**
 * Simple CLI script to run a GET request through a proxy
 * Usage: node get.js --url https://httpbin.org/get --proxy http://127.0.0.1:8080
 */

const axios = require("axios");
const { HttpsProxyAgent } = require("https-proxy-agent");

const args = require("minimist")(process.argv.slice(2));

if (!args.url) {
  console.error("❌ Please provide --url argument");
  process.exit(1);
}

const url = args.url;
const proxy = args.proxy || process.env.HTTP_PROXY || process.env.HTTPS_PROXY;

(async () => {
  try {
    const options = {};
    if (proxy) {
      options.httpsAgent = new HttpsProxyAgent(proxy);
    }

    const response = await axios.get(url, options);
    console.log("✅ Response:");
    console.log(response.data);
  } catch (err) {
    console.error("❌ Request failed:", err.message);
  }
})();