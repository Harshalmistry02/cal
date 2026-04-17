'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { appRoutes } from '@/lib/routes';

export default function LoginForm() {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isNavigating, startTransition] = useTransition();

  const isBusy = isSubmitting || isNavigating;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedMobile = mobile.trim();
    const normalizedPassword = password.trim();

    if (normalizedMobile.length !== 10 || normalizedPassword.length === 0) {
      toast.error('Enter a valid 10-digit mobile number and password.');
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 300);
    });

    toast.success('Signed in successfully');

    startTransition(() => {
      router.replace(appRoutes.student.dashboard);
    });
  };

  return (
    <form className='space-y-5' onSubmit={handleSubmit} aria-busy={isBusy} noValidate>
      <div className='space-y-2'>
        <Label htmlFor='login-mobile'>Mobile Number</Label>
        <Input
          id='login-mobile'
          type='tel'
          inputMode='numeric'
          autoComplete='tel'
          placeholder='10-digit registered number'
          value={mobile}
          onChange={(event) => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))}
          maxLength={10}
          pattern='[0-9]{10}'
          required
          aria-describedby='mobile-hint'
        />
        <p id='mobile-hint' className='rc-micro'>
          Use the number registered with your institution
        </p>
      </div>

      <div className='space-y-2'>
        <Label htmlFor='login-password'>Password</Label>
        <div className='relative'>
          <Input
            id='login-password'
            type={showPassword ? 'text' : 'password'}
            autoComplete='current-password'
            placeholder='Your password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className='pr-10'
          />
          <button
            type='button'
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className='absolute right-3 top-1/2 -translate-y-1/2 text-[var(--rc-meta)] transition-colors hover:text-[var(--rc-heading)]'
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
          </button>
        </div>
      </div>

      <Button className='w-full' type='submit' disabled={isBusy} aria-disabled={isBusy}>
        {isBusy ? 'Signing in…' : 'Login to Dashboard'}
      </Button>

      <Button variant='link' type='button' className='w-full justify-center text-[var(--rc-meta)]'>
        Forgot Password?
      </Button>
    </form>
  );
}
