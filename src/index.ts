import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .get("/ping", async () => {
    try {
      // Test database connection with a simple query
      const result = await db.select().from(users).limit(1);
      return {
        status: "ok",
        database: "connected",
        data: result,
      };
    } catch (error) {
      return {
        status: "error",
        database: "disconnected",
        error: (error as Error).message,
      };
    }
  })
  .listen(3000);

console.log(
  `🚀 Server is running at ${app.server?.hostname}:${app.server?.port}`
);
