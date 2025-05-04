
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar'; // Removed AvatarImage as it's not used
import { Send, MessageSquare, Bot, User, Loader2, X, Minus } from 'lucide-react'; // Added Minus
import { askBot, type AskBotInput, type AskBotOutput } from '@/ai/flows/educational-chatbot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

export function EducationalChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const scrollableView = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (scrollableView) {
             scrollableView.scrollTo({ top: scrollableView.scrollHeight, behavior: 'smooth' });
        }
    }
  }, [messages]);

  useEffect(() => {
    if (isChatOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isChatOpen]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const input: AskBotInput = { question: text };
      const output: AskBotOutput = await askBot(input);
      const botMessage: Message = { id: (Date.now() + 1).toString(), text: output.answer, sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling chatbot:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Desculpe, ocorreu um erro ao processar sua pergunta. Tente novamente.',
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const toggleChat = () => {
    setIsChatOpen(prev => !prev);
  }

  return (
    <section id="chatbot" className="py-16 md:py-24 bg-background relative">
        <Button
            variant="default"
            size="lg"
            className="fixed bottom-6 right-6 z-50 rounded-full shadow-lg w-16 h-16 p-0 flex items-center justify-center bg-accent hover:bg-accent/90 transition-transform duration-300 ease-in-out hover:scale-110 active:scale-100"
            onClick={toggleChat}
            aria-label={isChatOpen ? "Fechar Chatbot" : "Abrir Chatbot"}
            aria-expanded={isChatOpen}
        >
            {/* Animate icon transition */}
            <div className="relative w-7 h-7 flex items-center justify-center">
                 <X className={cn("w-full h-full absolute transition-all duration-300 ease-out", isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0")} />
                 <MessageSquare className={cn("w-full h-full absolute transition-all duration-300 ease-out", !isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0")} />
            </div>
        </Button>

       <div className={cn(
           "fixed bottom-24 right-6 z-40 transition-all duration-300 ease-out",
           isChatOpen ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-10 pointer-events-none"
        )}>
          {/* Increased card height slightly */}
          <Card className="w-[350px] h-[520px] shadow-xl flex flex-col border-accent border-2 rounded-lg overflow-hidden bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b p-4 bg-muted/50">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                 <Bot className="w-5 h-5 text-primary"/> Chatbot Educativo
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={toggleChat} className="h-7 w-7 rounded-full hover:bg-accent/20" aria-label="Minimizar Chat">
                 <Minus className="h-4 w-4"/> {/* Use Minus icon */}
                 <span className="sr-only">Minimizar Chat</span>
              </Button>
            </CardHeader>
            <CardContent className="p-0 flex-grow flex flex-col">
              <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
                <div className="space-y-4 pb-4"> {/* Added padding bottom */}
                  {messages.length === 0 && (
                    <div className="flex items-start gap-3 animate-fade-in">
                      <Avatar className="w-8 h-8 border bg-muted">
                         <AvatarFallback><Bot size={18}/></AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg p-3 max-w-[80%] shadow-sm">
                        <p className="text-sm text-muted-foreground">Olá! Sou seu assistente GreenVolution. Pergunte-me sobre <strong className="font-semibold text-foreground">briófitas</strong>, <strong className="font-semibold text-foreground">pteridófitas</strong>, <strong className="font-semibold text-foreground">gimnospermas</strong> ou <strong className="font-semibold text-foreground">angiospermas</strong>!</p>
                      </div>
                    </div>
                  )}
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex items-end gap-2.5 animate-fade-in', // items-end, adjusted gap, use fade-in
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      )}
                      style={{ animationDuration: '300ms' }} // Faster fade-in
                    >
                      {message.sender === 'bot' && (
                        <Avatar className="w-8 h-8 border bg-muted shrink-0">
                          <AvatarFallback><Bot size={18}/></AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'rounded-lg p-3 max-w-[80%] shadow-sm break-words', // Added break-words
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground' // Use muted foreground for bot
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                      </div>
                      {message.sender === 'user' && (
                        <Avatar className="w-8 h-8 border shrink-0">
                         <AvatarFallback><User size={18}/></AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                   {isLoading && (
                    <div className="flex items-start gap-3 animate-fade-in">
                      <Avatar className="w-8 h-8 border bg-muted shrink-0">
                         <AvatarFallback><Bot size={18}/></AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                        <Loader2 className="w-5 h-5 animate-spin text-primary" />
                      </div>
                    </div>
                   )}
                </div>
              </ScrollArea>
              <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-4 border-t bg-background"> {/* Ensure form bg matches */}
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pergunte algo..."
                  className="flex-1"
                  disabled={isLoading}
                  aria-label="Digite sua pergunta"
                />
                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} className="transition-colors bg-primary hover:bg-primary/90 shrink-0" aria-label="Enviar mensagem">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span className="sr-only">Enviar mensagem</span>
                </Button>
              </form>
            </CardContent>
          </Card>
       </div>

         <div className="container px-4 md:px-6 text-center">
             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary mb-4">
                Tem <span className="underline decoration-accent decoration-2 underline-offset-4">Dúvidas?</span>
             </h2>
             <p className="mt-4 text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto mb-8">
                Utilize nosso <strong className="font-semibold text-foreground">Chatbot Educativo</strong> clicando no ícone <MessageSquare className="inline-block w-5 h-5 text-accent align-middle mx-1"/> no canto inferior direito para tirar suas dúvidas sobre os grupos vegetais!
             </p>
             <p className="text-muted-foreground">Exemplos: "<i className="text-foreground/90">Qual a diferença entre gimnospermas e angiospermas?</i>", "<i className="text-foreground/90">Onde vivem as briófitas?</i>".</p>

         </div>

    </section>
  );
}
