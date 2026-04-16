import { QdrantClient } from '@qdrant/js-client-rest';

const url = process.env.QDRANT_URL;
const apiKey = process.env.QDRANT_API_KEY;

if (!url) {
  console.warn('QDRANT_URL is not defined in environment variables');
}

export const qdrantClient = new QdrantClient({
  url: url || 'http://localhost:6333',
  apiKey: apiKey,
});

export const COLLECTIONS = {
  SERVICE_KNOWLEDGE: 'service_knowledge',
  USER_MEMORY: 'user_memory',
};
