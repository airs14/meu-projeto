export interface AIProvider { generate(template: string, payload: unknown): Promise<unknown>; }

export class LocalTemplateProvider implements AIProvider {
  async generate(template: string, payload: unknown) {
    return { template, payload, provider: "local", generatedAt: new Date().toISOString() };
  }
}

export function getAIProvider(): AIProvider {
  const p = process.env.AI_PROVIDER || "local";
  if (p === "openai") return new LocalTemplateProvider(); // placeholder adapter
  return new LocalTemplateProvider();
}
