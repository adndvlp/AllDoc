import assert from 'node:assert/strict';

export function json(method, data, csrf) {
  return {
    method, headers: {'Content-Type': 'application/json', 'X-Todo-Antiforgery': csrf},
    body: JSON.stringify(data),
  };
}

export async function signIn(request, password) {
  const page = await request('/cuenta/entrar');
  assert.equal(page.status, 200);
  const loginToken = /<input [^>]*name="__RequestVerificationToken"[^>]*value="([^"]+)"/.exec(await page.text())?.[1];
  assert.ok(loginToken);
  const session = await request('/cuenta/entrar', {
    method: 'POST',
    body: new URLSearchParams({UserName: 'Ana', Password: password, __RequestVerificationToken: loginToken}),
  });
  assert.equal(session.status, 302);
  assert.equal(session.headers.get('Location'), '/todo');
  await session.text();
  const csrf = await request('/api/todo/antiforgery');
  assert.equal(csrf.status, 200);
  const {requestToken} = await csrf.json();
  assert.ok(requestToken);
  return requestToken;
}

export function createTodoClient(origin) {
  const cookies = new Map();
  return async (path, options) => {
    const headers = new Headers(options?.headers);
    if (cookies.size) headers.set('Cookie', [...cookies.values()].join('; '));
    const response = await fetch(origin + path, {...options, headers, redirect: 'manual', signal: AbortSignal.timeout(5_000)});
    for (const cookie of response.headers.getSetCookie()) {
      const pair = cookie.split(';', 1)[0];
      const separator = pair.indexOf('=');
      if (separator >= 0) cookies.set(pair.slice(0, separator), pair);
    }
    return response;
  };
}
