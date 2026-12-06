import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { getRecordsCollection } from '../db';

export async function createRecord(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { status: 400, jsonBody: { error: 'Request body must be valid JSON.' } };
  }

  const { activity, quantity, eventTimestamp } = (body ?? {}) as Record<string, unknown>;

  if (typeof activity !== 'string' || activity.trim() === '') {
    return { status: 400, jsonBody: { error: '"activity" must be a non-empty string.' } };
  }
  if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity <= 0) {
    return { status: 400, jsonBody: { error: '"quantity" must be a positive integer.' } };
  }
  const eventDate = typeof eventTimestamp === 'string' ? new Date(eventTimestamp) : undefined;
  if (!eventDate || Number.isNaN(eventDate.getTime())) {
    return { status: 400, jsonBody: { error: '"eventTimestamp" must be a valid ISO date string.' } };
  }

  const registeredAt = new Date();
  const doc = { activity: activity.trim(), quantity, eventTimestamp: eventDate, registeredAt };

  try {
    const collection = await getRecordsCollection();
    const { insertedId } = await collection.insertOne(doc);
    return {
      status: 201,
      jsonBody: {
        _id: insertedId.toString(),
        activity: doc.activity,
        quantity,
        eventTimestamp: eventDate.toISOString(),
        registeredAt: registeredAt.toISOString(),
      },
    };
  } catch (err) {
    context.error('Failed to create record', err);
    return { status: 500, jsonBody: { error: 'Could not save record.' } };
  }
}

app.http('createRecord', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'records',
  handler: createRecord,
});
