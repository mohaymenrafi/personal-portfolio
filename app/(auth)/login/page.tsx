'use client';

import { Suspense, useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof schema>;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requested = searchParams.get('callbackUrl');
  // Only allow same-site paths, so the login page can't be used to bounce
  // someone to another domain (e.g. ?callbackUrl=//evil.com).
  const callbackUrl =
    requested && requested.startsWith('/') && !requested.startsWith('//')
      ? requested
      : '/admin/posts';
  const [error, setError] = useState<string | null>(null);
  const [isRedirecting, startRedirect] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: FormValues) {
    setError(null);
    const { error: signInError } = await signIn.email({
      email: values.email,
      password: values.password,
    });

    if (signInError) {
      setError(signInError.message ?? 'Invalid credentials');
      return;
    }

    // replace (not push + refresh): one navigation, no extra re-render, and
    // the transition keeps the button in its pending state until the admin
    // page has actually rendered.
    startRedirect(() => router.replace(callbackUrl));
  }

  const busy = form.formState.isSubmitting || isRedirecting;

  return (
    <div className="w-full max-w-sm space-y-6 p-8 border border-border rounded-lg bg-card">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Admin login</h1>
        <p className="text-sm text-muted-foreground">Sign in to manage your blog</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={busy}
          >
            {isRedirecting ? 'Opening admin…' : busy ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
