import { APIRequestContext, APIResponse } from '@playwright/test';

export abstract class BaseApiClient {
  protected readonly request: APIRequestContext;
  protected readonly basePath: string;

  constructor(request: APIRequestContext, basePath: string) {
    this.request = request;
    this.basePath = basePath;
  }

  protected url(path: string): string {
    return `${this.basePath}${path}`;
  }

  protected async assertStatus(response: APIResponse, expected: number): Promise<void> {
    if (response.status() !== expected) {
      const body = await response.text();
      throw new Error(
        `Expected status ${expected} but got ${response.status()}.\nURL: ${response.url()}\nBody: ${body}`
      );
    }
  }
}
