import { test, expect } from '@playwright/test';

// JSONPlaceholder is a public practice API. Writes (POST) are simulated: the response is
// correct, but nothing is stored, so a following GET will not return the new resource.
test.describe('Posts API (JSONPlaceholder)', () => {
  test('API-01: list posts returns 100 posts as JSON', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const posts = await response.json();
    expect(posts).toHaveLength(100);
  });

  test('API-02: get a single post returns the expected structure', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      id: 1,
      userId: 1,
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('API-03: filter posts by user returns only that user\'s posts', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 1 } });

    expect(response.status()).toBe(200);
    const posts: { userId: number }[] = await response.json();
    expect(posts).toHaveLength(10);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('API-04: create a post returns 201 and echoes the data', { tag: '@api' }, async ({ request }) => {
    const newPost = { title: 'QA portfolio', body: 'Created by Playwright', userId: 1 };

    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject({ ...newPost, id: expect.any(Number) });
  });

  test('API-05: unknown post returns 404', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/posts/9999');

    expect(response.status()).toBe(404);
  });
});