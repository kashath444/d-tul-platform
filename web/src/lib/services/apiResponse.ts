export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  code?: string;
  details?: unknown;
}

export function successResponse<T>(data: T): Response {
  return Response.json({ data }, { status: 200 });
}

export function errorResponse(
  message: string,
  code: string = 'internal_error',
  status: number = 500,
  details?: unknown
): Response {
  return Response.json(
    { error: message, code, details },
    { status }
  );
}
