# AI Voice Agent

A modern AI voice assistant built with Next.js 13, featuring real-time speech recognition, AI-powered responses, and text-to-speech synthesis.

## 🚀 Features

- **Real-time Speech Recognition** using Web Speech API
- **AI-powered Responses** via OpenRouter or Hugging Face APIs
- **Text-to-Speech** using Hugging Face TTS models with browser fallback
- **Beautiful UI** with TailwindCSS and shadcn/ui components
- **Smooth Animations** with Framer Motion
- **Responsive Design** that works on desktop and mobile
- **Real-time Chat Interface** with voice and text input

## 🛠 Tech Stack

- **Frontend**: Next.js 13 (App Router), React, TailwindCSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API routes
- **AI APIs**: OpenRouter API or Hugging Face free models
- **Voice**: Web Speech API (STT) + Hugging Face TTS (with browser fallback)
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-voice-agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your API keys:
   ```env
   # Get from https://openrouter.ai/
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   
   # Get from https://huggingface.co/settings/tokens
   HUGGINGFACE_API_KEY=your_huggingface_api_key_here
   
   # Your app URL
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys Setup

### OpenRouter API (Recommended)
1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up and get your API key
3. Add it to your `.env.local` file

### Hugging Face API (Alternative/Additional)
1. Visit [Hugging Face](https://huggingface.co/settings/tokens)
2. Create a new token with read access
3. Add it to your `.env.local` file

## 🎯 Usage

1. **Start the app** and click "Start Voice Chat"
2. **Click the microphone button** to start voice recording
3. **Speak your message** - it will be converted to text
4. **AI will respond** with both text and voice
5. **Type messages** alternatively using the text input

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard
   - Deploy!

3. **Update environment variables**
   ```env
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

## 🔧 Configuration

### Customize AI Model
Edit `app/api/chat/route.ts` to change the AI model:

```typescript
// For OpenRouter
model: 'openai/gpt-3.5-turbo' // or 'openai/gpt-4', 'anthropic/claude-3-sonnet', etc.

// For Hugging Face
'microsoft/DialoGPT-medium' // or any other conversational model
```

### Customize TTS Model
Edit `app/api/tts/route.ts` to change the TTS model:

```typescript
// Available Hugging Face TTS models
'espnet/kan-bayashi_ljspeech_vits'
'facebook/fastspeech2-en-ljspeech'
```

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Edit `app/globals.css` for custom animations and styles
- Update components in `components/` directory

### Voice Settings
- Adjust speech recognition language in `components/VoiceChat.tsx`
- Modify TTS voice settings in the same file
- Customize audio visualization animations

## 📱 Browser Compatibility

- **Chrome/Edge**: Full support for Web Speech API
- **Firefox**: Limited support, may need polyfills
- **Safari**: Basic support, some features may not work
- **Mobile**: Works on Chrome mobile, limited on other browsers

## 🐛 Troubleshooting

### Speech Recognition Not Working
- Ensure you're using HTTPS (required for microphone access)
- Check browser permissions for microphone
- Try refreshing the page

### TTS Not Working
- Check Hugging Face API key and quota
- Browser will fallback to built-in speech synthesis
- Ensure audio is not muted

### API Errors
- Verify API keys are correct
- Check API quotas and limits
- Monitor browser console for errors

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review the browser console for errors
3. Ensure all environment variables are set correctly
4. Create an issue on GitHub

---

Built with ❤️ using Next.js, TailwindCSS, and modern web APIs.

