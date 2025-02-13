import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import ExcelGrid from "@/components/excel-grid";

export default function ErrorData() {
  const { id } = useParams();
  
  const { data: file, isLoading } = useQuery({
    queryKey: [`/api/files/${id}`],
  });

  if (isLoading) return <div>Loading...</div>;
  if (!file) return <div>File not found</div>;

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Error Data for {file.name}</h2>
      <ExcelGrid data={file.errorData} />
    </Card>
  );
}
