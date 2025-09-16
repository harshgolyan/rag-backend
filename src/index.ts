import express from "express";
import dotenv from "dotenv";
import fetchArticles from "./ingestion/fetchArticles";
import { retrieveTopKArticles } from "./database/retrieveArticles";
import { askGemini } from "./database/askGemini";

const app = express()

app.use(express.json());
dotenv.config();

fetchArticles();
retrieveTopKArticles("shooting")

async function runQuery() {
  const userQuery = "Who killed a leader ?";
  const answer = await askGemini(userQuery);
  console.log("Gemini Answer:", answer);
}

runQuery();


app.listen(process.env.PORT, () => {
    console.log(`Server is running at ${process.env.PORT} 🚀`); 
});