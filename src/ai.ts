export function isAIConfigured(): boolean {
  return !!localStorage.getItem('nutrition_ai_key');
}

export function setAIConfig(apiKey: string, provider: 'anthropic' | 'openai') {
  localStorage.setItem('nutrition_ai_key', apiKey);
  localStorage.setItem('nutrition_ai_provider', provider);
}
