"use client";

import { useState, useEffect } from "react";
import { ACTIVITY_LABELS, type ActivityLevel, type Gender, type CalculatorInput } from "@/lib/calculations";

interface CalculatorFormProps {
  onCalculate: (input: CalculatorInput) => void;
  initialValues?: Partial<CalculatorInput>;
}

export default function CalculatorForm({ onCalculate, initialValues }: CalculatorFormProps) {
  const [gender, setGender] = useState<Gender>(initialValues?.gender ?? "male");
  const [age, setAge] = useState<string>(initialValues?.age?.toString() ?? "");
  const [height, setHeight] = useState<string>(initialValues?.height?.toString() ?? "");
  const [weight, setWeight] = useState<string>(initialValues?.weight?.toString() ?? "");
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(
    initialValues?.activityLevel ?? "sedentary"
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialValues) {
      if (initialValues.gender) setGender(initialValues.gender);
      if (initialValues.age) setAge(initialValues.age.toString());
      if (initialValues.height) setHeight(initialValues.height.toString());
      if (initialValues.weight) setWeight(initialValues.weight.toString());
      if (initialValues.activityLevel) setActivityLevel(initialValues.activityLevel);
    }
  }, [initialValues]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    const ageNum = parseInt(age);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      newErrors.age = "年齢は1〜120の間で入力してください";
    }

    const heightNum = parseFloat(height);
    if (!height || isNaN(heightNum) || heightNum < 50 || heightNum > 250) {
      newErrors.height = "身長は50〜250cmの間で入力してください";
    }

    const weightNum = parseFloat(weight);
    if (!weight || isNaN(weightNum) || weightNum < 10 || weightNum > 500) {
      newErrors.weight = "体重は10〜500kgの間で入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onCalculate({
      gender,
      age: parseInt(age),
      height: parseFloat(height),
      weight: parseFloat(weight),
      activityLevel,
    });
  };

  const activityLevels = Object.entries(ACTIVITY_LABELS) as [ActivityLevel, string][];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 性別 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          性別
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setGender("male")}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
              gender === "male"
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            男性
          </button>
          <button
            type="button"
            onClick={() => setGender("female")}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
              gender === "female"
                ? "border-pink-500 bg-pink-50 text-pink-700"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            女性
          </button>
        </div>
      </div>

      {/* 年齢 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          年齢
        </label>
        <div className="relative">
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="例: 30"
            min={1}
            max={120}
            className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all text-gray-800 ${
              errors.age
                ? "border-red-400 focus:border-red-500"
                : "border-gray-200 focus:border-blue-400"
            }`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            歳
          </span>
        </div>
        {errors.age && (
          <p className="mt-1 text-sm text-red-500">{errors.age}</p>
        )}
      </div>

      {/* 身長 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          身長
        </label>
        <div className="relative">
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="例: 170"
            min={50}
            max={250}
            step={0.1}
            className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all text-gray-800 ${
              errors.height
                ? "border-red-400 focus:border-red-500"
                : "border-gray-200 focus:border-blue-400"
            }`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            cm
          </span>
        </div>
        {errors.height && (
          <p className="mt-1 text-sm text-red-500">{errors.height}</p>
        )}
      </div>

      {/* 体重 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          体重
        </label>
        <div className="relative">
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="例: 65"
            min={10}
            max={500}
            step={0.1}
            className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all text-gray-800 ${
              errors.weight
                ? "border-red-400 focus:border-red-500"
                : "border-gray-200 focus:border-blue-400"
            }`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            kg
          </span>
        </div>
        {errors.weight && (
          <p className="mt-1 text-sm text-red-500">{errors.weight}</p>
        )}
      </div>

      {/* 活動レベル */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          活動レベル
        </label>
        <div className="space-y-2">
          {activityLevels.map(([value, label]) => (
            <button
              type="button"
              key={value}
              onClick={() => setActivityLevel(value)}
              className={`w-full py-3 px-4 rounded-xl border-2 text-left font-medium text-sm transition-all ${
                activityLevel === value
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-lg"
      >
        計算する
      </button>
    </form>
  );
}
