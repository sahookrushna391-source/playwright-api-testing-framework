import { test, expect } from '../../src/fixtures';
import { SchemaValidator } from '../../src/validators/schema.validator';
import { ValidLogin } from '../../src/utils/test-data';

test.describe('POST /api/login — Authentication', () => {

  test('successful login returns a non-empty token @smoke', async ({ authClient }) => {
    const { response, data } = await authClient.login(ValidLogin);

    expect(response.status()).toBe(200);
    expect(data.token).toBeTruthy();
    expect(typeof data.token).toBe('string');
  });

  test('login response validates against JSON schema @regression', async ({ authClient }) => {
    const { data } = await authClient.login(ValidLogin);
    expect(() => SchemaValidator.validate(data, 'login-schema.json')).not.toThrow();
  });

  test('missing password returns 400 with descriptive error @smoke', async ({ authClient }) => {
    const response = await authClient.loginRaw({ email: 'peter@klaven.com' });

    expect(response.status()).toBe(400);
    const body = (await response.json()) as { error: string };
    expect(body.error).toBe('Missing password');
  });

  test('missing email returns 400 with descriptive error @regression', async ({ authClient }) => {
    const response = await authClient.loginRaw({ password: 'pistol' });

    expect(response.status()).toBe(400);
    const body = (await response.json()) as { error: string };
    expect(body.error).toBe('Missing email or username');
  });

  test('token meets minimum length for security @regression', async ({ authClient }) => {
    const { data } = await authClient.login(ValidLogin);
    expect(data.token.length).toBeGreaterThanOrEqual(10);
  });

  test('same valid credentials return a consistent token @regression', async ({ authClient }) => {
    const [res1, res2] = await Promise.all([
      authClient.login(ValidLogin),
      authClient.login(ValidLogin),
    ]);

    expect(res1.data.token).toBe(res2.data.token);
  });
});
