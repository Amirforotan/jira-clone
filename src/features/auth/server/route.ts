import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { deleteCookie, setCookie } from "hono/cookie";
import { ID } from "node-appwrite";

import { createAdminClient } from "@/lib/appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import { AUTH_COOKIE } from "../constants";
import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from "../schemas";

const app = new Hono()
  .get(
    "/current",
    sessionMiddleware,
    (c) => {
      const user = c.get("user");

      return c.json({ data: user });
    }
  )

  .post(
    "/login",
    zValidator("json", loginSchema),
    async (c) => {
      const { email, password } = c.req.valid("json");

      const { account } = await createAdminClient();
      const session = await account.createEmailPasswordSession({
        email,
        password
      });

      setCookie(c, AUTH_COOKIE, session.secret, {
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        maxAge: 60 * 60 * 24 * 30,
      });

      return c.json({ success: true });
    }
  )

  .post(
    "/register",
    zValidator("json", registerSchema),
    async (c) => {
      const { name, email, password } = c.req.valid("json");


      const { account } = await createAdminClient();
      await account.create({
        userId: ID.unique(),
        email,
        password,
        name,
      });

      const session = await account.createEmailPasswordSession({
        email,
        password
      });

      setCookie(c, AUTH_COOKIE, session.secret, {
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        maxAge: 60 * 60 * 24 * 30,
      });

      return c.json({ success: true });
    }
  )

  .post(
    "/forgot-password",
    zValidator("json", forgotPasswordSchema),
    async (c) => {
      const { email } = c.req.valid("json");

      const { account } = await createAdminClient();

      await account.createRecovery({
        email,
        url: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
      });

      return c.json({ success: true });
    }
  )

  .post(
    "/reset-password",
    zValidator("json", resetPasswordSchema),
    async (c) => {
      const { userId, secret, password } = c.req.valid("json");

      const { account } = await createAdminClient();

      await account.updateRecovery({
        userId,
        secret,
        password,
      });

      return c.json({ success: true });
    }
  )

  .post("/logout", sessionMiddleware, async (c) => {
    const account = c.get("account")

    deleteCookie(c, AUTH_COOKIE);
    await account.deleteSession({
      sessionId: "current",
    });

    return c.json({ success: true });
  });

export default app;