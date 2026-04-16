'use client';

import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { SignInDto } from '@/lib/api/models';
import { signInSchema } from '@/lib/api/schemas/auth.schema';
import { authClient } from '@/lib/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

export default function SignInPage() {
  const {
    register,
    handleSubmit,
    setError,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<SignInDto>({
    resolver: zodResolver(signInSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (data: SignInDto) => {
    try {
    } catch {}
  };

  return (
    <div className='bg-white rounded-2xl shadow-sm border border-gray-100 p-10 w-full max-w-sm'>
      <div className='mb-8'>
        <div className='w-8 h-8 rounded-full bg-gray-900 mb-6' />
        <h1 className='text-2xl font-semibold text-gray-900 tracking-tight mb-1'>
          Welcome back
        </h1>
        <p className='text-sm text-gray-400'>Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <Field data-invalid={!!errors.email}>
          <FieldLabel
            htmlFor='email'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Email
          </FieldLabel>
          <Input
            {...register('email')}
            aria-invalid={!!errors.email}
            disabled={isSubmitting}
            id='email'
            type='email'
            placeholder='you@example.com'
          />
          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel
            htmlFor='password'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Password
          </FieldLabel>
          <Input
            {...register('password')}
            aria-invalid={!!errors.password}
            disabled={isSubmitting}
            id='password'
            type='password'
            placeholder='••••••••'
          />{' '}
          {errors.password && (
            <FieldError>{errors.password.message}</FieldError>
          )}
        </Field>

        <button
          disabled={isSubmitting}
          type='submit'
          className='mt-2 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition cursor-pointer'
        >
          Sign in
        </button>
      </form>

      <p className='mt-6 text-center text-sm text-gray-400'>
        Don&apos;t have an account?{' '}
        <Link
          href='/auth/sign-up'
          className='text-gray-900 font-medium hover:underline'
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
