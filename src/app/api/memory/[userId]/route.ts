import { NextResponse } from 'next/server';
import { qdrantClient, COLLECTIONS } from '@/lib/qdrant';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    const memoryPoints = await qdrantClient.scroll(COLLECTIONS.USER_MEMORY, {
      filter: {
        must: [{ key: 'user_id', match: { value: userId } }]
      },
      limit: 1,
      with_payload: true,
    });

    if (memoryPoints.points.length === 0) {
      return NextResponse.json({ success: true, memory: null });
    }

    // Return the latest one
    const sortedMemory = memoryPoints.points.sort((a, b) => {
        const dateA = new Date(a.payload?.updated_at as string).getTime();
        const dateB = new Date(b.payload?.updated_at as string).getTime();
        return dateB - dateA;
    });

    return NextResponse.json({ success: true, memory: sortedMemory[0].payload });

  } catch (error: any) {
    console.error('Fetch memory error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
