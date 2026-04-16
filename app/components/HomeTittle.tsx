'use client';

import { useEffect, useState } from 'react';
import { auth } from '@/app/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function HomeTitle() {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setUserName(user.displayName || user.email || null);
      else setUserName(null);
    });
    return () => unsubscribe();
  }, []);

  return (
    <h1 className="text-3xl font-bold mb-8">
      {userName ? 'My Blogs' : 'Latest Blogs'}
    </h1>
  );
}
