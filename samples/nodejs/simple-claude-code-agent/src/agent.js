import { ActivityTypes } from '@microsoft/agents-activity'
import { AgentApplicationBuilder } from '@microsoft/agents-hosting'
import { query } from '@anthropic-ai/claude-code'

export const simpleClaudeAgent = new AgentApplicationBuilder().build()

// Welcome message when user joins
simpleClaudeAgent.onConversationUpdate('membersAdded', async (context, state) => {
  const welcomeMessage = `
🤖 **Simple Claude Agent** is ready!

I'm powered by Claude Code SDK and can help you with:
- Code analysis and review
- File operations and searches  
- Web research and information gathering
- General programming questions

Just ask me anything!
  `
  await context.sendActivity(welcomeMessage)
})

// Handle user messages
simpleClaudeAgent.onActivity(ActivityTypes.Message, async (context, state) => {
  // Set up streaming response
  context.streamingResponse.setFeedbackLoop(true)
  context.streamingResponse.setSensitivityLabel({
    type: 'https://schema.org/Message',
    '@type': 'CreativeWork',
    name: 'Internal'
  })
  context.streamingResponse.setGeneratedByAILabel(true)

  const userMessage = context.activity.text?.trim() || ''

  if (!userMessage) {
    await context.streamingResponse.queueTextChunk('Please send me a message and I\'ll help you!')
    await context.streamingResponse.endStream()
    return
  }

  try {
    // Show processing indicator
    await context.streamingResponse.queueInformativeUpdate('🤔 Thinking with Claude...')

    // Use Claude Code SDK to process the user's request
    let hasResponse = false

    for await (const message of query({
      prompt: userMessage,
      options: {
        maxTurns: 3,
        systemPrompt: `You are a helpful AI assistant integrated with Microsoft 365. 
                       Be concise but informative in your responses. 
                       Use tools when needed to provide accurate information.`,
        allowedTools: ['Read', 'Write', 'WebSearch', 'Bash', 'Grep'],
        canUseTools: true
      }
    })) {
      if (message.type === 'result' && message.result) {
        hasResponse = true

        // Stream the Claude response back to the user
        await context.streamingResponse.queueTextChunk(message.result)
        break
      }
    }

    if (!hasResponse) {
      await context.streamingResponse.queueTextChunk('I received your message but didn\'t get a response from Claude. Please try again.')
    }

    await context.streamingResponse.endStream()
  } catch (error) {
    console.error('Claude query error:', error)

    // Provide fallback response
    const errorMessage = `
❌ **Error**: ${error.message}

This might happen if:
- Claude Code CLI is not authenticated (run \`claude login\`)
- Network connectivity issues
- Invalid request format

Please check the setup and try again.
    `

    await context.streamingResponse.queueTextChunk(errorMessage)
    await context.streamingResponse.endStream()
  }
})
