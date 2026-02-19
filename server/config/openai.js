const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function generateClinicalExplanation(drug, gene, phenotype, severity) {
    try {
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
            return "AI Clinical Explanation unavailable (API Key missing). Based on standard pharmacogenomic guidelines, this patient shows genetic markers indicating altered metabolism. Please consult the full CPIC guidelines for dosing adjustments.";
        }

        const prompt = `
        Act as a precision medicine expert. 
        Write a concise, professional clinical explanation (max 3 sentences) for a doctor.
        Patient is taking: ${drug}.
        Gene: ${gene}.
        Phenotype: ${phenotype}.
        Risk Level: ${severity}.
        Focus on the clinical implication and specific recommendation.
        `;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 100,
            temperature: 0.5,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        console.error("OpenAI Error:", error);
        return "AI analysis temporarily unavailable. Please refer to standard CPIC guidelines for this gene-drug pair.";
    }
}

module.exports = { generateClinicalExplanation };
