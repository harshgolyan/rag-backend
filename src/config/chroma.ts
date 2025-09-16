import { CloudClient } from 'chromadb';
import dotenv from 'dotenv';

dotenv.config();

const client = new CloudClient({
  tenant: process.env.CHROMA_TENANT as string,
  database: process.env.CHROMA_DATABASE as string,
  apiKey: process.env.CHROMA_API_KEY as string,
});


export default client;