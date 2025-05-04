
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, MessageSquare, Bot, User, Loader2, X, Minus } from 'lucide-react';
import { askBot, type AskBotInput, type AskBotOutput } from '@/ai/flows/educational-chatbot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

// Helper function to format bot messages with markdown-like emphasis
const formatBotMessage = (text: string): string => {
    if (!text) return '';
    // Process markdown-like formatting
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>') // Italic
        .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>') // Underline
        .replace(/\n/g, '<br />'); // Newlines
};


export function EducationalChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null); // Ref for the viewport
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef<HTMLDivElement>(null);


  useEffect(() => {
      const observer = new IntersectionObserver(
          (entries) => {
              entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                      setIsVisible(true);
                      observer.unobserve(entry.target);
                  }
              });
          },
          { threshold: 0.1 } // Trigger when 10% is visible
      );

      const currentRef = sectionRef.current;
      if (currentRef) {
          observer.observe(currentRef);
      }

      return () => {
          if (currentRef) {
              observer.unobserve(currentRef);
          }
      };
  }, []);

  // Scroll to bottom when messages change or chat opens/loads
  useEffect(() => {
    if (isChatOpen && viewportRef.current) {
        const viewport = viewportRef.current;
        // Use setTimeout to allow the DOM to update before scrolling
        setTimeout(() => {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }, 100); // Small delay can help ensure rendering is complete
    }
  }, [messages, isChatOpen]);


  // Focus input when chat opens
  useEffect(() => {
    if (isChatOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300); // Delay allows transition to complete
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
      // Use the raw output text here, formatting happens during render
      const botMessage: Message = { id: (Date.now() + 1).toString(), text: output.answer, sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling chatbot:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Desculpe, ocorreu um erro ao processar sua pergunta. Tente novamente mais tarde.',
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
       // Refocus input after bot responds
      requestAnimationFrame(() => {
          if (isChatOpen) {
             inputRef.current?.focus();
          }
      });
    }
  };

  const toggleChat = () => {
    setIsChatOpen(prev => !prev);
  }

  return (
    <section
       id="chatbot"
       ref={sectionRef}
       className={cn(
           "py-16 md:py-24 bg-background relative transition-opacity duration-1000 ease-out",
           isVisible ? "opacity-100" : "opacity-0"
       )}
       style={{ transitionDelay: isVisible ? '900ms' : '0ms' }} // Adjust delay as needed
    >
        {/* Chat Toggle Button */}
        <Button
            variant="default"
            size="lg"
            className="fixed bottom-6 right-6 z-50 rounded-full shadow-lg w-16 h-16 p-0 flex items-center justify-center bg-accent hover:bg-accent/90 transition-transform duration-300 ease-in-out hover:scale-110 active:scale-100 animate-subtle-pulse" // Added pulse animation
            onClick={toggleChat}
            aria-label={isChatOpen ? "Fechar Chatbot" : "Abrir Chatbot"}
            aria-expanded={isChatOpen}
        >
            {/* Animated Icon */}
            <div className="relative w-7 h-7 flex items-center justify-center overflow-hidden">
                 <X className={cn("w-full h-full absolute transition-all duration-300 ease-out", isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50")} />
                 <MessageSquare className={cn("w-full h-full absolute transition-all duration-300 ease-out", !isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-180 scale-50")} />
            </div>
        </Button>

       {/* Chat Window */}
       <div className={cn(
           "fixed bottom-24 right-6 z-40 transition-all duration-300 ease-out",
           isChatOpen ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-10 pointer-events-none"
        )}>
          {/* Card takes full height defined, internal elements manage scrolling */}
          <Card className="w-[350px] sm:w-[380px] h-[65svh] max-h-[700px] shadow-xl flex flex-col border-accent/80 border-2 rounded-lg overflow-hidden bg-card">
            {/* Chat Header - Non-scrollable */}
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b p-4 bg-muted/50 shrink-0">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                 <Bot className="w-5 h-5 text-primary"/> Chatbot Educativo
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={toggleChat} className="h-7 w-7 rounded-full hover:bg-accent/20" aria-label="Fechar Chat">
                 <Minus className="h-4 w-4"/>
                 <span className="sr-only">Fechar Chat</span>
              </Button>
            </CardHeader>

            {/* Chat Content & Messages - Scrollable */}
            <CardContent className="p-0 flex-grow overflow-hidden"> {/* Allow content to grow and hide overflow */}
              <ScrollArea className="h-full" viewportRef={viewportRef}> {/* Pass viewportRef here */}
                <div className="space-y-4 px-4 py-4"> {/* Padding inside the scrollable area */}
                  {/* Initial Bot Message */}
                  {messages.length === 0 && (
                    <div className="flex items-start gap-3 animate-fade-in">
                      <Avatar className="w-8 h-8 border bg-muted shrink-0">
                         <AvatarFallback><Bot size={18}/></AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg p-3.5 max-w-[85%] shadow-sm">
                        <p className="text-sm text-muted-foreground">Olá! Sou o GreenBot. Pergunte-me sobre os 4 principais grupos de plantas: <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> ou <strong className="font-semibold text-foreground">Angiospermas</strong>!</p>
                      </div>
                    </div>
                  )}
                  {/* Rendered Messages */}
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex items-end gap-2.5 animate-fade-in', // Use standard fade-in
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      )}
                      style={{ animationDuration: '350ms' }} // Slightly longer message fade-in
                    >
                      {/* Bot Avatar */}
                      {message.sender === 'bot' && (
                        <Avatar className="w-8 h-8 border bg-muted shrink-0">
                          <AvatarFallback><Bot size={18}/></AvatarFallback>
                        </Avatar>
                      )}
                      {/* Message Bubble */}
                      <div
                        className={cn(
                          'rounded-lg p-3 max-w-[85%] shadow-sm break-words', // Adjusted padding slightly
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {/* Use dangerouslySetInnerHTML for bot messages */}
                        {message.sender === 'bot' ? (
                            <div className="text-sm prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formatBotMessage(message.text) }} />
                        ) : (
                            <p className="text-sm">{message.text}</p> // User messages as plain text
                        )}
                      </div>
                      {/* User Avatar */}
                      {message.sender === 'user' && (
                        <Avatar className="w-8 h-8 border shrink-0">
                         <AvatarFallback><User size={18}/></AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                   {/* Loading Indicator */}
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
            </CardContent>

             {/* Input Form - Non-scrollable */}
              <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-4 border-t bg-background shrink-0">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pergunte algo..."
                  className="flex-1"
                  disabled={isLoading}
                  aria-label="Digite sua pergunta"
                  autoComplete="off"
                />
                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} className="transition-colors bg-primary hover:bg-primary/90 shrink-0" aria-label="Enviar mensagem">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span className="sr-only">Enviar mensagem</span>
                </Button>
              </form>
          </Card>
       </div>

        {/* Section Content (Visible when chat is closed/background) */}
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
