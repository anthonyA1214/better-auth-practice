import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

export default function SignInPage() {
  return (
    <div className='bg-white rounded-2xl shadow-sm border border-gray-100 p-10 w-full max-w-sm'>
      <div className='mb-8'>
        <div className='w-8 h-8 rounded-full bg-gray-900 mb-6' />
        <h1 className='text-2xl font-semibold text-gray-900 tracking-tight mb-1'>
          Welcome back
        </h1>
        <p className='text-sm text-gray-400'>Sign in to your account</p>
      </div>

      <form className='flex flex-col gap-4'>
        <Field>
          <FieldLabel
            htmlFor='email'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Email
          </FieldLabel>
          <Input id='email' type='email' placeholder='you@example.com' />
        </Field>

        <Field>
          <FieldLabel
            htmlFor='password'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Password
          </FieldLabel>
          <Input id='password' type='password' placeholder='••••••••' />
        </Field>

        <button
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
