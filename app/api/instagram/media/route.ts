import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('user_id');
  if (!userId) return NextResponse.json({ items: [] });

  try {
    const res = await fetch(
      `https://api.hikerapi.com/v2/user/medias/chunk?user_id=${userId}&count=12`,
      {
        headers: { 'x-access-key': process.env.HIKERAPI_ACCESS_KEY || '' },
        cache: 'no-store',
      }
    );
    if (!res.ok) return NextResponse.json({ items: [] });
    const data = await res.json();
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
