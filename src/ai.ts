export function isAIConfigured(): boolean {
  return !!(localStorage.getItem('nutrition_gateway_token') || localStorage.getItem('nutrition_ai_key'));
}

export function isGatewayMode(): boolean {
  return !!localStorage.getItem('nutrition_gateway_token');
}

export function setGatewayToken(token: string) {
  localStorage.setItem('nutrition_gateway_token', token);
}

export function clearGatewayToken() {
  localStorage.removeItem('nutrition_gateway_token');
}

export function setAIConfig(apiKey: string, provider: 'anthropic' | 'openai') {
  localStorage.setItem('nutrition_ai_key', apiKey);
  localStorage.setItem('nutrition_ai_provider', provider);
}
