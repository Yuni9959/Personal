// 이 파일은 tools/build-weekly-reference.mjs가 생성합니다. 직접 수정하지 마세요.
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export const WEEKLY_VOLATILITY_REFERENCE = deepFreeze({
  "schemaVersion": 3,
  "effectiveFrom": "2026-12-21",
  "effectiveThrough": "2026-12-27",
  "calculatedAt": "2026-12-21T06:33:08.293+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "Yahoo NQ daily (cloud)",
  "sourceSha256": "0771fe0a0c263d4ba69615fa8fc92cd8c44fbd382e6631155759bfc3dcaf7694",
  "fitStart": "2021-12-21",
  "fitEndExclusive": "2026-12-21",
  "holdoutStart": "2025-12-22",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.80614100351483,
  "bearPercent": 2.004119532576358,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.80614100351483,
      "rangeRawSampleCount": 665,
      "rangeUsedSampleCount": 640,
      "safePercent": 0.7420697045779268,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.07142857142858,
      "selectionWilson95Low": 72.41598245609299,
      "walkForwardSampleCount": 133,
      "walkForwardHitRate": 84.21052631578947,
      "walkForwardWilson95Low": 77.06562790208747,
      "walkForwardWilson95High": 89.43468624557077,
      "walkForwardBlock95Low": 76.74338961452692,
      "walkForwardBlock95High": 91.1290322580645,
      "currentWindowSampleCount": 665,
      "currentWindowUsedCount": 639
    },
    "bear": {
      "rangeMeanPercent": 2.004119532576358,
      "rangeRawSampleCount": 592,
      "rangeUsedSampleCount": 563,
      "safePercent": 0.8361753140963846,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.15337423312883,
      "selectionWilson95Low": 73.33913189926781,
      "walkForwardSampleCount": 117,
      "walkForwardHitRate": 84.61538461538461,
      "walkForwardWilson95Low": 76.98863158750183,
      "walkForwardWilson95High": 90.04134371277048,
      "walkForwardBlock95Low": 74.78991596638656,
      "walkForwardBlock95High": 92.92035398230088,
      "currentWindowSampleCount": 592,
      "currentWindowUsedCount": 564
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.35701119540542114,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.50441609421001,
      "selectionWilson95Low": 73.28952384332442,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 74.8,
      "walkForwardWilson95Low": 69.07058185756487,
      "walkForwardWilson95High": 79.77880648746107,
      "walkForwardBlock95Low": 69.47791164658635,
      "walkForwardBlock95High": 80.15881048775786,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1205
    },
    "down": {
      "safePercent": 0.3150961627047659,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.9558390578999,
      "selectionWilson95Low": 73.74765202051499,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 78,
      "walkForwardWilson95Low": 72.46272763980251,
      "walkForwardWilson95High": 82.68980758845258,
      "walkForwardBlock95Low": 71.37096774193549,
      "walkForwardBlock95High": 83.79446640316206,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1200
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 24.4%, 하락 29.6%로 안전선에 부적합"
  }
});
