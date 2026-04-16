export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { admin } from './app/lib/firebaseAdmin';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const url = req.nextUrl.clone();

  if (url.pathname.startsWith('/')) {
    if (!token) {
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }

    try {
      await admin.auth().verifyIdToken(token);
      return NextResponse.next();
    } catch {
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
