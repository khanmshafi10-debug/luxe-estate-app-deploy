import dynamic from 'next/dynamic';

const ResetClient = dynamic(() => import('./ResetClient'), { ssr: false });

export default function ResetPasswordPage() {
  return <ResetClient />;
}
