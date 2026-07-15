#!/usr/bin/env node
// oauth-refresh.mjs
// ChatCut OAuth token 自动续期
// 推荐加到 crontab：*/30 * * * * /usr/local/bin/node /path/to/oauth-refresh.mjs

import fs from "fs";
import path from "path";
import os from "os";
import https from "https";

const MCP_TOKEN_ENDPOINT = "https://api.chatcut.io/auth/mcp/token";
const TOKEN_FILE_PATTERN = /^chatcut-.*\.json$/;

function findTokenFile() {
  const dir = path.join(os.homedir(), ".openclaw", "mcp-oauth");
  if (!fs.existsSync(dir)) return null;
  return fs.readdirSync(dir).map(f => path.join(dir, f)).find(f => TOKEN_FILE_PATTERN.test(path.basename(f)));
}

function findCredentials() {
  const file = path.join(os.homedir(), ".mcporter", "credentials.json");
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

async function refreshToken(refreshToken, clientId, clientSecret) {
  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret || ""
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      MCP_TOKEN_ENDPOINT,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Accept": "application/json"
        }
      },
      (res) => {
        let data = "";
        res.on("data", chunk => data += chunk);
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try { resolve(JSON.parse(data)); }
            catch (e) { reject(new Error("Parse error: " + data)); }
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${data}`));
          }
        });
      }
    );
    req.on("error", reject);
    req.write(params.toString());
    req.end();
  });
}

async function main() {
  console.log("🔑 检查 ChatCut token 状态...\n");

  const tokenFile = findTokenFile();
  if (!tokenFile) {
    console.error("❌ 没找到 token 文件:", path.join(os.homedir(), ".openclaw", "mcp-oauth"));
    process.exit(1);
  }

  const tokenData = JSON.parse(fs.readFileSync(tokenFile, "utf8"));
  const tokens = tokenData.tokens || {};
  const expiresIn = tokens.expires_in || 0;

  // 检查 token 剩余有效期（粗略）
  const fileMtime = fs.statSync(tokenFile).mtimeMs;
  const ageSeconds = (Date.now() - fileMtime) / 1000;
  const remainingSeconds = expiresIn - ageSeconds;

  console.log(`📁 Token 文件: ${path.basename(tokenFile)}`);
  console.log(`   expires_in: ${expiresIn}s`);
  console.log(`   文件 age:   ${Math.floor(ageSeconds)}s`);
  console.log(`   剩余:       ${Math.floor(remainingSeconds)}s`);

  if (remainingSeconds > 600) {
    console.log("\n✅ Token 还有效，无需刷新");
    return;
  }

  if (!tokens.refresh_token) {
    console.error("\n❌ 没有 refresh_token，需要重新登录：openclaw mcp login chatcut");
    process.exit(1);
  }

  // 从 mcporter credentials 找 client_id / client_secret
  const creds = findCredentials();
  if (!creds) {
    console.error("\n❌ 没找到 mcporter credentials.json");
    process.exit(1);
  }

  const chatcutKey = Object.keys(creds.entries).find(k => k.startsWith("chatcut|"));
  if (!chatcutKey) {
    console.error("\n❌ 没找到 chatcut credentials");
    process.exit(1);
  }

  const entry = creds.entries[chatcutKey];
  const clientInfo = entry.clientInfo || {};
  const clientId = clientInfo.client_id;
  const clientSecret = clientInfo.client_secret || "";

  console.log(`\n🔄 刷新 token (client_id: ${clientId?.slice(0, 20)}...)...`);

  try {
    const newTokens = await refreshToken(tokens.refresh_token, clientId, clientSecret);
    console.log(`✅ 拿到新 token (expires_in: ${newTokens.expires_in}s)`);

    // 更新 token 文件
    tokenData.tokens = {
      ...tokens,
      access_token: newTokens.access_token,
      refresh_token: newTokens.refresh_token || tokens.refresh_token,
      expires_in: newTokens.expires_in,
      token_type: newTokens.token_type || "Bearer"
    };
    tokenData.updatedAt = new Date().toISOString();

    fs.writeFileSync(tokenFile, JSON.stringify(tokenData, null, 2));
    console.log(`💾 Token 已更新到 ${path.basename(tokenFile)}`);

    // 同时更新 mcporter credentials.json（如果存在）
    entry.tokens = {
      ...entry.tokens,
      ...tokenData.tokens
    };
    fs.writeFileSync(
      path.join(os.homedir(), ".mcporter", "credentials.json"),
      JSON.stringify(creds, null, 2)
    );
    console.log("💾 mcporter credentials.json 已同步");
  } catch (err) {
    console.error("❌ 刷新失败:", err.message);
    process.exit(1);
  }
}

main().catch(err => {
  console.error("❌", err);
  process.exit(1);
});