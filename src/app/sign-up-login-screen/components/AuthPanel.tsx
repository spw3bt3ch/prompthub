'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { registerUser, loginUser } from '@/lib/auth';

type AuthMode = 'login' | 'signup';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface SignupFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const demoCredentials = {
  email: 'priya@prompthub.dev',
  password: 'Prompt#2026',
};

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded text-zinc-500 hover:text-zinc-300 transition-colors"
      aria-label="Copy to clipboard"
    >
      {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
    </button>
  );
}

export default function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loginForm = useForm<LoginFormData>({
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const signupForm = useForm<SignupFormData>({
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
  });

  const fillDemoCredentials = () => {
    loginForm.setValue('email', demoCredentials.email);
    loginForm.setValue('password', demoCredentials.password);
  };

  const handleLoginSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);

    const result = await loginUser(data.email, data.password);
    if (result.success) {
      toast.success('Welcome back to PromptHub!', { description: 'Redirecting to your feed...' });
      setTimeout(() => {
        window.location.href = '/blog-feed';
      }, 800);
    } else {
      toast.error(result.error || 'Invalid credentials');
      loginForm.setError('password', { message: result.error });
    }
  };

  const handleSignupSubmit = async (data: SignupFormData) => {
    if (data.password !== data.confirmPassword) {
      signupForm.setError('confirmPassword', { message: 'Passwords do not match.' });
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);

    const result = await registerUser(data.username, data.email, data.password);
    if (!result.success) {
      toast.error(result.error || 'Registration failed');
      if (result.error?.includes('email')) {
        signupForm.setError('email', { message: result.error });
      } else if (result.error?.includes('username')) {
        signupForm.setError('username', { message: result.error });
      }
      return;
    }

    // Auto-login after registration
    const loginResult = await loginUser(data.email, data.password);
    if (loginResult.success) {
      toast.success('Account created! Welcome to PromptHub.', {
        description: 'You can now write and share prompts.',
      });
      setTimeout(() => {
        window.location.href = '/blog-feed';
      }, 800);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Mobile logo */}
      <div className="flex items-center gap-2 mb-8 lg:hidden">
        <AppLogo size={28} />
        <span className="font-display text-base font-700 text-white">PromptHub</span>
      </div>

      {/* Mode toggle */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 mb-8">
        {(['login', 'signup'] as AuthMode[]).map((m) => (
          <button
            key={`mode-${m}`}
            onClick={() => { setMode(m); loginForm.clearErrors(); signupForm.clearErrors(); }}
            className={`flex-1 py-2 rounded-lg text-sm font-600 transition-all duration-200 ${
              mode === m
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {m === 'login' ? 'Sign in' : 'Create account'}
          </button>
        ))}
      </div>

      {/* Heading */}
      <div className="mb-7">
        <h2 className="font-display text-2xl font-700 text-white mb-1">
          {mode === 'login' ? 'Welcome back' : 'Join PromptHub'}
        </h2>
        <p className="text-sm text-zinc-500">
          {mode === 'login' ?'Sign in to access your feed, bookmarks, and notifications.' :'Create a free account to start writing and engaging with the community.'}
        </p>
      </div>

      {/* LOGIN FORM */}
      {mode === 'login' && (
        <form onSubmit={loginForm.handleSubmit(handleLoginSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-sm font-500 text-zinc-300 mb-1.5">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                loginForm.formState.errors.email ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
              }`}
              {...loginForm.register('email', {
                required: 'Email is required.',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
              })}
            />
            {loginForm.formState.errors.email?.message && loginForm.formState.errors.email.message.trim() && (
              <p className="mt-1.5 text-xs text-rose-400">{loginForm.formState.errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="block text-sm font-500 text-zinc-300">
                Password
              </label>
              <button type="button" onClick={() => toast.info('Password reset instructions sent to your email.')} className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Your password"
                className={`w-full px-3.5 py-2.5 pr-10 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                  loginForm.formState.errors.password ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
                }`}
                {...loginForm.register('password', { required: 'Password is required.' })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {loginForm.formState.errors.password && (
              <p className="mt-1.5 text-xs text-rose-400">{loginForm.formState.errors.password.message}</p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2">
            <input
              id="remember-me"
              type="checkbox"
              className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 accent-violet-500 cursor-pointer"
              {...loginForm.register('rememberMe')}
            />
            <label htmlFor="remember-me" className="text-sm text-zinc-400 cursor-pointer">
              Keep me signed in
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-600 text-sm transition-all duration-150 active:scale-[0.98]"
            style={{ minHeight: '42px' }}
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                Sign in to PromptHub
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>
      )}

      {/* SIGNUP FORM */}
      {mode === 'signup' && (
        <form onSubmit={signupForm.handleSubmit(handleSignupSubmit)} className="space-y-5">
          {/* Username */}
          <div>
            <label htmlFor="signup-username" className="block text-sm font-500 text-zinc-300 mb-1.5">
              Username
              <span className="text-rose-400 ml-0.5">*</span>
            </label>
            <p className="text-xs text-zinc-500 mb-1.5">This will be your public handle on PromptHub.</p>
            <input
              id="signup-username"
              type="text"
              autoComplete="username"
              placeholder="your_handle"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                signupForm.formState.errors.username ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
              }`}
              {...signupForm.register('username', {
                required: 'Username is required.',
                minLength: { value: 3, message: 'Username must be at least 3 characters.' },
                pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, and underscores allowed.' },
              })}
            />
            {signupForm.formState.errors.username && (
              <p className="mt-1.5 text-xs text-rose-400">{signupForm.formState.errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="signup-email" className="block text-sm font-500 text-zinc-300 mb-1.5">
              Email address
              <span className="text-rose-400 ml-0.5">*</span>
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                signupForm.formState.errors.email ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
              }`}
              {...signupForm.register('email', {
                required: 'Email is required.',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
              })}
            />
            {signupForm.formState.errors.email && (
              <p className="mt-1.5 text-xs text-rose-400">{signupForm.formState.errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="signup-password" className="block text-sm font-500 text-zinc-300 mb-1.5">
              Password
              <span className="text-rose-400 ml-0.5">*</span>
            </label>
            <p className="text-xs text-zinc-500 mb-1.5">Minimum 8 characters. Use a mix of letters and numbers.</p>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Create a strong password"
                className={`w-full px-3.5 py-2.5 pr-10 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                  signupForm.formState.errors.password ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
                }`}
                {...signupForm.register('password', {
                  required: 'Password is required.',
                  minLength: { value: 8, message: 'Password must be at least 8 characters.' },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {signupForm.formState.errors.password && (
              <p className="mt-1.5 text-xs text-rose-400">{signupForm.formState.errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="signup-confirm-password" className="block text-sm font-500 text-zinc-300 mb-1.5">
              Confirm password
              <span className="text-rose-400 ml-0.5">*</span>
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Repeat your password"
                className={`w-full px-3.5 py-2.5 pr-10 rounded-lg bg-zinc-900 border text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${
                  signupForm.formState.errors.confirmPassword ? 'border-rose-500' : 'border-zinc-700 hover:border-zinc-600'
                }`}
                {...signupForm.register('confirmPassword', { required: 'Please confirm your password.' })}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {signupForm.formState.errors.confirmPassword && (
              <p className="mt-1.5 text-xs text-rose-400">{signupForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Terms */}
          <p className="text-xs text-zinc-500 leading-relaxed">
            By creating an account you agree to our{' '}
            <span className="text-violet-400 cursor-pointer hover:underline">Terms of Service</span> and{' '}
            <span className="text-violet-400 cursor-pointer hover:underline">Privacy Policy</span>.
          </p>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-600 text-sm transition-all duration-150 active:scale-[0.98]"
            style={{ minHeight: '42px' }}
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                <Sparkles size={14} />
                Create my free account
              </>
            )}
          </button>
        </form>
      )}

      {/* Demo credentials box — login only */}
      {mode === 'login' && (
        <div className="mt-6 p-4 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50">
          <p className="text-xs font-600 text-zinc-400 mb-3 uppercase tracking-wide">Demo account</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-zinc-500 w-16 shrink-0">Email</span>
              <span className="text-xs text-zinc-300 font-mono flex-1 truncate">{demoCredentials.email}</span>
              <CopyButton value={demoCredentials.email} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-zinc-500 w-16 shrink-0">Password</span>
              <span className="text-xs text-zinc-300 font-mono flex-1">••••••••••</span>
              <CopyButton value={demoCredentials.password} />
            </div>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="mt-3 w-full py-1.5 rounded-lg border border-zinc-700 hover:border-violet-500/50 text-xs text-zinc-400 hover:text-violet-300 font-medium transition-all duration-150 hover:bg-violet-500/5"
          >
            Fill demo credentials
          </button>
        </div>
      )}

      {/* Switch mode link */}
      <p className="mt-6 text-center text-sm text-zinc-500">
        {mode === 'login' ? (
          <>
            New to PromptHub?{' '}
            <button onClick={() => setMode('signup')} className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Create a free account
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button onClick={() => setMode('login')} className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Sign in
            </button>
          </>
        )}
      </p>

      {/* Back to homepage */}
      <div className="mt-4 text-center">
        <Link href="/homepage" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
          ← Back to homepage
        </Link>
      </div>
    </div>
  );
}