import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className='bg-white rounded-2xl shadow-sm border border-gray-100 p-10 w-full max-w-sm'>
      <div className='mb-8'>
        <div className='w-8 h-8 rounded-full bg-gray-900 mb-6' />
        <h1 className='text-2xl font-semibold text-gray-900 tracking-tight mb-1'>
          Create account
        </h1>
        <p className='text-sm text-gray-400'>Get started for free</p>
      </div>

      <form className='flex flex-col gap-4'>
        <div className='grid grid-cols-2 gap-3'>
          <Field>
            <FieldLabel
              htmlFor='firstName'
              className='text-xs font-medium text-gray-500 uppercase tracking-wide'
            >
              First name
            </FieldLabel>
            <Input id='firstName' type='firstName' placeholder='John' />
          </Field>
          <Field>
            <FieldLabel
              htmlFor='lastName'
              className='text-xs font-medium text-gray-500 uppercase tracking-wide'
            >
              Last name
            </FieldLabel>
            <Input id='lastName' type='lastName' placeholder='Doe' />
          </Field>
        </div>

        <Field>
          <FieldLabel
            htmlFor='email'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Email
          </FieldLabel>
          <Input
            id='email'
            type='email'
            placeholder='you@example.com'
            autoComplete='off'
          />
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

        <Field>
          <FieldLabel
            htmlFor='confirmPassword'
            className='text-xs font-medium text-gray-500 uppercase tracking-wide'
          >
            Confirm password
          </FieldLabel>
          <Input
            id='confirmPassword'
            type='confirmPassword'
            placeholder='••••••••'
          />
        </Field>

        <button
          type='submit'
          className='mt-2 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition cursor-pointer'
        >
          Create account
        </button>
      </form>

      <p className='mt-6 text-center text-sm text-gray-400'>
        Already have an account?{' '}
        <Link
          href='/auth/sign-in'
          className='text-gray-900 font-medium hover:underline'
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
