import { FileSpreadsheet } from "lucide-react";
import { Link } from "wouter";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80">
          <FileSpreadsheet className="w-6 h-6" />
          <span className="font-bold text-xl">Excel Processor</span>
        </Link>
      </div>
    </header>
  );
}
