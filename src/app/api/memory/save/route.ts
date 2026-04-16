import { NextResponse } from 'next/server';
import { qdrantClient, COLLECTIONS } from '@/lib/qdrant';
import { generateEmbedding } from '@/lib/embeddings';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
  try {
    const memoryData = await req.json();
    const { user_id, last_topic, last_summary } = memoryData;

    if (!user_id) {
      return NextResponse.json({ error: 'user_id is required' }, { status: 400 });
    }

    // Generate embedding for the memory
    const textToEmbed = `${last_topic} ${last_summary}`;
    const vector = await generateEmbedding(textToEmbed);

    // Prepare point
    const point = {
      id: uuidv4(),
      vector,
      payload: {
        ...memoryData,
        updated_at: new Date().toISOString()
      }
    };

    // Upsert to Qdrant
    await qdrantClient.upsert(COLLECTIONS.USER_MEMORY, {
      wait: true,
      points: [point]
    });

    return NextResponse.json({ success: true, message: 'Memory saved successfully' });

  } catch (error: any) {
    console.error('Memory save error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
