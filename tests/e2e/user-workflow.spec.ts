import { test, expect } from '../../src/fixtures';
import { buildCreateUserPayload, ValidLogin, ValidUser } from '../../src/utils/test-data';

test.describe('E2E — User Lifecycle Workflow', () => {

  test('full CRUD chain: create → read → update → delete @smoke', async ({ userClient }) => {
    // Create
    const createPayload = buildCreateUserPayload({ name: 'Neo', job: 'The One' });
    const { data: created } = await userClient.createUser(createPayload);
    expect(created.id).toBeTruthy();
    expect(created.name).toBe('Neo');

    // Read (reqres.in does not persist created resources — use known stable ID)
    const { data: fetched } = await userClient.getUser(ValidUser.id);
    expect(fetched.data.id).toBe(ValidUser.id);
    expect(fetched.data.email).toBeTruthy();

    // Update
    const { data: updated } = await userClient.updateUser(ValidUser.id, { name: 'Neo', job: 'Saviour' });
    expect(updated.name).toBe('Neo');
    expect(updated.job).toBe('Saviour');
    expect(updated.updatedAt).toBeTruthy();

    // Delete
    const deleteResponse = await userClient.deleteUser(ValidUser.id);
    expect(deleteResponse.status()).toBe(204);
  });

  test('authenticate then fetch user profile @regression', async ({ authClient, userClient }) => {
    // Auth
    const { data: auth } = await authClient.login(ValidLogin);
    expect(auth.token).toBeTruthy();

    // Profile fetch (simulates authenticated usage)
    const { data: profile } = await userClient.getUser(4);
    expect(profile.data.email).toBeTruthy();
    expect(profile.data.first_name).toBeTruthy();
  });

  test('create multiple users in parallel and verify unique IDs @regression', async ({ userClient }) => {
    const payloads = [
      { name: 'Alice', job: 'Engineer' },
      { name: 'Bob', job: 'Designer' },
      { name: 'Carol', job: 'Manager' },
    ];

    const results = await Promise.all(payloads.map(p => userClient.createUser(p)));
    const ids = results.map(r => r.data.id);

    expect(new Set(ids).size).toBe(payloads.length);
    results.forEach((r, i) => {
      expect(r.data.name).toBe(payloads[i].name);
    });
  });

  test('paginate all users and verify no cross-page ID duplicates @regression', async ({ userClient }) => {
    const page1 = await userClient.listUsers(1);
    const page2 = await userClient.listUsers(2);

    const allIds = [...page1.data.data, ...page2.data.data].map(u => u.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(allIds.length).toBe(page1.data.total);
  });

  test('create then partial update maintains response contract @regression', async ({ userClient }) => {
    const { data: created } = await userClient.createUser(buildCreateUserPayload());
    expect(created.id).toBeTruthy();

    const { data: patched } = await userClient.patchUser(ValidUser.id, { job: 'CTO' });
    expect(patched.job).toBe('CTO');
    expect(patched.updatedAt).toBeTruthy();
  });
});
