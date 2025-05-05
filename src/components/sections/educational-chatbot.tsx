
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'; // Import ScrollBar
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, MessageSquare, Bot, User, Loader2, X, Minus } from 'lucide-react';
import { askBot, type AskBotInput, type AskBotOutput } from '@/ai/flows/educational-chatbot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton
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
        .replace(/\*(.*?)\*/g, '<i class="text-foreground/90 dark:text-foreground/85">$1</i>') // Italic with adjusted dark mode contrast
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
  const [hasMounted, setHasMounted] = useState(false); // State to track client mount


  useEffect(() => {
      setHasMounted(true); // Set mounted state on client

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
  }, []); // Keep dependencies empty

  // Scroll to bottom when messages change or chat opens/loads
  useEffect(() => {
    if (isChatOpen && viewportRef.current) {
        const viewport = viewportRef.current;
        // Use setTimeout to allow the DOM to update before scrolling
        setTimeout(() => {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }, 100); // Small delay can help ensure rendering is complete
    }
  }, [messages, isChatOpen]); // Removed hasMounted, scroll should happen if chat opens


  // Focus input when chat opens
  useEffect(() => {
    if (isChatOpen && hasMounted) { // Ensure focus only happens client-side
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300); // Delay allows transition to complete
      return () => clearTimeout(timer);
    }
  }, [isChatOpen, hasMounted]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text || isLoading || !hasMounted) return; // Ensure mounted before sending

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
       // Refocus input after bot responds, ensuring chat is still open
      requestAnimationFrame(() => {
          if (isChatOpen && hasMounted) {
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
           "py-12 md:py-20 lg:py-24 bg-background relative transition-opacity duration-1000 ease-out", // Adjusted padding
           isVisible ? "opacity-100" : "opacity-0"
       )}
       style={{ transitionDelay: isVisible ? '400ms' : '0ms' } as React.CSSProperties} // Adjust delay as needed
    >
        {/* Chat Toggle Button */}
        <Button
            variant="default"
            size="lg"
            className={cn(
               "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 rounded-full shadow-lg w-14 h-14 sm:w-16 sm:h-16 p-0 flex items-center justify-center bg-accent hover:bg-accent/90 transition-transform duration-300 ease-in-out hover:scale-110 active:scale-100 animate-subtle-pulse", // Responsive size and position
               // Apply visibility animation based on section visibility
               "transition-opacity-transform duration-700 ease-out",
               isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: isVisible ? '500ms' : '0ms' } as React.CSSProperties} // Delay button appearance
            onClick={toggleChat}
            aria-label={isChatOpen ? "Fechar Chatbot" : "Abrir Chatbot"}
            aria-expanded={isChatOpen}
        >
            {/* Animated Icon */}
            <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center overflow-hidden"> {/* Responsive size */}
                 <X className={cn("w-full h-full absolute transition-all duration-300 ease-out", isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50")} />
                 <MessageSquare className={cn("w-full h-full absolute transition-all duration-300 ease-out", !isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-180 scale-50")} />
            </div>
        </Button>

       {/* Chat Window */}
       <div className={cn(
           "fixed bottom-[calc(4rem+1rem)] right-4 sm:bottom-24 sm:right-6 z-40 transition-all duration-300 ease-out", // Adjusted position for mobile
           isChatOpen ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-10 pointer-events-none"
        )}>
          {/* Card takes full height defined, internal elements manage scrolling */}
          <Card className="w-[calc(100vw-2rem)] max-w-[380px] sm:w-[380px] h-[60svh] sm:h-[65svh] max-h-[600px] sm:max-h-[700px] shadow-xl flex flex-col border-accent/80 border-2 rounded-lg overflow-hidden bg-card"> {/* Responsive width and height */}
            {/* Chat Header - Non-scrollable */}
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b p-3 sm:p-4 bg-muted/50 shrink-0"> {/* Responsive padding */}
              <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-1.5 sm:gap-2"> {/* Responsive text and gap */}
                 <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-primary"/> Chatbot Educativo
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={toggleChat} className="h-6 w-6 sm:h-7 sm:h-7 rounded-full hover:bg-accent/20 shrink-0" aria-label="Fechar Chat"> {/* Responsive size, Added shrink-0 */}
                 <Minus className="h-3.5 w-3.5 sm:h-4 sm:h-4"/> {/* Responsive size */}
                 <span className="sr-only">Fechar Chat</span>
              </Button>
            </CardHeader>

            {/* Chat Content & Messages - Scrollable */}
            <CardContent className="p-0 flex-grow overflow-hidden"> {/* Allow content to grow and hide overflow */}
              {hasMounted ? ( // Conditionally render ScrollArea only on client
                <ScrollArea className="h-full thin-scrollbar" viewportRef={viewportRef}> {/* Pass viewportRef here, added thin scrollbar */}
                  <div className="space-y-3 sm:space-y-4 px-3 py-3 sm:px-4 sm:py-4"> {/* Responsive padding and spacing */}
                    {/* Initial Bot Message */}
                    {messages.length === 0 && (
                      <div className="flex items-start gap-2 sm:gap-3 animate-fade-in">
                        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                        </Avatar>
                        <div className="bg-muted rounded-lg p-2.5 sm:p-3.5 max-w-[85%] shadow-sm"> {/* Responsive padding */}
                          <p className="text-xs sm:text-sm text-muted-foreground">Olá! Sou o GreenBot. Pergunte-me sobre os 4 principais grupos de plantas: <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> ou <strong className="font-semibold text-foreground">Angiospermas</strong>!</p> {/* Responsive text */}
                        </div>
                      </div>
                    )}
                    {/* Rendered Messages */}
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          'flex items-end gap-2 sm:gap-2.5 animate-fade-in', // Responsive gap
                          message.sender === 'user' ? 'justify-end' : 'justify-start'
                        )}
                        style={{ animationDuration: '350ms' }} // Slightly longer message fade-in
                      >
                        {/* Bot Avatar */}
                        {message.sender === 'bot' && (
                          <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                            <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                          </Avatar>
                        )}
                        {/* Message Bubble */}
                        <div
                          className={cn(
                            'rounded-lg p-2 sm:p-3 max-w-[85%] shadow-sm break-words', // Responsive padding
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          )}
                        >
                          {/* Use dangerouslySetInnerHTML for bot messages */}
                          {message.sender === 'bot' ? (
                              <div className="text-xs sm:text-sm prose prose-xs sm:prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-strong:text-foreground dark:prose-strong:text-foreground prose-em:text-foreground/90 dark:prose-em:text-foreground/90 prose-u:decoration-accent chatbot-prose" dangerouslySetInnerHTML={{ __html: formatBotMessage(message.text) }} /> // Responsive text/prose, custom prose styles, added chatbot-prose class
                          ) : (
                              <p className="text-xs sm:text-sm">{message.text}</p> // Responsive text
                          )}
                        </div>
                        {/* User Avatar */}
                        {message.sender === 'user' && (
                          <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><User size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                          </Avatar>
                        )}
                      </div>
                    ))}
                    {/* Loading Indicator */}
                    {isLoading && (
                      <div className="flex items-start gap-2 sm:gap-3 animate-fade-in">
                        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                        </Avatar>
                        <div className="bg-muted rounded-lg p-2.5 sm:p-3 max-w-[80%]">
                          <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-primary" /> {/* Responsive icon */}
                        </div>
                      </div>
                    )}
                  </div>
                   <ScrollBar orientation="vertical" /> {/* Explicitly add ScrollBar */}
                </ScrollArea>
              ) : (
                // Placeholder or loading state until mounted
                <div className="p-4 space-y-4">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-10 w-3/4" />
                  <Skeleton className="h-10 w-1/2 ml-auto" />
                </div>
              )}
            </CardContent>

             {/* Input Form - Non-scrollable */}
              <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-3 sm:p-4 border-t bg-background shrink-0"> {/* Responsive padding */}
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pergunte algo..."
                  className="flex-1 h-9 sm:h-10 text-sm sm:text-base" // Responsive height and text
                  disabled={isLoading || !hasMounted} // Disable input until mounted
                  aria-label="Digite sua pergunta"
                  autoComplete="off"
                />
                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim() || !hasMounted} className="transition-colors bg-primary hover:bg-primary/90 shrink-0 h-9 w-9 sm:h-10 sm:w-10" aria-label="Enviar mensagem"> {/* Responsive size */}
                  {isLoading ? <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:w-4 animate-spin" /> : <Send className="w-3.5 h-3.5 sm:w-4 sm:w-4" />} {/* Responsive icon */}
                  <span className="sr-only">Enviar mensagem</span>
                </Button>
              </form>
          </Card>
       </div>

        {/* Section Content (Visible when chat is closed/background) */}
         <div className={cn(
             "container px-4 md:px-6 text-center transition-opacity-transform duration-700 ease-out",
             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: isVisible ? '450ms' : '0ms' } as React.CSSProperties}
          >
             <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-primary mb-3 sm:mb-4"> {/* Responsive heading */}
                Tem <span className="underline decoration-accent decoration-2 underline-offset-4">Dúvidas?</span>
             </h2>
             <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90 max-w-2xl mx-auto mb-6 sm:mb-8"> {/* Responsive text and margin, adjusted opacity */}
                Utilize nosso <strong className="font-semibold text-foreground">Chatbot Educativo</strong> clicando no ícone <MessageSquare className="inline-block w-4 h-4 sm:w-5 sm:h-5 text-accent align-middle mx-0.5 sm:mx-1"/> no canto inferior direito para tirar suas dúvidas sobre os grupos vegetais! {/* Responsive icon and margin */}
             </p>
             <p className="text-muted-foreground text-sm sm:text-base">Exemplos: "<i className="text-foreground/90 dark:text-foreground/85">Qual a diferença entre gimnospermas e angiospermas?</i>", "<i className="text-foreground/90 dark:text-foreground/85">Onde vivem as briófitas?</i>".</p> {/* Responsive text, adjusted opacity */}

         </div>

    </section>
  );
}
