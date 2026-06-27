import { APIResponse } from '@playwright/test';

export function assertContentType(response: APIResponse, expected = 'application/json'): void {
  const contentType = response.headers()['content-type'] ?? '';
  if (!contentType.includes(expected)) {
    throw new Error(`Expected Content-Type "${expected}", got "${contentType}"`);
  }
}

export function assertHasHeader(response: APIResponse, header: string): void {
  const value = response.headers()[header.toLowerCase()];
  if (!value) {
    throw new Error(`Expected response header "${header}" to be present but it was absent`);
  }
}

export async function measureRequest<T>(fn: () => Promise<T>): Promise<{ result: T; durationMs: number }> {
  const start = Date.now();
  const result = await fn();
  return { result, durationMs: Date.now() - start };
}
