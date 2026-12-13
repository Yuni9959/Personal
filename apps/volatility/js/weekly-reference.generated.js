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
  "calculatedAt": "2026-12-14T06:27:21.718+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "Yahoo NQ daily (cloud)",
  "sourceSha256": "35b75211a31a16268a8668b83f930887f1200d6999a9072e8c2608f119852140",
  "fitStart": "2021-12-14",
  "fitEndExclusive": "2026-12-14",
  "holdoutStart": "2025-12-15",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.8009880598158479,
  "bearPercent": 2.005881945392213,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.8009880598158479,
      "rangeRawSampleCount": 663,
      "rangeUsedSampleCount": 638,
      "safePercent": 0.7413434590000904,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.11512334644262,
      "selectionWilson95Low": 72.4596014131201,
      "walkForwardSampleCount": 133,
      "walkForwardHitRate": 82.70676691729322,
      "walkForwardWilson95Low": 75.3859599305477,
      "walkForwardWilson95High": 88.19126348534535,
      "walkForwardBlock95Low": 74.19287634408602,
      "walkForwardBlock95High": 90.69767441860465,
      "currentWindowSampleCount": 663,
      "currentWindowUsedCount": 637
    },
    "bear": {
      "rangeMeanPercent": 2.005881945392213,
      "rangeRawSampleCount": 594,
      "rangeUsedSampleCount": 565,
      "safePercent": 0.8378054527717271,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.17543859649123,
      "selectionWilson95Low": 73.36087199831456,
      "walkForwardSampleCount": 117,
      "walkForwardHitRate": 83.76068376068376,
      "walkForwardWilson95Low": 76.02472015785341,
      "walkForwardWilson95High": 89.35019402389366,
      "walkForwardBlock95Low": 73.80952380952381,
      "walkForwardBlock95High": 92.37288135593221,
      "currentWindowSampleCount": 594,
      "currentWindowUsedCount": 566
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3536971537564119,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.47937131630648,
      "selectionWilson95Low": 73.26350654754248,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 74.8,
      "walkForwardWilson95Low": 69.07058185756487,
      "walkForwardWilson95High": 79.77880648746107,
      "walkForwardBlock95Low": 69.35483870967742,
      "walkForwardBlock95High": 80,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1205
    },
    "down": {
      "safePercent": 0.31551832943130464,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.9705304518664,
      "selectionWilson95Low": 73.76196240997501,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 77.60000000000001,
      "walkForwardWilson95Low": 72.03647189638117,
      "walkForwardWilson95High": 82.32816997147029,
      "walkForwardBlock95Low": 70.8,
      "walkForwardBlock95High": 83.79446640316206,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1200
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.6%, 하락 29.6%로 안전선에 부적합"
  }
});
