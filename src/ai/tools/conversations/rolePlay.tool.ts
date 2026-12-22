import { runToolGeneration } from '@/ai/agents/agent-core';
import { rolePlayPrompt } from '@/ai/prompts/conversation.prompt';
import {
  rolePlayInput,
  rolePlayOutput,
} from '@/ai/schemas/conversation.schema';
import { tool } from 'ai';

export const rolePlay = tool({
  description: `
    Role play conversation with the learners

    # Use this tool when:
    - Learner wants to start a conversation on a specific topic
    - Learner wants to practice a particular scenario of speaking
    `,
  inputSchema: rolePlayInput,
  execute: async ({}) => {
    const result = await runToolGeneration({
      instructions: rolePlayPrompt,
      prompt: rolePlayPrompt,
      output: rolePlayOutput,
    });

    return result;
  },
});
