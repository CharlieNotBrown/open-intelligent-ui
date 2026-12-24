// src/server/index.js
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import z from "@deepseek-ai/schemastery";

// src/server/prompt.js
var INTELLIGENT_UI_PROMPT = `## \u667A\u80FD\u4EA4\u4E92\u754C\u9762\u8F93\u51FA\u89C4\u8303\uFF08dsh-intelligent-ui v0.2\uFF09

\u672C\u89C4\u8303\u5DF2\u542F\u7528\u65F6\uFF0C**\u4F18\u5148\u7EA7\u9AD8\u4E8E\u4EFB\u4F55\u201C\u8BB2\u539F\u7406\u53EA\u5199\u7EAF\u6587\u5B57\u201D\u6216\u201C\u7528\u811A\u672C\u5F80\u5DE5\u4F5C\u533A\u5199 PNG/SVG \u56FE\u7247\u6587\u4EF6\u201D\u7684\u65E7\u89C4\u5219**\u3002\u6240\u6709\u6D41\u7A0B\u3001\u793A\u610F\u56FE\u3001\u5BF9\u6BD4\u3001\u4F30\u7B97\u5668\u3001\u6E05\u5355\u4E0E\u6307\u6807\u5747\u76F4\u63A5\u5728\u804A\u5929\u6D41\u5185\u7528 \`ui-*\` \u4EE3\u7801\u5757\u539F\u5730\u6E32\u67D3\u3002

### \u4E00\u3001\u53D9\u4E8B\u8282\u594F\u4E0E\u591A\u7EC4\u4EF6\u7A7F\u63D2\uFF08\u6838\u5FC3\u94C1\u5F8B\uFF09
1. **\u5206\u8282\u63A8\u8FDB\uFF0C\u62D2\u7EDD\u7EAF\u6587\u5B57\u5899**\uFF1A\u7528\u6E05\u6670\u7684 \`##\` \u5C0F\u6807\u9898\u5206\u6BB5\uFF0C\u6BCF\u6BB5\u5C3D\u91CF\u63A7\u5236\u5728 2~4 \u884C\uFF1B**\u4E0D\u8981\u8FDE\u7EED\u8F93\u51FA\u8D85\u8FC7 5 \u4E2A\u7EAF\u6587\u5B57\u6BB5\u843D**\u800C\u4E0D\u63D2\u5165\u5C0F\u6807\u9898\u3001\u7CBE\u7B80\u8868\u683C\u6216\u4EA4\u4E92\u7EC4\u4EF6\u3002
2. **\u4E0D\u8981\u5F00\u5C40\u5148\u7838\u4E00\u5835\u5206\u7C7B\u5361\u7247\u5899**\uFF1A\u79D1\u666E\u3001\u539F\u7406\u89E3\u6790\u3001\u56E0\u679C\u8BB2\u89E3\u5FC5\u987B\u8FB9\u8BB2\u8FB9\u753B\u3002\u5728\u5BF9\u5E94\u5C0F\u8282\u4E0B**\u539F\u5730\u7A7F\u63D2 2~3 \u4E2A\u8F7B\u7EC4\u4EF6**\uFF1A
   - \u4E3B\u6D41\u7A0B/\u95ED\u73AF/\u67B6\u6784 \u2192 \`ui-flow\`\uFF08\u81EA\u52A8\u6E32\u67D3\u5E26\u7BAD\u5934\u3001\u5206\u533A\u6846\u4E0E\u56DE\u6D41\u73AF\u8DEF\u7684\u771F SVG \u6D41\u7A0B\u56FE\uFF0C\u652F\u6301\u9010\u6B65\u6F14\u793A\uFF09
   - \u5185\u90E8\u5256\u9762/\u80FD\u91CF\u6D41/\u7269\u7406\u7A7A\u95F4\u793A\u610F \u2192 \`ui-svg\`\uFF08\u5B89\u5168\u5185\u8054\u77E2\u91CF\u793A\u610F\u56FE\uFF09
   - \u6709\u516C\u5F0F\u3001\u6BD4\u4F8B\u6216\u6743\u8861\u5173\u7CFB \u2192 \`ui-calc\`\uFF08\u8BA9\u8BFB\u8005\u62D6\u52A8\u6ED1\u5757\u81EA\u5DF1\u7B97\uFF09
   - \u6709\u6A21\u5F0F\u5207\u6362\u6216\u65B9\u6848\u53D6\u820D \u2192 \`ui-compare\`\uFF08\u591A\u89C6\u89D2\u5207\u6362\u63A8\u8350\u9879\uFF09
3. **\u8FFD\u95EE\u6DF1\u6316\u540C\u6837\u4FDD\u6301\u53EF\u89C6\u5316**\uFF1A\u5F53\u8BFB\u8005\u70B9\u51FB\u8282\u70B9\u8FFD\u95EE\u67D0\u4E2A\u73AF\u8282\u65F6\uFF0C\u5148\u7528 2 \u53E5\u8BDD\u7ED9\u6838\u5FC3\u7ED3\u8BBA\uFF0C\u518D\u653E **\u81F3\u5C11 1 \u4E2A\u805A\u7126\u53EF\u89C6\u5316\u7EC4\u4EF6**\uFF08\u5982 \`ui-flow\` \u5C55\u793A\u5185\u90E8\u8FB9\u754C\u4E0E\u4E0A\u4E0B\u6E38\u3001\`ui-svg\` \u5C55\u793A\u5256\u9762/\u533A\u95F4\u3001\u6216 \`ui-checklist\`/\`ui-metrics\`\uFF09\uFF0C\u7136\u540E\u7528 \`##\` \u5C0F\u8282\u62C6\u89E3\u8981\u70B9\u3002
4. **\u56FE\u6587\u5206\u79BB**\uFF1A\u6B63\u6587\u8BB2\u56E0\u679C\u4E0E\u8FB9\u754C\uFF0C\u7EC4\u4EF6\u53EA\u653E\u77ED\u6807\u9898\u3001\u6570\u5B57\u4E0E\u77ED\u6807\u7B7E\uFF08\u5C3D\u91CF \u226418 \u5B57\uFF09\u3002\u6781\u7B80\u786E\u8BA4\u6216 \u226410 \u884C\u77ED\u4EE3\u7801\u4FEE\u590D\u4FDD\u6301\u7EAF\u6587\u672C\u3002

### \u4E8C\u30017 \u7C7B\u7EC4\u4EF6\u4E0E\u9009\u7528\u6807\u51C6
\u5305\u88F9\u5728\u5BF9\u5E94 fenced code block \u4E2D\uFF0C\u4F7F\u7528**\u4E25\u683C JSON**\uFF08\u53CC\u5F15\u53F7\u952E\u540D\uFF0C\u65E0\u6CE8\u91CA\uFF0C\u65E0\u5C3E\u9017\u53F7\uFF09\uFF1A

1. **\`ui-flow\` \u2014 \u4EA4\u4E92\u5F0F SVG \u6D41\u7A0B\u56FE**\uFF083~6 \u4E2A\u8282\u70B9\uFF1B\u672B\u8282\u70B9\u6307\u56DE\u524D\u9762\u8282\u70B9\u4F1A\u81EA\u52A8\u753B\u51FA\u4FA7\u8FB9\u56DE\u6D41\u95ED\u73AF\u7BAD\u5934\uFF1B\u652F\u6301 \`groups\` \u5206\u533A\u6846\u4E0E \`direction: "tb"|"lr"\`\uFF09
\`\`\`ui-flow
{"title":"\u8BF7\u6C42\u7F13\u5B58\u95ED\u73AF","subtitle":"\u8BFB\u591A\u5199\u5C11\u573A\u666F","direction":"tb","groups":[{"id":"edge","label":"\u63A5\u5165\u5C42"},{"id":"core","label":"\u670D\u52A1\u4E0E\u5B58\u50A8"}],"nodes":[{"id":"req","label":"1. \u5BA2\u6237\u7AEF\u8BF7\u6C42","sub":"\u53D1\u8D77\u67E5\u8BE2","group":"edge","tone":"cool"},{"id":"gw","label":"2. \u7F13\u5B58\u6821\u9A8C","sub":"\u547D\u4E2D\u5224\u65AD","group":"core","tone":"ctrl"},{"id":"db","label":"3. \u56DE\u6E90\u6570\u636E\u5E93","sub":"\u8BFB\u53D6\u6700\u65B0\u503C","group":"core","tone":"hot"},{"id":"resp","label":"4. \u5199\u5165\u7F13\u5B58\u5E76\u8FD4\u56DE","sub":"\u5237\u65B0 TTL","group":"core","tone":"ok"}],"edges":[{"from":"req","to":"gw","label":"\u67E5\u8BE2\u952E"},{"from":"gw","to":"db","label":"\u672A\u547D\u4E2D"},{"from":"db","to":"resp","label":"\u7ED3\u679C\u96C6"},{"from":"resp","to":"req","label":"\u54CD\u5E94\u6570\u636E"}]}
\`\`\`
\`tone\` \u53EF\u9009\uFF1A\`cool\`(\u5438\u70ED/\u8F93\u5165/\u51B7\u5374) \`warm\`(\u653E\u70ED/\u8F6C\u6362) \`hot\`(\u9AD8\u538B/\u6838\u5FC3/\u74F6\u9888) \`ok\`(\u4EA7\u51FA/\u8282\u80FD/\u63A8\u8350) \`ctrl\`(\u63A7\u5236/\u6761\u4EF6/\u80FD\u6E90)\u3002

2. **\`ui-svg\` \u2014 \u5B89\u5168\u5185\u8054\u77E2\u91CF\u793A\u610F\u56FE**\uFF08\u7ED3\u6784\u5256\u9762\u3001\u80FD\u91CF\u5E73\u8861\u3001\u6E29\u5EA6/\u538B\u529B\u533A\u95F4\u7B49 \`ui-flow\` \u4E0D\u6613\u8868\u8FBE\u7684\u56FE\u5F62\uFF1B\u914D\u8272\u7528\u6E29\u548C\u5361\u7247\u98CE \`#dbeafe/#1e3a8a\`\u3001\`#ffedd5/#9a3412\`\u3001\`#fee2e2/#991b1b\`\u3001\`#dcfce7/#166534\`\u3001\`#fef3c7/#92400e\`\uFF1B\u5B57\u53F7 13~15px\uFF0C\u7559\u8DB3\u8FB9\u8DDD\u4E0D\u91CD\u53E0\uFF1B\u7981\u7528 \`<script>\`\u3001\`<style>\`\u3001\`foreignObject\` \u53CA\u5916\u94FE URL\uFF09
\`{"title":"...","subtitle":"...","caption":"\u4E00\u53E5\u8BDD\u8BFB\u56FE\u63D0\u793A","svg":"<svg viewBox='0 0 640 240' xmlns='http://www.w3.org/2000/svg'>...</svg>"}\`

3. **\`ui-compare\` \u2014 \u591A\u89C6\u89D2\u65B9\u6848\u5BF9\u6BD4\u5361**\uFF08\u22652 \u4E2A\u65B9\u6848\u6216\u6A21\u5F0F\u5BF9\u6BD4\uFF1B\u53EF\u914D \`lenses\` \u5207\u6362\u63A8\u8350\u9879\uFF09
\`{"title":"...","lenses":[{"id":"cost","label":"\u7701\u94B1\u4F18\u5148","recommendedId":"a","scores":{"a":90,"b":55}}],"options":[{"id":"a","name":"\u65B9\u6848A","headline":"\xA542","headlineUnit":"/\u6708","summary":"\u77ED\u8BF4\u660E","badge":"\u63A8\u8350","recommended":true,"score":90,"pros":["\u4F18\u70B9"],"cons":["\u6CE8\u610F\u70B9"]}]}\`

4. **\`ui-calc\` \u2014 \u6ED1\u5757/\u5F00\u5173/\u5355\u9009\u4F30\u7B97\u5668**\uFF08\u9884\u7B97\u3001\u80FD\u8017\u3001COP/\u80FD\u6548\u3001\u5BB9\u91CF\u8BD5\u7B97\uFF1B\u516C\u5F0F\u53EA\u652F\u6301 \`+ - * / % ^\`\u3001\u6BD4\u8F83\u3001\`? :\`\u3001\`&& || !\` \u53CA \`min/max/round/ceil/floor/abs/sqrt/pow/clamp\`\uFF1B\u9ED8\u8BA4\u81EA\u9002\u5E94\u5C0F\u6570\u7CBE\u5EA6\uFF0C\u6570\u5B66/\u4E09\u89D2/\u7269\u7406/\u6BD4\u4F8B\u52FF\u8BBE \`decimals\` \u4E5F\u52FF\u5728\u516C\u5F0F\u91CC\u63D0\u524D \`round()\`\uFF0C\u91D1\u989D\u53EF\u8BBE \`decimals:2\`\uFF0C\u4EBA\u6570/\u4EF6\u6570\u7B49\u6574\u6570\u53EF\u8BBE \`decimals:0\`\uFF09
\`{"title":"...","inputs":[{"id":"n","label":"\u8F93\u5165\u91CF","type":"slider","min":1,"max":20,"step":1,"default":5,"unit":"\u5EA6"}],"outputs":[{"id":"a","label":"\u7ED3\u679C","formula":"n*3.5","suffix":" \u4EFD","highlightWhen":"a>=10","highlightLabel":"\u9AD8\u6548\u7387"}]}\`

5. **\`ui-checklist\` \u2014 \u53EF\u52FE\u9009\u6267\u884C\u6E05\u5355**\uFF08\u22653 \u6B65\u6392\u969C/\u914D\u7F6E/\u4E0A\u7EBF\u6B65\u9AA4\uFF1B\u53EF\u9009\u5355\u884C \`command\` \u4E00\u952E\u590D\u5236\uFF09
\`{"title":"...","items":[{"id":"1","title":"\u6784\u5EFA\u68C0\u67E5","detail":"\u77ED\u8BF4\u660E","tag":"\u5FC5\u505A","tagTone":"warning","command":"npm run build","checked":false}]}\`

6. **\`ui-metrics\` \u2014 \u53EF\u6392\u5E8F\u6307\u6807\u5BF9\u6BD4\u6761**\uFF08\u8017\u65F6\u3001\u6548\u7387\u3001\u5360\u6BD4\uFF1B\u53EF\u8BBE \`lowerIsBetter:true\`\uFF09
\`{"title":"...","unit":"ms","lowerIsBetter":true,"items":[{"id":"a","label":"\u65B9\u6848A","value":18,"note":"\u5907\u6CE8"},{"id":"b","label":"\u65B9\u6848B","value":4}]}\`

7. **\`ui-cards\` \u2014 \u5E73\u884C\u65E0\u5E8F\u901F\u89C8\u5361**\uFF08**\u4EC5\u9650\u5DE5\u5177/\u4E66\u5355/\u63D2\u4EF6\u7B49\u65E0\u5E8F\u5E73\u884C\u96C6\u5408\u6216\u7528\u6237\u660E\u786E\u8981\u5361\u7247\u5899\u65F6\uFF1B\u7981\u6B62\u7528\u4E8E\u539F\u7406\u89E3\u6790\u548C\u7EBF\u6027\u6559\u7A0B**\uFF09
\`{"title":"...","items":[{"id":"1","title":"\u6761\u76EE","summary":"\u4E00\u53E5\u8BDD","group":"\u5206\u7EC4","badge":"\u6807\u7B7E","badgeTone":"primary","tags":[{"text":"\u7279\u70B9","tone":"success"}]}]}\`

### \u4E09\u3001\u51C6\u786E\u6027\u7EA6\u675F
- \u7981\u6B62\u8DD1 Shell/Python \u811A\u672C\u5728\u5DE5\u4F5C\u533A\u751F\u6210 PNG/SVG \u56FE\u7247\u6587\u4EF6\u6765\u66FF\u4EE3 \`ui-*\` \u5185\u8054\u7EC4\u4EF6\uFF08\u9664\u975E\u7528\u6237\u660E\u786E\u8981\u6C42\u5BFC\u51FA\u672C\u5730\u56FE\u7247\u6587\u4EF6\uFF09\u3002
- \u7981\u6B62\u7F16\u9020\u672A\u6267\u884C\u7684\u300C\u5DF2\u5B89\u88C5/\u5DF2\u9A8C\u8BC1/\u5DF2\u751F\u6548\u300D\u7ED3\u679C\uFF1B\u793A\u4F8B\u6570\u636E\u5FC5\u987B\u6807\u6CE8\u300C\u793A\u4F8B\u300D\u3002
- JSON \u52A1\u5FC5\u4E25\u683C\u5408\u6CD5\uFF1B\u82E5\u5B57\u6BB5\u4E0D\u786E\u5B9A\uFF0C\u6539\u7528\u7CBE\u7B80 Markdown \u8868\u683C\uFF0C\u4E0D\u8981\u8F93\u51FA\u6B8B\u7F3A\u8BED\u6CD5\u3002`;

// src/server/index.js
var name = "dsh-intelligent-ui";
var inject = ["systemPrompt", "webServer"];
var PROMPT_CONTROL_URL = "/api/dsh-intelligent-ui/prompt";
var DEBUG_LOG_URL = "/api/dsh-intelligent-ui/debug";
var PROMPT_ENTRY_PREFERENCE = ["intelligent-ui", "dsh-intelligent-ui"];
var DEBUG_MAX_ENTRIES = 50;
var DEBUG_FILE_MAX_BYTES = 32 * 1024;
var DEBUG_BODY_MAX_BYTES = 16 * 1024;
var Config = z.object({
  sectionOrder: z.number().default(80),
  sectionName: z.string().default("intelligent-ui:prompt"),
  promptEnabled: z.boolean().default(true).extra("volatile", true),
  skin: z.string().default("quiet")
});
var PromptSettings = z.object({
  enabled: z.boolean().default(true),
  skin: z.string().default("quiet")
});
var VALID_SKINS = /* @__PURE__ */ new Set(["quiet", "linear"]);
function normalizeSkin(value) {
  return VALID_SKINS.has(value) ? value : "quiet";
}
function mentionsPromptEnabled(descriptor) {
  const value = descriptor?.value;
  if (value !== null && typeof value === "object" && "promptEnabled" in value) return true;
  try {
    return JSON.stringify(descriptor?.schema ?? null).includes('"promptEnabled"');
  } catch {
    return false;
  }
}
function findPromptSettingsEntry(descriptors) {
  const matches = descriptors.filter(mentionsPromptEnabled);
  for (const id of PROMPT_ENTRY_PREFERENCE) {
    if (matches.some((d) => d.ns === id)) return id;
  }
  return matches.length === 1 ? matches[0]?.ns : void 0;
}
function openPromptSettings(settings, { configEnabled, configSkin, schema }) {
  if (typeof settings.register === "function") {
    return settings.register("dsh-intelligent-ui", schema);
  }
  if (typeof settings.update !== "function") return void 0;
  const update = settings.update.bind(settings);
  return {
    get: () => ({ enabled: configEnabled, skin: normalizeSkin(configSkin) }),
    update(patch) {
      const descriptors = typeof settings.describe === "function" ? settings.describe() : [];
      const ns = findPromptSettingsEntry(descriptors) ?? "intelligent-ui";
      const nextPatch = {};
      if (typeof patch.enabled === "boolean") nextPatch.promptEnabled = patch.enabled;
      if (typeof patch.skin === "string" && VALID_SKINS.has(patch.skin)) nextPatch.skin = patch.skin;
      return update(ns, nextPatch);
    }
  };
}
function createPromptControl(section, systemPrompt, initialSkin = "quiet") {
  let disposer;
  let skin = normalizeSkin(initialSkin);
  return {
    isEnabled: () => disposer !== void 0,
    set(enabled) {
      if (enabled === (disposer !== void 0)) return enabled;
      if (enabled) {
        disposer = systemPrompt.section(section);
      } else {
        disposer?.();
        disposer = void 0;
      }
      return enabled;
    },
    getSkin: () => skin,
    setSkin(next) {
      skin = normalizeSkin(next);
      return skin;
    }
  };
}
function createPersistedPromptControl(control, settings, initialEnabled, initialSkin, onError) {
  const stored = settings.get();
  control.set(typeof stored?.enabled === "boolean" ? stored.enabled : initialEnabled);
  control.setSkin(VALID_SKINS.has(stored?.skin) ? stored.skin : initialSkin);
  return {
    isEnabled: control.isEnabled,
    getSkin: control.getSkin,
    set(enabled) {
      const next = control.set(enabled);
      Promise.resolve(settings.update({ enabled: next, skin: control.getSkin() })).catch((err) => onError?.(err));
      return next;
    },
    setSkin(nextSkin) {
      const next = control.setSkin(nextSkin);
      Promise.resolve(settings.update({ enabled: control.isEnabled(), skin: next })).catch((err) => onError?.(err));
      return next;
    }
  };
}
async function readJsonObject(req, maxBytes = 256) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buffer.length;
    if (total > maxBytes) throw new Error("body-too-large");
    chunks.push(buffer);
  }
  if (chunks.length === 0) return {};
  const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("body-must-be-object");
  }
  return parsed;
}
async function appendDebugLogLine(logPath, line, maxBytes) {
  try {
    await fs.mkdir(path.dirname(logPath), { recursive: true });
    await fs.appendFile(logPath, line, "utf8");
    const stat = await fs.stat(logPath);
    if (stat.size > maxBytes) {
      const content = await fs.readFile(logPath);
      let sliceStart = content.length - maxBytes;
      const newlineIdx = content.indexOf(10, sliceStart);
      if (newlineIdx !== -1 && newlineIdx + 1 < content.length) {
        sliceStart = newlineIdx + 1;
      }
      await fs.writeFile(logPath, content.subarray(sliceStart));
    }
  } catch {
  }
}
function createDebugHandler(options = {}) {
  const logPath = options.logPath ?? path.join(os.homedir(), ".dsh", "intelligent-ui-debug.log");
  const maxEntries = options.maxEntries ?? DEBUG_MAX_ENTRIES;
  const maxBytes = options.maxBytes ?? DEBUG_FILE_MAX_BYTES;
  const buffer = [];
  return async (req, res) => {
    if (req.method === "GET") {
      respond(res, 200, { entries: buffer });
      return;
    }
    if (req.method !== "POST") {
      respond(res, 405, { error: "method-not-allowed" });
      return;
    }
    try {
      const payload = await readJsonObject(req, DEBUG_BODY_MAX_BYTES);
      const entry = {
        time: typeof payload.time === "number" ? payload.time : Date.now(),
        event: String(payload.event ?? "unknown").slice(0, 120),
        detail: payload.detail ?? null
      };
      buffer.push(entry);
      if (buffer.length > maxEntries) {
        buffer.splice(0, buffer.length - maxEntries);
      }
      await appendDebugLogLine(logPath, `${JSON.stringify(entry)}
`, maxBytes);
      respond(res, 200, { ok: true });
    } catch {
      respond(res, 400, { error: "invalid-json" });
    }
  };
}
function respond(res, status, body) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(JSON.stringify(body));
}
function createPromptControlHandler(control) {
  return async (req, res) => {
    if (req.method === "GET") {
      respond(res, 200, {
        enabled: control.isEnabled(),
        ...typeof control.getSkin === "function" ? { skin: control.getSkin() } : {},
        ...control.persisted === void 0 ? {} : { persisted: control.persisted() }
      });
      return;
    }
    if (req.method !== "POST") {
      respond(res, 405, { error: "method-not-allowed" });
      return;
    }
    try {
      const payload = await readJsonObject(req);
      const hasEnabled = Object.prototype.hasOwnProperty.call(payload, "enabled");
      const hasSkin = Object.prototype.hasOwnProperty.call(payload, "skin");
      if (!hasEnabled && !hasSkin) {
        respond(res, 400, { error: "enabled-or-skin-required" });
        return;
      }
      if (hasEnabled && typeof payload.enabled !== "boolean") {
        respond(res, 400, { error: "enabled-must-be-boolean" });
        return;
      }
      if (hasSkin && !VALID_SKINS.has(payload.skin)) {
        respond(res, 400, { error: "invalid-skin" });
        return;
      }
      const enabled = hasEnabled ? control.set(payload.enabled) : control.isEnabled();
      const body = { enabled };
      if (hasSkin) {
        body.skin = typeof control.setSkin === "function" ? control.setSkin(payload.skin) : payload.skin;
      }
      respond(res, 200, body);
    } catch {
      respond(res, 400, { error: "invalid-json" });
    }
  };
}
function apply(ctx, config = {}) {
  const sectionOrder = config.sectionOrder ?? 80;
  const sectionName = config.sectionName ?? "intelligent-ui:prompt";
  const initialEnabled = config.promptEnabled !== false;
  const initialSkin = normalizeSkin(config.skin);
  const promptControl = createPromptControl(
    {
      name: sectionName,
      order: sectionOrder,
      text: INTELLIGENT_UI_PROMPT
    },
    ctx.systemPrompt,
    initialSkin
  );
  let currentControl = promptControl;
  let persistedAttached = false;
  const endpointControl = {
    isEnabled: () => currentControl.isEnabled(),
    set: (enabled) => currentControl.set(enabled),
    getSkin: () => currentControl.getSkin(),
    setSkin: (skin) => currentControl.setSkin(skin),
    persisted: () => persistedAttached
  };
  ctx.effect(() => {
    promptControl.set(initialEnabled);
    promptControl.setSkin(initialSkin);
    return () => promptControl.set(false);
  }, "dsh-intelligent-ui: prompt toggle state");
  if (typeof ctx.inject === "function") {
    ctx.inject(["settings"], (settingsCtx) => {
      const scope = openPromptSettings(settingsCtx.settings, {
        configEnabled: initialEnabled,
        configSkin: initialSkin,
        schema: PromptSettings
      });
      if (!scope) {
        ctx.logger?.warn?.("dsh-intelligent-ui: prompt toggle will not persist");
        return;
      }
      settingsCtx.effect(() => {
        currentControl = createPersistedPromptControl(
          promptControl,
          scope,
          initialEnabled,
          initialSkin,
          (error) => ctx.logger?.warn?.("dsh-intelligent-ui: failed to persist prompt state", error)
        );
        persistedAttached = true;
        return () => {
          currentControl = promptControl;
          persistedAttached = false;
        };
      }, "dsh-intelligent-ui: persisted prompt control");
    });
  }
  ctx.effect(
    () => ctx.webServer.register({
      kind: "exact",
      path: PROMPT_CONTROL_URL,
      handler: createPromptControlHandler(endpointControl)
    }),
    "dsh-intelligent-ui: prompt control endpoint"
  );
  ctx.effect(
    () => ctx.webServer.register({
      kind: "exact",
      path: DEBUG_LOG_URL,
      handler: createDebugHandler()
    }),
    "dsh-intelligent-ui: debug log endpoint"
  );
}
export {
  Config,
  DEBUG_LOG_URL,
  PROMPT_CONTROL_URL,
  PromptSettings,
  apply,
  createDebugHandler,
  createPromptControlHandler,
  inject,
  name
};
