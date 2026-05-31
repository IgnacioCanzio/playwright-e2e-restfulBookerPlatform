import { APIRequestContext } from '@playwright/test';

export async function loginViaApi(request: APIRequestContext, username = 'admin', password = 'password') {
  const response = await request.post('/auth/login', {
    data: {
      username: username,
      password: password
    }
  });

  const body = await response.json();
  const token = body.token || response.headers()['set-cookie'];
  // En Restful-Booker, el login setea una cookie llamada token o devuelve un token.
  return token;
}
