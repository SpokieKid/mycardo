import { NextResponse } from 'next/server';
import { getAuthorizationUrl } from '@/lib/secondme';
import { cookies } from 'next/headers';

export async function GET() {
  // 生成随机 state 防止 CSRF
  const state = crypto.randomUUID();
  
  // 存储 state 到 cookie 用于验证
  const cookieStore = await cookies();
  cookieStore.set('oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 10, // 10 分钟
    sameSite: 'lax',
  });

  const authUrl = getAuthorizationUrl(state);
  return NextResponse.redirect(authUrl);
}
