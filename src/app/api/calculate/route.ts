import { NextRequest, NextResponse } from 'next/server';
import { calculateScore } from '@/lib/calculateScore';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { materialScore, distancePenalty } = body;

    if (materialScore === undefined || distancePenalty === undefined) {
      return NextResponse.json(
        { error: 'Missing materialScore or distancePenalty' },
        { status: 400 }
      );
    }

    const finalScore = calculateScore(materialScore, distancePenalty);

    return NextResponse.json({
      success: true,
      materialScore,
      distancePenalty,
      finalScore
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
