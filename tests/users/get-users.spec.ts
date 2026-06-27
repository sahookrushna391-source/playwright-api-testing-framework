import { test, expect } from '../../src/fixtures';
import { SchemaValidator } from '../../src/validators/schema.validator';
import { KnownUsers, ValidUser } from '../../src/utils/test-data';

test.describe('GET /api/users — List & Single User', () => {

  test('returns paginated user list with correct structure @smoke', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);

    expect(data.page).toBe(1);
    expect(data.per_page).toBe(6);
    expect(data.total).toBe(KnownUsers.totalUsers);
    expect(data.total_pages).toBe(KnownUsers.totalPages);
    expect(data.data).toHaveLength(KnownUsers.page1.expectedCount);
  });

  test('page 2 returns second batch of users @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(2);

    expect(data.page).toBe(2);
    expect(data.data).toHaveLength(KnownUsers.page2.expectedCount);
  });

  test('each user object contains all required fields @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);

    for (const user of data.data) {
      expect(user.id).toBeGreaterThan(0);
      expect(user.email).toContain('@');
      expect(user.first_name).toBeTruthy();
      expect(user.last_name).toBeTruthy();
      expect(user.avatar).toContain('https://');
    }
  });

  test('user list response validates against JSON schema @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    expect(() => SchemaValidator.validate(data, 'user-list-schema.json')).not.toThrow();
  });

  test('returns single user by ID @smoke', async ({ userClient }) => {
    const { data } = await userClient.getUser(ValidUser.id);

    expect(data.data.id).toBe(ValidUser.id);
    expect(data.data.email).toBe(ValidUser.email);
    expect(data.data.first_name).toBeTruthy();
    expect(data.data.last_name).toBeTruthy();
  });

  test('single user response validates against JSON schema @regression', async ({ userClient }) => {
    const { data } = await userClient.getUser(ValidUser.id);
    expect(() => SchemaValidator.validate(data, 'user-schema.json')).not.toThrow();
  });

  test('response contains support metadata @regression', async ({ userClient }) => {
    const { data } = await userClient.getUser(ValidUser.id);

    expect(data.support).toBeDefined();
    expect(data.support.url).toBeTruthy();
    expect(data.support.text).toBeTruthy();
  });

  test('no duplicate user IDs within a page @regression', async ({ userClient }) => {
    const { data } = await userClient.listUsers(1);
    const ids = data.data.map(u => u.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
