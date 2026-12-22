/* SMART TOOLS X V3.4 — Financial & Business Calculation Engine (EN/BN i18n) */
(function () {
  const safe = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isBn = () => document.body.classList.contains("bn");
  const tr = (en, bn) => isBn() ? bn : en;

  function amortizationRows(principal, annualRate, months) {
    const safeMonths = Math.max(1, Math.min(360, Math.floor(Number(months) || 1)));
    const r = Math.max(0, Number(annualRate) || 0) / 1200;
    const emi = r === 0 ? principal / safeMonths : principal * r * Math.pow(1 + r, safeMonths) / (Math.pow(1 + r, safeMonths) - 1);
    let bal = principal;
    const rows = [];
    for (let m = 1; m <= safeMonths; m++) {
      const interest = bal * r;
      const principalPaid = Math.min(bal, emi - interest);
      bal = Math.max(0, bal - principalPaid);
      rows.push({ month: m, emi, principal: principalPaid, interest, balance: bal });
    }
    return { emi, rows };
  }

  function compoundInterest(principal, rate, years, compoundsPerYear, monthlyAdd) {
    const n = Math.max(1, compoundsPerYear);
    const r = rate / 100;
    let total = principal * Math.pow(1 + r / n, n * years);
    const months = Math.round(years * 12);
    for (let m = 1; m <= months; m++) {
      total = total * (1 + r / 12) + monthlyAdd;
    }
    const invested = principal + monthlyAdd * months;
    return { total, invested, profit: total - invested };
  }

  const extraTools = [
    { id: "amortization", name: "Loan Amortization Table", bn: "লোন অ্যামর্টাইজেশন টেবিল", desc: "Full month-by-month principal & balance", bnDesc: "মাসিক আসল, সুদ ও ব্যালেন্স টেবিল", cat: "calculators", type: "amortization" },
    { id: "compound", name: "Compound Interest", bn: "চক্রবৃদ্ধি সুদ", desc: "Growth with monthly deposits", bnDesc: "মাসিক জমার সাথে চক্রবৃদ্ধি", cat: "calculators", type: "compound" },
    { id: "roi", name: "ROI & Margin", bn: "ROI ও মার্জিন", desc: "Return on investment & profit %", bnDesc: "বিনিয়োগের লাভ ও মার্জিন", cat: "calculators", type: "roi" },
    { id: "breakeven", name: "Break-Even Point", bn: "ব্রেক-ইভেন হিসাব", desc: "Units needed to cover costs", bnDesc: "খরচ তুলতে কত ইউনিট লাগবে", cat: "calculators", type: "breakeven" },
    { id: "cagr", name: "CAGR Calculator", bn: "CAGR হিসাব", desc: "Compound annual growth rate", bnDesc: "বার্ষিক চক্রবৃদ্ধি হার", cat: "calculators", type: "cagr" }
  ];

  if (Array.isArray(window.STXTools)) {
    const existing = new Set(window.STXTools.map(x => x.id));
    window.STXTools.push(...extraTools.filter(x => !existing.has(x.id)));
  }

  window.STXFinance = {
    render(tool) {
      const f = (label, id, ph = "", val = "") =>
        `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="number" step="any" placeholder="${ph}" value="${val}"></div>`;
      const res = `<div class="result" id="result" aria-live="polite">${tr("Enter values and calculate.", "মান দিয়ে হিসাব করুন।")}</div>`;
      if (tool.type === "amortization") {
        return `${f(tr("Loan principal", "ঋণের আসল টাকা"), "p", "100000", "100000")}${f(tr("Annual rate (%)", "বার্ষিক সুদের হার (%)"), "r", "10", "10")}${f(tr("Months", "মেয়াদ (মাস)"), "m", "12", "12")}<button class="primary" id="finRun">${tr("Generate Schedule", "শিডিউল তৈরি করুন")}</button>${res}`;
      }
      if (tool.type === "compound") {
        return `${f(tr("Initial amount", "প্রারম্ভিক পরিমাণ"), "p", "10000", "10000")}${f(tr("Annual rate (%)", "বার্ষিক হার (%)"), "r", "12", "12")}${f(tr("Years", "বছর"), "y", "5", "5")}${f(tr("Monthly deposit", "মাসিক জমা"), "add", "1000", "1000")}<button class="primary" id="finRun">${tr("Calculate Growth", "হিসাব করুন")}</button>${res}`;
      }
      if (tool.type === "roi") {
        return `${f(tr("Cost / Investment", "বিনিয়োগ / খরচ"), "cost", "5000", "5000")}${f(tr("Revenue / Return", "আয় / ফেরত"), "rev", "7500", "7500")}<button class="primary" id="finRun">${tr("Calculate ROI", "ROI হিসাব করুন")}</button>${res}`;
      }
      if (tool.type === "breakeven") {
        return `${f(tr("Fixed costs", "স্থায়ী খরচ"), "fc", "20000", "20000")}${f(tr("Price per unit", "প্রতি ইউনিট বিক্রয়মূল্য"), "price", "500", "500")}${f(tr("Variable cost / unit", "প্রতি ইউনিট পরিবর্তনশীল খরচ"), "vc", "200", "200")}<button class="primary" id="finRun">${tr("Calculate", "হিসাব করুন")}</button>${res}`;
      }
      if (tool.type === "cagr") {
        return `${f(tr("Beginning value", "শুরুর মান"), "start", "10000", "10000")}${f(tr("Ending value", "শেষের মান"), "end", "25000", "25000")}${f(tr("Years", "বছর"), "y", "5", "5")}<button class="primary" id="finRun">${tr("Calculate CAGR", "CAGR হিসাব করুন")}</button>${res}`;
      }
      return res;
    },
    bind(tool, root) {
      const $ = id => root.querySelector("#" + id);
      const n = id => Number($(id)?.value || 0);
      const out = html => { const el = $("result"); if (el) el.innerHTML = html; };
      const btn = $("finRun");
      if (!btn) return;
      btn.onclick = () => {
        try {
          if (tool.type === "amortization") {
            const p = n("p"), r = n("r"), m = Math.max(1, Math.min(360, Math.floor(n("m"))));
            if (p <= 0 || r < 0) throw new Error(tr("Enter valid loan parameters.", "সঠিক ঋণের তথ্য দিন।"));
            const { emi, rows } = amortizationRows(p, r, m);
            const preview = rows.slice(0, 12).map(x => `${tr("M", "মাস ")}${x.month}: EMI ${x.emi.toFixed(2)} | ${tr("Bal", "বাকি")} ${x.balance.toFixed(2)}`).join("<br>");
            out(`<strong>EMI: ${emi.toFixed(2)}</strong><br><div style="margin-top:8px;font-size:12px">${preview}${rows.length > 12 ? `<br>… (${rows.length} ${tr("total months", "মোট মাস")})` : ""}</div>`);
          } else if (tool.type === "compound") {
            const res = compoundInterest(n("p"), n("r"), Math.max(0.1, n("y")), 12, n("add"));
            out(`<strong>${res.total.toFixed(2)}</strong><br>${tr("Invested", "বিনিয়োগ")}: ${res.invested.toFixed(2)} · ${tr("Profit", "লাভ")}: ${res.profit.toFixed(2)}`);
          } else if (tool.type === "roi") {
            const c = n("cost"), rev = n("rev");
            if (c <= 0) throw new Error(tr("Cost must be positive.", "খরচ শূন্যের বেশি হতে হবে।"));
            const profit = rev - c, roi = (profit / c) * 100, margin = rev ? (profit / rev) * 100 : 0;
            out(`<strong>ROI: ${roi.toFixed(2)}%</strong><br>${tr("Profit", "লাভ")}: ${profit.toFixed(2)} · ${tr("Margin", "মার্জিন")}: ${margin.toFixed(2)}%`);
          } else if (tool.type === "breakeven") {
            const fc = n("fc"), price = n("price"), vc = n("vc");
            if (price <= vc) throw new Error(tr("Price must exceed variable cost.", "বিক্রয়মূল্য পরিবর্তনশীল খরচের বেশি হতে হবে।"));
            const units = Math.ceil(fc / (price - vc));
            out(`<strong>${units} ${tr("units", "ইউনিট")}</strong><br>${tr("Break-even revenue", "ব্রেক-ইভেন আয়")}: ${(units * price).toFixed(2)}`);
          } else if (tool.type === "cagr") {
            const s = n("start"), e = n("end"), y = n("y");
            if (s <= 0 || e <= 0 || y <= 0) throw new Error(tr("Enter positive values.", "ধনাত্মক মান দিন।"));
            const cagr = (Math.pow(e / s, 1 / y) - 1) * 100;
            out(`<strong>CAGR: ${cagr.toFixed(2)}%</strong>`);
          }
        } catch (err) {
          out(`<span style="color:#ff9caa">${safe(err.message)}</span>`);
        }
      };
    }
  };
})();
