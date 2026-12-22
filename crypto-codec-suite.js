/* SMART TOOLS X V3.4 — Encoding, Cipher & Security Utilities (EN/BN i18n) */
(function () {
  const safe = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isBn = () => document.body.classList.contains("bn");
  const tr = (en, bn) => isBn() ? bn : en;

  function caesar(str, shift) {
    const s = ((shift % 26) + 26) % 26;
    return str.replace(/[a-zA-Z]/g, ch => {
      const base = ch <= "Z" ? 65 : 97;
      return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
    });
  }

  function textToHex(str) {
    return [...new TextEncoder().encode(str)].map(b => b.toString(16).padStart(2, "0")).join(" ");
  }

  function hexToText(hex) {
    const clean = hex.replace(/[^0-9a-fA-F]/g, "");
    if (clean.length % 2 !== 0) throw new Error(tr("Invalid hex length.", "হেক্স মানের দৈর্ঘ্য সঠিক নয়।"));
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    return new TextDecoder().decode(bytes);
  }

  function passwordScore(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (pw.length >= 12) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    const labelsEn = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Excellent"];
    const labelsBn = ["খুব দুর্বল", "দুর্বল", "মোটামুটি", "ভালো", "শক্তিশালী", "অত্যন্ত শক্তিশালী"];
    return { score, label: (isBn() ? labelsBn : labelsEn)[score] || tr("Weak", "দুর্বল") };
  }

  const extraTools = [
    { id: "caesar", name: "Caesar Cipher", bn: "সিজার সাইফার", desc: "Shift letters forward or back", bnDesc: "অক্ষর শিফট এনকোড/ডিকোড", cat: "text", type: "caesar" },
    { id: "hexcodec", name: "Text ↔ Hex", bn: "টেক্সট ↔ হেক্স", desc: "UTF-8 bytes to hexadecimal", bnDesc: "টেক্সট থেকে হেক্স বাইট", cat: "dev", type: "hexcodec" },
    { id: "pwstrength", name: "Password Strength", bn: "পাসওয়ার্ড যাচাই", desc: "Check entropy & complexity", bnDesc: "পাসওয়ার্ড কতটা শক্তিশালী", cat: "text", type: "pwstrength" }
  ];

  if (Array.isArray(window.STXTools)) {
    const existing = new Set(window.STXTools.map(x => x.id));
    window.STXTools.push(...extraTools.filter(x => !existing.has(x.id)));
  }

  window.STXCryptoSuite = {
    render(tool) {
      const res = `<div class="result" id="result" aria-live="polite">${tr("Result will appear here.", "ফলাফল এখানে দেখাবে।")}</div>`;
      if (tool.type === "caesar") {
        return `<div class="field"><label>${tr("Text", "লেখা")}</label><textarea id="txt" rows="4"></textarea></div><div class="field"><label>${tr("Shift (-25 to 25)", "শিফট (-২৫ থেকে ২৫)")}</label><input id="shift" type="number" value="3"></div><button class="primary" id="runSec">${tr("Transform", "রূপান্তর করুন")}</button>${res}`;
      }
      if (tool.type === "hexcodec") {
        return `<div class="field"><label>${tr("Input", "ইনপুট")}</label><textarea id="txt" rows="4"></textarea></div><div class="button-row"><button class="primary" id="toHex">${tr("Text → Hex", "টেক্সট → হেক্স")}</button><button class="secondary" id="fromHex">${tr("Hex → Text", "হেক্স → টেক্সট")}</button></div>${res}`;
      }
      if (tool.type === "pwstrength") {
        return `<div class="field"><label>${tr("Password", "পাসওয়ার্ড")}</label><input id="pw" type="text" placeholder="${tr("Enter password to test", "যাচাই করতে পাসওয়ার্ড লিখুন")}"></div>${res}`;
      }
      return res;
    },
    bind(tool, root) {
      const $ = id => root.querySelector("#" + id);
      const out = html => { const el = $("result"); if (el) el.innerHTML = html; };
      if (tool.type === "caesar") {
        $("runSec").onclick = () => out(`<strong>${safe(caesar($("txt").value || "", Number($("shift").value || 0)))}</strong>`);
      } else if (tool.type === "hexcodec") {
        $("toHex").onclick = () => out(`<code>${safe(textToHex($("txt").value || ""))}</code>`);
        $("fromHex").onclick = () => {
          try { out(`<strong>${safe(hexToText($("txt").value || ""))}</strong>`); }
          catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "pwstrength") {
        const evalPw = () => {
          const r = passwordScore($("pw").value || "");
          out(`<strong>${r.label}</strong> (${r.score}/5)`);
        };
        $("pw").addEventListener("input", evalPw);
        evalPw();
      }
    }
  };
})();
