import { FileSpreadsheet, GitCompare } from "lucide-react";
import { Link } from "wouter";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80">
          <FileSpreadsheet className="w-6 h-6" />
          <span className="font-bold text-xl">Excel Processor</span>
        </Link>
        <Link
          href="/compare"
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <GitCompare className="w-5 h-5" />
          <span>Compare Files</span>
        </Link>
      </div>
    </header>
  );
}