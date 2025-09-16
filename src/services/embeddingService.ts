import axios from "axios";

export const generateEmbedding = async (text: string): Promise<number[]> => {
  try {
    const response = await axios.post(
      "https://api.jina.ai/v1/embeddings",
      {
        model: "jina-embeddings-v2-base-en",
        input: text,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.JINA_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data.data[0].embedding;
  } catch (error: any) {
    console.error("Error generating embedding:", error.response?.data || error.message);
    throw error;
  }
};
