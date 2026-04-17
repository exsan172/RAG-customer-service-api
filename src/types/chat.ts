export type ChatRequest = {
    question: string;
};

export type ChatResponse = {
    message: string;
    data: string | null;
};