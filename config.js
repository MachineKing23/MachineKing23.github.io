/*
 * THE MUSK RULER — single source of truth for every number on the site.
 *
 * The whole page is *parametric*: change a value here and every "X Elons"
 * figure across the site (prose, cards, ruler, calculator) recomputes itself
 * and stays internally consistent.
 *
 * Budget lines are FY2025 federal outlays, entered as their share of the
 * $7.01T total (percentages sourced from OMB / Treasury FY2025).
 */
window.CONFIG = {
  // The ruler. 1 "Elon" = this. The one knob that rescales the whole site.
  muskNetWorth: {
    value: 1_000_000_000_000, // $1.0 trillion
    source: "Forbes / Bloomberg Billionaires Index",
    asOf: "2026",
    note: "Elon Musk crossed $1T in 2025. Holding $1T as the benchmark ruler."
  },

  // The fun sub-unit for pocket change. 1 Taylor ≈ this.
  taylorSwift: {
    value: 1_600_000_000, // ~$1.6 billion
    source: "Forbes",
    asOf: "2026",
    note: "Taylor Swift's net worth. Used as the ‘small change’ unit."
  },

  // Total annual federal outlays.
  federalSpendingAnnual: {
    value: 7_010_000_000_000, // $7.01 trillion
    source: "U.S. Treasury / OMB, FY2025 outlays",
    asOf: "FY2025",
    note: "Total federal outlays for the fiscal year."
  },

  // ---- where the Elons go (FY2025 outlays by function, as % of the $7.01T) ----
  socialSecurityAnnual: {
    value: 1_542_000_000_000, // 22% of $7.01T
    source: "OMB — Social Security, 22% of FY2025 outlays",
    asOf: "FY2025",
    note: "Social Security benefits. The single largest line."
  },
  healthProgramsAnnual: {
    value: 1_963_000_000_000, // Medicare 14% + Health/Medicaid 14% = 28%
    source: "OMB — Medicare (14%) + Health/Medicaid (14%) = 28% of FY2025 outlays",
    asOf: "FY2025",
    note: "Medicare plus the Health function (Medicaid & other) combined."
  },
  debtInterestAnnual: {
    value: 1_051_000_000_000, // 15% of $7.01T (net interest)
    source: "U.S. Treasury — Net interest, 15% of FY2025 outlays",
    asOf: "FY2025",
    note: "Net interest on the national debt."
  },
  defenseAnnual: {
    value: 911_000_000_000, // 13% of $7.01T
    source: "OMB — National Defense, 13% of FY2025 outlays",
    asOf: "FY2025",
    note: "Total national defense spending."
  },
  incomeSecurityAnnual: {
    value: 701_000_000_000, // 10% of $7.01T
    source: "OMB — Income Security, 10% of FY2025 outlays",
    asOf: "FY2025",
    note: "Unemployment, food & housing assistance, refundable credits, etc."
  },
  veteransAnnual: {
    value: 421_000_000_000, // 6% of $7.01T
    source: "OMB — Veterans' Benefits, 6% of FY2025 outlays",
    asOf: "FY2025",
    note: "Veterans' benefits and services."
  },

  // ---- the wealth-tax base ----
  // Combined net worth of all U.S. billionaires ~ $9–10T (2026). $9.5T makes a
  // 5% tax ≈ 0.5 Elon and 10% ≈ 1 Elon. Prose is written to hold if this moves.
  totalBillionaireWealth: {
    value: 9_500_000_000_000, // ~$9.5 trillion
    source: "Forbes — combined U.S. billionaire net worth",
    asOf: "2026",
    note: "Combined net worth of every U.S. billionaire. The wealth-tax base."
  },

  // Defaults for the interactive calculator.
  calculator: {
    defaultTaxPct: 5,        // 5% annual wealth tax
    defaultThreshold: 1,     // applies to net worth over $1B
  }
};
