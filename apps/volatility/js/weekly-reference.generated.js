// 이 파일은 tools/build-weekly-reference.mjs가 생성합니다. 직접 수정하지 마세요.
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export const WEEKLY_VOLATILITY_REFERENCE = deepFreeze({
  "schemaVersion": 3,
  "effectiveFrom": "2026-12-07",
  "effectiveThrough": "2026-12-13",
  "calculatedAt": "2026-12-11T08:30:22.631+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "nasdaq_daily.csv",
  "sourceSha256": "1de45384e197d113572afa4321b5cfcbb908d613134e93fd55a6b13f1656c84f",
  "fitStart": "2021-12-07",
  "fitEndExclusive": "2026-12-07",
  "holdoutStart": "2025-12-08",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.794409761659571,
  "bearPercent": 1.9960719421150455,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.794409761659571,
      "rangeRawSampleCount": 666,
      "rangeUsedSampleCount": 641,
      "safePercent": 0.7342583130896955,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.10586552217453,
      "selectionWilson95Low": 72.44986618885156,
      "walkForwardSampleCount": 134,
      "walkForwardHitRate": 82.83582089552239,
      "walkForwardWilson95Low": 75.55980872172323,
      "walkForwardWilson95High": 88.28165142596099,
      "walkForwardBlock95Low": 73.64341085271317,
      "walkForwardBlock95High": 91.04477611940298,
      "currentWindowSampleCount": 666,
      "currentWindowUsedCount": 640
    },
    "bear": {
      "rangeMeanPercent": 1.9960719421150455,
      "rangeRawSampleCount": 596,
      "rangeUsedSampleCount": 567,
      "safePercent": 0.8369801989913064,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.21968365553603,
      "selectionWilson95Low": 73.40447089508395,
      "walkForwardSampleCount": 121,
      "walkForwardHitRate": 81.81818181818183,
      "walkForwardWilson95Low": 74.00294816388653,
      "walkForwardWilson95High": 87.67528014854669,
      "walkForwardBlock95Low": 71.900826446281,
      "walkForwardBlock95High": 90.69875107665804,
      "currentWindowSampleCount": 596,
      "currentWindowUsedCount": 569
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3529731197393429,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.51327433628319,
      "selectionWilson95Low": 73.29730062444784,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 73.33333333333333,
      "walkForwardWilson95Low": 67.5886867026238,
      "walkForwardWilson95High": 78.38540127469447,
      "walkForwardBlock95Low": 68.10981494531082,
      "walkForwardBlock95High": 78.4007843137255,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1209
    },
    "down": {
      "safePercent": 0.31072683058632805,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.94591937069814,
      "selectionWilson95Low": 73.73637773143838,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 76.47058823529412,
      "walkForwardWilson95Low": 70.89528691278014,
      "walkForwardWilson95High": 81.26019104468178,
      "walkForwardBlock95Low": 69.7211155378486,
      "walkForwardBlock95High": 82.49027237354085,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1205
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.1%, 하락 28.6%로 안전선에 부적합"
  }
});
