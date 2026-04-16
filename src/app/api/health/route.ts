import { NextResponse } from 'next/server';
import { qdrantClient } from '@/lib/qdrant';

export async function GET() {
  try {
    const collections = await qdrantClient.getCollections();
    return NextResponse.json({ 
      status: 'healthy', 
      database: 'connected',
      collectionsCount: collections.collections.length 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      status: 'degraded', 
      error: error.message 
    }, { status: 500 });
  }
}
