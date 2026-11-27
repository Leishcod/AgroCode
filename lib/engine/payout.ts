import type { SimulationInput } from '@/lib/api/contract';
import { PIURA_RAINFALL_CALIBRATION, sampleCalibratedRainfall } from '@/lib/engine/calibration';

const DISTRIBUTION_SAMPLE_SIZE = 20_000;
const PAYOUT_HISTOGRAM_BUCKETS = 200;

export type PayoutHistogramEntry = { bin: number; count: number };

export type PayoutModel = {
  rain: number;
  maxPayout: number;
  scenarioPayout: number;
  payoutCurve: { rainMm: number; payout: number }[];
  adaptedPayoutCurve: { rainMm: number; payout: number }[];
  payoutHistogram: PayoutHistogramEntry[];
  adaptedPayoutHistogram: PayoutHistogramEntry[];
  adaptedStrikeMm: number;
  adaptedExitMm: number;
  dailyRain: { date: string; cumMm: number }[];
};

export function calculatePayoutModel(input: SimulationInput): PayoutModel {
  const strikeMm = input.strikeMm;
  const exitMm = Math.max(input.exitMm, strikeMm + 1);
  const theta = getAdaptationTheta(input);
  const adaptedStrikeMm = roundToHundredth((1 + theta) * strikeMm);
  const adaptedExitMm = roundToHundredth((1 + theta) * exitMm);
  const maxPayout = input.sumInsured * input.hectares;
  const rain = getScenarioRain(input);
  const payoutAtRain = (rainMm: number, strike: number, exit: number) => {
    if (rainMm <= strike) return 0;
    if (rainMm >= exit) return maxPayout;
    return maxPayout * ((rainMm - strike) / (exit - strike));
  };

  const payoutCurve: PayoutModel['payoutCurve'] = [];
  const adaptedPayoutCurve: PayoutModel['adaptedPayoutCurve'] = [];
  for (let rainMm = 0; rainMm <= 900; rainMm += 25) {
    payoutCurve.push({ rainMm, payout: Math.round(payoutAtRain(rainMm, strikeMm, exitMm)) });
    adaptedPayoutCurve.push({
      rainMm,
      payout: Math.round(payoutAtRain(rainMm, adaptedStrikeMm, adaptedExitMm)),
    });
  }

  const portfolioSize = Math.max(1, Math.floor(input.portfolio?.policies ?? 1000));
  const rainfallSample = sampleCalibratedRainfall(DISTRIBUTION_SAMPLE_SIZE);
  const payoutHistogram = buildPayoutHistogram(
    rainfallSample, portfolioSize, maxPayout, (sampleRain) => payoutAtRain(sampleRain, strikeMm, exitMm),
  );
  const adaptedPayoutHistogram = buildPayoutHistogram(
    rainfallSample, portfolioSize, maxPayout,
    (sampleRain) => payoutAtRain(sampleRain, adaptedStrikeMm, adaptedExitMm),
  );

  const dailyRain = [
    { date: '01 Dic', cumMm: Math.min(25, rain * 0.05) },
    { date: '15 Dic', cumMm: Math.min(65, rain * 0.12) },
    { date: '01 Ene', cumMm: Math.min(130, rain * 0.25) },
    { date: '20 Ene', cumMm: Math.min(210, rain * 0.4) },
    { date: '10 Feb', cumMm: Math.min(320, rain * 0.6) },
    { date: '28 Feb', cumMm: Math.min(450, rain * 0.78) },
    { date: '15 Mar', cumMm: Math.min(590, rain * 0.9) },
    { date: '30 Abr', cumMm: rain },
  ];

  return {
    rain,
    maxPayout,
    scenarioPayout: payoutAtRain(rain, theta > 0 ? adaptedStrikeMm : strikeMm, theta > 0 ? adaptedExitMm : exitMm),
    payoutCurve,
    adaptedPayoutCurve,
    payoutHistogram,
    adaptedPayoutHistogram,
    adaptedStrikeMm,
    adaptedExitMm,
    dailyRain,
  };
}

function roundToHundredth(value: number): number {
  return Math.round(value * 100) / 100;
}

function buildPayoutHistogram(
  rainfallSample: number[],
  portfolioSize: number,
  maxPayout: number,
  payoutAtRain: (rainMm: number) => number,
): PayoutHistogramEntry[] {
  const sampleHistogram = new Map<number, number>();
  for (const sampleRain of rainfallSample) {
    const samplePayout = payoutAtRain(sampleRain);
    const bucket = samplePayout === 0
      ? 0
      : Math.min(PAYOUT_HISTOGRAM_BUCKETS, Math.ceil((samplePayout / maxPayout) * PAYOUT_HISTOGRAM_BUCKETS));
    const bin = bucket === 0 ? 0 : (bucket / PAYOUT_HISTOGRAM_BUCKETS) * maxPayout;
    sampleHistogram.set(bin, (sampleHistogram.get(bin) ?? 0) + 1);
  }
  const histogram = [...sampleHistogram.entries()]
    .sort(([left], [right]) => left - right)
    .map(([bin, count]) => ({
      bin: Math.round(bin),
      count: (count / rainfallSample.length) * portfolioSize,
    }));
  const lastEntry = histogram[histogram.length - 1];
  if (lastEntry) {
    lastEntry.count += portfolioSize - histogram.reduce((sum, entry) => sum + entry.count, 0);
  }
  return histogram;
}

export function getAdaptationTheta(input: SimulationInput): number {
  return (input.adaptation.drainage ? 0.05 : 0) + (input.adaptation.cover ? 0.05 : 0);
}

function getScenarioRain(input: SimulationInput): number {
  if (input.scenario === 'nino_debil') return PIURA_RAINFALL_CALIBRATION.historicSeasons.nino2022_2023;
  if (input.scenario === 'nino_fuerte') return PIURA_RAINFALL_CALIBRATION.historicSeasons.nino2016_2017;
  if (input.scenario === 'extraordinario') return PIURA_RAINFALL_CALIBRATION.historicSeasons.nino1997_1998;
  if (input.scenario === 'custom' && input.customRainMm !== undefined) {
    return input.customRainMm;
  }
  return PIURA_RAINFALL_CALIBRATION.meanRainMm;
}
