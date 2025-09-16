import client from "../config/chroma";

export const storeEmbeddings = async (articlesWithEmbeddings: any[]) => {
  try {
    const collection = await client.getOrCreateCollection({
      name: "news_articles",
    });

    const ids = articlesWithEmbeddings.map((_, idx) => `article-${idx}`);
    const embeddings = articlesWithEmbeddings.map((a) => a.embedding);
    const metadatas = articlesWithEmbeddings.map((a) => ({
      title: a.title,
      url: a.url,
      publishedAt: a.publishedAt,
      source: a.source,
    }));
    const documents = articlesWithEmbeddings.map(
      (a) => `${a.title}\n\n${a.description}`
    );

    await collection.add({
      ids,
      embeddings,
      metadatas,
      documents,
    });

    console.log("Successfully stored embeddings in ChromaDB!");
  } catch (error) {
    console.error("Error storing embeddings in ChromaDB:", error);
    throw error;
  }
};
