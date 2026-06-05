import dotenv from "dotenv";

dotenv.config();

function readEnv(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  PORT: parseInt(readEnv("PORT", "4000"), 10),
  NODE_ENV: readEnv("NODE_ENV", "development"),
} as const;

export type AppEnv = typeof env;
