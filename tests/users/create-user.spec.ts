import { test, expect } from '../../src/fixtures';
import { SchemaValidator } from '../../src/validators/schema.validator';
import { buildCreateUserPayload } from '../../src/utils/test-data';

test.describe('POST /api/users — Create User', () => {

  test('creates user and returns 201 with generated ID @smoke', async ({ userClient }) => {
    const payload = buildCreateUserPayload({ name: 'morpheus', job: 'leader' });
    const { response, data } = await userClient.createUser(payload);

    expect(response.status()).toBe(201);
    expect(data.id).toBeTruthy();
    expect(data.name).toBe(payload.name);
    expect(data.job).toBe(payload.job);
  });

  test('created user response contains ISO-formatted timestamp @regression', async ({ userClient }) => {
    const { data } = await userClient.createUser(buildCreateUserPayload());

    expect(data.createdAt).toBeTruthy();
    const parsed = new Date(data.createdAt);
    expect(parsed.getTime()).not.toBeNaN();
  });

  test('create user response validates against JSON schema @regression', async ({ userClient }) => {
    const { data } = await userClient.createUser(buildCreateUserPayload());
    expect(() => SchemaValidator.validate(data, 'create-user-schema.json')).not.toThrow();
  });

  test('each new user receives a unique server-generated ID @regression', async ({ userClient }) => {
    const [res1, res2] = await Promise.all([
      userClient.createUser(buildCreateUserPayload()),
      userClient.createUser(buildCreateUserPayload()),
    ]);

    expect(res1.data.id).not.toBe(res2.data.id);
  });

  test('name and job fields are echoed back exactly as sent @regression', async ({ userClient }) => {
    const payload = { name: 'Agent Smith', job: 'System Agent' };
    const { data } = await userClient.createUser(payload);

    expect(data.name).toBe('Agent Smith');
    expect(data.job).toBe('System Agent');
  });

  test('dynamically generated payload produces valid response @regression', async ({ userClient }) => {
    const payload = buildCreateUserPayload();
    const { data } = await userClient.createUser(payload);

    expect(data.name).toBe(payload.name);
    expect(data.job).toBe(payload.job);
    expect(data.id).toBeTruthy();
    expect(data.createdAt).toBeTruthy();
  });
});
