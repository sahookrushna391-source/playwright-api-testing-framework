import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApiClient } from './base-api.client';
import { CreateUserRequest } from '../models/request/create-user.request';
import { UpdateUserRequest } from '../models/request/update-user.request';
import { UserListResponse } from '../models/response/user-list.response';
import { UserResponse } from '../models/response/user.response';
import { CreateUserResponse } from '../models/response/create-user.response';

interface UpdatedResponse {
  name?: string;
  job?: string;
  updatedAt: string;
}

export class UserClient extends BaseApiClient {
  constructor(request: APIRequestContext) {
    super(request, '/api');
  }

  async listUsers(page = 1): Promise<{ response: APIResponse; data: UserListResponse }> {
    const response = await this.request.get(this.url('/users'), { params: { page } });
    await this.assertStatus(response, 200);
    return { response, data: (await response.json()) as UserListResponse };
  }

  async getUser(id: number): Promise<{ response: APIResponse; data: UserResponse }> {
    const response = await this.request.get(this.url(`/users/${id}`));
    await this.assertStatus(response, 200);
    return { response, data: (await response.json()) as UserResponse };
  }

  async getUserRaw(id: number): Promise<APIResponse> {
    return this.request.get(this.url(`/users/${id}`));
  }

  async createUser(
    payload: CreateUserRequest
  ): Promise<{ response: APIResponse; data: CreateUserResponse }> {
    const response = await this.request.post(this.url('/users'), { data: payload });
    await this.assertStatus(response, 201);
    return { response, data: (await response.json()) as CreateUserResponse };
  }

  async updateUser(
    id: number,
    payload: UpdateUserRequest
  ): Promise<{ response: APIResponse; data: UpdatedResponse }> {
    const response = await this.request.put(this.url(`/users/${id}`), { data: payload });
    await this.assertStatus(response, 200);
    return { response, data: (await response.json()) as UpdatedResponse };
  }

  async patchUser(
    id: number,
    payload: Partial<UpdateUserRequest>
  ): Promise<{ response: APIResponse; data: UpdatedResponse }> {
    const response = await this.request.patch(this.url(`/users/${id}`), { data: payload });
    await this.assertStatus(response, 200);
    return { response, data: (await response.json()) as UpdatedResponse };
  }

  async deleteUser(id: number): Promise<APIResponse> {
    const response = await this.request.delete(this.url(`/users/${id}`));
    await this.assertStatus(response, 204);
    return response;
  }
}
