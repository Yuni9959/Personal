// 이 파일은 tools/build-weekly-reference.mjs가 생성합니다. 직접 수정하지 마세요.
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export const WEEKLY_VOLATILITY_REFERENCE = deepFreeze({
  "schemaVersion": 3,
  "effectiveFrom": "2026-12-28",
  "effectiveThrough": "2027-01-03",
  "calculatedAt": "2026-12-28T07:13:15.115+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "Yahoo NQ daily (cloud)",
  "sourceSha256": "d6eff644a0942158db208fe7ab990d4127adcefb24d7b27e0807423e7fbdcf7e",
  "fitStart": "2021-12-28",
  "fitEndExclusive": "2026-12-28",
  "holdoutStart": "2025-12-29",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.8020587950426428,
  "bearPercent": 2.004974281017104,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.8020587950426428,
      "rangeRawSampleCount": 664,
      "rangeUsedSampleCount": 639,
      "safePercent": 0.7272485299142097,
      "safeQuantile": 0.25,
      "selectionHitRate": 73.99215126650019,
      "selectionWilson95Low": 72.33611160428568,
      "walkForwardSampleCount": 133,
      "walkForwardHitRate": 84.9624060150376,
      "walkForwardWilson95Low": 77.91221049896448,
      "walkForwardWilson95High": 90.04964901457637,
      "walkForwardBlock95Low": 78.4,
      "walkForwardBlock95High": 91.33858267716536,
      "currentWindowSampleCount": 664,
      "currentWindowUsedCount": 638
    },
    "bear": {
      "rangeMeanPercent": 2.004974281017104,
      "rangeRawSampleCount": 593,
      "rangeUsedSampleCount": 564,
      "safePercent": 0.8369801989913064,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.1204555409549,
      "selectionWilson95Low": 73.30589156164712,
      "walkForwardSampleCount": 117,
      "walkForwardHitRate": 85.47008547008546,
      "walkForwardWilson95Low": 77.95897569960229,
      "walkForwardWilson95High": 90.72606071919526,
      "walkForwardBlock95Low": 75.75615972812234,
      "walkForwardBlock95High": 93.4964995483288,
      "currentWindowSampleCount": 593,
      "currentWindowUsedCount": 565
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3564942050083932,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.48519317513238,
      "selectionWilson95Low": 73.27050286985649,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 75.6,
      "walkForwardWilson95Low": 69.9148919960885,
      "walkForwardWilson95High": 80.51028306974473,
      "walkForwardBlock95Low": 70.68273092369478,
      "walkForwardBlock95High": 80.72289156626506,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1204
    },
    "down": {
      "safePercent": 0.3184266506880807,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.91665032359286,
      "selectionWilson95Low": 73.70835576352486,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 79.2,
      "walkForwardWilson95Low": 73.74559719572936,
      "walkForwardWilson95High": 83.77061811373669,
      "walkForwardBlock95Low": 72.65625,
      "walkForwardBlock95High": 84.67741935483872,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1200
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 24.0%, 하락 30.0%로 안전선에 부적합"
  }
});
