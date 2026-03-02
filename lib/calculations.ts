export type Gender = "male" | "female";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active";

export interface CalculatorInput {
  gender: Gender;
  age: number;
  height: number; // cm
  weight: number; // kg
  activityLevel: ActivityLevel;
}

export interface CalculationResult {
  bmr: number;
  tdee: number;
  bmi: number;
  idealWeightMin: number;
  idealWeightMax: number;
  bmiCategory: string;
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "ほとんど運動しない",
  light: "軽い運動（週1〜3日）",
  moderate: "中程度の運動（週3〜5日）",
  active: "激しい運動（週6〜7日）",
  very_active: "非常に激しい運動（毎日激しく）",
};

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

/**
 * Harris-Benedict式でBMR（基礎代謝量）を計算
 */
export function calculateBMR(
  gender: Gender,
  age: number,
  height: number,
  weight: number
): number {
  if (gender === "male") {
    // 男性: 88.362 + (13.397 × 体重kg) + (4.799 × 身長cm) - (5.677 × 年齢)
    return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
  } else {
    // 女性: 447.593 + (9.247 × 体重kg) + (3.098 × 身長cm) - (4.330 × 年齢)
    return 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
  }
}

/**
 * TDEE（1日の総消費カロリー）を計算
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return bmr * ACTIVITY_MULTIPLIERS[activityLevel];
}

/**
 * BMIを計算
 */
export function calculateBMI(height: number, weight: number): number {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

/**
 * BMIカテゴリを返す
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "低体重（痩せ型）";
  if (bmi < 25) return "普通体重";
  if (bmi < 30) return "肥満（1度）";
  if (bmi < 35) return "肥満（2度）";
  if (bmi < 40) return "肥満（3度）";
  return "肥満（4度）";
}

/**
 * 適正体重範囲を計算（BMI 18.5〜24.9）
 */
export function calculateIdealWeight(height: number): {
  min: number;
  max: number;
} {
  const heightM = height / 100;
  return {
    min: 18.5 * heightM * heightM,
    max: 24.9 * heightM * heightM,
  };
}

/**
 * 全計算をまとめて実行
 */
export function calculate(input: CalculatorInput): CalculationResult {
  const bmr = calculateBMR(
    input.gender,
    input.age,
    input.height,
    input.weight
  );
  const tdee = calculateTDEE(bmr, input.activityLevel);
  const bmi = calculateBMI(input.height, input.weight);
  const bmiCategory = getBMICategory(bmi);
  const idealWeight = calculateIdealWeight(input.height);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    bmi: Math.round(bmi * 10) / 10,
    idealWeightMin: Math.round(idealWeight.min * 10) / 10,
    idealWeightMax: Math.round(idealWeight.max * 10) / 10,
    bmiCategory,
  };
}
