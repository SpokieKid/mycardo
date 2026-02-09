import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForTokens, getUserInfo } from '@/lib/secondme';
import { generatePersona } from '@/lib/persona';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // 检查错误
  if (error) {
    return NextResponse.redirect(
      new URL(`/?error=${encodeURIComponent(error)}`, request.url)
    );
  }

  // 验证 state
  const cookieStore = await cookies();
  const savedState = cookieStore.get('oauth_state')?.value;
  
  if (!state || state !== savedState) {
    return NextResponse.redirect(
      new URL('/?error=invalid_state', request.url)
    );
  }

  if (!code) {
    return NextResponse.redirect(
      new URL('/?error=missing_code', request.url)
    );
  }

  try {
    // 换取 token
    const tokens = await exchangeCodeForTokens(code);
    
    // 获取用户信息
    const user = await getUserInfo(tokens.accessToken);
    
    // 生成人设卡片（使用 Second Me Chat）
    const persona = await generatePersona(user, tokens.accessToken);
    
    // 存储到 session
    cookieStore.set('persona', JSON.stringify(persona), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 24 小时
      sameSite: 'lax',
    });

    // 清理 state cookie
    cookieStore.delete('oauth_state');

    return NextResponse.redirect(new URL('/card', request.url));
  } catch (err) {
    console.error('OAuth callback error:', err);
    return NextResponse.redirect(
      new URL(`/?error=${encodeURIComponent(String(err))}`, request.url)
    );
  }
}
