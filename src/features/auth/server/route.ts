import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { deleteCookie, setCookie } from "hono/cookie";
import { AppwriteException, ID } from "node-appwrite";

import { createAdminClient } from "@/lib/appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import { AUTH_COOKIE } from "../constants";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "../schemas";

type AuthErrorType =
  | "user_invalid_credentials"
  | "user_blocked"
  | "user_already_exists"
  | "user_email_already_exists"
  | "user_invalid_token"
  | "user_invalid_code"
  | "user_session_not_found"
  | "password_recently_used"
  | "user_password_reset_required"
  | "general_rate_limit_exceeded";

const getAuthError = (
  error: unknown,
  fallbackMessage: string
): {
  message: string;
  status: 400 | 401 | 403 | 404 | 409 | 429 | 500 | 503;
} => {
  if (!(error instanceof AppwriteException)) {
    console.error(error);

    return {
      message: fallbackMessage,
      status: 500,
    };
  }

  console.error({
    code: error.code,
    type: error.type,
    message: error.message,
  });

  switch (error.type as AuthErrorType) {
    case "user_invalid_credentials":
      return {
        message: "The email or password you entered is incorrect.",
        status: 401,
      };

    case "user_blocked":
      return {
        message:
          "Your account has been blocked. Please contact support.",
        status: 403,
      };

    case "user_already_exists":
    case "user_email_already_exists":
      return {
        message: "An account with this email already exists.",
        status: 409,
      };

    case "user_invalid_token":
      return {
        message:
          "The password reset link is invalid or has expired.",
        status: 401,
      };

    case "user_invalid_code":
      return {
        message:
          "The password reset link is invalid or has expired.",
        status: 401,
      };

    case "user_session_not_found":
      return {
        message:
          "Your session has expired. Please sign in again.",
        status: 401,
      };

    case "password_recently_used":
      return {
        message:
          "You recently used this password. Please choose a different password.",
        status: 400,
      };

    case "user_password_reset_required":
      return {
        message:
          "You need to reset your password before signing in.",
        status: 401,
      };

    case "general_rate_limit_exceeded":
      return {
        message:
          "Too many attempts. Please wait a moment and try again.",
        status: 429,
      };

    default:
      if (error.code >= 500) {
        return {
          message:
            "Something went wrong on the server. Please try again later.",
          status: 500,
        };
      }

      return {
        message: fallbackMessage,
        status: 400,
      };
  }
};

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
    zValidator("json", loginSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          {
            error:
              result.error.issues[0]?.message ??
              "Invalid login information.",
          },
          400
        );
      }
    }),
    async (c) => {
      const { email, password } = c.req.valid("json");

      try {
        const { account } = await createAdminClient();

        const session = await account.createEmailPasswordSession({
          email,
          password,
        });

        setCookie(c, AUTH_COOKIE, session.secret, {
          path: "/",
          httpOnly: true,
          secure: true,
          sameSite: "Strict",
          maxAge: 60 * 60 * 24 * 30,
        });

        return c.json({ success: true });
      } catch (error) {
        const { message, status } = getAuthError(
          error,
          "Unable to log in. Please try again later." 
        );

        return c.json(
          {
            error: message,
          },
          status
        );
      }
    }
  )

  .post(
    "/register",
    zValidator("json", registerSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          {
            error:
              result.error.issues[0]?.message ??
              "Invalid registration information.",
          },
          400
        );
      }
    }),
    async (c) => {
      const { name, email, password } = c.req.valid("json");

      try {
        const { account } = await createAdminClient();

        await account.create({
          userId: ID.unique(),
          email,
          password,
          name,
        });

        const session =
          await account.createEmailPasswordSession({
            email,
            password,
          });

        setCookie(c, AUTH_COOKIE, session.secret, {
          path: "/",
          httpOnly: true,
          secure: true,
          sameSite: "Strict",
          maxAge: 60 * 60 * 24 * 30,
        });

        return c.json({ success: true });
      } catch (error) {
        const { message, status } = getAuthError(
          error,
          "Unable to create your account. Please try again later."
        );

        return c.json(
          {
            error: message,
          },
          status
        );
      }
    }
  )

  .post(
    "/forgot-password",
    zValidator("json", forgotPasswordSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          {
            error:
              result.error.issues[0]?.message ??
              "Invalid email address.",
          },
          400
        );
      }
    }),
    async (c) => {
      const { email } = c.req.valid("json");

      try {
        const { account } = await createAdminClient();

        await account.createRecovery({
          email,
          url: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
        });

        return c.json({ success: true });
      } catch (error) {
        /**
         * We intentionally do not reveal whether
         * the email exists or not.
         *
         * This prevents account/email enumeration.
         */
        console.error(error);

        return c.json({
          success: true,
        });
      }
    }
  )

  .post(
    "/reset-password",
    zValidator("json", resetPasswordSchema, (result, c) => {
      if (!result.success) {
        return c.json(
          {
            error:
              result.error.issues[0]?.message ??
              "Invalid password reset information.",
          },
          400
        );
      }
    }),
    async (c) => {
      const { userId, secret, password } =
        c.req.valid("json");

      try {
        const { account } = await createAdminClient();

        await account.updateRecovery({
          userId,
          secret,
          password,
        });

        return c.json({ success: true });
      } catch (error) {
        const { message, status } = getAuthError(
          error,
          "Unable to reset your password. Please try again later."
        );

        return c.json(
          {
            error: message,
          },
          status
        );
      }
    }
  )

  .post(
    "/logout",
    sessionMiddleware,
    async (c) => {
      try {
        const account = c.get("account");

        await account.deleteSession({
          sessionId: "current",
        });

        deleteCookie(c, AUTH_COOKIE);

        return c.json({ success: true });
      } catch (error) {
        const { message, status } = getAuthError(
          error,
          "Unable to log out. Please try again."
        );

        return c.json(
          {
            error: message,
          },
          status
        );
      }
    }
  );

app.onError((error, c) => {
  console.error("[AUTH ERROR]", error);

  return c.json(
    {
      error:
        "Something went wrong on the server. Please try again later.",
    },
    500
  );
});

export default app;