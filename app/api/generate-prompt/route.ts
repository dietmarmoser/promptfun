
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { topic, targetAudience, purpose, platform } = await request.json()

    if (!topic || !purpose) {
      return NextResponse.json({ error: 'Topic and purpose are required' }, { status: 400 })
    }

    const systemPrompt = `Du bist ein Experte für das Erstellen effektiver Prompts für verschiedene AI-Plattformen. 
Deine Aufgabe ist es, basierend auf den Vorgaben des Benutzers zwei hochqualitative Prompts zu generieren: einen auf Deutsch und einen auf Englisch.

Die Prompts sollten:
- Klar und präzise formuliert sein
- Alle notwendigen Kontextinformationen enthalten
- Auf die Zielgruppe zugeschnitten sein
- Den gewünschten Zweck optimal erfüllen
- Für die angegebene Plattform optimiert sein

Antworte AUSSCHLIESSLICH mit einem sauberen JSON-Objekt in diesem Format:
{
  "promptDe": "Der deutsche Prompt hier",
  "promptEn": "The English prompt here"
}

Füge KEINE Markdown-Formatierung, Code-Blöcke oder andere Formatierung hinzu. Nur das reine JSON-Objekt.`

    const userMessage = `Erstelle einen Prompt mit folgenden Vorgaben:

Thema: ${topic}
${targetAudience ? `Zielgruppe: ${targetAudience}` : ''}
Zweck: ${purpose}
${platform ? `Plattform: ${platform}` : ''}

Generiere einen optimalen Prompt in Deutsch und Englisch.`

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ]

    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: messages,
        stream: true,
        max_tokens: 2000,
        response_format: { type: "json_object" }
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to generate prompt')
    }

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader()
        const decoder = new TextDecoder()
        const encoder = new TextEncoder()
        
        let buffer = ''
        let partialRead = ''

        try {
          while (true) {
            const { done, value } = await reader?.read() ?? { done: true, value: undefined }
            if (done) break
            
            partialRead += decoder.decode(value, { stream: true })
            let lines = partialRead.split('\n')
            partialRead = lines.pop() || ''
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6)
                if (data === '[DONE]') {
                  try {
                    const finalResult = JSON.parse(buffer)
                    const finalData = JSON.stringify({
                      status: 'completed',
                      result: finalResult
                    })
                    controller.enqueue(encoder.encode(`data: ${finalData}\n\n`))
                  } catch (e) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ status: 'error', message: 'Failed to parse result' })}\n\n`))
                  }
                  return
                }
                
                try {
                  const parsed = JSON.parse(data)
                  buffer += parsed.choices?.[0]?.delta?.content || ''
                  const progressData = JSON.stringify({
                    status: 'processing',
                    message: 'Generiere Prompts...'
                  })
                  controller.enqueue(encoder.encode(`data: ${progressData}\n\n`))
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('Stream error:', error)
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ status: 'error', message: 'Stream error' })}\n\n`))
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('Error generating prompt:', error)
    return NextResponse.json({ error: 'Failed to generate prompt' }, { status: 500 })
  }
}
