import type { MetadataRoute } from 'next'

// Search engines and AI assistants are welcome everywhere.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: [
          'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
          'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot',
          'meta-externalagent', 'meta-externalfetcher', 'FacebookBot', 'xAI-Bot', 'GrokBot', 'GoogleOther', 'Gemini-Deep-Research', 'Google-CloudVertexBot', 'DuckAssistBot',
          'MistralAI-User', 'cohere-ai', 'Amazonbot', 'YouBot',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://asasvirtuais.com/sitemap.xml',
  }
}
