import { test, expect } from '../../src/fixtures';
import { buildCreateUserPayload, ValidUser } from '../../src/utils/test-data';
import { faker } from '@faker-js/faker';

test.describe('PUT & PATCH /api/users — Update User', () => {

  test('PUT replaces user fields and returns updatedAt @smoke', async ({ userClient }) => {
    const payload = { name: 'morpheus', job: 'zion resident' };
    const { response, data } = await userClient.updateUser(ValidUser.id, payload);

    expect(response.status()).toBe(200);
    expect(data.name).toBe('morpheus');
    expect(data.job).toBe('zion resident');
    expect(data.updatedAt).toBeTruthy();
  });

  test('PUT updatedAt is a parseable timestamp close to now @regression', async ({ userClient }) => {
    const { data } = await userClient.updateUser(ValidUser.id, buildCreateUserPayload());

    const date = new Date(data.updatedAt);
    expect(date.getTime()).not.toBeNaN();
    // Within 10 seconds of now
    expect(Date.now() - date.getTime()).toBeLessThan(10_000);
  });

  test('PATCH updates partial job field only @smoke', async ({ userClient }) => {
    const newJob = faker.person.jobTitle();
    const { response, data } = await userClient.patchUser(ValidUser.id, { job: newJob });

    expect(response.status()).toBe(200);
    expect(data.job).toBe(newJob);
    expect(data.updatedAt).toBeTruthy();
  });

  test('consecutive PUT calls return different updatedAt values @regression', async ({ userClient }) => {
    const first = await userClient.updateUser(ValidUser.id, { name: 'Neo', job: 'The One' });
    await new Promise(r => setTimeout(r, 150));
    const second = await userClient.updateUser(ValidUser.id, { name: 'Trinity', job: 'Operator' });

    expect(first.data.name).toBe('Neo');
    expect(second.data.name).toBe('Trinity');
    expect(first.data.updatedAt).not.toBe(second.data.updatedAt);
  });

  test('PATCH with name only responds with name and updatedAt @regression', async ({ userClient }) => {
    const { data } = await userClient.patchUser(ValidUser.id, { name: 'Morpheus' });

    expect(data.name).toBe('Morpheus');
    expect(data.updatedAt).toBeTruthy();
  });

  test('PUT with dynamically generated data echoes all fields @regression', async ({ userClient }) => {
    const payload = buildCreateUserPayload();
    const { data } = await userClient.updateUser(ValidUser.id, payload);

    expect(data.name).toBe(payload.name);
    expect(data.job).toBe(payload.job);
  });
});
