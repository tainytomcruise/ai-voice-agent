#!/bin/bash

echo "🚀 AI Voice Agent - Quick Start Setup"
echo "====================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp env.example .env.local
    echo "✅ .env.local created from template"
    echo ""
    echo "🔑 IMPORTANT: Please edit .env.local and add your API keys:"
    echo "   - OpenRouter API key: https://openrouter.ai/"
    echo "   - Hugging Face API key: https://huggingface.co/settings/tokens"
    echo ""
    echo "📖 For detailed setup instructions, see README.md"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local and add your API keys"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "For deployment to Vercel:"
echo "1. Push to GitHub"
echo "2. Connect to Vercel"
echo "3. Add environment variables in Vercel dashboard"
echo ""
echo "Happy coding! 🎤🤖"

