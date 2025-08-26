import { createServer } from "http";
import { env } from "./config/env.ts";
import app from "./app.ts";

const server = createServer(app);
server.listen(env.PORT, () => {
  console.log(`[server] listening on: ${env.PORT}`);
});
