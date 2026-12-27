import { test, expect } from "@playwright/test";
import { error } from "node:console";

test.describe("Authentication", () => {
  const API_BASE_URL = "https://testing.qaautomationlabs.com/api/v1";
  test("Login", async ({ request }) => {
    const res = await request.post(
      "https://api.qaautomationlabs.com/v1/auth/login",
      {
        data: {
          email: "qa@demo.io",
          password: "Password123",
        },
      },
    );

    expect(res.status()).toBe(200);
    const response = await res.json();
    expect(response).toHaveProperty("data");
    const token = await response.data.accessToken;
    const name = await response.data.user.name;
    console.log(name);
  });

  test("Register", async ({ request }) => {
    const res = await request.post(
      "https://api.qaautomationlabs.com/v1/auth/register",
      {
        data: {
          name: "New User",
          email: "new.user@example.com",
          password: "Password123",
        },
      },
    );

    expect(res.status()).toBe(201);
    const response = await res.json();
    expect(response).toHaveProperty("data");
    const token = await response.data.accessToken;
    const name = await response.data.name;
    const role = await response.data.role;

    console.log(role);
  });

  test("login, refresh token, and call a protected endpoint", async ({
    request,
  }) => {
    const res1 = await request.post(`${API_BASE_URL}/auth/login`, {
      data: {
        email: "qa@demo.io",
        password: "Password123",
      },
    });

    expect.soft(res1.status()).toBe(200);
    const response1 = await res1.json();
    expect.soft(response1).toHaveProperty("data");
    const token1 = await response1.data.refreshToken;
        const token = await response1.data.accessToken;

    const name = await response1.data.user.name;
    console.log(name);
        console.log(token1);

    console.log(token);
    console.log("login done");

    const res = await request.post(`${API_BASE_URL}/auth/refresh`, {
      data: { refreshToken: token },
    });
    expect.soft(res.status()).toBe(200);
    const response = await res.json();

console.log('Refresh full JSON:', JSON.stringify(response, null, 2));

    const newAccessToken: string = await response.data.accessToken1;

    console.log("refresh token done");
    console.log(newAccessToken);

    const p = await request.get(`${API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${newAccessToken}`,
      },
    });
    expect.soft(p.status()).toBe(200);
//      console.log('URL:', p.url());
// console.log('Status:', p.status());
// console.log('Body:', await p.text());

    const name2 = await p.json();
    console.log(name2)
    expect.soft(name2).toBeTruthy();
   

    const name3 = await name2.data.role;
    console.log(name3);
        console.log("auth me is done");

  });

  // https://api.qaautomationlabs.com/v1/auth/logout

   test("Logout", async ({ request }) => {
    const res = await request.post(
      `${API_BASE_URL}/auth/logout`,
      {
        data: {
          
        },
      },
    );

    expect.soft(res.status()).toBe(200);
    const response = await res.json();
    expect(response).toHaveProperty("data");
    const name = await response.data.message;
    console.log(name);
  });


});
