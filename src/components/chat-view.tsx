"use client";

import { useState, useRef, useEffect } from "react";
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
  }, [messages, isLoading]);
  
  // This effect will be triggered when a new philosopher is selected
  useEffect(() => {
    setMessages([
      {
        id: Date.now(),
        text: philosopher.bio,
        sender: 'ai',
      },
    ]);
  }, [philosopher]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const userMessage: Message = {
      id: Date.now(),
      text: values.prompt,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    form.reset();

    try {
      const stream = await getAIResponse(philosopher.name, values.prompt);
      
      let fullResponse = "";
      const aiMessageId = Date.now() + 1;

      // Add a placeholder for the AI message
      setMessages((prev) => [
        ...prev,
        { id: aiMessageId, text: "", sender: "ai" },
      ]);
      
      const reader = stream.getReader();
      const decoder = new TextDecoder();

      const read = async () => {
        const { done, value } = await reader.read();
        if (done) {
          setIsLoading(false);
          return;
        }
        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: fullResponse } : msg
          )
        );
        read();
      };
      read();

    } catch (error: any) {
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: error.message || "Could not get response.",
        });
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
               <span className={`w-2 h-2 rounded-full ${isLoading ? 'bg-accent' : 'bg-green-500'}`}></span>
               <p className="text-xs text-muted-foreground">{isLoading ? 'Thinking...' : 'Ready'}</p>
            </div>
          </div>
        </div>
      </div>
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isLoading && messages[messages.length-1]?.sender === 'user' && <TypingIndicator />}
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
              disabled={isLoading || !form.formState.isValid}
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
