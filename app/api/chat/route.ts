import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // API route for AI chat functionality
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Get API key from environment
    const openRouterKey = process.env.OPENROUTER_API_KEY
    const huggingFaceKey = process.env.HUGGINGFACE_API_KEY
    
    // Check if API keys are configured (not placeholder values)
    const hasValidOpenRouterKey = openRouterKey && !openRouterKey.includes('your_openrouter_api_key_here')
    const hasValidHuggingFaceKey = huggingFaceKey && !huggingFaceKey.includes('your_huggingface_api_key_here')
    
    if (!hasValidOpenRouterKey && !hasValidHuggingFaceKey) {
      // Provide intelligent demo responses based on the message
      const lowerMessage = message.toLowerCase()
      
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return NextResponse.json({
          response: "Hello! 👋 I'm your AI voice assistant. I can chat with you, answer questions, and help with various tasks. To unlock full AI capabilities, add your API keys to the .env.local file!"
        })
      } else if (lowerMessage.includes('how are you') || lowerMessage.includes('how do you do')) {
        return NextResponse.json({
          response: "I'm doing great, thank you for asking! I'm here and ready to help you with whatever you need. What would you like to chat about?"
        })
      } else if (lowerMessage.includes('what can you do') || lowerMessage.includes('help')) {
        return NextResponse.json({
          response: "I can help you with conversations, answer questions, provide information, and assist with various tasks. I work best when you have API keys configured - check the README for setup instructions!"
        })
      } else if (lowerMessage.includes('weather')) {
        return NextResponse.json({
          response: "I'd love to help with weather information! However, I'm currently running in demo mode. Add your API keys to get real-time weather data and other advanced features."
        })
      } else if (lowerMessage.includes('time') || lowerMessage.includes('date')) {
        const now = new Date()
        return NextResponse.json({
          response: `The current time is ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}. I can provide real-time information when you add your API keys!`
        })
      } else {
        return NextResponse.json({
          response: `I understand you said: "${message}". I'm currently running in demo mode. Add your OpenRouter or Hugging Face API key to the .env.local file to unlock full AI capabilities! 🤖`
        })
      }
    }

    // If we reach here, API keys are available
    let response: string

    // Try OpenRouter API first
    if (hasValidOpenRouterKey) {
      try {
        const openRouterResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
            'X-Title': 'AI Voice Agent'
          },
          body: JSON.stringify({
            model: 'openai/gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a helpful AI voice assistant. Keep your responses conversational, concise, and friendly. Respond as if you are speaking to the user.'
              },
              {
                role: 'user',
                content: message
              }
            ],
            max_tokens: 150,
            temperature: 0.7
          })
        })

        if (openRouterResponse.ok) {
          const data = await openRouterResponse.json()
          response = data.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'
        } else {
          throw new Error('OpenRouter API error')
        }
      } catch (error) {
        console.error('OpenRouter API error:', error)
        // Fallback to Hugging Face
        response = await getHuggingFaceResponse(message)
      }
    } else {
      // Use Hugging Face API
      response = await getHuggingFaceResponse(message)
    }

    return NextResponse.json({ response })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}

async function getHuggingFaceResponse(message: string): Promise<string> {
  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify({
          inputs: message,
          parameters: {
            max_length: 100,
            temperature: 0.7,
            do_sample: true
          }
        }),
      }
    )

    if (!response.ok) {
      throw new Error('Hugging Face API error')
    }

    const result = await response.json()
    
    // Handle different response formats from Hugging Face
    if (Array.isArray(result) && result[0]?.generated_text) {
      return result[0].generated_text.replace(message, '').trim() || 'I understand what you\'re saying.'
    } else if (result.generated_text) {
      return result.generated_text.replace(message, '').trim() || 'I understand what you\'re saying.'
    } else {
      return 'I understand what you\'re saying. How can I help you?'
    }
  } catch (error) {
    console.error('Hugging Face API error:', error)
    return 'I understand what you\'re saying, but I\'m running in demo mode. Add your API keys to unlock full AI capabilities! 🤖'
  }
}

