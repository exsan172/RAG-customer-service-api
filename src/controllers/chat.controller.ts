import { chatService } from "../services/chat.service";

export const chatController = {
    chat: async (question: string) => {
        const data = await chatService.chat(question);
        return {
            message: "success",
            data,
        };
    },
};