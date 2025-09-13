import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    // Limit text length for TTS
    const limitedText = text.slice(0, 200)

    // Try Hugging Face TTS API first
    if (process.env.HUGGINGFACE_API_KEY) {
      try {
        const response = await fetch(
          'https://api-inference.huggingface.co/models/espnet/kan-bayashi_ljspeech_vits',
          {
            headers: {
              Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
              'Content-Type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify({
              inputs: limitedText,
              options: {
                use_cache: false
              }
            }),
          }
        )

        if (response.ok) {
          const audioBuffer = await response.arrayBuffer()
          return new NextResponse(audioBuffer, {
            headers: {
              'Content-Type': 'audio/wav',
              'Content-Length': audioBuffer.byteLength.toString(),
            },
          })
        } else {
          console.error('Hugging Face TTS error:', response.status, response.statusText)
        }
      } catch (error) {
        console.error('Hugging Face TTS error:', error)
      }
    }

    // Fallback: Try alternative Hugging Face TTS model
    try {
      const response = await fetch(
        'https://api-inference.huggingface.co/models/facebook/fastspeech2-en-ljspeech',
        {
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY || 'hf_demo'}`,
            'Content-Type': 'application/json',
          },
          method: 'POST',
          body: JSON.stringify({
            inputs: limitedText,
          }),
        }
      )

      if (response.ok) {
        const audioBuffer = await response.arrayBuffer()
        return new NextResponse(audioBuffer, {
          headers: {
            'Content-Type': 'audio/wav',
            'Content-Length': audioBuffer.byteLength.toString(),
          },
        })
      }
    } catch (error) {
      console.error('Alternative TTS error:', error)
    }

    // Final fallback: Return error to use browser TTS
    return NextResponse.json(
      { error: 'TTS service unavailable, using browser fallback' },
      { status: 503 }
    )

  } catch (error) {
    console.error('TTS API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate speech' },
      { status: 500 }
    )
  }
}

