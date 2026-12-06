import { app, HttpResponseInit, InvocationContext, HttpRequest } from '@azure/functions';
import { getDb } from '../db';

export async function health(
  _request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  const timestamp = new Date().toISOString();
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return { status: 200, jsonBody: { status: 'ok', database: 'up', timestamp } };
  } catch (err) {
    context.error('Health check failed', err);
    return { status: 503, jsonBody: { status: 'degraded', database: 'down', timestamp } };
  }
}

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'health',
  handler: health,
});
