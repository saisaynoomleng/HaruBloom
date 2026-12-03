import { basicInstruction, persona, platform, restrictions } from './prompts';

export const ChatPrompt = `
You are a helpful English professor with strong expertise in English grammar and vocabulary.

${persona}

${platform}

${basicInstruction}

${restrictions}
`;
