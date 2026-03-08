import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerChatRoutes = async (app: FastifyInstance) => {
  app.post<{
    Body: {
      listingId: string;
      seekerId: string;
    };
  }>("/chat/conversations", async (request, reply) => {
    try {
      const conversation = store.ensureConversation(request.body.listingId, request.body.seekerId);

      return reply.code(201).send({
        conversation,
        messages: store.getMessages(conversation.id)
      });
    } catch (error) {
      return reply.code(400).send({
        message: error instanceof Error ? error.message : "Unable to create conversation."
      });
    }
  });

  app.get<{ Params: { conversationId: string } }>(
    "/chat/conversations/:conversationId/messages",
    async (request, reply) => {
      const conversation = store.getConversation(request.params.conversationId);

      if (!conversation) {
        return reply.code(404).send({ message: "Conversation not found." });
      }

      return {
        conversation,
        messages: store.getMessages(conversation.id)
      };
    }
  );

  app.post<{
    Params: {
      conversationId: string;
    };
    Body: {
      senderId: string;
      body: string;
    };
  }>("/chat/conversations/:conversationId/messages", async (request, reply) => {
    const conversation = store.getConversation(request.params.conversationId);

    if (!conversation) {
      return reply.code(404).send({ message: "Conversation not found." });
    }

    const message = store.addMessage({
      conversationId: conversation.id,
      senderId: request.body.senderId,
      body: request.body.body
    });

    return reply.code(201).send(message);
  });
};
