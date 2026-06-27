import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : 2,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { detail: true, outputFolder: 'allure-results' }],
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://reqres.in',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(process.env.API_KEY ? { 'x-api-key': process.env.API_KEY } : {}),
    },
  },
});
