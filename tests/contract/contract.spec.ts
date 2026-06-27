import { test, expect } from '../../src/fixtures';
import { SchemaValidator } from '../../src/validators/schema.validator';
import { assertContentType } from '../../src/utils/api-helpers';
import { ValidUser, ValidLogin, buildCreateUserPayload } from '../../src/utils/test-data';

test.describe('Contract Tests — Response Schemas & Structure', () => {

  test('GET /api/users returns application/json content-type @smoke', async ({ userClient }) => {
    const { response } = await userClient.listUsers(1);
    assertContentType(response);
  });

  test('GET /api/users response matches user-list schema @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    expect(() => SchemaValidator.validate(data, 'user-list-schema.json')).not.toThrow();
  });

  test('GET /api/users/:id response matches user schema @regression', async ({ userClient }) => {
    const { data } = await userClient.getUser(ValidUser.id);
    expect(() => SchemaValidator.validate(data, 'user-schema.json')).not.toThrow();
  });

  test('POST /api/users response matches create-user schema @regression', async ({ userClient }) => {
    const { data } = await userClient.createUser(buildCreateUserPayload());
    expect(() => SchemaValidator.validate(data, 'create-user-schema.json')).not.toThrow();
  });

  test('POST /api/login response matches login schema @regression', async ({ authClient }) => {
    const { data } = await authClient.login(ValidLogin);
    expect(() => SchemaValidator.validate(data, 'login-schema.json')).not.toThrow();
  });

  test('pagination fields are integers not strings @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);

    expect(Number.isInteger(data.page)).toBe(true);
    expect(Number.isInteger(data.per_page)).toBe(true);
    expect(Number.isInteger(data.total)).toBe(true);
    expect(Number.isInteger(data.total_pages)).toBe(true);
  });

  test('user IDs are integers not strings @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    for (const user of data.data) {
      expect(typeof user.id).toBe('number');
      expect(Number.isInteger(user.id)).toBe(true);
    }
  });

  test('email fields match email format for all listed users @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    for (const user of data.data) {
      expect(user.email).toMatch(emailPattern);
    }
  });

  test('avatar URLs are valid HTTPS links @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    for (const user of data.data) {
      expect(user.avatar).toMatch(/^https:\/\//);
    }
  });

  test('create user response ID is a string (not integer) @regression', async ({ userClient }) => {
    const { data } = await userClient.createUser(buildCreateUserPayload());
    expect(typeof data.id).toBe('string');
  });
});
