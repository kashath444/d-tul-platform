import { z } from "zod";

export const TrackingEventSchema = z.object({
  ev: z.enum(['view', 'click', 'scroll', 'cursor', 'form', 'cwv', 'instrument', 'kit', 'fingerprint', 'visibility', 'engagement']),
  ts: z.number(),
  sid: z.string().max(100),
  url: z.string().max(500),
  el: z.string().max(200).optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
});

export const BatchTrackingSchema = z.object({
  events: z.array(TrackingEventSchema),
});
