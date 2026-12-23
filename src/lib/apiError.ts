import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export function handleApiError(error: unknown, context = 'API') {
  console.error(`[${context}] Error:`, error);

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: 'Validation failed',
        details: error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      },
      { status: 400 }
    );
  }

  if (error instanceof Error) {
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }

  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
}
