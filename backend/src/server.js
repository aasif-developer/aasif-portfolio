import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const port = process.env.PORT || 5000;

async function start() {
  await connectDB(process.env.MONGODB_URI);
  app.listen(port, () => {
    console.log(`API listening on :${port}`);
  });
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});