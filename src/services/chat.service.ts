import OpenAI from "openai";
import { collection } from "../config";

const openai = new OpenAI({
    apiKey  : process.env.API_KEY_MODEL,
    baseURL : process.env.BASE_URL_MODEL,
});

export const chatService = {
    chat: async (question: string) => {
        const results = await collection.query({
            queryTexts: [question],
            nResults: 2,
        });

        const context = results.documents.flat().join("\n");
        const response = await openai.chat.completions.create({
            model: "gemma-2-2b-it",
            messages: [
                {
                    role: "system",
                    content: `
                    kamu adalah customer service yang ramah.
                    namamu angela, kamu akan membantu menjawab pertanyaan pelanggan dengan cepat dan tepat.
                    Jawab pertanyaan hanya berdasarkan context. 
                    Jangan mulai dengan kalimat "Berdasarkan context yang kamu berikan". 
                    Jelaskan langsung dan langsung jawab pertanyaan saya
                    `,
                },
                {
                    role: "user",
                    content: `Context:\n${context}\n\nQuestion: ${question}`,
                },
            ],
        });

        return response.choices[0].message.content ?? "";
    },
};