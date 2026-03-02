"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CalculatorForm from "@/components/CalculatorForm";
import Results from "@/components/Results";
import ShareButton from "@/components/ShareButton";
import { calculate, type CalculatorInput, type CalculationResult, type ActivityLevel, type Gender } from "@/lib/calculations";

function CalorieCalculator() {
  const searchParams = useSearchParams();

  const [result, setResult] = useState<CalculationResult | null>(null);
  const [currentInput, setCurrentInput] = useState<CalculatorInput | null>(null);
  const [initialValues, setInitialValues] = useState<Partial<CalculatorInput>>({});

  // URLパラメータから初期値を読み込む
  useEffect(() => {
    const gender = searchParams.get("gender") as Gender | null;
    const age = searchParams.get("age");
    const height = searchParams.get("height");
    const weight = searchParams.get("weight");
    const activity = searchParams.get("activity") as ActivityLevel | null;

    const values: Partial<CalculatorInput> = {};

    if (gender === "male" || gender === "female") {
      values.gender = gender;
    }
    if (age && !isNaN(parseInt(age))) {
      values.age = parseInt(age);
    }
    if (height && !isNaN(parseFloat(height))) {
      values.height = parseFloat(height);
    }
    if (weight && !isNaN(parseFloat(weight))) {
      values.weight = parseFloat(weight);
    }
    const validActivities: ActivityLevel[] = [
      "sedentary",
      "light",
      "moderate",
      "active",
      "very_active",
    ];
    if (activity && validActivities.includes(activity)) {
      values.activityLevel = activity;
    }

    if (Object.keys(values).length > 0) {
      setInitialValues(values);

      // 全パラメータが揃っている場合は自動計算
      if (
        values.gender &&
        values.age &&
        values.height &&
        values.weight &&
        values.activityLevel
      ) {
        const input = values as CalculatorInput;
        const calcResult = calculate(input);
        setResult(calcResult);
        setCurrentInput(input);
      }
    }
  }, [searchParams]);

  const handleCalculate = (input: CalculatorInput) => {
    const calcResult = calculate(input);
    setResult(calcResult);
    setCurrentInput(input);
    // 結果へスクロール
    setTimeout(() => {
      const el = document.getElementById("results");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            基礎代謝・消費カロリー
            <br />
            計算ツール
          </h1>
          <p className="text-gray-500 text-sm">
            Harris-Benedict式でBMR・TDEE・BMIを計算します
          </p>
        </div>

        {/* フォームカード */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">
              1
            </span>
            体の情報を入力
          </h2>
          <CalculatorForm
            onCalculate={handleCalculate}
            initialValues={initialValues}
          />
        </div>

        {/* 結果カード */}
        {result && currentInput && (
          <div
            id="results"
            className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span className="w-7 h-7 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-sm font-bold">
                  2
                </span>
                計算結果
              </h2>
              <ShareButton input={currentInput} />
            </div>
            <Results result={result} input={currentInput} />
          </div>
        )}

        {/* フッター */}
        <footer className="text-center mt-8 text-xs text-gray-400">
          <p>Harris-Benedict式による計算 | BMI基準: 日本肥満学会</p>
          <p className="mt-1">
            この計算はあくまで目安です。正確な診断は医療機関にご相談ください。
          </p>
        </footer>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">読み込み中...</p>
        </div>
      </main>
    }>
      <CalorieCalculator />
    </Suspense>
  );
}
