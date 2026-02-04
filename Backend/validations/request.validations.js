const { z } = require("zod");

const signupPostBodyRequestSchema = z.object({
  firstname: z.string().min(1, "First name is required"),
  lastname: z.string().optional(),
  email: z.string().email("Invalid email address"),
  age: z.number().int().positive(),
  password: z.string().min(7, "Password must be at least 7 characters"),
});

const loginPostBodyRequestSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(7, "Password must be at least 7 characters"),
});


const shortnePostRequestBodySchema = z.object({
  url:z.string().url(),
})
module.exports = {
  signupPostBodyRequestSchema,
  loginPostBodyRequestSchema,
  shortnePostRequestBodySchema
};
