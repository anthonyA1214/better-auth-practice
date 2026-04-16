import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { SignUpDto, signUpSchema } from '@/lib/api/schemas/auth.schema';
import { authClient } from '@/lib/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    setError,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<SignUpDto>({
    resolver: zodResolver(signUpSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (formData: SignUpDto) => {
    const { data, error } = await authClient.signUp.email({
      name: `${formData.firstName} ${formData.lastName}`, // required
      email: `${formData.email}`, // required
      password: `${formData.password}`, // required
      callbackURL: 'http://localhost:3000',
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
      <div className='grid grid-cols-2 gap-3'>
        <Field data-invalid={!!errors.firstName}>
          <FieldLabel htmlFor='firstName'>First name</FieldLabel>
          <Input
            {...register('firstName')}
            aria-invalid={!!errors.firstName}
            disabled={isSubmitting}
            id='firstName'
            type='firstName'
            placeholder='John'
          />
          {errors.firstName && (
            <FieldError>{errors.firstName.message}</FieldError>
          )}
        </Field>
        <Field data-invalid={!!errors.lastName}>
          <FieldLabel htmlFor='lastName'>Last name</FieldLabel>
          <Input
            {...register('lastName')}
            aria-invalid={!!errors.lastName}
            disabled={isSubmitting}
            id='lastName'
            type='lastName'
            placeholder='Doe'
          />
          {errors.lastName && (
            <FieldError>{errors.lastName.message}</FieldError>
          )}
        </Field>
      </div>

      <Field data-invalid={!!errors.email}>
        <FieldLabel htmlFor='email'>Email</FieldLabel>
        <Input
          {...register('email')}
          aria-invalid={!!errors.email}
          disabled={isSubmitting}
          id='email'
          type='email'
          placeholder='you@example.com'
          autoComplete='off'
        />
        {errors.email && <FieldError>{errors.email.message}</FieldError>}
      </Field>

      <Field data-invalid={!!errors.password}>
        <FieldLabel htmlFor='password'>Password</FieldLabel>
        <Input
          {...register('password')}
          aria-invalid={!!errors.password}
          disabled={isSubmitting}
          id='password'
          type='password'
          placeholder='••••••••'
        />
        {errors.password && <FieldError>{errors.password.message}</FieldError>}
      </Field>

      <Field data-invalid={!!errors.confirmPassword}>
        <FieldLabel htmlFor='confirmPassword'>Confirm password</FieldLabel>
        <Input
          {...register('confirmPassword')}
          aria-invalid={!!errors.confirmPassword}
          disabled={isSubmitting}
          id='confirmPassword'
          type='password'
          placeholder='••••••••'
        />
        {errors.confirmPassword && (
          <FieldError>{errors.confirmPassword.message}</FieldError>
        )}
      </Field>

      <button
        disabled={isSubmitting}
        type='submit'
        className='mt-2 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition cursor-pointer'
      >
        Create account
      </button>
    </form>
  );
}
