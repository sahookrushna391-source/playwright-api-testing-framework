import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from './base-api.client';
import { LoginRequest } from '../models/request/login.request';
import { LoginResponse } from '../models/response/login.response';

export class AuthClient extends BaseApiClient {
  constructor(request: APIRequestContext) {
    super(request, '/api');
  }

  async login(payload: LoginRequest): Promise<{ response: APIResponse; data: LoginResponse }> {
    const response = await this.request.post(this.url('/login'), { data: payload });
    await this.assertStatus(response, 200);
    return { response, data: (await response.json()) as LoginResponse };
  }

  async loginRaw(payload: Partial<LoginRequest>): Promise<APIResponse> {
    return this.request.post(this.url('/login'), { data: payload });
  }
}
