# Playwright API Testing Framework

Production-grade REST API testing framework built with **Playwright `APIRequestContext`** and **TypeScript**. Targets the [reqres.in](https://reqres.in) API — same endpoints as the companion Java/REST Assured framework, enabling a direct language-to-language comparison.

## Tech Stack

| Tool | Purpose |
|------|---------|
| `@playwright/test` | Test runner + `APIRequestContext` |
| TypeScript (strict) | Full type safety on request/response models |
| AJV v8 | JSON Schema contract validation |
| `@faker-js/faker` | Dynamic, unique test data |
| Allure | Rich test reporting |
| GitHub Actions | CI/CD — smoke on PR, regression on main |

## Architecture

```
src/
├── clients/          # BaseApiClient → UserClient, AuthClient
├── models/
│   ├── request/      # CreateUserRequest, UpdateUserRequest, LoginRequest
│   └── response/     # UserResponse, UserListResponse, CreateUserResponse, LoginResponse
├── schemas/          # JSON Schema draft-07 files (AJV validated)
├── validators/       # SchemaValidator wrapping AJV
├── utils/            # test-data (faker-based), api-helpers (timing, headers)
└── fixtures/         # Extended Playwright test with userClient + authClient

tests/
├── users/            # GET list, GET single, POST, PUT, PATCH, DELETE
├── auth/             # Login success, 400 error cases, token assertions
├── contract/         # Schema validation + response type checks across all endpoints
├── e2e/              # Full CRUD lifecycle + pagination + parallel create
└── negative/         # 404, 400, empty body, response time thresholds
```

## Running Tests

```bash
npm ci
npm run test:smoke       # @smoke tags only
npm run test:regression  # @regression tags only
npm test                 # all tests
npm run type-check       # zero TypeScript errors
```

## Reports

```bash
npm run report:html      # open Playwright HTML report
npm run report:allure    # generate + open Allure report
```

## Configuration

Copy `.env.example` to `.env` and adjust:

```
BASE_URL=https://reqres.in
API_KEY=          # optional — reqres.in free tier does not require a key
```

## Test Coverage

| Suite | Tests | Tags |
|-------|-------|------|
| GET Users (list + single) | 8 | @smoke, @regression |
| POST Create User | 6 | @smoke, @regression |
| PUT / PATCH Update User | 6 | @smoke, @regression |
| DELETE User | 4 | @smoke, @regression |
| Authentication | 6 | @smoke, @regression |
| Contract / Schema | 10 | @smoke, @regression |
| E2E Workflow | 5 | @smoke, @regression |
| Negative / Error | 8 | @smoke, @regression |
| **Total** | **53** | |
