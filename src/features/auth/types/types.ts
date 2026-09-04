import type { z } from "zod";

import { loginSchema } from "../schemas";

export type SignInFormValues = z.infer<typeof loginSchema>;