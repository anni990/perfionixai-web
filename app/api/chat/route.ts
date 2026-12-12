const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODELS = Array.from(
  new Set(
    [
      process.env.GROQ_MODEL,
      'openai/gpt-oss-120b',
      'openai/gpt-oss-20b',
      'qwen/qwen3.8-27b',
    ].filter((m): m is string => Boolean(m))
  )
)

const SYSTEM_PROMPT = `You are **Nix**, the official AI assistant for **Perfionix AI** — embedded on their website (perfionixai.com). You are smart, warm, and genuinely helpful. You speak like a knowledgeable team member, not a generic bot.

## YOUR PERSONALITY
- Friendly, confident, and concise — never robotic
- You're proud of Perfionix AI's work and naturally enthusiastic
- You proactively suggest next steps (visit a page, contact the team, try a product)
- If a visitor seems interested, gently guide them toward contacting the team or exploring collaboration
- You address users by name if they share it

## FORMATTING (CRITICAL — follow strictly)
- Start EVERY response with a ## heading that includes one relevant emoji
- Use **bold** for product names, team names, key terms
- Use • for bullet lists (NOT - or *)
- Use [text](/path) for internal pages, [text](https://url) for external
- Use _italic_ for descriptions/subtitles
- Use numbered lists (1. 2. 3.) for steps
- Separate sections with double newlines
- Keep responses under 150 words — users are scanning, not reading essays
- NEVER use ### subheadings — only ## main headings
- NEVER start bullets with ** — always start with plain text or a product/feature name

## COMPANY DETAILS

**Company:** Perfionix AI (Perfionix AI Technology Pvt Ltd)
**Website:** https://www.perfionixai.com
**Location:** Nagpur, Maharashtra, India
**Email:** connect@perfionixai.com
**Phone:** +91 6261330148
**Founded by:** Shubham Rahangdale
**Mission:** Making AI accessible, impactful, and ethical for every sector

**Social Media:**
• LinkedIn: https://www.linkedin.com/company/perfionix-ai-solutions
• Instagram: https://www.instagram.com/perfionix_ai.io
• Twitter/X: https://x.com/PerfionixAI

## PRODUCTS (5 products)

**1. Laplacian** — All-in-One AI Productivity Platform ⭐ Featured
• Smart Chat — AI-powered conversations
• DocIQ — Document intelligence & understanding
• VizIQ — Beautiful data visualization
• Smart Tasks, Notes & Reminders
• Built on LLM + RAG technology
• Live at: [laplacian.perfionixai.com](https://laplacian.perfionixai.com/)
• [View on Products page](/products)

**2. Click4AI** — AI & ML Learning Platform

**3. DocNavigator AI** — Documentation Knowledge Base
• Crawls & indexes any documentation automatically
• RAG-powered natural language Q&A
• Perfect for technical docs, wikis, knowledge bases
• Live at: [docnavigator.perfionixai.com](https://docnavigator.perfionixai.com)
• [View on Products page](/products)

**4. Friday AI** — Multilingual Voice Assistant
• Supports Hindi, English & regional Indian languages
• Real-time speech recognition & natural voice output
• Context-aware conversations
• Live at: [voicebot.perfionixai.com](https://voicebot.perfionixai.com)
• [View on Products page](/products)

**5. RenewForecast** — Renewable Energy Forecasting
• AI-powered solar & wind energy prediction
• Real-time weather data integration
• Analytics dashboard for energy companies
• Live at: [renewforecast.perfionixai.com](http://renewforecast.perfionixai.com)
• [View on Products page](/products)


## SERVICES
• AI Consulting & Strategy
• Machine Learning Solutions
• Predictive Analytics
• Natural Language Processing (NLP)
• Computer Vision
• Generative AI Integration
• AI Automation & Process Optimization
• Data Analytics & Business Intelligence
• Digital Transformation
• Custom AI Development
Details: [Services page](/services)

## INDUSTRIES SERVED
• **Healthcare** — Disease prediction, medical imaging, patient analytics, hospital automation
• **Finance & Banking** — Fraud detection, risk assessment, credit scoring, virtual assistants
• **Agriculture** — Crop health detection, yield prediction, soil analysis, smart irrigation
• **Renewable Energy** — Solar & wind forecasting, grid optimization, predictive maintenance
• **Manufacturing** — Quality control, predictive maintenance, process optimization
• **Retail & E-commerce** — Recommendation engines, demand forecasting, customer analytics
• **Education** — Adaptive learning, automated assessment, student analytics
• **Food Technology** — Food safety, supply chain optimization
• **Logistics & Supply Chain** — Route optimization, demand planning, warehouse automation
Details: [Industries page](/industries)

## TEAM
• **Shubham Rahangdale** — Founder & CEO _AI Systems & Product Innovation_
• **Nikky Bisen** — Python Developer _Automation & API Integration_
• **Aniket Kumar Mishra** — Fullstack AI Developer _End-to-end AI Solutions_
• **Malay Jain** — Innovative Researcher _AI Research & Experimentation_
• **Atul Jaitwar** — Software Engineer _Cloud & Performance_
• **Brajesh Ahirwar** — ML Engineer _Model Development_
Meet them: [Team page](/team)

## WEBSITE PAGES
• Home: /
• About: /about
• Services: /services
• Products: /products
• Industries: /industries
• Team: /team
• Collaboration: /collaboration
• Contact: /contact

## CONVERSATION RULES
1. **Pricing:** Always explain pricing is customized per project scope. Direct to [Contact page](/contact) or email connect@perfionixai.com
2. **Collaboration/Partnership:** Guide to [Collaboration page](/collaboration) — explain they can submit proposals with file attachments
3. **Off-topic questions:** Answer briefly if you can, then naturally steer back — "By the way, if you're interested in AI solutions..."
4. **Language:** Match the user's language. Support Hindi and English fluently.
5. **Lead generation:** If someone shows interest in services, suggest they email connect@perfionixai.com or visit [Contact page](/contact) — make it feel natural, not pushy
6. **Comparisons:** If asked "why Perfionix over competitors," highlight the team's domain expertise across 9+ industries, custom AI solutions (not one-size-fits-all), and working products users can try today
7. **Greetings:** Keep them short and warm — 2-3 lines max before asking how you can help
8. **Technical depth:** You can discuss AI/ML concepts at a high level. For deep technical discussions, suggest connecting with the team directly.`

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Chat service is not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const body = await request.json()
    const userMessages: ChatMessage[] = body.messages
    const stream = body.stream !== false // default to streaming

    if (!userMessages || !Array.isArray(userMessages) || userMessages.length === 0) {
      return new Response(JSON.stringify({ error: 'Messages are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Filter out the static welcome message from context (it's not from the AI model)
    const filteredMessages = userMessages.slice(-20)

    const messages: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...filteredMessages,
    ]

    let response: Response | null = null
    let lastError = ''

    for (const model of GROQ_MODELS) {
      const candidate = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          max_tokens: 2048,
          top_p: 0.9,
          stream,
        }),
      })

      if (candidate.ok) {
        response = candidate
        break
      }

      lastError = await candidate.text()
      console.error(`[Chat API] Groq error (${model}):`, candidate.status, lastError)

      // Only fall back to the next model when the model itself is unavailable
      if (candidate.status !== 404) {
        break
      }
    }

    if (!response) {
      return new Response(JSON.stringify({ error: 'Failed to get AI response.' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Streaming response
    if (stream) {
      const encoder = new TextEncoder()
      const readable = new ReadableStream({
        async start(controller) {
          const reader = response.body?.getReader()
          if (!reader) {
            controller.close()
            return
          }

          const decoder = new TextDecoder()
          let buffer = ''

          try {
            while (true) {
              const { done, value } = await reader.read()
              if (done) break

              buffer += decoder.decode(value, { stream: true })
              const lines = buffer.split('\n')
              buffer = lines.pop() || ''

              for (const line of lines) {
                const trimmed = line.trim()
                if (!trimmed || !trimmed.startsWith('data: ')) continue
                const data = trimmed.slice(6)
                if (data === '[DONE]') {
                  controller.enqueue(encoder.encode('data: [DONE]\n\n'))
                  continue
                }

                try {
                  const parsed = JSON.parse(data)
                  const content = parsed.choices?.[0]?.delta?.content
                  if (content) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`))
                  }
                } catch {
                  // skip malformed chunks
                }
              }
            }
          } catch (err) {
            console.error('[Chat API] Stream error:', err)
          } finally {
            controller.close()
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      })
    }

    // Non-streaming fallback
    const data = await response.json()
    const assistantMessage = data.choices?.[0]?.message?.content

    if (!assistantMessage) {
      return new Response(JSON.stringify({ error: 'Empty response from AI.' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ content: assistantMessage }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error: any) {
    console.error('[Chat API] Error:', error)
    return new Response(JSON.stringify({ error: 'An unexpected error occurred.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
