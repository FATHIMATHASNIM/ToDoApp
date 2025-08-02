'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddTask() {
  const [title, setTitle] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    if (!title.trim()) return;
    await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title }),
    });
    router.push('/dashboard');
  };

  return (
    <div>
      <h2>Add Task</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        style={{ padding: '0.5rem', marginRight: '1rem' }}
      />
      <button onClick={handleSubmit} style={{ padding: '0.5rem 1rem' }}>Add</button>
    </div>
  );
}
