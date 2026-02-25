// utils/fishingScore.ts

export const calculateScore = (weather: any, tide: any) => {
  let score = 50; // 基礎点 50点からスタート
  let reasons: string[] = [];

  // 1. 風の判定 (Open-Meteoの現在の風速を想定)
  const wind = weather?.current_weather?.windspeed || 0;
  if (wind <= 3) {
    score += 20;
    reasons.push("風が穏やか (+20)");
  } else if (wind >= 7) {
    score -= 20;
    reasons.push("強風で危険 (-20)");
  }

  // 2. 雨の判定
  const rain = weather?.current_weather?.weathercode || 0; 
  // weathercode 0は快晴
  if (rain === 0) {
    score += 10;
    reasons.push("晴天 (+10)");
  } else {
    score -= 10;
    reasons.push("天候不良 (-10)");
  }

  // 3. 潮の判定（例：満潮が近い場合など）
  // ここにtideデータを使ったロジックを追加

  // 0点〜100点に収める
  const finalScore = Math.max(0, Math.min(100, score));
  return { finalScore, reasons };
};