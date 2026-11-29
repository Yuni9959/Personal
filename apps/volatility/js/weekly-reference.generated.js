// 이 파일은 tools/build-weekly-reference.mjs가 생성합니다. 직접 수정하지 마세요.
function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

export const WEEKLY_VOLATILITY_REFERENCE = deepFreeze({
  "schemaVersion": 3,
  "effectiveFrom": "2026-11-30",
  "effectiveThrough": "2026-12-06",
  "calculatedAt": "2026-11-30T00:29:52.624+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "Yahoo NQ daily (cloud)",
  "sourceSha256": "a60227d263752b2b82b05181e422bc6c5d2b8c9ebc27f08913044ac78be2a719",
  "fitStart": "2021-11-30",
  "fitEndExclusive": "2026-11-30",
  "holdoutStart": "2025-12-01",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.796685702668747,
  "bearPercent": 2.0059799808255194,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.796685702668747,
      "rangeRawSampleCount": 662,
      "rangeUsedSampleCount": 637,
      "safePercent": 0.7342583130896955,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.11385606874329,
      "selectionWilson95Low": 72.45710248894488,
      "walkForwardSampleCount": 131,
      "walkForwardHitRate": 81.67938931297711,
      "walkForwardWilson95Low": 74.18556590748257,
      "walkForwardWilson95High": 87.36820303413762,
      "walkForwardBlock95Low": 72.1311475409836,
      "walkForwardBlock95High": 89.65585659551176,
      "currentWindowSampleCount": 662,
      "currentWindowUsedCount": 636
    },
    "bear": {
      "rangeMeanPercent": 2.0059799808255194,
      "rangeRawSampleCount": 595,
      "rangeUsedSampleCount": 566,
      "safePercent": 0.8394559603325691,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.24186455584872,
      "selectionWilson95Low": 73.4263299100003,
      "walkForwardSampleCount": 119,
      "walkForwardHitRate": 81.5126050420168,
      "walkForwardWilson95Low": 73.59201390242526,
      "walkForwardWilson95High": 87.46229196467938,
      "walkForwardBlock95Low": 71.68141592920354,
      "walkForwardBlock95High": 90.5982905982906,
      "currentWindowSampleCount": 595,
      "currentWindowUsedCount": 568
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3542843843799202,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.54724409448818,
      "selectionWilson95Low": 73.33116293499496,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 73.6,
      "walkForwardWilson95Low": 67.80850417789055,
      "walkForwardWilson95High": 78.67720408592447,
      "walkForwardBlock95Low": 67.8714859437751,
      "walkForwardBlock95High": 79.35254803675856,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1204
    },
    "down": {
      "safePercent": 0.3155221102118731,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.94094488188976,
      "selectionWilson95Low": 73.73072430090318,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 78,
      "walkForwardWilson95Low": 72.46272763980251,
      "walkForwardWilson95High": 82.68980758845258,
      "walkForwardBlock95Low": 71.37096774193549,
      "walkForwardBlock95High": 84.12698412698413,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1201
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 22.0%, 하락 28.8%로 안전선에 부적합"
  }
});
