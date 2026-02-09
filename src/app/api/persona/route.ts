import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import type { PersonaCard } from '@/lib/persona';

export async function GET() {
  const cookieStore = await cookies();
  const personaStr = cookieStore.get('persona')?.value;

  if (!personaStr) {
    return NextResponse.json({ error: 'No persona found' }, { status: 404 });
  }

  try {
    const persona: PersonaCard = JSON.parse(personaStr);
    return NextResponse.json(persona);
  } catch {
    return NextResponse.json({ error: 'Invalid persona data' }, { status: 500 });
  }
}
