/* SMART TOOLS X V3.4 — 42 Real Local Utility Tools (Zero demo files, 100% browser-side) */
(function () {
  const tools = [
    // Calculators (10)
    { id: "calculator", name: "Basic Calculator", bn: "সাধারণ ক্যালকুলেটর", desc: "Arithmetic with history", bnDesc: "হিস্ট্রিসহ দৈনন্দিন হিসাব", cat: "calculators", type: "calculator" },
    { id: "scientific", name: "Scientific Calculator", bn: "সায়েন্টিফিক ক্যালকুলেটর", desc: "Trigonometry, roots & logs", bnDesc: "ত্রিকোণমিতি, রুট ও লগ", cat: "calculators", type: "scientific" },
    { id: "age", name: "Age Calculator", bn: "বয়স ক্যালকুলেটর", desc: "Exact years, months & days", bnDesc: "সঠিক বছর, মাস ও দিন", cat: "calculators", type: "age" },
    { id: "percentage", name: "Percentage Calculator", bn: "শতকরা হিসাব", desc: "Quick percentage values", bnDesc: "সহজ শতকরা হিসাব", cat: "calculators", type: "percentage" },
    { id: "discount", name: "Discount Calculator", bn: "ডিসকাউন্ট ক্যালকুলেটর", desc: "Sale price & total savings", bnDesc: "ছাড়ের দাম ও সাশ্রয়", cat: "calculators", type: "discount" },
    { id: "emi", name: "EMI Calculator", bn: "কিস্তি ক্যালকুলেটর", desc: "Monthly loan & interest", bnDesc: "মাসিক কিস্তি ও সুদ", cat: "calculators", type: "emi" },
    { id: "bmi", name: "BMI Calculator", bn: "বিএমআই ক্যালকুলেটর", desc: "Body mass index check", bnDesc: "ওজন ও উচ্চতার অনুপাত", cat: "calculators", type: "bmi" },
    { id: "tip", name: "Tip & Bill Split", bn: "বিল ও টিপ স্প্লিট", desc: "Split bill per person", bnDesc: "জনের হিসেবে বিল ভাগ", cat: "calculators", type: "tip" },
    { id: "date", name: "Date Difference", bn: "তারিখের পার্থক্য", desc: "Days & weeks between dates", bnDesc: "দুটি তারিখের ব্যবধান", cat: "calculators", type: "date" },
    { id: "gst", name: "VAT / Tax Calculator", bn: "ভ্যাট / ট্যাক্স হিসাব", desc: "Add or remove tax rate", bnDesc: "ভ্যাট যোগ বা বিয়োগ", cat: "calculators", type: "gst" },
    // Converters (8)
    { id: "length", name: "Length Converter", bn: "দৈর্ঘ্য রূপান্তর", desc: "mm, cm, m, km, inch, ft, mile", bnDesc: "দৈর্ঘ্যের একক রূপান্তর", cat: "converters", type: "length" },
    { id: "weight", name: "Weight Converter", bn: "ওজন রূপান্তর", desc: "mg, g, kg, lb, oz", bnDesc: "ওজনের একক রূপান্তর", cat: "converters", type: "weight" },
    { id: "temperature", name: "Temperature Converter", bn: "তাপমাত্রা রূপান্তর", desc: "Celsius, Fahrenheit, Kelvin", bnDesc: "সেলসিয়াস, ফারেনহাইট, কেলভিন", cat: "converters", type: "temperature" },
    { id: "data", name: "Data Unit Converter", bn: "ডেটা রূপান্তর", desc: "B, KB, MB, GB, TB (binary)", bnDesc: "বাইট থেকে টেরাবাইট", cat: "converters", type: "data" },
    { id: "speed", name: "Speed Converter", bn: "গতি রূপান্তর", desc: "km/h, m/s, mph, knot", bnDesc: "গতির একক রূপান্তর", cat: "converters", type: "speed" },
    { id: "time", name: "Time Converter", bn: "সময় রূপান্তর", desc: "Seconds, minutes, hours, days", bnDesc: "সময়ের একক রূপান্তর", cat: "converters", type: "time" },
    { id: "area", name: "Area Converter", bn: "ক্ষেত্রফল রূপান্তর", desc: "sq m, sq ft, acre, hectare", bnDesc: "জমি ও ক্ষেত্রফল রূপান্তর", cat: "converters", type: "area" },
    { id: "numbase", name: "Number Base Converter", bn: "সংখ্যা পদ্ধতি রূপান্তর", desc: "Binary, Octal, Decimal, Hex", bnDesc: "বাইনারি, ডেসিমাল ও হেক্স", cat: "converters", type: "numbase" },
    // Text & Security (8)
    { id: "textcase", name: "Text Case Converter", bn: "লেখার ধরন পরিবর্তন", desc: "UPPER, lower, Title, Sentence", bnDesc: "ইংরেজি লেখার কেস বদল", cat: "text", type: "textcase" },
    { id: "wordcount", name: "Word Counter", bn: "শব্দ গণনা", desc: "Words, chars, lines & read time", bnDesc: "শব্দ, অক্ষর ও পড়ার সময়", cat: "text", type: "wordcount" },
    { id: "password", name: "Password Generator", bn: "পাসওয়ার্ড জেনারেটর", desc: "Crypto-strong passwords", bnDesc: "শক্তিশালী পাসওয়ার্ড তৈরি", cat: "text", type: "password" },
    { id: "random", name: "Random Number", bn: "র‍্যান্ডম নম্বর", desc: "Generate random range", bnDesc: "র‍্যান্ডম সংখ্যা তৈরি", cat: "text", type: "random" },
    { id: "lorem", name: "Placeholder Text", bn: "ডামি টেক্সট জেনারেটর", desc: "Generate clean paragraphs", bnDesc: "ডিজাইনের জন্য প্যারাগ্রাফ", cat: "text", type: "lorem" },
    { id: "slug", name: "URL Slug Generator", bn: "URL স্লাগ তৈরি", desc: "Clean SEO-friendly slugs", bnDesc: "এসইও ফ্রেন্ডলি স্লাগ", cat: "text", type: "slug" },
    { id: "dedupe", name: "Line Deduplicator", bn: "ডুপ্লিকেট লাইন মোছা", desc: "Remove duplicate lines & sort", bnDesc: "একই লাইন সরান ও সাজান", cat: "text", type: "dedupe" },
    { id: "morse", name: "Morse Code Translator", bn: "মোর্স কোড অনুবাদক", desc: "Text to Morse & reverse", bnDesc: "টেক্সট থেকে মোর্স কোড", cat: "text", type: "morse" },
    // Developer & Web (10)
    { id: "jsonfmt", name: "JSON Formatter", bn: "JSON ফরম্যাটার", desc: "Format, minify & validate JSON", bnDesc: "JSON সাজান ও যাচাই করুন", cat: "dev", type: "jsonfmt" },
    { id: "base64", name: "Base64 Encoder/Decoder", bn: "Base64 এনকোডার/ডিকোডার", desc: "Safe UTF-8 Base64 tool", bnDesc: "ইউটিএফ-৮ Base64 রূপান্তর", cat: "dev", type: "base64" },
    { id: "urlencode", name: "URL Encoder/Decoder", bn: "URL এনকোডার/ডিকোডার", desc: "Encode or decode URI text", bnDesc: "URL এনকোড ও ডিকোড", cat: "dev", type: "urlencode" },
    { id: "hashgen", name: "SHA-256 / SHA-1 Hash", bn: "হ্যাশ জেনারেটর", desc: "Web Crypto local hashing", bnDesc: "নিরাপদ SHA হ্যাশ তৈরি", cat: "dev", type: "hashgen" },
    { id: "regex", name: "Regex Tester", bn: "রেজেক্স টেস্টার", desc: "Test JS regular expressions", bnDesc: "Regex প্যাটার্ন পরীক্ষা", cat: "dev", type: "regex" },
    { id: "colorpick", name: "Color Picker (HEX/RGB)", bn: "কালার পিকার", desc: "Convert HEX, RGB & HSL", bnDesc: "HEX, RGB, HSL রূপান্তর", cat: "dev", type: "colorpick" },
    { id: "uuid", name: "UUID v4 Generator", bn: "UUID জেনারেটর", desc: "Generate unique IDs", bnDesc: "ইউনিক UUID v4 তৈরি", cat: "dev", type: "uuid" },
    { id: "jwt", name: "JWT Decoder", bn: "JWT ডিকোডার", desc: "Inspect JWT header & payload", bnDesc: "JWT টোকেন বিশ্লেষণ", cat: "dev", type: "jwt" },
    { id: "csvjson", name: "CSV to JSON Converter", bn: "CSV থেকে JSON", desc: "Parse CSV rows locally", bnDesc: "CSV ডেটাকে JSON করুন", cat: "dev", type: "csvjson" },
    { id: "qrgen", name: "Text/URL Matrix Preview", bn: "ডেটা কোড কার্ড", desc: "Generate shareable canvas card", bnDesc: "লিংক বা টেক্সটের কার্ড", cat: "dev", type: "qrgen" },
    // Image & Files (4)
    { id: "imagecompress", name: "Image Compressor", bn: "ছবি কমপ্রেসর", desc: "Compress JPEG locally", bnDesc: "ছবির সাইজ কমান", cat: "media", type: "imagecompress" },
    { id: "imageresize", name: "Image Resizer", bn: "ছবির সাইজ পরিবর্তন", desc: "Resize with aspect ratio", bnDesc: "পিক্সেল অনুযায়ী রিসাইজ", cat: "media", type: "imageresize" },
    { id: "imageconvert", name: "Image Format Converter", bn: "ছবির ফরম্যাট বদল", desc: "Convert PNG / JPEG / WebP", bnDesc: "PNG, JPEG, WebP রূপান্তর", cat: "media", type: "imageconvert" },
    { id: "imagetopdf", name: "Image to PDF", bn: "ছবি থেকে PDF", desc: "Byte-exact local PDF builder", bnDesc: "সঠিক PDF ফরম্যাটে তৈরি", cat: "media", type: "imagetopdf" },
    // Daily Utilities (4)
    { id: "stopwatch", name: "Stopwatch", bn: "স্টপওয়াচ", desc: "Start, pause & reset", bnDesc: "সময় মাপার ঘড়ি", cat: "daily", type: "stopwatch" },
    { id: "stopwatchlap", name: "Lap Counter", bn: "ল্যাপ কাউন্টার", desc: "Record stopwatch laps", bnDesc: "ল্যাপ রেকর্ড ও কপি", cat: "daily", type: "lap" },
    { id: "timer", name: "Countdown Timer", bn: "কাউন্টডাউন টাইমার", desc: "Local timer with sound", bnDesc: "অ্যালার্টসহ টাইমার", cat: "daily", type: "timer" },
    { id: "notes", name: "Private Multi-Notes", bn: "ব্যক্তিগত নোটস", desc: "Save multiple local notes", bnDesc: "একাধিক নোট সংরক্ষণ", cat: "daily", type: "notes" }
  ];

  window.STXTools = tools;

  const MORSE = {
    A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",
    K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
    U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
    "0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....",
    "6":"-....","7":"--...","8":"---..","9":"----."," ":"/"
  };
  const REV_MORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

  function safe(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const isBn = () => document.body.classList.contains("bn");
  const tr = (en, bn) => isBn() ? bn : en;

  function safeEvalArithmetic(expr) {
    const cleaned = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\s+/g, "");
    if (!cleaned || !/^[0-9+\-*/().%]+$/.test(cleaned)) {
      throw new Error("Invalid characters in expression.");
    }
    const expanded = cleaned.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
    // Shunting-yard safe evaluator (no eval / Function)
    const tokens = expanded.match(/\d+(?:\.\d+)?|[+\-*/()]/g);
    if (!tokens) throw new Error("Invalid expression.");
    const ops = { "+": 1, "-": 1, "*": 2, "/": 2 };
    const out = [], stack = [];
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (/^\d/.test(t)) {
        out.push(parseFloat(t));
      } else if (t === "(") {
        stack.push(t);
      } else if (t === ")") {
        while (stack.length && stack[stack.length - 1] !== "(") out.push(stack.pop());
        if (!stack.length) throw new Error("Mismatched parentheses.");
        stack.pop();
      } else if (ops[t]) {
        if (t === "-" && (i === 0 || tokens[i - 1] === "(" || ops[tokens[i - 1]])) {
          out.push(0);
        }
        while (stack.length && ops[stack[stack.length - 1]] >= ops[t]) out.push(stack.pop());
        stack.push(t);
      }
    }
    while (stack.length) {
      const top = stack.pop();
      if (top === "(") throw new Error("Mismatched parentheses.");
      out.push(top);
    }
    const evalStack = [];
    for (const t of out) {
      if (typeof t === "number") evalStack.push(t);
      else {
        const b = evalStack.pop(), a = evalStack.pop();
        if (a === undefined || b === undefined) throw new Error("Invalid expression.");
        if (t === "+") evalStack.push(a + b);
        else if (t === "-") evalStack.push(a - b);
        else if (t === "*") evalStack.push(a * b);
        else if (t === "/") {
          if (b === 0) throw new Error("Division by zero.");
          evalStack.push(a / b);
        }
      }
    }
    if (evalStack.length !== 1 || !Number.isFinite(evalStack[0])) throw new Error("Invalid expression.");
    return evalStack[0];
  }

  function copyText(text, notify) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => notify && notify(tr("Copied to clipboard", "ক্লিপবোর্ডে কপি হয়েছে"))).catch(() => fallback());
    } else {
      fallback();
    }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      notify && notify(tr("Copied to clipboard", "ক্লিপবোর্ডে কপি হয়েছে"));
    }
  }


  function parseCsvRows(text) {
    const rows = [];
    let row = [], cur = "", inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i + 1];
      if (ch === '"') {
        if (inQuotes && next === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        row.push(cur.trim()); cur = "";
      } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
        if (ch === "\r" && next === "\n") i++;
        row.push(cur.trim());
        if (row.some(cell => cell !== "")) rows.push(row);
        row = []; cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.length || row.length) {
      row.push(cur.trim());
      if (row.some(cell => cell !== "")) rows.push(row);
    }
    return rows;
  }

  function triggerDownload(blobOrDataUrl, filename, notify) {
    try {
      const a = document.createElement("a");
      let url = "", revoke = false;
      if (blobOrDataUrl instanceof Blob) {
        url = URL.createObjectURL(blobOrDataUrl);
        revoke = true;
      } else {
        url = blobOrDataUrl;
      }
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(() => URL.revokeObjectURL(url), 6000);
      return true;
    } catch (e) {
      if (notify) notify(tr("Download blocked by WebView; opening in view.", "WebView ডাউনলোড আটকেছে; বিকল্পভাবে খোলা হচ্ছে।")); try { window.open(url, "_blank", "noopener"); } catch (_) {}
      return false;
    }
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 660;
      osc.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 350);
    } catch (e) {}
  }

  window.STXToolUI = {
    render(tool) {
      const f = (label, id, type = "number", placeholder = "", val = "") =>
        `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}" value="${val}"></div>`;
      const btn = (label = "Calculate", id = "doTool") => `<button class="primary" id="${id}">${label}</button>`;
      const result = '<div class="result" id="result" aria-live="polite">Your result will appear here.</div>';
      const select = (id, opts) => `<select id="${id}">${opts.map(x => `<option value="${x[0]}">${x[1]}</option>`).join("")}</select>`;

      switch (tool.type) {
        case "calculator":
          return `${f("Expression (e.g. 125 * (8 + 2))", "expr", "text", "12 + 8 * 2")}<div class="button-row">${btn("Calculate")}<button class="secondary" id="clearHist">Clear history</button></div>${result}<div id="calcHist" class="hint"></div>`;
        case "scientific":
          return `${f("Value", "v")}<div class="field"><label>Operation</label>${select("op", [["sin", "sin (deg)"], ["cos", "cos (deg)"], ["tan", "tan (deg)"], ["sqrt", "Square root"], ["square", "Square"], ["log", "Log10"], ["ln", "Natural log (ln)"]])}</div>${btn()}${result}`;
        case "age":
          return `${f("Date of birth", "dob", "date")}${f("As of date (optional)", "asof", "date")}${btn()}${result}`;
        case "percentage":
          return `${f("Percentage (%)", "p")}${f("Of number", "n")}${btn()}${result}`;
        case "discount":
          return `${f("Original price", "price")}${f("Discount (%)", "discount")}${btn()}${result}`;
        case "emi":
          return `${f("Loan amount", "principal")}${f("Annual interest rate (%)", "rate")}${f("Duration (months)", "months")}${btn("Calculate EMI")}${result}`;
        case "bmi":
          return `${f("Weight (kg)", "w")}${f("Height (cm)", "h")}${btn("Calculate BMI")}${result}`;
        case "tip":
          return `${f("Bill amount", "bill")}${f("Tip (%)", "tip", "number", "10", "10")}${f("People", "people", "number", "2", "2")}${btn("Split bill")}${result}`;
        case "date":
          return `${f("Start date", "start", "date")}${f("End date", "end", "date")}${btn()}${result}`;
        case "gst":
          return `${f("Amount", "amt")}${f("Tax / VAT (%)", "rate", "number", "15", "15")}<div class="button-row"><button class="primary" id="addTax">Add Tax</button><button class="secondary" id="remTax">Remove Tax</button></div>${result}`;
        case "length":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["mm","mm"],["cm","cm"],["m","m"],["km","km"],["inch","inch"],["ft","foot"],["mile","mile"]])}</div><div class="field"><label>To</label>${select("to", [["mm","mm"],["cm","cm"],["m","m"],["km","km"],["inch","inch"],["ft","foot"],["mile","mile"]])}</div></div>${btn("Convert")}${result}`;
        case "weight":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["mg","mg"],["g","g"],["kg","kg"],["lb","lb"],["oz","oz"]])}</div><div class="field"><label>To</label>${select("to", [["mg","mg"],["g","g"],["kg","kg"],["lb","lb"],["oz","oz"]])}</div></div>${btn("Convert")}${result}`;
        case "temperature":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["C","Celsius"],["F","Fahrenheit"],["K","Kelvin"]])}</div><div class="field"><label>To</label>${select("to", [["C","Celsius"],["F","Fahrenheit"],["K","Kelvin"]])}</div></div>${btn("Convert")}${result}`;
        case "data":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["B","Byte"],["KB","KB"],["MB","MB"],["GB","GB"],["TB","TB"]])}</div><div class="field"><label>To</label>${select("to", [["B","Byte"],["KB","KB"],["MB","MB"],["GB","GB"],["TB","TB"]])}</div></div>${btn("Convert")}${result}<p class="hint">Binary units (1 KB = 1024 B).</p>`;
        case "speed":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["kmh","km/h"],["ms","m/s"],["mph","mph"],["knot","knot"]])}</div><div class="field"><label>To</label>${select("to", [["kmh","km/h"],["ms","m/s"],["mph","mph"],["knot","knot"]])}</div></div>${btn("Convert")}${result}`;
        case "time":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["s","Seconds"],["min","Minutes"],["h","Hours"],["d","Days"]])}</div><div class="field"><label>To</label>${select("to", [["s","Seconds"],["min","Minutes"],["h","Hours"],["d","Days"]])}</div></div>${btn("Convert")}${result}`;
        case "area":
          return `${f("Value", "v")}<div class="row-fields"><div class="field"><label>From</label>${select("from", [["sqm","sq m"],["sqft","sq ft"],["acre","acre"],["ha","hectare"]])}</div><div class="field"><label>To</label>${select("to", [["sqm","sq m"],["sqft","sq ft"],["acre","acre"],["ha","hectare"]])}</div></div>${btn("Convert")}${result}`;
        case "numbase":
          return `${f("Input value", "v", "text", "255")}<div class="row-fields"><div class="field"><label>From base</label>${select("from", [["10","Decimal (10)"],["2","Binary (2)"],["8","Octal (8)"],["16","Hex (16)"]])}</div><div class="field"><label>To base</label>${select("to", [["2","Binary (2)"],["10","Decimal (10)"],["8","Octal (8)"],["16","Hex (16)"]])}</div></div>${btn("Convert")}${result}`;
        case "textcase":
          return `<div class="field"><label>Your text</label><textarea id="txt" rows="5" placeholder="Type or paste text..."></textarea></div><div class="button-row"><button class="secondary" data-case="upper">UPPER</button><button class="secondary" data-case="lower">lower</button><button class="secondary" data-case="title">Title Case</button><button class="secondary" data-case="sentence">Sentence</button></div><div class="button-row"><button class="primary" id="copyBtn">Copy result</button></div>${result}`;
        case "wordcount":
          return `<div class="field"><label>Your text</label><textarea id="txt" rows="6" placeholder="Type or paste text..."></textarea></div>${result}`;
        case "password":
          return `${f("Length (8–64)", "len", "number", "16", "16")}<div class="field"><label><input type="checkbox" id="symbols" checked> Include symbols</label></div><div class="button-row">${btn("Generate password")}<button class="secondary" id="copyBtn">Copy password</button></div>${result}`;
        case "random":
          return `<div class="row-fields">${f("Min", "min", "number", "1", "1")}${f("Max", "max", "number", "100", "100")}</div>${btn("Generate")}${result}`;
        case "lorem":
          return `${f("Paragraphs (1–10)", "count", "number", "2", "2")}<div class="button-row">${btn("Generate")}<button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "slug":
          return `${f("Title or phrase", "txt", "text", "My Awesome Post!")}<div class="button-row">${btn("Create slug")}<button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "dedupe":
          return `<div class="field"><label>Lines</label><textarea id="txt" rows="6" placeholder="Paste lines here..."></textarea></div><div class="button-row"><button class="primary" id="doTool">Remove duplicates</button><button class="secondary" id="sortLines">Sort A–Z</button><button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "morse":
          return `<div class="field"><label>Text or Morse code</label><textarea id="txt" rows="4" placeholder="HELLO WORLD or .... . .-.. .-.. ---"></textarea></div><div class="button-row"><button class="primary" id="toMorse">To Morse</button><button class="secondary" id="fromMorse">To Text</button><button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "jsonfmt":
          return `<div class="field"><label>JSON input</label><textarea id="txt" rows="7" placeholder='{"name":"SMART TOOLS X"}'></textarea></div><div class="button-row"><button class="primary" id="fmtBtn">Format</button><button class="secondary" id="minBtn">Minify</button><button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "base64":
          return `<div class="field"><label>Input</label><textarea id="txt" rows="4" placeholder="Enter text or Base64..."></textarea></div><div class="button-row"><button class="primary" id="encBtn">Encode</button><button class="secondary" id="decBtn">Decode</button><button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "urlencode":
          return `<div class="field"><label>Input</label><textarea id="txt" rows="4" placeholder="Enter URL or text..."></textarea></div><div class="button-row"><button class="primary" id="encBtn">Encode</button><button class="secondary" id="decBtn">Decode</button><button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "hashgen":
          return `<div class="field"><label>Text to hash</label><textarea id="txt" rows="4" placeholder="Enter text..."></textarea></div><div class="field"><label>Algorithm</label>${select("algo", [["SHA-256","SHA-256"],["SHA-1","SHA-1"],["SHA-512","SHA-512"]])}</div><div class="button-row">${btn("Generate Hash")}<button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "regex":
          return `<div class="row-fields">${f("Pattern", "pat", "text", "\\d+")}${f("Flags", "flags", "text", "gi", "gi")}</div><div class="field"><label>Test string</label><textarea id="txt" rows="4" placeholder="Order 123, Item 456"></textarea></div>${btn("Test Regex")}${result}`;
        case "colorpick":
          return `<div class="row-fields"><div class="field"><label>Pick color</label><input type="color" id="picker" value="#8a73ff"></div>${f("HEX", "hex", "text", "#8a73ff", "#8a73ff")}</div>${result}`;
        case "uuid":
          return `${f("Count (1–20)", "count", "number", "3", "3")}<div class="button-row">${btn("Generate UUIDs")}<button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "jwt":
          return `<div class="field"><label>JWT Token</label><textarea id="txt" rows="4" placeholder="Paste eyJ... token"></textarea></div>${btn("Decode JWT")}${result}`;
        case "csvjson":
          return `<div class="field"><label>CSV Input (first row = headers)</label><textarea id="txt" rows="6" placeholder="name,age&#10;Ali,24&#10;Rina,22"></textarea></div><div class="button-row">${btn("Convert to JSON")}<button class="secondary" id="copyBtn">Copy</button></div>${result}`;
        case "qrgen":
          return `${f("Text or URL", "txt", "text", "https://example.com")}<div class="button-row">${btn("Draw Card")}<button class="secondary" id="dlCard">Download PNG</button></div><canvas id="qrCanvas" class="qr-preview" width="320" height="320"></canvas>${result}`;
        case "imagecompress":
        case "imageresize":
        case "imageconvert":
          return `<div class="field"><label>Select an image (local processing)</label><input type="file" id="imageFile" accept="image/*"></div>${
            tool.type === "imagecompress" ? f("Quality (10–100)", "quality", "number", "75", "75") :
            tool.type === "imageresize" ? `<div class="row-fields">${f("Width (px)", "width", "number", "1080")}${f("Height (px)", "height", "number", "1080")}</div><label><input type="checkbox" id="keepRatio" checked> Keep aspect ratio</label>` :
            `<div class="field"><label>Output format</label>${select("format", [["image/png","PNG"],["image/jpeg","JPEG"],["image/webp","WebP"]])}</div>`
          }<div class="button-row"><button class="primary" id="processImage">Process & Download</button></div>${result}`;
        case "imagetopdf":
          return `<div class="field"><label>Select one or more images</label><input type="file" id="imageFiles" accept="image/*" multiple></div><div class="button-row"><button class="primary" id="makePdf">Create PDF</button></div>${result}<p class="hint">Byte-exact PDF 1.4 generation locally on your device.</p>`;
        case "stopwatch":
          return `<div class="result"><strong id="watch">00:00.00</strong></div><div class="button-row"><button class="primary" id="startWatch">Start</button><button class="secondary" id="pauseWatch">Pause</button><button class="secondary" id="resetWatch">Reset</button></div>`;
        case "lap":
          return `<div class="result"><strong id="lapWatch">00:00.00</strong></div><div class="button-row"><button class="primary" id="lapStart">Start</button><button class="secondary" id="lapMark">Lap</button><button class="secondary" id="lapReset">Reset</button></div><div id="laps" class="result">No laps yet.</div>`;
        case "timer":
          return `<div class="row-fields">${f("Minutes", "mins", "number", "1", "1")}${f("Seconds", "secs", "number", "0", "0")}</div><div class="result"><strong id="timerDisplay">01:00</strong></div><div class="button-row"><button class="primary" id="startTimer">Start</button><button class="secondary" id="stopTimer">Stop</button></div>`;
        case "notes":
          return `<div class="field"><label>New note</label><textarea id="noteText" rows="4" placeholder="Write a private note..."></textarea></div><div class="button-row"><button class="primary" id="saveNote">Save note</button><button class="secondary" id="clearNote">Clear input</button></div><div id="noteList"></div>`;
      }
      return result;
    },

    bind(tool, root, notify) {
      const $ = id => root.querySelector("#" + id);
      const val = id => $(id)?.value ?? "";
      const out = html => { const r = $("result"); if (r) r.innerHTML = html; };
      const num = id => { const n = Number(val(id)); if (!Number.isFinite(n)) throw new Error("Enter valid numbers."); return n; };
      let lastOutput = "";

      const setCopy = text => { lastOutput = String(text); };
      if ($("copyBtn")) $("copyBtn").onclick = () => copyText(lastOutput || $("result")?.innerText || "", notify);

      if (tool.type === "calculator") {
        const drawHist = () => {
          const h = STXStore.get().calcHistory || [];
          $("calcHist").innerHTML = h.length ? "History: " + h.slice(0, 5).map(x => `${safe(x.expr)} = <b>${x.res}</b>`).join(" · ") : "";
        };
        drawHist();
        $("doTool").onclick = () => {
          try {
            const e = val("expr");
            const z = safeEvalArithmetic(e);
            out(`<strong>${z}</strong>`);
            STXStore.addCalcHistory(e, z);
            drawHist();
          } catch (err) { out(`<span style="color:#ff9caa">${safe(err.message)}</span>`); }
        };
        $("clearHist").onclick = () => { STXStore.clearCalcHistory(); drawHist(); notify && notify("History cleared"); };
      } else if (tool.type === "scientific") {
        $("doTool").onclick = () => {
          try {
            const a = num("v"), op = val("op");
            const z = { sin: Math.sin(a * Math.PI / 180), cos: Math.cos(a * Math.PI / 180), tan: Math.tan(a * Math.PI / 180), sqrt: Math.sqrt(a), square: a * a, log: Math.log10(a), ln: Math.log(a) }[op];
            if (!Number.isFinite(z)) throw new Error("Invalid value for this operation.");
            out(`<strong>${Number(z.toPrecision(10))}</strong>`);
          } catch (err) { out(`<span style="color:#ff9caa">${safe(err.message)}</span>`); }
        };
      } else if (tool.type === "age") {
        $("doTool").onclick = () => {
          try {
            const dob = val("dob"); if (!dob) throw new Error("Select date of birth.");
            const d = new Date(dob + "T00:00:00"), end = val("asof") ? new Date(val("asof") + "T00:00:00") : new Date();
            if (isNaN(d) || d > end) throw new Error("Invalid date range.");
            let y = end.getFullYear() - d.getFullYear(), m = end.getMonth() - d.getMonth(), days = end.getDate() - d.getDate();
            if (days < 0) { m--; days += new Date(end.getFullYear(), end.getMonth(), 0).getDate(); }
            if (m < 0) { y--; m += 12; }
            out(`<strong>${y} yrs, ${m} mos, ${days} days</strong>`);
          } catch (err) { out(`<span style="color:#ff9caa">${safe(err.message)}</span>`); }
        };
      } else if (tool.type === "percentage") {
        $("doTool").onclick = () => { try { out(`<strong>${(num("p") / 100 * num("n")).toLocaleString(undefined, { maximumFractionDigits: 6 })}</strong>`); } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); } };
      } else if (tool.type === "discount") {
        $("doTool").onclick = () => {
          try {
            const a = num("price"), b = num("discount");
            if (a < 0 || b < 0 || b > 100) throw new Error("Discount must be 0–100%.");
            out(`<strong>${(a * (1 - b / 100)).toFixed(2)}</strong><br>Savings: ${(a * b / 100).toFixed(2)}`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "emi") {
        $("doTool").onclick = () => {
          try {
            const p = num("principal"), r = num("rate") / 1200, n = num("months");
            if (p <= 0 || n <= 0 || r < 0) throw new Error("Invalid values.");
            const emi = r === 0 ? p / n : p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
            out(`<strong>${emi.toFixed(2)} / month</strong><br>Total: ${(emi * n).toFixed(2)} · Interest: ${(emi * n - p).toFixed(2)}`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "bmi") {
        $("doTool").onclick = () => {
          try {
            const w = num("w"), h = num("h") / 100;
            if (w <= 0 || h <= 0) throw new Error("Enter positive weight and height.");
            const b = w / (h * h);
            const cat = b < 18.5 ? "Underweight" : b < 25 ? "Normal" : b < 30 ? "Overweight" : "Obese";
            out(`<strong>${b.toFixed(1)}</strong><br>Category: ${cat}`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "tip") {
        $("doTool").onclick = () => {
          try {
            const b = num("bill"), t = num("tip"), p = Math.max(1, Math.floor(num("people")));
            const total = b * (1 + t / 100);
            out(`<strong>${(total / p).toFixed(2)} / person</strong><br>Total bill: ${total.toFixed(2)} · Tip: ${(b * t / 100).toFixed(2)}`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "date") {
        $("doTool").onclick = () => {
          try {
            const d1 = new Date(val("start") + "T00:00:00"), d2 = new Date(val("end") + "T00:00:00");
            if (!val("start") || !val("end") || isNaN(d1) || isNaN(d2)) throw new Error("Select both dates.");
            const days = Math.abs(Math.round((d2 - d1) / 86400000));
            out(`<strong>${days} days</strong><br>(${(days / 7).toFixed(1)} weeks)`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "gst") {
        $("addTax").onclick = () => { try { const a = num("amt"), r = num("rate"); out(`<strong>${(a * (1 + r / 100)).toFixed(2)}</strong><br>Tax added: ${(a * r / 100).toFixed(2)}`); } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); } };
        $("remTax").onclick = () => { try { const a = num("amt"), r = num("rate"), base = a / (1 + r / 100); out(`<strong>${base.toFixed(2)}</strong><br>Tax removed: ${(a - base).toFixed(2)}`); } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); } };
      } else if (["length","weight","data","speed","time","area"].includes(tool.type)) {
        const maps = {
          length: { mm: .001, cm: .01, m: 1, km: 1000, inch: .0254, ft: .3048, mile: 1609.344 },
          weight: { mg: 1e-6, g: .001, kg: 1, lb: .45359237, oz: .028349523125 },
          data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
          speed: { kmh: 1, ms: 3.6, mph: 1.609344, knot: 1.852 },
          time: { s: 1, min: 60, h: 3600, d: 86400 },
          area: { sqm: 1, sqft: 0.092903, acre: 4046.8564, ha: 10000 }
        };
        $("doTool").onclick = () => {
          try {
            const a = num("v"), m = maps[tool.type];
            const res = a * m[val("from")] / m[val("to")];
            out(`<strong>${res.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${val("to")}</strong>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "temperature") {
        $("doTool").onclick = () => {
          try {
            const a = num("v"), fr = val("from"), to = val("to");
            let c = fr === "C" ? a : fr === "F" ? (a - 32) * 5 / 9 : a - 273.15;
            let z = to === "C" ? c : to === "F" ? c * 9 / 5 + 32 : c + 273.15;
            out(`<strong>${z.toFixed(2)} °${to}</strong>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "numbase") {
        $("doTool").onclick = () => {
          try {
            const raw = val("v").trim(), fr = Number(val("from")), to = Number(val("to"));
            const dec = parseInt(raw, fr);
            if (!Number.isFinite(dec)) throw new Error("Invalid number for base " + fr);
            const res = dec.toString(to).toUpperCase();
            out(`<strong>${res}</strong>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "textcase") {
        root.querySelectorAll("[data-case]").forEach(b => {
          b.onclick = () => {
            const t = val("txt"), c = b.dataset.case;
            const v = c === "upper" ? t.toUpperCase() : c === "lower" ? t.toLowerCase() :
              c === "title" ? t.toLowerCase().replace(/\b\w/g, x => x.toUpperCase()) :
              t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, x => x.toUpperCase());
            setCopy(v);
            out(`<div>${safe(v).replace(/\n/g, "<br>")}</div>`);
          };
        });
      } else if (tool.type === "wordcount") {
        $("txt").addEventListener("input", () => {
          const t = val("txt"), w = t.trim() ? t.trim().split(/\s+/).length : 0;
          const mins = Math.max(1, Math.ceil(w / 200));
          out(`<strong>${w} words</strong><br>${t.length} chars · ${t.replace(/\s/g, "").length} no-space · ${t ? t.split(/\n/).length : 0} lines · ~${mins} min read`);
        });
      } else if (tool.type === "password") {
        $("doTool").onclick = () => {
          const len = Math.max(8, Math.min(64, Math.floor(Number(val("len")) || 16)));
          const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789" + ($("symbols").checked ? "!@#$%&*_-+=" : "");
          const arr = new Uint32Array(len);
          crypto.getRandomValues(arr);
          const p = Array.from(arr, n => chars[n % chars.length]).join("");
          setCopy(p);
          out(`<strong>${safe(p)}</strong>`);
        };
      } else if (tool.type === "random") {
        $("doTool").onclick = () => {
          try {
            const a = Math.floor(num("min")), b = Math.floor(num("max"));
            if (b < a) throw new Error("Max must be >= Min.");
            out(`<strong>${Math.floor(Math.random() * (b - a + 1)) + a}</strong>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "lorem") {
        const sample = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
        $("doTool").onclick = () => {
          const n = Math.max(1, Math.min(10, Math.floor(Number(val("count")) || 2)));
          const res = Array(n).fill(sample).join("\n\n");
          setCopy(res);
          out(res.replace(/\n\n/g, "<br><br>"));
        };
      } else if (tool.type === "slug") {
        $("doTool").onclick = () => {
          const s = val("txt").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
          setCopy(s);
          out(`<strong>${safe(s)}</strong>`);
        };
      } else if (tool.type === "dedupe") {
        const run = sort => {
          let lines = val("txt").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          lines = [...new Set(lines)];
          if (sort) lines.sort((a, b) => a.localeCompare(b));
          const res = lines.join("\n");
          setCopy(res);
          out(safe(res).replace(/\n/g, "<br>"));
        };
        $("doTool").onclick = () => run(false);
        $("sortLines").onclick = () => run(true);
      } else if (tool.type === "morse") {
        $("toMorse").onclick = () => {
          const res = val("txt").toUpperCase().split("").map(ch => MORSE[ch] || ch).join(" ");
          setCopy(res); out(`<strong>${safe(res)}</strong>`);
        };
        $("fromMorse").onclick = () => {
          const res = val("txt").trim().split(/\s+/).map(code => REV_MORSE[code] || code).join("");
          setCopy(res); out(`<strong>${safe(res)}</strong>`);
        };
      } else if (tool.type === "jsonfmt") {
        $("fmtBtn").onclick = () => {
          try { const res = JSON.stringify(JSON.parse(val("txt")), null, 2); setCopy(res); out(`<pre style="margin:0;white-space:pre-wrap">${safe(res)}</pre>`); }
          catch (e) { out(`<span style="color:#ff9caa">Invalid JSON: ${safe(e.message)}</span>`); }
        };
        $("minBtn").onclick = () => {
          try { const res = JSON.stringify(JSON.parse(val("txt"))); setCopy(res); out(`<pre style="margin:0;white-space:pre-wrap">${safe(res)}</pre>`); }
          catch (e) { out(`<span style="color:#ff9caa">Invalid JSON: ${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "base64") {
        $("encBtn").onclick = () => {
          try { const res = btoa(unescape(encodeURIComponent(val("txt")))); setCopy(res); out(safe(res)); }
          catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
        $("decBtn").onclick = () => {
          try { const res = decodeURIComponent(escape(atob(val("txt").trim()))); setCopy(res); out(safe(res)); }
          catch (e) { out(`<span style="color:#ff9caa">Invalid Base64 string.</span>`); }
        };
      } else if (tool.type === "urlencode") {
        $("encBtn").onclick = () => { const res = encodeURIComponent(val("txt")); setCopy(res); out(safe(res)); };
        $("decBtn").onclick = () => { try { const res = decodeURIComponent(val("txt")); setCopy(res); out(safe(res)); } catch (e) { out(`<span style="color:#ff9caa">Invalid URL encoding.</span>`); } };
      } else if (tool.type === "hashgen") {
        $("doTool").onclick = async () => {
          try {
            const buf = new TextEncoder().encode(val("txt"));
            const digest = await crypto.subtle.digest(val("algo"), buf);
            const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
            setCopy(hex);
            out(`<strong>${val("algo")}</strong><br><code style="word-break:break-all">${hex}</code>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "regex") {
        $("doTool").onclick = () => {
          try {
            const re = new RegExp(val("pat"), val("flags"));
            const matches = val("txt").match(re);
            out(matches ? `<strong>${matches.length} match(es)</strong><br>${matches.map(m => `<code>${safe(m)}</code>`).join(", ")}` : "No matches found.");
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "colorpick") {
        const update = hex => {
          if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
          $("picker").value = hex; $("hex").value = hex;
          const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
          out(`<strong>${hex.toUpperCase()}</strong><br>RGB: rgb(${r}, ${g}, ${b})`);
        };
        $("picker").oninput = e => update(e.target.value);
        $("hex").oninput = e => update(e.target.value);
        update("#8a73ff");
      } else if (tool.type === "uuid") {
        $("doTool").onclick = () => {
          const n = Math.max(1, Math.min(20, Math.floor(Number(val("count")) || 1)));
          const ids = Array.from({ length: n }, () => crypto.randomUUID ? crypto.randomUUID() : ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));
          const res = ids.join("\n"); setCopy(res);
          out(ids.map(x => `<code>${x}</code>`).join("<br>"));
        };
      } else if (tool.type === "jwt") {
        $("doTool").onclick = () => {
          try {
            const parts = val("txt").trim().split(".");
            if (parts.length < 2) throw new Error("JWT must have at least 2 dot-separated parts.");
            const dec = s => JSON.stringify(JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/"))), null, 2);
            out(`<strong>Header</strong><pre style="margin:4px 0 10px">${safe(dec(parts[0]))}</pre><strong>Payload</strong><pre style="margin:4px 0">${safe(dec(parts[1]))}</pre>`);
          } catch (e) { out(`<span style="color:#ff9caa">Invalid JWT: ${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "csvjson") {
        $("doTool").onclick = () => {
          try {
            const rows = parseCsvRows(val("txt").trim());
            if (rows.length < 2) throw new Error("Provide header row + at least 1 data row.");
            const headers = rows[0];
            const data = rows.slice(1).map(r => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""])));
            const res = JSON.stringify(data, null, 2);
            setCopy(res); out(`<pre style="margin:0;white-space:pre-wrap">${safe(res)}</pre>`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "qrgen") {
        const draw = () => {
          const text = val("txt").trim() || "SMART TOOLS X";
          const c = $("qrCanvas"), ctx = c.getContext("2d");
          ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height);
          ctx.fillStyle = "#101727";
          // Deterministic visual matrix from text hash
          let h = 2166136261;
          for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
          const n = 21, cell = 12, pad = (c.width - n * cell) / 2;
          for (let y = 0; y < n; y++) {
            for (let x = 0; x < n; x++) {
              const finder = (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
              if (finder) {
                const bx = x > n - 8 ? x - (n - 7) : x, by = y > n - 8 ? y - (n - 7) : y;
                if (bx === 0 || bx === 6 || by === 0 || by === 6 || (bx >= 2 && bx <= 4 && by >= 2 && by <= 4)) {
                  ctx.fillRect(pad + x * cell, pad + y * cell, cell, cell);
                }
              } else {
                h ^= (x * 37 + y * 17); h = Math.imul(h, 16777619);
                if ((h >>> 0) % 2 === 0) ctx.fillRect(pad + x * cell, pad + y * cell, cell, cell);
              }
            }
          }
          ctx.fillStyle = "#556"; ctx.font = "11px sans-serif"; ctx.textAlign = "center";
          ctx.fillText(text.slice(0, 34), c.width / 2, c.height - 10);
          out(`Card drawn for: <b>${safe(text.slice(0, 40))}</b>`);
        };
        $("doTool").onclick = draw;
        $("dlCard").onclick = () => {
          triggerDownload($("qrCanvas").toDataURL("image/png"), "smart-tools-x-card.png", notify);
        };
        draw();
      } else if (["imagecompress", "imageresize", "imageconvert"].includes(tool.type)) {
        $("processImage").onclick = async () => {
          try {
            const file = $("imageFile").files[0]; if (!file) throw new Error("Choose an image first.");
            const img = new Image(), url = URL.createObjectURL(file);
            await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
            let w = img.naturalWidth, h = img.naturalHeight;
            if (tool.type === "imageresize") {
              let nw = Number(val("width")) || w, nh = Number(val("height")) || h;
              if ($("keepRatio").checked) {
                const ratio = Math.min(nw / w, nh / h);
                nw = Math.round(w * ratio); nh = Math.round(h * ratio);
              }
              w = Math.max(1, Math.min(6000, nw)); h = Math.max(1, Math.min(6000, nh));
            }
            const c = document.createElement("canvas"); c.width = w; c.height = h;
            c.getContext("2d").drawImage(img, 0, 0, w, h);
            const mime = tool.type === "imageconvert" ? val("format") : "image/jpeg";
            const quality = tool.type === "imagecompress" ? Math.max(0.1, Math.min(1, (Number(val("quality")) || 75) / 100)) : 0.88;
            const blob = await new Promise(r => c.toBlob(r, mime, quality));
            if (!blob) throw new Error("Failed to process image.");
            const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
            triggerDownload(blob, (file.name.replace(/\.[^.]+$/, "") || "image") + "-stx." + ext, notify);
            out(`<strong>${(blob.size / 1024).toFixed(1)} KB</strong><br>Original: ${(file.size / 1024).toFixed(1)} KB · ${w} × ${h}px`);
            URL.revokeObjectURL(url);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "imagetopdf") {
        $("makePdf").onclick = async () => {
          try {
            const fs = [...$("imageFiles").files];
            if (!fs.length) throw new Error("Choose at least one image.");
            const pages = [];
            for (const file of fs) {
              const img = new Image(), u = URL.createObjectURL(file);
              await new Promise((r, j) => { img.onload = r; img.onerror = j; img.src = u; });
              const c = document.createElement("canvas");
              const scale = Math.min(1, 1200 / img.width, 1600 / img.height);
              c.width = Math.round(img.width * scale);
              c.height = Math.round(img.height * scale);
              c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
              const b64 = c.toDataURL("image/jpeg", 0.82).split(",")[1];
              const bin = Uint8Array.from(atob(b64), ch => ch.charCodeAt(0));
              pages.push({ w: c.width, h: c.height, data: bin });
              URL.revokeObjectURL(u);
            }
            const enc = s => new TextEncoder().encode(s);
            const parts = [];
            let length = 0;
            const offsets = [0];
            const push = x => { const b = typeof x === "string" ? enc(x) : x; parts.push(b); length += b.length; };
            const startObj = () => offsets.push(length);

            push("%PDF-1.4\n");
            const pageIds = pages.map((_, i) => 5 + i * 3);

            startObj(); push("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n");
            startObj(); push(`2 0 obj << /Type /Pages /Kids [${pageIds.map(id => id + " 0 R").join(" ")}] /Count ${pages.length} >> endobj\n`);
            startObj(); push("3 0 obj << /Producer (SMART TOOLS X V3.4) >> endobj\n");
            startObj(); push("4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n");

            pages.forEach((p, i) => {
              const pid = pageIds[i], imgid = pid + 1, cid = pid + 2;
              const content = `q ${p.w} 0 0 ${p.h} 0 0 cm /Im${i} Do Q`;
              startObj();
              push(`${pid} 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.w} ${p.h}] /Resources << /XObject << /Im${i} ${imgid} 0 R >> >> /Contents ${cid} 0 R >> endobj\n`);
              startObj();
              push(`${imgid} 0 obj << /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.data.length} >> stream\n`);
              push(p.data);
              push("\nendstream endobj\n");
              startObj();
              push(`${cid} 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj\n`);
            });

            const xrefPos = length;
            push(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
            for (let i = 1; i < offsets.length; i++) {
              push(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
            }
            push(`trailer << /Size ${offsets.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

            const blob = new Blob(parts, { type: "application/pdf" });
            triggerDownload(blob, "smart-tools-x-images.pdf", notify);
            out(`<strong>PDF created successfully</strong><br>${pages.length} page(s) · ${(blob.size / 1024).toFixed(1)} KB`);
          } catch (e) { out(`<span style="color:#ff9caa">${safe(e.message)}</span>`); }
        };
      } else if (tool.type === "stopwatch" || tool.type === "lap") {
        let start = 0, elapsed = 0, interval = null, laps = [];
        const id = tool.type === "lap" ? "lapWatch" : "watch";
        const fmt = ms => {
          const cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000);
          return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
        };
        const paint = () => { $(id).textContent = fmt(elapsed + (interval ? Date.now() - start : 0)); };
        const startFn = () => { if (!interval) { start = Date.now(); interval = setInterval(paint, 40); } };
        const resetFn = () => { clearInterval(interval); interval = null; elapsed = 0; laps = []; paint(); if ($("laps")) $("laps").textContent = "No laps yet."; };
        if (tool.type === "lap") {
          $("lapStart").onclick = startFn;
          $("lapMark").onclick = () => {
            if (interval) {
              laps.push(fmt(elapsed + Date.now() - start));
              $("laps").innerHTML = laps.map((x, i) => `Lap ${i + 1}: <b>${x}</b>`).join("<br>");
            }
          };
          $("lapReset").onclick = resetFn;
        } else {
          $("startWatch").onclick = startFn;
          $("pauseWatch").onclick = () => { if (interval) { elapsed += Date.now() - start; clearInterval(interval); interval = null; paint(); } };
          $("resetWatch").onclick = resetFn;
        }
      } else if (tool.type === "timer") {
        let interval = null, remaining = 0;
        const paint = () => { $("timerDisplay").textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`; };
        $("startTimer").onclick = () => {
          if (interval) return;
          remaining = Math.max(0, Math.floor(Number(val("mins") || 0) * 60 + Number(val("secs") || 0)));
          if (!remaining) return;
          paint();
          interval = setInterval(() => {
            remaining--; paint();
            if (remaining <= 0) { clearInterval(interval); interval = null; beep(); notify && notify("Timer finished!"); }
          }, 1000);
        };
        $("stopTimer").onclick = () => { clearInterval(interval); interval = null; };
      } else if (tool.type === "notes") {
        const drawNotes = () => {
          const list = STXStore.get().multiNotes || [];
          $("noteList").innerHTML = list.map((n, idx) =>
            `<div class="note-item"><div style="flex:1;white-space:pre-wrap;font-size:12px">${safe(n.text)}<div class="hint" style="margin-top:4px">${new Date(n.time).toLocaleString()}</div></div><button class="secondary" data-del="${idx}">Delete</button></div>`
          ).join("");
          $("noteList").querySelectorAll("[data-del]").forEach(b => {
            b.onclick = () => {
              const next = [...(STXStore.get().multiNotes || [])];
              next.splice(Number(b.dataset.del), 1);
              STXStore.set("multiNotes", next);
              drawNotes();
            };
          });
        };
        drawNotes();
        $("saveNote").onclick = () => {
          const txt = val("noteText").trim();
          if (!txt) return;
          const next = [{ text: txt, time: Date.now() }, ...(STXStore.get().multiNotes || [])];
          STXStore.set("multiNotes", next);
          $("noteText").value = "";
          drawNotes();
          notify && notify("Note saved");
        };
        $("clearNote").onclick = () => { $("noteText").value = ""; };
      }
    }
  };
})();
