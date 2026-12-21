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
  "calculatedAt": "2026-12-22T08:30:20.529+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "nasdaq_daily.csv",
  "sourceSha256": "24a7170198cba9f27a764c4e6b1f8ad69416792b6e5c6d7bbe09a95e2f5f3a69",
  "fitStart": "2021-12-21",
  "fitEndExclusive": "2026-12-21",
  "holdoutStart": "2025-12-22",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.79565131126965,
  "bearPercent": 1.9998948410207529,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.79565131126965,
      "rangeRawSampleCount": 668,
      "rangeUsedSampleCount": 642,
      "safePercent": 0.7377632046774385,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.07142857142858,
      "selectionWilson95Low": 72.41598245609299,
      "walkForwardSampleCount": 136,
      "walkForwardHitRate": 83.82352941176471,
      "walkForwardWilson95Low": 76.72091063566629,
      "walkForwardWilson95High": 89.06787673529726,
      "walkForwardBlock95Low": 75.55555555555556,
      "walkForwardBlock95High": 91.05691056910568,
      "currentWindowSampleCount": 668,
      "currentWindowUsedCount": 641
    },
    "bear": {
      "rangeMeanPercent": 1.9998948410207529,
      "rangeRawSampleCount": 594,
      "rangeUsedSampleCount": 565,
      "safePercent": 0.8345655443065412,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.15337423312883,
      "selectionWilson95Low": 73.33913189926781,
      "walkForwardSampleCount": 119,
      "walkForwardHitRate": 84.03361344537815,
      "walkForwardWilson95Low": 76.40500233011956,
      "walkForwardWilson95High": 89.53364800635347,
      "walkForwardBlock95Low": 74.10714285714286,
      "walkForwardBlock95High": 92.56198347107438,
      "currentWindowSampleCount": 594,
      "currentWindowUsedCount": 566
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3544801279210896,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.50441609421001,
      "selectionWilson95Low": 73.28952384332442,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 74.11764705882354,
      "walkForwardWilson95Low": 68.41199578090118,
      "walkForwardWilson95High": 79.10743969145302,
      "walkForwardBlock95Low": 69.140625,
      "walkForwardBlock95High": 79.06976744186046,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1209
    },
    "down": {
      "safePercent": 0.31356898517673887,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.9558390578999,
      "selectionWilson95Low": 73.74765202051499,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 77.25490196078432,
      "walkForwardWilson95Low": 71.72774477918067,
      "walkForwardWilson95High": 81.97308067331717,
      "walkForwardBlock95Low": 70.79877470355731,
      "walkForwardBlock95High": 83.07086614173228,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1205
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.9%, 하락 29.0%로 안전선에 부적합"
  }
});
