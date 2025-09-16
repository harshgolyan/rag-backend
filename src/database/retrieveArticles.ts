import client from "../config/chroma";
import { generateEmbedding } from "../services/embeddingService";

export const retrieveTopKArticles = async (query: string, k = 5) => {
  const collection = await client.getCollection({ name: "news_articles" });

  const queryEmbedding = await generateEmbedding(query);

  const results = await collection.query({
    queryEmbeddings: [queryEmbedding],
    nResults: k,
  });
  
  return results;
};
