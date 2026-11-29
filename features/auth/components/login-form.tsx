'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { appRoutes } from '@/lib/routes';
import { cn } from '@/lib/utils';

interface FieldErrors {
  mobile?: string;
  password?: string;
}

const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'] as const;

function getPasswordStrength(password: string) {
  if (!password) return 0;

  let score = 1;

  if (password.length >= 8) score += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
  if (password.length >= 12 || /[^A-Za-z0-9]/.test(password)) score += 1;

  return Math.min(score, 3);
}

export default function LoginForm() {
  const router = useRouter();
  const [mobile, setMobile] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isNavigating, startTransition] = React.useTransition();
  const mobileRef = React.useRef<HTMLInputElement>(null);
  const passwordRef = React.useRef<HTMLInputElement>(null);

  const isBusy = isSubmitting || isNavigating;
  const passwordStrength = getPasswordStrength(password);
  const strengthLabel = strengthLabels[passwordStrength];

  const validate = () => {
    const nextErrors: FieldErrors = {};

    if (mobile.length === 0) {
      nextErrors.mobile = 'Enter your registered mobile number.';
    } else if (mobile.length !== 10) {
      nextErrors.mobile = 'Mobile number must be exactly 10 digits.';
    }

    if (password.trim().length === 0) {
      nextErrors.password = 'Enter your password to continue.';
    }

    setErrors(nextErrors);

    if (nextErrors.mobile) {
      mobileRef.current?.focus();
      return false;
    }

    if (nextErrors.password) {
      passwordRef.current?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isBusy || !validate()) return;

    setIsSubmitting(true);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 650);
    });

    toast.success('Signed in successfully');

    startTransition(() => {
      router.replace(appRoutes.student.dashboard);
    });
  };

  return (
    <form
      className='animate-[rc-fade-up_0.3s_ease_both] space-y-5'
      onSubmit={handleSubmit}
      aria-busy={isBusy}
      noValidate
    >
      <div className='space-y-2'>
        <Label htmlFor='login-mobile'>Mobile Number</Label>
        <div className='relative'>
          <Input
            ref={mobileRef}
            id='login-mobile'
            type='tel'
            inputMode='numeric'
            autoComplete='tel'
            placeholder='10-digit registered number'
            value={mobile}
            onChange={(event) => {
              setMobile(event.target.value.replace(/\D/g, '').slice(0, 10));
              setErrors((previous) => ({ ...previous, mobile: undefined }));
            }}
            onBlur={() => {
              if (mobile.length > 0 && mobile.length !== 10) {
                setErrors((previous) => ({
                  ...previous,
                  mobile: 'Mobile number must be exactly 10 digits.',
                }));
              }
            }}
            maxLength={10}
            pattern='[0-9]{10}'
            required
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={cn('login-mobile-hint', errors.mobile && 'login-mobile-error')}
            className='pr-16 rc-tabular'
          />
          <span
            className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rc-micro rc-tabular text-[var(--rc-meta-muted)]'
            aria-hidden='true'
          >
            {mobile.length}/10
          </span>
        </div>
        {errors.mobile ? (
          <p
            id='login-mobile-error'
            role='alert'
            className='inline-flex items-center gap-1.5 rc-micro font-semibold text-[var(--rc-heading)]'
          >
            <AlertCircle className='h-3.5 w-3.5 shrink-0' aria-hidden='true' />
            {errors.mobile}
          </p>
        ) : null}
        <p id='login-mobile-hint' className='rc-micro'>
          Use the number registered with your institution
        </p>
      </div>

      <div className='space-y-2'>
        <Label htmlFor='login-password'>Password</Label>
        <div className='relative'>
          <Input
            ref={passwordRef}
            id='login-password'
            type={showPassword ? 'text' : 'password'}
            autoComplete='current-password'
            placeholder='Your password'
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((previous) => ({ ...previous, password: undefined }));
            }}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : 'login-password-strength'}
            className='pr-12'
          />
          <button
            type='button'
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className='absolute right-0 top-0 grid h-full w-11 place-items-center rounded-r-[8px] text-[var(--rc-meta)] transition-colors duration-150 hover:text-[var(--rc-heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]'
            onClick={() => setShowPassword((previous) => !previous)}
          >
            {showPassword ? (
              <EyeOff className='h-4 w-4' aria-hidden='true' />
            ) : (
              <Eye className='h-4 w-4' aria-hidden='true' />
            )}
          </button>
        </div>

        {errors.password ? (
          <p
            id='login-password-error'
            role='alert'
            className='inline-flex items-center gap-1.5 rc-micro font-semibold text-[var(--rc-heading)]'
          >
            <AlertCircle className='h-3.5 w-3.5 shrink-0' aria-hidden='true' />
            {errors.password}
          </p>
        ) : null}

        <div id='login-password-strength' aria-live='polite'>
          {password.length > 0 ? (
            <div className='space-y-1.5'>
              <div
                className='flex items-center gap-1'
                role='meter'
                aria-valuemin={0}
                aria-valuemax={3}
                aria-valuenow={passwordStrength}
                aria-label={`Password strength: ${strengthLabel}`}
              >
                {[0, 1, 2].map((segment) => (
                  <span
                    key={segment}
                    aria-hidden='true'
                    className={cn(
                      'h-1 flex-1 rounded-full transition-colors duration-200',
                      segment < passwordStrength ? 'bg-[var(--rc-heading)]' : 'bg-[var(--rc-surface-muted)]',
                    )}
                  />
                ))}
              </div>
              <p className='rc-micro' aria-hidden='true'>
                Password strength: <span className='font-semibold text-[var(--rc-heading)]'>{strengthLabel}</span>
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <Button className='w-full' type='submit' disabled={isBusy} aria-disabled={isBusy}>
        {isBusy ? (
          <span className='inline-flex items-center gap-2'>
            <span>Signing in</span>
            <span className='inline-flex items-center gap-0.5' aria-hidden='true'>
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className='h-1 w-1 animate-[rc-dot_1s_ease-in-out_infinite] rounded-full bg-current'
                  style={{ animationDelay: `${dot * 150}ms` }}
                />
              ))}
            </span>
          </span>
        ) : (
          'Login to Dashboard'
        )}
      </Button>

      <Button variant='link' type='button' className='w-full justify-center text-[var(--rc-meta)]'>
        Forgot Password?
      </Button>
    </form>
  );
}
