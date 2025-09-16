import { retrieveTopKArticles } from "../database/retrieveArticles";
import axios from "axios";

export const askGemini = async (query: string) => {
    const results = await retrieveTopKArticles(query);

    if (!results || !results.documents[0]) {
        throw new Error("results not fetched");
    }

    const context = results.documents[0]
        ?.map((doc: string | null, idx: number) => `Article ${idx + 1}: ${doc}`)
        ?.join("\n\n");

    const prompt = `
You are a helpful assistant. 
Answer the question based ONLY on the following articles:
${context}

User Question: ${query}
`;

    try {
        const response = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
            {
                contents: [{ parts: [{ text: prompt }] }],
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY,
                },
            }
        );
        const textAnswer =
            response.data?.candidates[0]?.content?.parts[0]?.text;

        return textAnswer;
    } catch (error) {
        console.log("Error in gemini: ", error);
        
    }
};
