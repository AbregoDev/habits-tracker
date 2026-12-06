import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { getRecordsCollection } from '../db';

export async function getRecords(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const collection = await getRecordsCollection();
    const records = await collection.find({}).sort({ eventTimestamp: -1, _id: -1 }).toArray();

    return {
      status: 200,
      jsonBody: records.map((record) => ({
        _id: record._id.toString(),
        activity: record.activity,
        quantity: record.quantity,
        eventTimestamp: record.eventTimestamp.toISOString(),
        registeredAt: record.registeredAt.toISOString(),
      })),
    };
  } catch (err) {
    context.error('Failed to fetch records', err);
    return { status: 500, jsonBody: { error: 'Could not fetch records.' } };
  }
}

app.http('getRecords', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'records',
  handler: getRecords,
});
