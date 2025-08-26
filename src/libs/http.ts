import axios from "axios";
import { env } from "../config/env.ts";

export const httpOpenOcean = axios.create({
    baseURL: env.OPENOCEAN_BASE_URL,
    timeout: 20_000
});