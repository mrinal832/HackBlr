import { NextResponse } from 'next/server';
import { qdrantClient, COLLECTIONS } from '@/lib/qdrant';
import { generateEmbedding } from '@/lib/embeddings';

export async function POST(req: Request) {
  try {
    const { query, filters, userId } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // 1. Generate embedding for the query
    const queryVector = await generateEmbedding(query);

    // 2. Build filters for Qdrant
    const qdrantFilter: any = {
      must: []
    };

    if (filters?.language) {
      qdrantFilter.must.push({
        key: 'language',
        match: { value: filters.language }
      });
    }

    if (filters?.state && filters.state !== 'National') {
      qdrantFilter.must.push({
        key: 'state',
        match: { value: filters.state }
      });
    }

    // 3. Search service_knowledge
    const searchResults = await qdrantClient.search(COLLECTIONS.SERVICE_KNOWLEDGE, {
      vector: queryVector,
      limit: 3,
      filter: qdrantFilter.must.length > 0 ? qdrantFilter : undefined,
    });

    // 4. (Optional) Search user_memory for context if userId is provided
    let userContext = null;
    if (userId) {
        const memoryResults = await qdrantClient.search(COLLECTIONS.USER_MEMORY, {
            vector: queryVector,
            limit: 1,
            filter: {
                must: [{ key: 'user_id', match: { value: userId } }]
            }
        });
        if (memoryResults.length > 0) {
            userContext = memoryResults[0].payload;
        }
    }

    return NextResponse.json({
      success: true,
      results: searchResults.map(hit => ({
        score: hit.score,
        ...hit.payload
      })),
      userContext
    });

  } catch (error: any) {
    console.error('Retrieval error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
