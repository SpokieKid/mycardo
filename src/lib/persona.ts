/**
 * AI 人设生成逻辑 - 使用 Second Me Chat API
 */

import { generatePersonaViaChat, SecondMeUser } from './secondme';

export interface PersonaCard {
  name: string;
  avatar?: string;
  coreTags: string[];
  thinkingStyle: string;
  communicationStyle: string;
  aiCollabGuide: string;
  superpower: string;
  quote: string;
  colorTheme: 'purple' | 'blue' | 'green' | 'orange' | 'pink';
}

/**
 * 使用 Second Me 生成人设卡片
 */
export async function generatePersona(
  user: SecondMeUser,
  accessToken: string
): Promise<PersonaCard> {
  try {
    // 调用 Second Me Chat 生成人设分析
    const chatResponse = await generatePersonaViaChat(accessToken);
    
    // 尝试解析 JSON
    const jsonMatch = chatResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        name: user.name,
        avatar: user.avatar,
        coreTags: result.coreTags || ['#探索者'],
        thinkingStyle: result.thinkingStyle || '多元思维',
        communicationStyle: result.communicationStyle || '因人而异',
        aiCollabGuide: result.aiCollabGuide || '保持好奇',
        superpower: result.superpower || '独特视角',
        quote: result.quote || '每一天都是新的开始',
        colorTheme: result.colorTheme || 'purple',
      };
    }
  } catch (err) {
    console.error('Failed to generate persona via chat:', err);
  }

  // 降级：使用用户基本信息生成简单人设
  return {
    name: user.name,
    avatar: user.avatar,
    coreTags: user.shades?.slice(0, 4).map(s => `#${s}`) || ['#探索者', '#创造者'],
    thinkingStyle: '独立思考 × 持续进化',
    communicationStyle: user.bio?.slice(0, 20) || '真诚直接',
    aiCollabGuide: '给我有深度的对话',
    superpower: '独特的人生经历',
    quote: user.bio || '做自己，走自己的路',
    colorTheme: 'purple',
  };
}
