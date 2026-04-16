// export default function Header() {
//     return (
//         <div className="flex items-center justify-between">
//             <h1>App</h1>
//             <button>Login</button>
//         </div>
//     )
// }

// import Link from "next/link";

// export default function Header() {
//     return (
//         <header className="w-full border-b">
//             <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//                 <Link href="/" className="text-xl font-bold focus-visible:outline-none">
//                     BlogApp
//                 </Link>
//                 <Link
//                     href="/login"
//                     className="px-4 py-2 border rounded hover:bg-black hover:text-white focus-visible:outline-none"
//                 >
//                     Login
//                 </Link>
//             </div>
//         </header>
//     );
// }
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { auth, googleProvider } from '../lib/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    await signOut(auth);
    router.push('/');
  };

  return (
    <header className="w-full border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold focus-visible:outline-none">
          BlogApp
        </Link>

        <nav className="flex gap-3 items-center">
          {user ? (
            <>
              <span className="text-sm">
                <strong className="text-lg">Welcome,</strong>{' '}
                {user.displayName || user.email}
              </span>
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-8 h-8 rounded-full"
                />
              )}
              <button
                onClick={handleLogout}
                className="px-3 py-1 border rounded hover:bg-black hover:text-white focus-visible:outline-none"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1 border rounded hover:bg-black hover:text-white focus-visible:outline-none"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-3 py-1 border rounded hover:bg-black hover:text-white focus-visible:outline-none"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
