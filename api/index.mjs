import dotenv from "dotenv";
import app from "./src/app.mjs";
import connectDatabase from "./src/config/database.mjs";

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`REST API listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start API server:", err);
    process.exit(1);
  }
}

startServer();
