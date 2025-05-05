
'use client';

import React, { useState, useEffect } from 'react';
import { Leaf, Share2, Copy, QrCode, Check, Expand } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'; // Added Dialog imports
import QRCode from 'qrcode.react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function Footer() {
  // Set the URL directly to the hardcoded link
  const [currentUrl, setCurrentUrl] = useState('https://9000-idx-studio-1746356218109.cluster-vpxjqdstfzgs6qeiaf7rdlsqrc.cloudworkstations.dev');
  const [copied, setCopied] = useState(false);
  const [isQrVisible, setIsQrVisible] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false); // State for QR Dialog
  const { toast } = useToast();
  const currentYear = new Date().getFullYear();

  // Removed useEffect hook that used window.location.href

  const handleCopyLink = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      toast({
        title: "Link Copiado!",
        description: "O link da página foi copiado para a área de transferência.",
        duration: 3000, // 3 seconds
      });
      setTimeout(() => setCopied(false), 2000); // Reset copied state after 2 seconds
    } catch (err) {
      console.error('Falha ao copiar link: ', err);
      toast({
        variant: "destructive",
        title: "Erro ao Copiar",
        description: "Não foi possível copiar o link. Tente novamente.",
        duration: 3000,
      });
    }
  };

  return (
    <footer className="py-6 md:py-8 border-t bg-muted/40">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-3 mb-4 md:mb-0"> {/* Increased gap */}
           <Leaf className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-foreground">GreenVolution.bio</span>

           {/* Share Button */}
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-accent/20">
                   <Share2 className="h-4 w-4 text-muted-foreground hover:text-accent" />
                   <span className="sr-only">Compartilhar Página</span>
                 </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2 space-y-2" align="start" sideOffset={8}>
                 <h4 className="text-sm font-medium text-center px-2 text-muted-foreground">Compartilhar</h4>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9"
                   onClick={handleCopyLink}
                   disabled={!currentUrl}
                 >
                   {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Copy className="mr-2 h-4 w-4" />}
                   Copiar Link
                 </Button>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9"
                   onClick={() => setIsQrVisible(!isQrVisible)}
                 >
                   <QrCode className="mr-2 h-4 w-4" />
                   {isQrVisible ? 'Esconder QR Code' : 'Mostrar QR Code'}
                 </Button>
                 {isQrVisible && currentUrl && (
                  <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
                    <DialogTrigger asChild>
                      <div className="relative p-2 bg-background rounded-md flex justify-center items-center border cursor-pointer group">
                        <QRCode
                          value={currentUrl}
                          size={96} // Smaller size in popover
                          level={"H"}
                          includeMargin={false}
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md">
                          <Expand className="h-6 w-6 text-white" />
                        </div>
                        <span className="sr-only">Ampliar QR Code</span>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[300px] p-6 flex flex-col items-center">
                       <DialogHeader className="mb-4">
                          <DialogTitle className="text-center">QR Code da Página</DialogTitle>
                       </DialogHeader>
                       <div className="p-4 bg-white rounded-lg border shadow-md">
                         <QRCode
                            value={currentUrl}
                            size={256} // Larger size in dialog
                            level={"H"}
                            includeMargin={true}
                         />
                       </div>
                       <p className="text-xs text-muted-foreground mt-4 text-center break-all">{currentUrl}</p>
                    </DialogContent>
                  </Dialog>
                 )}
              </PopoverContent>
            </Popover>

        </div>
        <p className="text-sm text-muted-foreground text-center md:text-right">
          © {currentYear} GreenVolution.bio. Todos os direitos reservados. <br className="sm:hidden"/>
          Um projeto educacional sobre o fascinante mundo das plantas.
        </p>
      </div>
    </footer>
  );
}
