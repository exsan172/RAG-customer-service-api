import { Elysia, t } from "elysia";
import { chatController } from "../controllers/chat.controller";

const chatRoute = new Elysia({ prefix: "/chat" }).post(
    "/",
    async ({ body, set }) => {
        const { question } = body as { question: string };

        if (!question || question.trim() === "") {
            set.status = 400;
            return {
                message: "error",
                data: "question wajib di isi",
            };
        }

        try {
            const result = await chatController.chat(question);
            set.status = 200;
            return result;
        } catch (error) {
            set.status = 500;
            return {
                message: "error",
                data: "Internal server error",
            };
        }
    },
    {
        body: t.Object({
            question: t.String(),
        }),
    }
);

export default chatRoute;