"use client";

import { useState } from "react";
import { generateAIResponse } from "@/app/actions/ai";
import { Sparkles, Loader2 } from "lucide-react";

export default function AITextarea({
    name,
    label,
    placeholder,
    rows = 4,
    defaultValue = "",
    mode = "refine"
}: {
    name: string,
    label: string,
    placeholder?: string,
    rows?: number,
    defaultValue?: string,
    mode?: 'refine' | 'summary' | 'changelog'
}) {
    const [value, setValue] = useState(defaultValue);
    const [loading, setLoading] = useState(false);

    const handleAI = async () => {
        if (!value) return;
        setLoading(true);
        const result = await generateAIResponse(value, mode);
        if (result) {
            setValue(result);
        }
        setLoading(false);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <label htmlFor={name} className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                    {label}
                </label>
                <button
                    type="button"
                    onClick={handleAI}
                    disabled={loading || !value}
                    className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-300 dark:hover:bg-purple-900/40 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    {loading ? "Magic..." : "Refine with AI"}
                </button>
            </div>
            <div className="relative">
                <textarea
                    id={name}
                    name={name}
                    rows={rows}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="block w-full rounded-md border-0 py-1.5 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-zinc-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 px-3"
                    placeholder={placeholder}
                />
            </div>
        </div>
    );
}
