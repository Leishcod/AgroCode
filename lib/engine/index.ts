import type { SimulationInput, SimulationResult } from '@/lib/api/contract';
import { calculatePayoutModel } from '@/lib/engine/payout';
import { calculatePremium } from '@/lib/engine/premium';
import { validateSimulationInput } from '@/lib/engine/validate';

export { calculatePayoutModel } from '@/lib/engine/payout';
export { calculatePremium } from '@/lib/engine/premium';
export { validateSimulationInput } from '@/lib/engine/validate';
export { PIURA_RAINFALL_CALIBRATION } from '@/lib/engine/calibration';

export function calculateMockSimulation(input: SimulationInput): SimulationResult {
  const validatedInput = validateSimulationInput(input);
  const payoutModel = calculatePayoutModel(validatedInput);
  const basePremium = calculatePremium(validatedInput, payoutModel.payoutHistogram);
  const adaptedPremium = calculatePremium(validatedInput, payoutModel.adaptedPayoutHistogram);
  const adaptationActive = validatedInput.adaptation.drainage || validatedInput.adaptation.cover;
  const premium = adaptationActive ? adaptedPremium : basePremium;
  const discountAmount = Math.max(0, basePremium.premium - adaptedPremium.premium);
  const adaptationDiscount = {
    amount: adaptationActive ? discountAmount : 0,
    pct: adaptationActive && basePremium.premium > 0
      ? (discountAmount / basePremium.premium) * 100
      : 0,
  };
  const fixedCost = validatedInput.portfolio?.fixedCost ?? 60000;
  const variableCost = validatedInput.portfolio?.variableCost ?? 20;
  const unitContribution = premium.premium - premium.expectedPayout - variableCost;
  const breakEvenPolicies = unitContribution > 0
    ? Math.ceil(fixedCost / unitContribution)
    : 0;

  return {
    premium: roundCurrency(premium.premium),
    expectedPayout: roundCurrency(premium.expectedPayout),
    activationProb: roundCurrency(premium.activationProb),
    maxPayout: roundCurrency(payoutModel.maxPayout),
    adaptationDiscount: {
      amount: roundCurrency(adaptationDiscount.amount),
      pct: roundCurrency(adaptationDiscount.pct),
    },
    basePremium: roundCurrency(basePremium.premium),
    adaptedPremium: roundCurrency(adaptedPremium.premium),
    adaptedExpectedPayout: roundCurrency(adaptedPremium.expectedPayout),
    adaptedActivationProb: roundCurrency(adaptedPremium.activationProb),
    adaptedStrikeMm: payoutModel.adaptedStrikeMm,
    adaptedExitMm: payoutModel.adaptedExitMm,
    lossRatio: roundCurrency(premium.lossRatio),
    breakEvenPolicies,
    payoutCurve: payoutModel.payoutCurve,
    adaptedPayoutCurve: payoutModel.adaptedPayoutCurve,
    dailyRain: payoutModel.dailyRain,
    payoutHistogram: adaptationActive ? payoutModel.adaptedPayoutHistogram : payoutModel.payoutHistogram,
    tail: {
      var95: roundCurrency(premium.tail.var95),
      tvar95: roundCurrency(premium.tail.tvar95),
    },
    premiumBreakdown: premium.premiumBreakdown.map((item) => ({
      ...item,
      value: roundCurrency(item.value),
    })),
    scenarioPayout: roundCurrency(payoutModel.scenarioPayout),
  };
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}
