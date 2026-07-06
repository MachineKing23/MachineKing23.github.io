/*
 * The Musk Ruler — all rendering + the interactive calculator.
 * Reads every number from window.CONFIG (see config.js). Nothing is hardcoded
 * here, so the prose, cards, ruler, and calculator can never disagree.
 */
(function () {
  "use strict";

  const C = window.CONFIG;
  const MUSK = C.muskNetWorth.value;
  const SPENDING = C.federalSpendingAnnual.value;
  const INTEREST = C.debtInterestAnnual.value;
  const DEFENSE = C.defenseAnnual.value;
  const HEALTH = C.healthProgramsAnnual.value;
  const SOCIAL = C.socialSecurityAnnual.value;
  const INCOME = C.incomeSecurityAnnual.value;
  const VETERANS = C.veteransAnnual.value;
  const BILLIONAIRE_WEALTH = C.totalBillionaireWealth.value;

  /* ---------- formatting helpers ---------- */
  function money(n) {
    const abs = Math.abs(n);
    if (abs >= 1e12) return "$" + (n / 1e12).toFixed(2) + " trillion";
    if (abs >= 1e9) return "$" + (n / 1e9).toFixed(1) + " billion";
    if (abs >= 1e6) return "$" + (n / 1e6).toFixed(1) + " million";
    return "$" + Math.round(n).toLocaleString();
  }
  function moneyShort(n) {
    if (n >= 1e12) return "$" + (n / 1e12).toFixed(2) + "T";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(0) + "B";
    return "$" + Math.round(n).toLocaleString();
  }
  function moneyExact(n) { return "$" + Math.round(n).toLocaleString(); }
  // format a count of Elons: "7", "1.5", "0.48"
  function elons(n) {
    if (n >= 10) return n.toFixed(0);
    if (n >= 1) return n.toFixed(1);
    return n.toFixed(2);
  }
  function humanDuration(days) {
    if (days < 1) {
      const hours = days * 24;
      if (hours < 1) return Math.round(hours * 60) + " minutes";
      return hours.toFixed(1) + " hours";
    }
    if (days < 14) return days.toFixed(1) + " days";
    if (days < 90) return (days / 7).toFixed(1) + " weeks";
    if (days < 730) return (days / 30.44).toFixed(1) + " months";
    return (days / 365).toFixed(1) + " years";
  }
  // how long a one-time pile of money keeps the government running
  function durationFor(amount) { return humanDuration(amount / (SPENDING / 365)); }
  function set(id, text) { const el = document.getElementById(id); if (el) el.textContent = text; }
  function setElonsCard(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = elons(value / MUSK) + '<span class="u">Elons</span>';
  }

  /* ---------- hero ---------- */
  set("spendingElons", String(Math.floor(SPENDING / MUSK))); // clean "7"

  /* ---------- where it goes (budget cards) ---------- */
  setElonsCard("bdSocial", SOCIAL);
  setElonsCard("bdHealth", HEALTH);
  setElonsCard("bdInterest", INTEREST);
  setElonsCard("bdDefense", DEFENSE);
  setElonsCard("bdIncome", INCOME);
  setElonsCard("bdVeterans", VETERANS);

  /* ---------- wealth-tax prose ---------- */
  const wt5 = BILLIONAIRE_WEALTH * 0.05;
  const wt10 = BILLIONAIRE_WEALTH * 0.10; // still used by the ruler below
  set("elonWeeks", durationFor(MUSK));
  set("wt5Elons", elons(wt5 / MUSK));
  set("wt5Weeks", durationFor(wt5));

  /* ---------- horizontal ruler strip ---------- */
  (function buildRuler() {
    const axis = document.getElementById("axis");
    const track = document.getElementById("rulerTrack");
    if (!axis || !track) return;

    const oneMuskTick = document.getElementById("oneMuskTick");
    if (oneMuskTick) oneMuskTick.textContent = moneyShort(MUSK);

    const items = [
      { label: "Federal spending", sub: "every year", value: SPENDING, cls: "red" },
      { label: "Debt interest", sub: "every year, before a single program", value: INTEREST, cls: "gold" },
      { label: "5% wealth tax on ALL U.S. billionaires", sub: "the entire “tax the rich” haul", value: wt5, cls: "blue" },
      { label: "10% wealth tax on ALL U.S. billionaires", sub: "double it — still short of one Elon", value: wt10, cls: "blue" },
      { label: "Seize 100% of every billionaire", sub: "everything they own — and only once", value: BILLIONAIRE_WEALTH, cls: "max" }
    ];

    // one tick per Elon, out past the longest bar
    const maxElons = Math.max.apply(null, items.map(function (it) { return it.value; })) / MUSK;
    const tickCount = Math.ceil(maxElons) + 1;
    for (let i = 0; i <= tickCount; i++) {
      const g = document.createElement("div");
      g.className = "gridline" + (i > 0 ? " whole" : "");
      g.style.left = "calc(1.5rem + var(--unit) * " + i + ")";
      track.appendChild(g);

      const t = document.createElement("div");
      t.className = "tick";
      t.style.left = "calc(1.5rem + var(--unit) * " + i + ")";
      t.innerHTML = '<div class="mark"></div><div class="num">' +
        (i === 0 ? "0" : i + (i === 1 ? " Elon" : "")) + "</div>";
      axis.appendChild(t);
    }

    items.forEach(function (it) {
      const m = it.value / MUSK;
      const row = document.createElement("div");
      row.className = "r-item";
      row.innerHTML =
        '<div class="r-col" style="width: calc(var(--unit) * ' + m + ');">' +
          '<div class="r-caption">' + it.label +
            ' <span class="sub">· ' + it.sub + "</span></div>" +
          '<div class="r-bar ' + it.cls + '" data-main="' + moneyExact(it.value) +
            '" data-sub="' + elons(m) + ' Elons"></div>' +
        "</div>";
      track.appendChild(row);
    });

    // hover a bar to reveal its real dollar figure
    const tip = document.createElement("div");
    tip.className = "r-tip";
    track.appendChild(tip);
    track.addEventListener("mousemove", function (e) {
      const bar = e.target.closest ? e.target.closest(".r-bar") : null;
      if (!bar) { tip.style.display = "none"; return; }
      tip.innerHTML = '<span class="tip-main">' + bar.dataset.main +
        '</span><span class="tip-sub">' + bar.dataset.sub + "</span>";
      tip.style.display = "block";
      const r = track.getBoundingClientRect();
      tip.style.left = (e.clientX - r.left) + "px";
      tip.style.top = (e.clientY - r.top - 14) + "px";
    });
    track.addEventListener("mouseleave", function () { tip.style.display = "none"; });
  })();

  /* ---------- interactive calculator ---------- */
  const taxPct = document.getElementById("taxPct");
  const threshold = document.getElementById("threshold");

  // Rough model: lowering the threshold widens the base, but the bulk of
  // billionaire wealth sits at the very top. Satire calculator, not the CBO —
  // directionally honest and humble about it.
  function taxableBase(thresholdBillions) {
    if (thresholdBillions <= 1) return BILLIONAIRE_WEALTH;
    const factor = Math.max(0.15, 1 - (thresholdBillions - 1) * 0.04);
    return BILLIONAIRE_WEALTH * factor;
  }

  function verdict(days, elonsRaised) {
    if (elonsRaised >= 8) return "Okay — you've confiscated a generational fortune and bought a year or so. Then what? You can only seize it once.";
    if (days >= 60) return "A historic, economy-shaking wealth grab that funds Washington for about " + humanDuration(days) + " — then the money's gone for good.";
    if (days >= 14) return "The most aggressive wealth tax in American history keeps the government running for roughly " + humanDuration(days) + ".";
    if (days >= 3) return "You just taxed every billionaire in America and kept the lights on for about " + humanDuration(days) + ".";
    return "That barely covers " + humanDuration(days) + " of government. Turns out the rich aren't the budget problem — the spending is.";
  }

  function render() {
    const pct = Number(taxPct.value);
    const thr = Number(threshold.value);
    set("taxPctOut", pct + "%");
    set("thresholdOut", "$" + thr + "B");

    const revenue = taxableBase(thr) * (pct / 100);
    const elonsRaised = revenue / MUSK;
    const days = revenue / (SPENDING / 365);

    set("calcRevenue", money(revenue));
    set("calcMusks", elons(elonsRaised) + " Elons");
    set("calcDays", humanDuration(days));
    set("calcVerdict", verdict(days, elonsRaised));
  }

  if (taxPct && threshold) {
    taxPct.addEventListener("input", render);
    threshold.addEventListener("input", render);
    render();
  }

  /* ---------- live interest ticker ---------- */
  const tickerEl = document.getElementById("interestTicker");
  const interestPerSecond = INTEREST / (365 * 24 * 60 * 60);
  const pageLoad = Date.now();

  function tickInterest() {
    const accrued = ((Date.now() - pageLoad) / 1000) * interestPerSecond;
    if (tickerEl) tickerEl.textContent = moneyExact(accrued);
    requestAnimationFrame(tickInterest);
  }
  if (tickerEl) tickInterest();

  /* ---------- sources + last-updated ---------- */
  const list = document.getElementById("sourceList");
  if (list) {
    const total = C.federalSpendingAnnual.value;
    function sourceRow(label, obj, showPct) {
      const pct = showPct ? ' <span class="s-pct">' + Math.round(obj.value / total * 100) + "%</span>" : "";
      return '<div class="source-row">' +
        '<span class="s-label">' + label + pct + "</span>" +
        '<span class="s-val">' + money(obj.value) + "</span>" +
        '<span class="s-src">' + obj.source + " · " + obj.asOf + "</span></div>";
    }

    const categories = [
      ["Social Security", C.socialSecurityAnnual],
      ["Medicare + Medicaid", C.healthProgramsAnnual],
      ["Net interest", C.debtInterestAnnual],
      ["National Defense", C.defenseAnnual],
      ["Income Security", C.incomeSecurityAnnual],
      ["Veterans’ Benefits", C.veteransAnnual]
    ];
    let cats = "";
    categories.forEach(function (c) { cats += sourceRow(c[0], c[1], true); });

    list.innerHTML =
      sourceRow("1 Elon (Elon Musk's net worth)", C.muskNetWorth) +
      sourceRow("1 Taylor Swift", C.taylorSwift) +
      sourceRow("Federal spending, total", C.federalSpendingAnnual) +
      '<details class="source-group">' +
        "<summary>Where that " + moneyShort(total) + " goes — FY2025, by category</summary>" +
        '<div class="source-cats">' + cats + "</div>" +
      "</details>" +
      sourceRow("All U.S. billionaire wealth (the tax base)", C.totalBillionaireWealth);
  }
  set("lastUpdated", C.muskNetWorth.asOf);
})();
