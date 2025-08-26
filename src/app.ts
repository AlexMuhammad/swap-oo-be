import express from "express";
import { router as RootRouter } from "./features/swap/swap.route.ts";
import { errorHandler } from "./middlewares/error.ts";

const app: express.Express = express();
app.use(express.json());

app.use('/api', RootRouter);

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use(errorHandler);

export default app;