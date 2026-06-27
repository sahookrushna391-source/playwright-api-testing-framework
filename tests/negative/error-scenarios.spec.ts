import { test, expect } from '../../src/fixtures';
import { measureRequest } from '../../src/utils/api-helpers';

test.describe('Negative & Error Scenarios', () => {

  test('GET non-existent user returns 404 @smoke', async ({ request }) => {
    const response = await request.get('/api/users/9999');
    expect(response.status()).toBe(404);
  });

  test('404 response body is an empty object @regression', async ({ request }) => {
    const response = await request.get('/api/users/9999');
    const body = (await response.json()) as Record<string, unknown>;
    expect(Object.keys(body)).toHaveLength(0);
  });

  test('login with unregistered email returns 400 @smoke', async ({ authClient }) => {
    const response = await authClient.loginRaw({
      email: 'nobody@nowhere.test',
      password: 'wrong',
    });

    expect(response.status()).toBe(400);
    const body = (await response.json()) as { error: string };
    expect(body.error).toBeTruthy();
  });

  test('login with empty body returns 400 @regression', async ({ authClient }) => {
    const response = await authClient.loginRaw({});
    expect(response.status()).toBe(400);
  });

  test('GET /api/users/0 returns 404 @regression', async ({ request }) => {
    const response = await request.get('/api/users/0');
    expect(response.status()).toBe(404);
  });

  test('POST with empty body returns 201 from mock server @regression', async ({ request }) => {
    // reqres.in accepts any payload — this documents that the mock doesn't enforce required fields
    const response = await request.post('/api/users', { data: {} });
    expect(response.status()).toBe(201);
  });

  test('response time for a 404 stays within 5 second threshold @regression', async ({ request }) => {
    const { durationMs } = await measureRequest(() => request.get('/api/users/9999'));
    expect(durationMs).toBeLessThan(5_000);
  });

  test('response time for a successful GET stays within 3 second threshold @regression', async ({
    request,
  }) => {
    const { durationMs } = await measureRequest(() =>
      request.get('/api/users', { params: { page: 1 } })
    );
    expect(durationMs).toBeLessThan(3_000);
  });
});
