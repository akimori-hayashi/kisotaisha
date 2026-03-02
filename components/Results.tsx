"use client";

import { useState } from "react";
import type { CalculationResult, CalculatorInput } from "@/lib/calculations";

interface ResultsProps {
  result: CalculationResult;
  input: CalculatorInput;
}

export default function Results({ result, input }: ResultsProps) {
  const [briefExplanation, setBriefExplanation] = useState<string>("");
  const [detailedExplanation, setDetailedExplanation] = useState<string>("");
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [loadingDetailed, setLoadingDetailed] = useState(false);
  const [errorBrief, setErrorBrief] = useState<string>("");
  const [errorDetailed, setErrorDetailed] = useState<string>("");
  const [showDetailed, setShowDetailed] = useState(false);

  const fetchExplanation = async (mode: "brief" | "detailed") => {
    const isDetailed = mode === "detailed";
    if (isDetailed) {
      setLoadingDetailed(true);
      setErrorDetailed("");
    } else {
      setLoadingBrief(true);
      setErrorBrief("");
    }

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input,
          ...result,
          mode,
        }),
      });

      if (!response.ok) {
        throw new Error("解説の取得に失敗しました");
      }

      const data = await response.json();
      if (isDetailed) {
        setDetailedExplanation(data.explanation);
        setShowDetailed(true);
      } else {
        setBriefExplanation(data.explanation);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "エラーが発生しました";
      if (isDetailed) {
        setErrorDetailed(msg);
      } else {
        setErrorBrief(msg);
      }
    } finally {
      if (isDetailed) {
        setLoadingDetailed(false);
      } else {
        setLoadingBrief(false);
      }
    }
  };

  const getBMIColor = (bmi: number): string => {
    if (bmi < 18.5) return "text-blue-600";
    if (bmi < 25) return "text-green-600";
    if (bmi < 30) return "text-yellow-600";
    return "text-red-600";
  };

  const getBMIBgColor = (bmi: number): string => {
    if (bmi < 18.5) return "bg-blue-50 border-blue-200";
    if (bmi < 25) return "bg-green-50 border-green-200";
    if (bmi < 30) return "bg-yellow-50 border-yellow-200";
    return "bg-red-50 border-red-200";
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">計算結果</h2>

      {/* BMR */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-5 text-white shadow-md">
        <div className="text-sm font-medium opacity-80 mb-1">基礎代謝量（BMR）</div>
        <div className="text-4xl font-bold">
          {result.bmr.toLocaleString()}
          <span className="text-xl font-normal ml-1">kcal/日</span>
        </div>
        <div className="text-xs opacity-70 mt-1">Harris-Benedict式による計算</div>
      </div>

      {/* TDEE */}
      <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-5 text-white shadow-md">
        <div className="text-sm font-medium opacity-80 mb-1">1日の総消費カロリー（TDEE）</div>
        <div className="text-4xl font-bold">
          {result.tdee.toLocaleString()}
          <span className="text-xl font-normal ml-1">kcal/日</span>
        </div>
        <div className="text-xs opacity-70 mt-1">活動レベルを考慮した総消費カロリー</div>
      </div>

      {/* BMI */}
      <div className={`rounded-2xl p-5 border-2 shadow-sm ${getBMIBgColor(result.bmi)}`}>
        <div className="text-sm font-medium text-gray-600 mb-1">BMI</div>
        <div className={`text-4xl font-bold ${getBMIColor(result.bmi)}`}>
          {result.bmi}
        </div>
        <div className={`text-sm font-semibold mt-1 ${getBMIColor(result.bmi)}`}>
          {result.bmiCategory}
        </div>
      </div>

      {/* 適正体重 */}
      <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-5 shadow-sm">
        <div className="text-sm font-medium text-gray-600 mb-1">適正体重範囲</div>
        <div className="text-2xl font-bold text-gray-800">
          {result.idealWeightMin} 〜 {result.idealWeightMax}
          <span className="text-lg font-normal ml-1 text-gray-600">kg</span>
        </div>
        <div className="text-xs text-gray-400 mt-1">BMI 18.5〜24.9 の範囲</div>
      </div>

      {/* 簡潔解説 */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-gray-700">解説</div>
          {!briefExplanation && !loadingBrief && (
            <button
              onClick={() => fetchExplanation("brief")}
              className="text-xs text-blue-500 hover:text-blue-700 font-medium underline transition-colors"
            >
              解説を生成
            </button>
          )}
        </div>

        {loadingBrief && (
          <div className="flex items-center gap-2 text-gray-400">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">解説を生成中...</span>
          </div>
        )}

        {briefExplanation && !loadingBrief && (
          <p className="text-sm text-gray-600 leading-relaxed">{briefExplanation}</p>
        )}

        {errorBrief && (
          <p className="text-sm text-red-500">{errorBrief}</p>
        )}

        {!briefExplanation && !loadingBrief && !errorBrief && (
          <p className="text-sm text-gray-400 italic">
            「解説を生成」をクリックしてAIによる解説を表示します
          </p>
        )}
      </div>

      {/* AI詳細解説ボタン */}
      <button
        onClick={() => {
          if (!detailedExplanation) {
            fetchExplanation("detailed");
          } else {
            setShowDetailed(!showDetailed);
          }
        }}
        disabled={loadingDetailed}
        className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl shadow-md hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
      >
        {loadingDetailed ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
            詳細解説を生成中...
          </span>
        ) : detailedExplanation ? (
          showDetailed ? "詳細解説を閉じる" : "詳しく見る"
        ) : (
          "詳しく見る"
        )}
      </button>

      {/* 詳細解説 */}
      {showDetailed && detailedExplanation && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-5 shadow-sm">
          <div className="text-sm font-semibold text-emerald-700 mb-3">AI詳細解説</div>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
            {detailedExplanation}
          </p>
        </div>
      )}

      {errorDetailed && (
        <p className="text-sm text-red-500 text-center">{errorDetailed}</p>
      )}
    </div>
  );
}
