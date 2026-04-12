import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { staticPlugin } from "@elysiajs/static";
import { analyzeRoute } from "./routes/analyze";
import { reportRoute } from "./routes/report";
import { agentRoute } from "./routes/agent";

const app = new Elysia()
  .use(cors())
  .use(staticPlugin({ assets: "./public", prefix: "/" }))
  .use(analyzeRoute)
  .use(reportRoute)
  .use(agentRoute)
  .get("/", () => Bun.file("./public/index.html"))
  .get("/health", () => ({ status: "ok" }))
  .listen(3000);

console.log("🚀 Server running at http://localhost:3000");
console.log("🤖 AI Agent ready at http://localhost:3000/agent");
