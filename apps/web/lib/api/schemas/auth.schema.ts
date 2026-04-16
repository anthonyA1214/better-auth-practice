import { z } from 'zod';
import { SignUpBody, SignInBody } from '../endpoints/auth/auth.zod';

export const signUpSchema = SignUpBody.extend({
  firstName: z
    .string()
    .refine((val) => val.length > 0, {
      message: 'First name is required.',
      abort: true,
    })
    .refine((val) => val.length <= 50, {
      message: 'First name must be at most 50 characters.',
      abort: true,
    }),
  lastName: z
    .string()
    .refine((val) => val.length > 0, {
      message: 'Last name is required.',
      abort: true,
    })
    .refine((val) => val.length <= 50, {
      message: 'Last name must be at most 50 characters.',
      abort: true,
    }),
  email: z.email('Please enter a valid email address.'),
  password: z
    .string()
    .refine((val) => val.length >= 8, {
      message: 'Password must be at least 8 characters.',
      abort: true,
    })
    .refine((val) => /[A-Z]/.test(val), {
      message: 'Password must contain at least one uppercase letter.',
      abort: true,
    })
    .refine((val) => /[a-z]/.test(val), {
      message: 'Password must contain at least one lowercase letter.',
      abort: true,
    })
    .refine((val) => /[0-9]/.test(val), {
      message: 'Password must contain at least one number.',
      abort: true,
    })
    .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
      message: 'Password must contain at least one special character.',
      abort: true,
    }),
  confirmPassword: z.string(),
})
  .refine(
    (data) => {
      return data.confirmPassword.length > 0;
    },
    {
      error: 'Confirm password is required.',
      path: ['confirmPassword'],
    },
  )
  .refine(
    (data) => {
      if (!data.confirmPassword) return true; // skip if empty
      return data.password === data.confirmPassword;
    },
    {
      error: 'Passwords do not match.',
      path: ['confirmPassword'],
    },
  );

export type SignUpDto = z.infer<typeof signUpSchema>;

export const signInSchema = SignInBody.extend({
  email: z.email('Please enter a valid email address.'),
  password: z.string().refine((val) => val.length > 0, {
    message: 'Password is required.',
    abort: true,
  }),
});
