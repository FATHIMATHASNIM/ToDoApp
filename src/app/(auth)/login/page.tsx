'use client';

import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    document.cookie = "username=student";
    router.push('/dashboard');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>Login</h2>
      <button onClick={handleLogin} style={{ padding: '10px 20px', background: 'blue', color: 'white', border: 'none' }}>
        Login as student
      </button>
    </div>
  );
}