import dynamic from 'next/dynamic';

/* ssr: false = NEVER render on server = zero hydration = zero removeChild error */
const SignupClient = dynamic(() => import('./SignupClient'), { ssr: false });

export default function SignupPage() {
  return <SignupClient />;
}
