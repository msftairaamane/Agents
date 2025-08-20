import { startServer } from '@microsoft/agents-hosting-express'
import { simpleClaudeAgent } from './agent.js'

console.log('🚀 Starting Simple Claude Agent...')
console.log('   Claude Code SDK + Microsoft 365 Agents SDK')
console.log('   Access at: http://localhost:3978')
console.log('')

startServer(simpleClaudeAgent)
