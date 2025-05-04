import { Leaf } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 md:py-8 border-t bg-muted/40">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
           <Leaf className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-foreground">GreenVolution.bio</span>
        </div>
        <p className="text-sm text-muted-foreground text-center md:text-right">
          © {currentYear} GreenVolution.bio. Todos os direitos reservados. <br className="sm:hidden"/>
          Um projeto educacional sobre o fascinante mundo das plantas.
        </p>
      </div>
    </footer>
  );
}
