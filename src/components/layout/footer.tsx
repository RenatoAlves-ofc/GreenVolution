
'use client';

import React, { useState, useEffect } from 'react';
import { Leaf, Share2, Copy, QrCode, Check, Expand } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog'; // Added DialogClose
import QRCode from 'qrcode.react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function Footer() {
  // Set the URL directly to the hardcoded link
  const [currentUrl, setCurrentUrl] = useState('https://9000-idx-studio-1746356218109.cluster-vpxjqdstfzgs6qeiaf7rdlsqrc.cloudworkstations.dev');
  const [copied, setCopied] = useState(false);
  const [isQrVisible, setIsQrVisible] = useState(false); // Controls visibility in popover
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false); // State for QR Dialog
  const { toast } = useToast();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  // Removed useEffect hook that used window.location.href

  // Set currentYear only on client side after mount
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);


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

  // Toggle QR code visibility in popover
  const toggleQrVisibility = () => {
      setIsQrVisible(prev => !prev);
  }

  // Open the QR code dialog and close the popover
  const openQrDialog = () => {
      setPopoverOpen(false); // Close popover first
      setQrDialogOpen(true); // Then open dialog
      setIsQrVisible(false); // Hide QR in popover when dialog opens
  }

  return (
    <footer className="py-6 md:py-8 border-t bg-muted/40">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0"> {/* Added gap for mobile */}
        <div className="flex items-center gap-3 mb-4 md:mb-0"> {/* Increased gap */}
           <Leaf className="h-5 w-5 text-primary shrink-0" /> {/* Added shrink-0 */}
          <span className="text-sm font-medium text-foreground shrink-0">GreenVolution.bio</span> {/* Added shrink-0 */}

           {/* Share Button */}
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-accent/20 shrink-0"> {/* Added shrink-0 */}
                   <Share2 className="h-4 w-4 text-muted-foreground hover:text-accent" />
                   <span className="sr-only">Compartilhar Página</span>
                 </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2 space-y-2" align="start" sideOffset={8}>
                 <h4 className="text-sm font-medium text-center px-2 text-muted-foreground">Compartilhar</h4>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9 text-xs sm:text-sm" // Responsive text
                   onClick={handleCopyLink}
                   disabled={!currentUrl}
                 >
                   {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Copy className="mr-2 h-4 w-4" />}
                   Copiar Link
                 </Button>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9 text-xs sm:text-sm" // Responsive text
                   onClick={toggleQrVisibility} // Toggle visibility in popover
                 >
                   <QrCode className="mr-2 h-4 w-4" />
                   {isQrVisible ? 'Esconder QR Code' : 'Mostrar QR Code'}
                 </Button>
                 {/* QR Code displayed inside the Popover */}
                 {isQrVisible && currentUrl && (
                     <div className="relative p-2 bg-background rounded-md flex justify-center items-center border cursor-pointer group" onClick={openQrDialog}>
                       <QRCode
                         value={currentUrl}
                         size={96} // Smaller size in popover
                         level={"H"}
                         includeMargin={false}
                       />
                       {/* Overlay with Expand Icon */}
                       <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md">
                         <Expand className="h-6 w-6 text-white" />
                       </div>
                       <span className="sr-only">Ampliar QR Code</span>
                     </div>
                 )}
              </PopoverContent>
            </Popover>

             {/* QR Code Dialog - Triggered manually */}
              <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
                {/* DialogTrigger is not needed here as we open it programmatically */}
                <DialogContent className="w-[90vw] max-w-[300px] sm:max-w-[300px] p-4 sm:p-6 flex flex-col items-center"> {/* Adjusted width and padding */}
                   <DialogHeader className="mb-3 sm:mb-4 w-full"> {/* Adjusted margin, w-full for centering title */}
                      <DialogTitle className="text-center text-base sm:text-lg">QR Code da Página</DialogTitle> {/* Responsive title */}
                   </DialogHeader>
                   {/* Nicely padded white background for the QR code */}
                   <div className="p-3 sm:p-4 bg-white rounded-lg border border-border shadow-md"> {/* Adjusted padding */}
                     <QRCode
                        value={currentUrl || ''} // Ensure value is not null/undefined
                        size={180} // Responsive size for QR code
                        className="w-full h-auto max-w-[180px] sm:max-w-[220px]" // Ensure it fits
                        level={"H"}
                        includeMargin={true}
                        bgColor="#ffffff"
                        fgColor="#000000"
                     />
                   </div>
                   {/* Removed the URL display from the dialog */}
                   {/*
                   <p className="text-[10px] sm:text-xs text-muted-foreground mt-3 sm:mt-4 text-center break-all max-w-full px-2">
                       {currentUrl}
                   </p>
                   */}
                   {/* Explicit Close button at the bottom */}
                   <DialogClose asChild>
                       <Button variant="outline" size="sm" className="mt-4 sm:mt-5 w-full sm:w-auto"> {/* Responsive size and margin */}
                           Fechar
                       </Button>
                   </DialogClose>
                </DialogContent>
              </Dialog>

        </div>
         <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-right"> {/* Responsive text size */}
           {currentYear ? (
             <>
               © {currentYear} GreenVolution.bio. Todos os direitos reservados. <br className="sm:hidden"/>
               Um projeto educacional sobre o fascinante mundo das plantas.
             </>
           ) : (
             // Placeholder or loading text before year is available
             <span>Carregando informações do rodapé...</span>
           )}
         </p>
      </div>
    </footer>
  );
}
