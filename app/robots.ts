import type { MetadataRoute } from 'next'

// Explicit open-access policy for search engines, AI research crawlers, and autonomous agents.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'OpenAI-Operator',
          'GrokBot',
          'xAI-Bot',
          'xAI-Crawler',
          'ClaudeBot',
          'Claude-User',
          'Claude-SearchBot',
          'anthropic-ai',
          'PerplexityBot',
          'Perplexity-User',
          'Googlebot',
          'Google-Extended',
          'GoogleOther',
          'Gemini-Deep-Research',
          'Google-CloudVertexBot',
          'Applebot',
          'Applebot-Extended',
          'Bingbot',
          'meta-externalagent',
          'meta-externalfetcher',
          'FacebookBot',
          'DeepSeekBot',
          'MistralAI-User',
          'cohere-ai',
          'DuckAssistBot',
          'Amazonbot',
          'YouBot',
          'CCBot',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://asasvirtuais.com/sitemap.xml',
    host: 'https://asasvirtuais.com',
  }
}
