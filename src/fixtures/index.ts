import { test as base } from '@playwright/test';
import { UserClient } from '../clients/user.client';
import { AuthClient } from '../clients/auth.client';

interface ApiFixtures {
  userClient: UserClient;
  authClient: AuthClient;
}

export const test = base.extend<ApiFixtures>({
  userClient: async ({ request }, use) => {
    await use(new UserClient(request));
  },
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
});

export { expect } from '@playwright/test';
