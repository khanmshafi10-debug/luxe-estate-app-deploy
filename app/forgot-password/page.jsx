import dynamic from 'next/dynamic';

const ForgotClient = dynamic(() => import('./ForgotClient'), { ssr: false });

export default function ForgotPasswordPage() {
  return <ForgotClient />;
}
