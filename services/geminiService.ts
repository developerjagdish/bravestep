import { Difficulty, type Quest } from '../types';

type Turn = {role: string; parts: {text: string}[]};

async function request(body: object) {
  const response = await fetch('/api/coach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
    redirect: 'error',
  });
  if (!response.ok) throw new Error('Coach unavailable');
  return response.json();
}

export async function generateCustomQuest(currentLevel: number): Promise<Partial<Quest>> {
  try {
    const { quest } = await request({ task: 'quest', level: currentLevel });
    if (!quest?.title) throw new Error('No quest');
    return quest;
  } catch {
    return {
      title: 'Say hello',
      description: 'Greet someone you know when you feel ready.',
      difficulty: Difficulty.EASY,
      xp: 20,
      category: 'interaction',
    };
  }
}

export async function getCoachAdvice(userMessage: string, history: Turn[]): Promise<string> {
  try {
    const { text } = await request({
      task: 'chat',
      message: userMessage,
      history: history.slice(-8).map(t => ({role: t.role, text: t.parts[0]?.text.slice(0,1200)})),
    });
    if (typeof text === 'string' && text.trim()) return text;
  } catch {
    // Static previews and native builds have no local coach service.
  }
  return 'The online coach is offline. You can still use the built-in quests and breathing timer.';
}
