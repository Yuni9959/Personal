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
  "calculatedAt": "2026-12-07T00:36:39.534+09:00",
  "sourceSymbol": "NQ continuous proxy",
  "sourceDataset": "Yahoo NQ daily (cloud)",
  "sourceSha256": "91252eb7b4ef9d52fa1acf6c90b0c4f01d7b684235ac9abf315adeeb0ff0ffc7",
  "fitStart": "2021-12-07",
  "fitEndExclusive": "2026-12-07",
  "holdoutStart": "2025-12-08",
  "lookbackYears": 5,
  "method": "5년·2σ 정제·월요일 주간 고정·selection 70% Wilson 하한 정책",
  "bullPercent": 1.7980659875711766,
  "bearPercent": 2.000258554128404,
  "directions": {
    "bull": {
      "rangeMeanPercent": 1.7980659875711766,
      "rangeRawSampleCount": 663,
      "rangeUsedSampleCount": 638,
      "safePercent": 0.7377632046774385,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.10586552217453,
      "selectionWilson95Low": 72.44986618885156,
      "walkForwardSampleCount": 131,
      "walkForwardHitRate": 82.44274809160305,
      "walkForwardWilson95Low": 75.03075877011014,
      "walkForwardWilson95High": 88.0062335195009,
      "walkForwardBlock95Low": 73.55371900826447,
      "walkForwardBlock95High": 90.58017465626162,
      "currentWindowSampleCount": 663,
      "currentWindowUsedCount": 637
    },
    "bear": {
      "rangeMeanPercent": 2.000258554128404,
      "rangeRawSampleCount": 594,
      "rangeUsedSampleCount": 565,
      "safePercent": 0.8386307065521481,
      "safeQuantile": 0.25,
      "selectionHitRate": 75.21968365553603,
      "selectionWilson95Low": 73.40447089508395,
      "walkForwardSampleCount": 119,
      "walkForwardHitRate": 82.35294117647058,
      "walkForwardWilson95Low": 74.52429522119907,
      "walkForwardWilson95High": 88.15812546902838,
      "walkForwardBlock95Low": 72.58064516129032,
      "walkForwardBlock95High": 91.05691056910568,
      "currentWindowSampleCount": 594,
      "currentWindowUsedCount": 567
    }
  },
  "exAnte": {
    "up": {
      "safePercent": 0.3535658038227326,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.51327433628319,
      "selectionWilson95Low": 73.29730062444784,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 74,
      "walkForwardWilson95Low": 68.22862349629212,
      "walkForwardWilson95High": 79.04497812792654,
      "walkForwardBlock95Low": 68.4,
      "walkForwardBlock95High": 79.51830945830567,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1204
    },
    "down": {
      "safePercent": 0.31386368955026633,
      "safeQuantile": 0.25,
      "selectionHitRate": 74.94591937069814,
      "selectionWilson95Low": 73.73637773143838,
      "walkForwardSampleCount": 250,
      "walkForwardHitRate": 77.60000000000001,
      "walkForwardWilson95Low": 72.03647189638117,
      "walkForwardWilson95High": 82.32816997147029,
      "walkForwardBlock95Low": 70.68153566647543,
      "walkForwardBlock95High": 83.66533864541833,
      "currentWindowSampleCount": 1257,
      "currentWindowUsedCount": 1201
    }
  },
  "rejectedIllustration": {
    "percent": 1.409,
    "reason": "최근 52주 방향 미확정 도달률이 상승 23.2%, 하락 29.2%로 안전선에 부적합"
  }
});
