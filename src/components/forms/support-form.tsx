'use client';
import { toast } from '@heroui/react';
import { useState } from 'react';

import { Button } from '../ui/button';
import { Input } from '../ui/input';

function SupportForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleOnSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const mobileNumber = formData.get('MobileNumber')?.toString().trim();
    const fullName = formData.get('FullName')?.toString().trim();
    const email = formData.get('Email')?.toString().trim();
    const message = formData.get('Message')?.toString().trim();

    try {
      // const response = { ok: false };
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({ ok: true });
        }, 3000);
      });

      if (response) {
        form.reset();

        toast.success('Success', {
          description: 'Message was sent Successfully!',
        });
      }
    } catch (error) {
      toast.danger('Error', { description: 'Message could not be sent' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {' '}
      <div className="mx-auto max-w-lg p-6 bg-background rounded-lg shadow-xs border">
        <form
          className="mx-auto flex w-full max-w-md flex-col gap-4"
          onSubmit={handleOnSubmit}
        >
          <Input
            required
            label="Full Name"
            name="FullName"
            autoComplete="name"
            placeholder="Jane Doe"
          />
          <Input
            required
            label="Business Name"
            name="BusinessName"
            autoComplete="organization"
            placeholder="Acme Ltd"
          />

          <Input
            required
            label="Mobile Number"
            name="MobileNumber"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            type="tel"
          />
          <Input
            required
            label="Email Address"
            name="Email"
            autoComplete="email"
            placeholder="jane@example.com"
            type="email"
          />
          <div>
            <label
              className="block text-sm font-medium leading-6 text-foreground"
              htmlFor="message"
            >
              Message
            </label>
            <div className="mt-2">
              <textarea
                required
                className="block w-full rounded-md border-0 bg-transparent px-3 py-1.5 text-foreground shadow-xs ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary/80 sm:text-sm sm:leading-6"
                defaultValue={''}
                id="message"
                name="Message"
                rows={4}
              />
            </div>
          </div>
          <Button
            isDisabled={isLoading}
            isPending={isLoading}
            loadingText={'Sending...'}
            type="submit"
          >
            Send
          </Button>
        </form>
      </div>
    </>
  );
}

export default SupportForm;
