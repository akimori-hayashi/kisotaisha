import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { ACTIVITY_LABELS, type ActivityLevel, type Gender } from "@/lib/calculations";

export const runtime = "nodejs";

interface ExplainRequest {
  gender: Gender;
  age: number;
  height: number;
  weight: number;
  activityLevel: ActivityLevel;
  bmr: number;
  tdee: number;
  bmi: number;
  bmiCategory: string;
  idealWeightMin: number;
  idealWeightMax: number;
  mode: "brief" | "detailed";
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "API key is not configured" },
      { status: 500 }
    );
  }

  let body: ExplainRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const {
    gender,
    age,
    height,
    weight,
    activityLevel,
    bmr,
    tdee,
    bmi,
    bmiCategory,
    idealWeightMin,
    idealWeightMax,
    mode,
  } = body;

  const genderLabel = gender === "male" ? "男性" : "女性";
  const activityLabel = ACTIVITY_LABELS[activityLevel] ?? activityLevel;

  const userInfo = `性別: ${genderLabel}、年齢: ${age}歳、身長: ${height}cm、体重: ${weight}kg、活動レベル: ${activityLabel}`;
  const resultsInfo = `BMR（基礎代謝量）: ${bmr}kcal、TDEE（1日の総消費カロリー）: ${tdee}kcal、BMI: ${bmi}（${bmiCategory}）、適正体重: ${idealWeightMin}〜${idealWeightMax}kg`;

  const client = new Anthropic({ apiKey });

  if (mode === "brief") {
    // 簡潔な解説（Haiku）
    const prompt = `以下の体組成データを持つ人の計算結果を、日本語で100〜150文字程度で簡潔に解説してください。専門用語は避け、わかりやすく説明してください。

ユーザー情報: ${userInfo}
計算結果: ${resultsInfo}

解説（100〜150文字）:`;

    try {
      const message = await client.messages.create({
        model: "claude-haiku-4-20250514",
        max_tokens: 700,
        messages: [{ role: "user", content: prompt }],
      });

      const content = message.content[0];
      if (content.type !== "text") {
        return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
      }

      return NextResponse.json({ explanation: content.text });
    } catch (error) {
      console.error("Haiku API error:", error);
      return NextResponse.json(
        { error: "Failed to generate explanation" },
        { status: 500 }
      );
    }
  } else {
    // 詳細解説（Sonnet）
    const prompt = `以下の体組成データを持つ人の計算結果を、日本語で最大400文字程度で詳しく解説してください。BMR・TDEE・BMIの意味、現在の状態の評価、健康的な生活のためのアドバイスを含めてください。

ユーザー情報: ${userInfo}
計算結果: ${resultsInfo}

詳細解説（最大400文字）:`;

    try {
      const message = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 700,
        messages: [{ role: "user", content: prompt }],
      });

      const content = message.content[0];
      if (content.type !== "text") {
        return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
      }

      return NextResponse.json({ explanation: content.text });
    } catch (error) {
      console.error("Sonnet API error:", error);
      return NextResponse.json(
        { error: "Failed to generate detailed explanation" },
        { status: 500 }
      );
    }
  }
}
