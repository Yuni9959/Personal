// 이 파일은 tools/build-weekly-reference.mjs가 생성합니다. 직접 수정하지 마세요.
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export const WEEKLY_VOLATILITY_REFERENCE = deepFreeze({
  "schemaVersion": 3,
  "effectiveFrom": "2026-12-14",
  "effectiveThrough": "2026-12-20",
  "calculatedAt": "2026-12-19T20:30:43.503+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "nasdaq_daily.csv",
  "sourceSha256": "d581b73ae942d965802ecae0cfc4a27464164db1821214ddee8580e7a51529f6",
  "fitStart": "2021-12-14",
  "fitEndExclusive": "2026-12-14",
  "holdoutStart": "2025-12-15",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.7973181580591033,
  "bearPercent": 2.001665939123168,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.7973181580591033,
      "rangeRawSampleCount": 666,
      "rangeUsedSampleCount": 641,
      "safePercent": 0.7404483954194274,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.11512334644262,
      "selectionWilson95Low": 72.4596014131201,
      "walkForwardSampleCount": 136,
      "walkForwardHitRate": 83.08823529411765,
      "walkForwardWilson95Low": 75.90026236742291,
      "walkForwardWilson95High": 88.45833397373708,
      "walkForwardBlock95Low": 74.26470588235294,
      "walkForwardBlock95High": 91.13021821631875,
      "currentWindowSampleCount": 666,
      "currentWindowUsedCount": 640
    },
    "bear": {
      "rangeMeanPercent": 2.001665939123168,
      "rangeRawSampleCount": 596,
      "rangeUsedSampleCount": 567,
      "safePercent": 0.8361753140963846,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.17543859649123,
      "selectionWilson95Low": 73.36087199831456,
      "walkForwardSampleCount": 119,
      "walkForwardHitRate": 83.19327731092437,
      "walkForwardWilson95Low": 75.46185865114623,
      "walkForwardWilson95High": 88.84867686220402,
      "walkForwardBlock95Low": 73.16919450707111,
      "walkForwardBlock95High": 91.8918918918919,
      "currentWindowSampleCount": 596,
      "currentWindowUsedCount": 568
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3530227783099309,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.47937131630648,
      "selectionWilson95Low": 73.26350654754248,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 74.11764705882354,
      "walkForwardWilson95Low": 68.41199578090118,
      "walkForwardWilson95High": 79.10743969145302,
      "walkForwardBlock95Low": 69.01892384860922,
      "walkForwardBlock95High": 78.90625,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1210
    },
    "down": {
      "safePercent": 0.31356898517673887,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.9705304518664,
      "selectionWilson95Low": 73.76196240997501,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 76.47058823529412,
      "walkForwardWilson95Low": 70.89528691278014,
      "walkForwardWilson95High": 81.26019104468178,
      "walkForwardBlock95Low": 69.84033613445378,
      "walkForwardBlock95High": 82.67716535433071,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1205
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.5%, 하락 29.0%로 안전선에 부적합"
  }
});
