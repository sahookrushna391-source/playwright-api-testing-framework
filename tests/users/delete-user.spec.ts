import { test, expect } from '../../src/fixtures';
import { ValidUser } from '../../src/utils/test-data';

test.describe('DELETE /api/users — Delete User', () => {

  test('returns 204 No Content on deletion @smoke', async ({ userClient }) => {
    const response = await userClient.deleteUser(ValidUser.id);
    expect(response.status()).toBe(204);
  });

  test('response body is empty on 204 @regression', async ({ userClient }) => {
    const response = await userClient.deleteUser(ValidUser.id);
    const body = await response.text();
    expect(body).toBe('');
  });

  test('deleting a different user ID also returns 204 @regression', async ({ userClient }) => {
    const response = await userClient.deleteUser(3);
    expect(response.status()).toBe(204);
  });

  test('delete is idempotent — repeated deletes return 204 @regression', async ({ userClient }) => {
    // reqres.in is a mock that always returns 204 regardless of prior state
    const res1 = await userClient.deleteUser(ValidUser.id);
    const res2 = await userClient.deleteUser(ValidUser.id);

    expect(res1.status()).toBe(204);
    expect(res2.status()).toBe(204);
  });
});
