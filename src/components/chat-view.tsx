"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { Philosopher } from "@/lib/philosophers";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAIResponse } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { SendHorizonal } from "lucide-react";
import useTypewriter from "@/hooks/useTypewriter";
import { cn } from "@/lib/utils";

interface ChatViewProps {
  philosopher: Philosopher;
}

export interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
}

const formSchema = z.object({
  prompt: z.string().min(1, "Message cannot be empty."),
});

export function ChatView({ philosopher }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: Date.now(),
      text: philosopher.bio,
      sender: "ai",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const {
    displayedText: aiTypingText,
    appendChunk,
    isTyping: isAiCurrentlyTyping,
    reset: resetTypewriter,
  } = useTypewriter(25);

  const [currentAiTypingMessageId, setCurrentAiTypingMessageId] = useState<
    number | null
  >(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector("div");
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isAiCurrentlyTyping, aiTypingText]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("User submitted prompt:", values.prompt);
    const userMessage: Message = {
      id: Date.now(),
      text: values.prompt,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    form.reset();

    const aiMessageId = Date.now() + 1;
    const aiMessage: Message = {
      id: aiMessageId,
      text: "",
      sender: "ai",
    };
    setMessages((prev) => [...prev, aiMessage]);

    setCurrentAiTypingMessageId(aiMessageId);
    resetTypewriter();
    console.log("Started AI response stream reading.");

    try {
      const responseStream = await getAIResponse(
        philosopher.name,
        values.prompt,
      );
      if (!responseStream) {
        throw new Error("Failed to get response stream.");
      }

      const reader = responseStream.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let fullResponse = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          console.log("Received chunk:", chunk);
          fullResponse += chunk;
          appendChunk(chunk);
        }
      }

      console.log("Streaming complete. Full response:", fullResponse);
      // After streaming is complete, update the message with the final text
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === aiMessageId
            ? { ...msg, text: fullResponse }
            : msg,
        ),
      );
    } catch (error: any) {
      console.error("Error during AI response streaming:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description:
          error.message ||
          "I am currently unable to respond. Please try again later.",
      });
      setMessages((prev) => prev.filter((msg) => msg.id !== aiMessageId));
      setCurrentAiTypingMessageId(null);
      resetTypewriter();
    } finally {
      setIsLoading(false);
      setCurrentAiTypingMessageId(null);
      console.log("AI response process finished.");
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center p-4 border-b">
        <div className="flex items-center gap-3">
          <philosopher.icon className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-lg font-headline font-semibold text-primary">
              {philosopher.name}
            </h2>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "w-2 h-2 rounded-full",
                  isLoading || isAiCurrentlyTyping ? "bg-accent" : "bg-green-500",
                )}
              ></span>
              <p className="text-xs text-muted-foreground">
                {isLoading || isAiCurrentlyTyping ? "Thinking..." : "Ready"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => {
            const isCurrentAiTyping = (
              message.id === currentAiTypingMessageId && isAiCurrentlyTyping
            );
            console.log(`Message ID: ${message.id}, isCurrentAiTyping: ${isCurrentAiTyping}, aiTypingText: '${aiTypingText}', message.text: '${message.text}'`);
            return (
              <MessageBubble
                key={message.id}
                message={{
                  ...message,
                  text: isCurrentAiTyping ? aiTypingText : message.text,
                }}
              />
            );
          })}
          {isLoading && !isAiCurrentlyTyping && <TypingIndicator />}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-background/80 backdrop-blur-sm">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-start gap-2"
          >
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Textarea
                      placeholder={`Ask ${philosopher.name} a question...`}
                      className="resize-none"
                      rows={1}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          if (form.formState.isValid) {
                            form.handleSubmit(onSubmit)();
                          }
                        }
                      }}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !form.formState.isValid || isAiCurrentlyTyping}
            >
              <SendHorizonal className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
