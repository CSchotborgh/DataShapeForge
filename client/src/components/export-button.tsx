import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import * as XLSX from 'xlsx';

interface Props {
  data: Record<string, any>;
  filename: string;
}

export default function ExportButton({ data, filename }: Props) {
  const handleExport = () => {
    const wb = XLSX.utils.book_new();
    
    // Convert each sheet's data to worksheet
    Object.entries(data).forEach(([sheetName, sheetData]) => {
      const ws = XLSX.utils.json_to_sheet(sheetData as any[]);
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
    });

    // Generate and download file
    XLSX.writeFile(wb, `${filename}_export.xlsx`);
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      size="sm"
      className="gap-2"
    >
      <Download className="w-4 h-4" />
      Export
    </Button>
  );
}
