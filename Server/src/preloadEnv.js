import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve('./.env') });

console.log('Environment variables loaded.');