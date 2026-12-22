/* SMART TOOLS X V3.4 — Text Analysis, Diff & Data Extraction Engine (EN/BN i18n) */
(function () {
  const safe = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isBn = () => document.body.classList.contains("bn");
  const tr = (en, bn) => isBn() ? bn : en;

  function wordFrequency(text) {
    const tokens = (text.toLowerCase().match(/[a-z0-9\u0980-\u09ff]+/g) || []);
    const map = new Map();
    for (const t of tokens) map.set(t, (map.get(t) || 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }

  function lineDiff(a, b) {
    const la = a.split(/\r?\n/), lb = b.split(/\r?\n/);
    const max = Math.max(la.length, lb.length);
    const out = [];
    for (let i = 0; i < max; i++) {
      if (la[i] === lb[i]) out.push(`  ${la[i] ?? ""}`);
      else {
        if (la[i] !== undefined) out.push(`- ${la[i]}`);
        if (lb[i] !== undefined) out.push(`+ ${lb[i]}`);
      }
    }
    return out.join("\n");
  }

  function extractKeys(obj, prefix = "", acc = new Set()) {
    if (Array.isArray(obj)) {
      obj.forEach(item => extractKeys(item, prefix, acc));
    } else if (obj && typeof obj === "object") {
      Object.keys(obj).forEach(k => {
        const path = prefix ? `${prefix}.${k}` : k;
        acc.add(path);
        extractKeys(obj[k], path, acc);
      });
    }
    return [...acc];
  }

  const extraTools = [
    { id: "wordfreq", name: "Word Frequency", bn: "শব্দের পুনরাবৃত্তি", desc: "Top words & density analyzer", bnDesc: "কোন শব্দ কতবার এসেছে", cat: "text", type: "wordfreq" },
    { id: "diffcheck", name: "Text Diff Checker", bn: "টেক্সট তুলনা (Diff)", desc: "Compare two texts line by line", bnDesc: "দুটি লেখার পার্থক্য দেখুন", cat: "text", type: "diffcheck" },
    { id: "jsonkeys", name: "JSON Key Extractor", bn: "JSON কী এক্সট্র্যাক্টর", desc: "List all nested JSON paths", bnDesc: "JSON-এর সব পাথ বের করুন", cat: "dev", type: "jsonkeys" },
    { id: "emailExtract", name: "Email & URL Extractor", bn: "ইমেইল ও লিংক বের করা", desc: "Extract emails & URLs from text", bnDesc: "লেখা থেকে ইমেইল ও URL", cat: "text", type: "emailextract" }
  ];

  if (Array.isArray(window.STXTools)) {
    const existing = new Set(window.STXTools.map(x => x.id));
    window.STXTools.push(...extraTools.filter(x => !existing.has(x.id)));
  }

  window.STXTextSuite = {
    render(tool) {
      const res = `<div class="result" id="result" aria-live="polite">${tr("Output will appear here.", "ফলাফল এখানে দেখাবে।")}</div>`;
      if (tool.type === "wordfreq") {
        return `<div class="field"><label>${tr("Text", "লেখা")}</label><textarea id="txt" rows="6"></textarea></div><button class="primary" id="runTxt">${tr("Analyze", "বিশ্লেষণ করুন")}</button>${res}`;
      }
      if (tool.type === "diffcheck") {
        return `<div class="field"><label>${tr("Original text", "আগের লেখা")}</label><textarea id="a" rows="4"></textarea></div><div class="field"><label>${tr("Modified text", "পরিবর্তিত লেখা")}</label><textarea id="b" rows="4"></textarea></div><button class="primary" id="runTxt">${tr("Compare", "তুলনা করুন")}</button>${res}`;
      }
      if (tool.type === "jsonkeys") {
        return `<div class="field"><label>JSON</label><textarea id="txt" rows="6"></textarea></div><button class="primary" id="runTxt">${tr("Extract Keys", "কী বের করুন")}</button>${res}`;
      }
      if (tool.type === "emailextract") {
        return `<div class="field"><label>${tr("Text", "লেখা")}</label><textarea id="txt" rows="6"></textarea></div><button class="primary" id="runTxt">${tr("Extract", "বের করুন")}</button>${res}`;
      }
      return res;
    },
    bind(tool, root) {
      const $ = id => root.querySelector("#" + id);
      const out = html => { const el = $("result"); if (el) el.innerHTML = html; };
      const btn = $("runTxt");
      if (!btn) return;
      btn.onclick = () => {
        try {
          if (tool.type === "wordfreq") {
            const freq = wordFrequency($("txt").value || "").slice(0, 20);
            out(freq.length ? freq.map(([w, c]) => `<b>${safe(w)}</b>: ${c}`).join("<br>") : tr("No words found.", "কোনো শব্দ পাওয়া যায়নি।"));
          } else if (tool.type === "diffcheck") {
            const diff = lineDiff($("a").value || "", $("b").value || "");
            out(`<pre style="margin:0;white-space:pre-wrap">${safe(diff)}</pre>`);
          } else if (tool.type === "jsonkeys") {
            const parsed = JSON.parse($("txt").value || "{}");
            const keys = extractKeys(parsed);
            out(`<strong>${keys.length} ${tr("key(s)", "টি কী")}</strong><br>${keys.map(k => `<code>${safe(k)}</code>`).join("<br>")}`);
          } else if (tool.type === "emailextract") {
            const txt = $("txt").value || "";
            const emails = [...new Set(txt.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])];
            const urls = [...new Set(txt.match(/https?:\/\/[^\s<>"']+/gi) || [])];
            out(`<strong>${tr("Emails", "ইমেইল")} (${emails.length})</strong><br>${emails.map(safe).join("<br>") || tr("None", "নেই")}<br><br><strong>${tr("URLs", "লিংক")} (${urls.length})</strong><br>${urls.map(safe).join("<br>") || tr("None", "নেই")}`);
          }
        } catch (err) {
          out(`<span style="color:#ff9caa">${safe(err.message)}</span>`);
        }
      };
    }
  };
})();
