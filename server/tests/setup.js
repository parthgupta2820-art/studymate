import dotenv from "dotenv";

dotenv.config({ path: ".env.test", override: true, quiet: true });

if (!process.env.DATABASE_URL?.includes("studymate_test"))
  throw new Error("Tests must use the test database");