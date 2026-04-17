import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import chatRoute from "./routes/chat.route";

const app = new Elysia()
    .use(swagger({
        documentation: {
            info: {
                title: "Customer Service API",
                version: "1.0.0",
            },
            tags: [
                { name: "Chat", description: "Chat endpoint" },
            ],
        },
    }))
    .use(chatRoute)
    .listen(3000);

console.log(`Server running at ${app.server?.hostname}:${app.server?.port}`);
console.log(`Swagger: http://${app.server?.hostname}:${app.server?.port}/swagger`);