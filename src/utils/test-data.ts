import { faker } from '@faker-js/faker';
import { CreateUserRequest } from '../models/request/create-user.request';
import { LoginRequest } from '../models/request/login.request';

export const ValidUser = {
  id: 2,
  email: 'janet.weaver@reqres.in',
};

export const ValidLogin: LoginRequest = {
  email: 'eve.holt@reqres.in',
  password: 'cityslicka',
};

export const KnownUsers = {
  page1: { page: 1, expectedCount: 6 },
  page2: { page: 2, expectedCount: 6 },
  totalUsers: 12,
  totalPages: 2,
};

export function buildCreateUserPayload(overrides?: Partial<CreateUserRequest>): CreateUserRequest {
  return {
    name: faker.person.fullName(),
    job: faker.person.jobTitle(),
    ...overrides,
  };
}

export function buildLoginPayload(overrides?: Partial<LoginRequest>): LoginRequest {
  return {
    ...ValidLogin,
    ...overrides,
  };
}
