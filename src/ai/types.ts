import type { UIMessage } from 'ai';

export type ChatMetadata = {
  userMessageId?: string;
};

export type ChatUIMessage = UIMessage<ChatMetadata>;
