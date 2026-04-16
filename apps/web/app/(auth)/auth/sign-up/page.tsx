'use client';

import Link from 'next/link';
import SignUpForm from './sign-up-form';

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

      {/*signupform*/}
      <SignUpForm />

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
