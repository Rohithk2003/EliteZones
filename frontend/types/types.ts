import { z } from "zod";

export const newUserSchema = z.object({
  username: z
    .string()
    .min(3, {
      message: "Username is too short",
    })
    .max(255, {
      message: "Username should be at most 255 characters",
    }),
  password: z
    .string()
    .min(3, {
      message: "Password is too short",
    })
    .max(255, {
      message: "Password should be at most 255 characters",
    }),
});
export type newUser = z.infer<typeof newUserSchema>;
