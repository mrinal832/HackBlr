import { NextResponse } from 'next/server';
import { qdrantClient, COLLECTIONS } from '@/lib/qdrant';
import { generateEmbedding } from '@/lib/embeddings';
import { MOCK_SERVICES, MOCK_USER_MEMORY } from '@/lib/mockData';
import { v4 as uuidv4 } from 'uuid';

export async function POST() {
  try {
    // 1. Create collections if they don't exist
    const collections = await qdrantClient.getCollections();
    const collectionNames = collections.collections.map(c => c.name);

    if (!collectionNames.includes(COLLECTIONS.SERVICE_KNOWLEDGE)) {
      await qdrantClient.createCollection(COLLECTIONS.SERVICE_KNOWLEDGE, {
        vectors: {
          size: 1536, // OpenAI embedding size
          distance: 'Cosine',
        },
      });
    }

    if (!collectionNames.includes(COLLECTIONS.USER_MEMORY)) {
      await qdrantClient.createCollection(COLLECTIONS.USER_MEMORY, {
        vectors: {
          size: 1536,
          distance: 'Cosine',
        },
      });
    }

    // 2. Prepare and upsert service knowledge
    const servicePoints = await Promise.all(MOCK_SERVICES.map(async (service) => {
      const textToEmbed = `${service.title} ${service.summary} ${service.keywords.join(' ')}`;
      const vector = await generateEmbedding(textToEmbed);
      
      return {
        id: uuidv4(),
        vector,
        payload: service,
      };
    }));

    await qdrantClient.upsert(COLLECTIONS.SERVICE_KNOWLEDGE, {
      wait: true,
      points: servicePoints,
    });

    // 3. Prepare and upsert user memory
    const memoryPoints = await Promise.all(MOCK_USER_MEMORY.map(async (memory) => {
      const textToEmbed = `${memory.last_topic} ${memory.last_summary}`;
      const vector = await generateEmbedding(textToEmbed);
      
      return {
        id: uuidv4(), // In real app, this might be the user_id or a unique point ID
        vector,
        payload: memory,
      };
    }));

    await qdrantClient.upsert(COLLECTIONS.USER_MEMORY, {
      wait: true,
      points: memoryPoints,
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Database seeded successfully',
      servicesCount: servicePoints.length,
      memoryCount: memoryPoints.length
    });

  } catch (error: any) {
    console.error('Seeding error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
