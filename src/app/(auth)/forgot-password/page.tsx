'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
// Note: Replace with actual auth actions implementation
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from '@heroui/react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!email || !email.trim()) {
      setMessage('Please provide your email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate reset email sending - replace with actual implementation
      const response = { success: true };

      if (response.success) {
        router.push('/login');
        toast.success('Success', {
          description: 'Password reset link sent successfully!',
        });
      } else {
        toast.danger('Error', { description: 'Failed to send reset email' });
        setMessage('Error: Failed to send reset email');
      }
    } catch (error) {
      toast.danger('Error', { description: 'An unexpected error occurred' });
      setMessage('Error: An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-light text-foreground mb-2">
          Forgot <span className="font-bold">Password</span>
        </h1>
        <p className="text-muted-foreground">
          We&apos;ll email you a reset link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 w-full">
        <Input
          type="email"
          id="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          description="Enter your email address to receive a reset link."
          required
          isDisabled={isSubmitting}
        />
        <Button
          type="submit"
          isDisabled={isSubmitting}
          isPending={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? 'Sending...' : 'Send Reset Link'}
        </Button>

        {message && (
          <div
            className={`mt-4 p-4 rounded-lg text-center ${
              message.includes('🎉') || message.includes('successfully')
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message}
          </div>
        )}
      </form>

      <div className="mt-8 text-center">
        <p className="text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link
            href="/register"
            className="text-foreground font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Oh! I remember my password
        </Link>
      </div>
    </div>
  );
}
