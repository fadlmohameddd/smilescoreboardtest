"use server";

export async function generateAIResponse(prompt: string, type: 'refine' | 'summary' | 'changelog') {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        console.warn("OPENAI_API_KEY not found");
        return null;
    }

    let systemPrompt = "You are a helpful product manager assistant.";
    if (type === 'refine') {
        systemPrompt = "You are an expert product manager. Rewrite the following raw feature request to be clear, concise, and actionable. Keep the tone professional but neutral. Do not add conversational filler.";
    } else if (type === 'summary') {
        systemPrompt = "Summarize the following text into a 1-sentence description suitable for a changelog or list view.";
    } else if (type === 'changelog') {
        systemPrompt = "Generate a changelog entry in Markdown format based on the provided list of features/fixes. Use bullet points.";
    }

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: prompt },
                ],
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            console.error("OpenAI API Error:", error);
            return null;
        }

        const data = await response.json();
        return data.choices[0]?.message?.content?.trim() || null;
    } catch (error) {
        console.error("AI Generation Error:", error);
        return null;
    }
}
