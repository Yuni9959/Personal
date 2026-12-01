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
  "calculatedAt": "2026-12-02T08:30:18.937+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "nasdaq_daily.csv",
  "sourceSha256": "b65438c7e928ef4b4138b3c304028294702f2a1f28fe427a3b5381730e91d948",
  "fitStart": "2021-11-30",
  "fitEndExclusive": "2026-11-30",
  "holdoutStart": "2025-12-01",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.7930302339896347,
  "bearPercent": 2.0017710519075353,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.7930302339896347,
      "rangeRawSampleCount": 665,
      "rangeUsedSampleCount": 640,
      "safePercent": 0.7307534215019527,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.11385606874329,
      "selectionWilson95Low": 72.45710248894488,
      "walkForwardSampleCount": 134,
      "walkForwardHitRate": 82.08955223880598,
      "walkForwardWilson95Low": 74.73197986028968,
      "walkForwardWilson95High": 87.65853801131081,
      "walkForwardBlock95Low": 72.46319753509071,
      "walkForwardBlock95High": 90.20979020979021,
      "currentWindowSampleCount": 665,
      "currentWindowUsedCount": 639
    },
    "bear": {
      "rangeMeanPercent": 2.0017710519075353,
      "rangeRawSampleCount": 597,
      "rangeUsedSampleCount": 568,
      "safePercent": 0.8378054527717271,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.24186455584872,
      "selectionWilson95Low": 73.4263299100003,
      "walkForwardSampleCount": 121,
      "walkForwardHitRate": 80.99173553719008,
      "walkForwardWilson95Low": 73.08962405459442,
      "walkForwardWilson95High": 86.98657235361974,
      "walkForwardBlock95Low": 70.90801717967072,
      "walkForwardBlock95High": 90.2439024390244,
      "currentWindowSampleCount": 597,
      "currentWindowUsedCount": 570
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3531717540216948,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.54724409448818,
      "selectionWilson95Low": 73.33116293499496,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 72.94117647058823,
      "walkForwardWilson95Low": 67.17783134672922,
      "walkForwardWilson95High": 78.02358288307111,
      "walkForwardBlock95Low": 67.58893280632411,
      "walkForwardBlock95High": 78.29457364341084,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1209
    },
    "down": {
      "safePercent": 0.31364266127012075,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.94094488188976,
      "selectionWilson95Low": 73.73072430090318,
      "walkForwardSampleCount": 255,
      "walkForwardHitRate": 76.86274509803923,
      "walkForwardWilson95Low": 71.31121095689552,
      "walkForwardWilson95High": 81.61694074808436,
      "walkForwardBlock95Low": 70.3125,
      "walkForwardBlock95High": 82.93673864894795,
      "currentWindowSampleCount": 1262,
      "currentWindowUsedCount": 1206
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 22.0%, 하락 28.2%로 안전선에 부적합"
  }
});
