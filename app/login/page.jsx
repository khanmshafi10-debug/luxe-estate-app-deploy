import dynamic from 'next/dynamic';

/* ssr: false = NEVER render on server = zero hydration = zero removeChild error */
const LoginClient = dynamic(() => import('./LoginClient'), { ssr: false });

export default function LoginPage() {
  return <LoginClient />;
}
