# Simple Claude Agent

A minimal integration of **Claude Code SDK** with **Microsoft 365 Agents SDK** for conversational AI experiences.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Claude Code CLI installed and authenticated

### Setup

1. **Install Dependencies**
   ```bash
   cd simple-claude-agent
   npm install
   ```

2. **Authenticate Claude CLI**
   ```bash
   claude login
   ```

3. **Configure Environment** (optional)
   ```bash
   cp env.TEMPLATE .env
   # Edit .env if needed for Azure Bot Service deployment
   ```

4. **Start the Agent**
   ```bash
   npm start
   ```

5. **Test with Playground**
   ```bash
   npm run test-tool
   ```

## 💡 How It Works

This agent demonstrates the simplest possible integration between:

- **Claude Code SDK**: Provides AI capabilities with tool access
- **Microsoft 365 Agents SDK**: Handles conversational interface and enterprise features

### Key Features

- ✨ **Direct Claude Integration**: Uses `query()` API for natural conversations
- 🔧 **Tool Access**: Claude can use Read, Write, WebSearch, Bash, and Grep tools
- 💬 **Streaming Responses**: Real-time message streaming
- 🏢 **Enterprise Ready**: Sensitivity labels and compliance features

## 📝 Usage Examples

Just chat naturally with the agent:

```
"Can you help me analyze a JavaScript file?"
"Search for information about React best practices"
"What are the latest trends in AI development?"
"Read the contents of my package.json file"
```

## 🏗️ Architecture

```
User Input → M365 Agent → Claude Code SDK → AI Response → User
```

### Core Components

1. **`src/index.js`**: Server startup and configuration
2. **`src/agent.js`**: Main agent logic with Claude integration

### Simple Integration Pattern

```javascript
import { query } from '@anthropic-ai/claude-code'

for await (const message of query({
  prompt: userMessage,
  options: {
    allowedTools: ['Read', 'Write', 'WebSearch'],
    maxTurns: 3
  }
})) {
  if (message.type === 'result') {
    await context.sendActivity(message.result)
  }
}
```

## 🔧 Customization

### Add More Tools
```javascript
allowedTools: ['Read', 'Write', 'WebSearch', 'Bash', 'Grep', 'Edit']
```

### Custom System Prompt
```javascript
systemPrompt: "You are a specialized assistant for..."
```

### Conversation Memory
The agent maintains conversation context automatically through the M365 SDK.

## 🚢 Deployment

### Local Development
```bash
npm start  # Runs on localhost:3978
```

### Azure Bot Service
1. Create Azure Bot Service
2. Set environment variables in `.env`
3. Deploy to Azure App Service
4. Configure messaging endpoint

## ⚙️ Configuration

### Environment Variables
- `TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET`: Azure Bot Service credentials
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 3978)

### Claude Authentication
Uses Claude CLI authentication - no API keys required in code.

## 🤝 Contributing

This is a minimal example. Extend it by:
- Adding specialized prompts for specific use cases
- Integrating with additional Microsoft 365 services
- Creating custom adaptive cards for rich responses
- Adding error handling and logging

## 📚 Learn More

- [Claude Code SDK Documentation](https://docs.anthropic.com/claude-code)
- [Microsoft 365 Agents SDK](https://github.com/microsoft/agents)
- [Agent Playground Tool](https://www.npmjs.com/package/@microsoft/m365agentsplayground)