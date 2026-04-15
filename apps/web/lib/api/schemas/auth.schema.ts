import { z } from 'zod';
import { SignUpBody } from '../endpoints/auth/auth.zod';

export const signUpSchema = SignUpBody.extend({
  firstName: SignUpBody.shape.firstName
    .refine((val) => val.length > 0, {
      message: 'First name is required.',
      abort: true,
    })
    .refine((val) => val.length <= 50, {
      message: 'First name must be at most 50 characters.',
      abort: true,
    }),
  lastName: SignUpBody.shape.lastName
    .refine((val) => val.length > 0, {
      message: 'Last name is required.',
      abort: true,
    })
    .refine((val) => val.length <= 50, {
      message: 'Last name must be at most 50 characters.',
      abort: true,
    }),
  email: z.email('please enter a valid email address.'),
  password: SignUpBody.shape.password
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
  confirmPassword: z.string().refine((val) => val.length >= 8, {
    message: 'Confirm password must be at least 8 characters.',
    abort: true,
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword'],
});
