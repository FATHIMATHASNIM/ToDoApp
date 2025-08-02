import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Smart To-Do',
};

export default function Home() {
  return (
    <main style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Welcome to Smart To-Do</h1>
      <Image src="/to-do-list.png" width={200} height={200} alt="To-Do" />
      <br />
      <Link href="/login" style={{ color: 'blue', textDecoration: 'underline' }}>Login to continue</Link>
    </main>
  );
}