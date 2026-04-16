import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateEmbedding(text: string) {
  const model = process.env.EMBEDDING_MODEL || 'text-embedding-3-small';
  
  try {
    const response = await openai.embeddings.create({
      model: model,
      input: text.replace(/\n/g, ' '),
    });

    return response.data[0].embedding;
  } catch (error: any) {
    if (error?.status === 429) {
        console.error('OPENAI ERROR: Insufficient Quota. Please check your billing at platform.openai.com');
    }
    console.error('Error generating embedding:', error);
    throw error;
  }
}
