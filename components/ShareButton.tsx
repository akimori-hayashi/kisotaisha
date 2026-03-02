"use client";

import { useState } from "react";
import type { CalculatorInput } from "@/lib/calculations";

interface ShareButtonProps {
  input: CalculatorInput;
}

export default function ShareButton({ input }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const buildShareUrl = (): string => {
    const params = new URLSearchParams({
      gender: input.gender,
      age: input.age.toString(),
      height: input.height.toString(),
      weight: input.weight.toString(),
      activity: input.activityLevel,
    });

    // Use current origin (works both in browser and doesn't expose server info)
    const baseUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/`
        : "/";

    return `${baseUrl}?${params.toString()}`;
  };

  const handleCopy = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const textArea = document.createElement("textarea");
      textArea.value = url;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        alert(`以下のURLをコピーしてください:\n${url}`);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
        copied
          ? "bg-green-100 text-green-700 border-2 border-green-300"
          : "bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200 hover:border-gray-300"
      }`}
    >
      {copied ? (
        <>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          コピーしました！
        </>
      ) : (
        <>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          URLをシェア
        </>
      )}
    </button>
  );
}
