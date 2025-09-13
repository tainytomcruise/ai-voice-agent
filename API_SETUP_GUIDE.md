# 🔑 API Setup Guide for AI Voice Agent

## 📋 **Understanding the Features**

### **Landing Page Cards Explained:**
The three cards on the landing page ("Speech Recognition", "AI Responses", "Voice Synthesis") are **feature descriptions**, not separate working components. They explain what the "Voice Interaction" button will do when you click it.

- **Speech Recognition** → Converts your voice to text
- **AI Responses** → Processes your text with AI and generates intelligent replies  
- **Voice Synthesis** → Converts AI responses back to speech

All three work together in the chat interface when you click "Start Voice Chat".

## 🚀 **API Setup Options**

### **Option 1: OpenRouter API (Recommended)**
**Best for**: Full AI capabilities, multiple models, reliable service

1. **Sign up**: Go to [OpenRouter.ai](https://openrouter.ai/)
2. **Get API key**: 
   - Sign up with email/GitHub
   - Go to "Keys" section
   - Click "Create Key"
   - Copy your API key
3. **Add to .env.local**:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
   ```
4. **Cost**: Pay-per-use, very affordable (~$0.002 per message)

### **Option 2: Hugging Face API (Free Tier)**
**Best for**: Free usage, experimentation

1. **Sign up**: Go to [HuggingFace.co](https://huggingface.co/)
2. **Get API token**:
   - Sign up for free account
   - Go to Settings → Access Tokens
   - Click "New token"
   - Select "Read" permissions
   - Copy your token
3. **Add to .env.local**:
   ```env
   HUGGINGFACE_API_KEY=hf_your-actual-token-here
   ```
4. **Cost**: Free tier available, rate limited

### **Option 3: Both APIs (Recommended)**
**Best for**: Maximum reliability and features

```env
OPENROUTER_API_KEY=sk-or-v1-your-openrouter-key
HUGGINGFACE_API_KEY=hf_your-huggingface-token
```

## 📝 **Step-by-Step Setup**

### **1. Edit Environment File**
```bash
# Open the .env.local file in your project
nano .env.local
# or
code .env.local
```

### **2. Add Your API Keys**
```env
# Replace with your actual keys
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
HUGGINGFACE_API_KEY=hf_your-actual-token-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### **3. Restart the Server**
```bash
# Stop current server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

## 🎯 **What Each API Does**

### **OpenRouter API**
- **Primary use**: AI chat responses
- **Models available**: GPT-3.5, GPT-4, Claude, Llama, etc.
- **Quality**: High-quality, human-like responses
- **Speed**: Fast response times

### **Hugging Face API**
- **Primary use**: Text-to-Speech (TTS)
- **Fallback use**: AI chat responses (if OpenRouter fails)
- **Models available**: Various free models
- **Quality**: Good for experimentation

## 🔧 **Current Behavior**

### **Without API Keys (Demo Mode):**
- ✅ Chat interface works
- ✅ Intelligent demo responses based on your input
- ✅ Text-to-speech uses browser's built-in voice
- ✅ Voice recognition works (browser feature)
- ⚠️ Limited AI capabilities

### **With API Keys (Full Mode):**
- ✅ Everything from demo mode, PLUS:
- ✅ Real AI-powered responses
- ✅ Better text-to-speech quality
- ✅ More intelligent conversations
- ✅ Real-time information access

## 🧪 **Testing Your Setup**

### **Test OpenRouter:**
1. Add only OpenRouter key to .env.local
2. Restart server
3. Send message: "What's the weather like?"
4. Should get intelligent response (not demo response)

### **Test Hugging Face:**
1. Add only Hugging Face key to .env.local  
2. Restart server
3. Send message: "Tell me a joke"
4. Should get response from HF model

### **Test Both:**
1. Add both keys to .env.local
2. Restart server
3. Send voice message using microphone
4. Should get high-quality AI response + TTS

## 🚨 **Troubleshooting**

### **"I'm having trouble processing..." Error:**
- Check if API keys are correctly added to .env.local
- Restart the development server
- Verify API key format (no extra spaces, correct prefix)

### **401 Unauthorized Error:**
- Verify your API key is correct
- Check if you have sufficient credits/quota
- Ensure API key has correct permissions

### **Slow Responses:**
- OpenRouter is usually faster than Hugging Face
- Free tier models may be slower
- Check your internet connection

## 💡 **Pro Tips**

1. **Start with OpenRouter**: Easiest to set up and most reliable
2. **Use both APIs**: OpenRouter for chat, Hugging Face for TTS
3. **Monitor usage**: Keep track of API costs/quota
4. **Test incrementally**: Start with one API, then add the other

## 🎉 **Expected Results**

### **Before API Setup:**
```
You: "Hello"
AI: "Hello! 👋 I'm your AI voice assistant. I can chat with you..."
```

### **After API Setup:**
```
You: "Hello" 
AI: "Hello! How are you doing today? I'm here to help with whatever you need. What can I assist you with?"
```

The difference is clear - with API keys, you get truly intelligent, contextual responses instead of pre-programmed demo messages!
