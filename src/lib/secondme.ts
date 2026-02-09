/**
 * SecondMe OAuth2 & API 封装
 * 文档: https://develop-docs.second.me/
 */

const SECONDME_BASE_URL = 'https://app.mindos.com/gate/lab';
const SECONDME_AUTH_URL = 'https://go.second.me/oauth/';
const SECONDME_TOKEN_URL = 'https://app.mindos.com/gate/lab/api/oauth/token/code';

export interface SecondMeUser {
  id?: string;
  name: string;
  bio?: string;
  avatar?: string;
  shades?: string[];  // 兴趣标签
}

export interface SecondMeTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  tokenType: string;
}

/**
 * 生成 OAuth2 授权链接
 */
export function getAuthorizationUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.SECONDME_CLIENT_ID!,
    redirect_uri: process.env.SECONDME_REDIRECT_URI!,
    response_type: 'code',
    scope: 'user.info user.info.shades user.info.softmemory chat',
    state,
  });
  return `${SECONDME_AUTH_URL}?${params.toString()}`;
}

/**
 * 用授权码换取 access_token
 */
export async function exchangeCodeForTokens(code: string): Promise<SecondMeTokens> {
  const response = await fetch(SECONDME_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: process.env.SECONDME_CLIENT_ID!,
      client_secret: process.env.SECONDME_CLIENT_SECRET!,
      redirect_uri: process.env.SECONDME_REDIRECT_URI!,
      grant_type: 'authorization_code',
      code,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Token exchange failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  if (data.code !== 0) {
    throw new Error(`Token exchange failed: ${data.message}`);
  }
  return data.data;
}

/**
 * 获取用户基本信息
 */
export async function getUserInfo(accessToken: string): Promise<SecondMeUser> {
  const response = await fetch(`${SECONDME_BASE_URL}/api/secondme/user/info`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }

  const data = await response.json();
  if (data.code !== 0) {
    throw new Error(`Failed to fetch user: ${data.message}`);
  }

  return data.data;
}

/**
 * 使用 Second Me Chat 生成人设分析
 */
export async function generatePersonaViaChat(accessToken: string): Promise<string> {
  const prompt = `请用 JSON 格式分析我的人格特点，包含以下字段：
{
  "coreTags": ["#标签1", "#标签2", "#标签3"],  // 3-4个最能代表我的标签
  "thinkingStyle": "X × Y",  // 思维风格，如 "系统化 × 创新驱动"
  "communicationStyle": "...",  // 沟通偏好
  "aiCollabGuide": "...",  // 给AI的协作建议
  "superpower": "...",  // 我最独特的优势
  "quote": "...",  // 一句代表我的话
  "colorTheme": "purple"  // purple/blue/green/orange/pink 选一个最适合我的
}
只输出 JSON，不要其他内容。`;

  const response = await fetch(`${SECONDME_BASE_URL}/api/secondme/chat/stream`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message: prompt }),
  });

  if (!response.ok) {
    throw new Error(`Chat failed: ${response.statusText}`);
  }

  // 解析 SSE 流
  const text = await response.text();
  let content = '';
  
  for (const line of text.split('\n')) {
    if (line.startsWith('data: ') && !line.includes('[DONE]')) {
      try {
        const data = JSON.parse(line.slice(6));
        if (data.choices?.[0]?.delta?.content) {
          content += data.choices[0].delta.content;
        }
      } catch {
        // 跳过无法解析的行
      }
    }
  }

  return content;
}
