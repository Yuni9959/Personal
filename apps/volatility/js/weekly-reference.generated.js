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
  "calculatedAt": "2026-12-29T08:30:19.238+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "nasdaq_daily.csv",
  "sourceSha256": "a5877dd34db3d7dac7bc0f8b67f77b543abece0752e2e425a4557032ac778a07",
  "fitStart": "2021-12-28",
  "fitEndExclusive": "2026-12-28",
  "holdoutStart": "2025-12-29",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.7943811939641316,
  "bearPercent": 2.000754033268344,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.7943811939641316,
      "rangeRawSampleCount": 667,
      "rangeUsedSampleCount": 641,
      "safePercent": 0.7235285661983911,
      "safeQuantile": 0.25,
      "selectionHitRate": 73.99215126650019,
      "selectionWilson95Low": 72.33611160428568,
      "walkForwardSampleCount": 136,
      "walkForwardHitRate": 85.29411764705883,
      "walkForwardWilson95Low": 78.37509447804334,
      "walkForwardWilson95High": 90.2740749525273,
      "walkForwardBlock95Low": 78.46043165467626,
      "walkForwardBlock95High": 91.60984848484846,
      "currentWindowSampleCount": 667,
      "currentWindowUsedCount": 640
    },
    "bear": {
      "rangeMeanPercent": 2.000754033268344,
      "rangeRawSampleCount": 595,
      "rangeUsedSampleCount": 566,
      "safePercent": 0.835370429201463,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.1204555409549,
      "selectionWilson95Low": 73.30589156164712,
      "walkForwardSampleCount": 119,
      "walkForwardHitRate": 84.87394957983193,
      "walkForwardWilson95Low": 77.3540623658253,
      "walkForwardWilson95High": 90.21270279377052,
      "walkForwardBlock95Low": 75,
      "walkForwardBlock95High": 93.16239316239316,
      "currentWindowSampleCount": 595,
      "currentWindowUsedCount": 567
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3544801279210896,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.48519317513238,
      "selectionWilson95Low": 73.27050286985649,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 74.90196078431373,
      "walkForwardWilson95Low": 69.2374872330605,
      "walkForwardWilson95High": 79.82729573432958,
      "walkForwardBlock95Low": 70.19607843137254,
      "walkForwardBlock95High": 79.52755905511812,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1209
    },
    "down": {
      "safePercent": 0.31386368955026633,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.91665032359286,
      "selectionWilson95Low": 73.70835576352486,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 78.43137254901961,
      "walkForwardWilson95Low": 72.98111588171479,
      "walkForwardWilson95High": 83.03773081333689,
      "walkForwardBlock95Low": 71.875,
      "walkForwardBlock95High": 83.984375,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1205
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.9%, 하락 29.4%로 안전선에 부적합"
  }
});
