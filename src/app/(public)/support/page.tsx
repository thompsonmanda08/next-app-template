import Logo from '@/components/base/logo';
import SupportForm from '@/components/forms/support-form';

import AuthLayout from '../../(auth)/layout';

async function Support() {
  return (
    <AuthLayout>
      <div className="flex flex-col items-center rounded-t-2xl border-b-0 bg-[radial-gradient(circle_at_bottom,var(--tw-gradient-stops))] from-black/40 via-black/5 to-transparent p-6 pb-10 pt-24">
        <Logo className="scale-[1.5] mb-4" />
        <h2
          className={
            'w-full text-center text-[clamp(18px,18px+1vw,48px)] font-bold text-foreground'
          }
        >
          Contact Support
        </h2>
        <p className="mb-0 text-center text-muted-foreground">
          Need help with something?
        </p>
      </div>
      <SupportForm />
    </AuthLayout>
  );
}

export default Support;
