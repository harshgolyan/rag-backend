import Parser from "rss-parser";
import { generateEmbedding } from "../services/embeddingService";
import { storeEmbeddings } from "../database/storeEmbedding";

const parser = new Parser();

export interface Article {
  title: string;
  url: string;
  description: string;
  publishedAt: string;
  source: string;
}

async function fetchArticles() {
  const rssFeeds = [
    "https://feeds.bbci.co.uk/news/rss.xml",
    "https://news.google.com/rss",
    "https://feeds.bbci.co.uk/sport/rss.xml",
  ];

  let allArticles: Article[] = [];

  for (const url of rssFeeds) {
    const feed = await parser.parseURL(url);

    const articles = feed.items.map((item) => ({
      title: item.title || "",
      url: item.link || "",
      description: item.contentSnippet || "",
      publishedAt: item.pubDate || "",
      source: feed.title || "",
    }));

    allArticles = [...allArticles, ...articles];
  }

  const topFiftyArticles = allArticles.slice(0, 1);

  console.log(`Fetched ${topFiftyArticles.length} articles. Generating embeddings...`);

  const articlesWithEmbeddings = [];
  for (const article of topFiftyArticles) {
    const content = `${article.title}. ${article.description}`;
    const embedding = await generateEmbedding(content);
    articlesWithEmbeddings.push({ ...article, embedding });
  }

  await storeEmbeddings(articlesWithEmbeddings);

  return articlesWithEmbeddings;
}

export default fetchArticles;
