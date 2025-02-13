import { useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ClientSideRowModelModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

interface Props {
  data: Record<string, any>;
}

export default function ExcelGrid({ data }: Props) {
  const gridRef = useRef<AgGridReact>(null);

  const firstSheet = Object.values(data)[0] as any[];
  const columnDefs = firstSheet?.length > 0
    ? Object.keys(firstSheet[0]).map(key => ({
        field: key,
        editable: true,
        resizable: true,
        sortable: true,
        filter: true
      }))
    : [];

  return (
    <div className="ag-theme-alpine w-full h-[600px]">
      <AgGridReact
        ref={gridRef}
        rowData={firstSheet}
        columnDefs={columnDefs}
        defaultColDef={{
          flex: 1,
          minWidth: 100,
        }}
        modules={[ClientSideRowModelModule]}
        enableRangeSelection={true}
        allowContextMenuWithControlKey={true}
        copyHeadersToClipboard={true}
        suppressPropertyNamesCheck={true}
      />
    </div>
  );
}