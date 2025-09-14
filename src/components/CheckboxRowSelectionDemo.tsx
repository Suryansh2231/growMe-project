import { useState, useEffect, useRef } from 'react';
import axios from "axios";

import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';


interface userItem {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

interface ApiResponse {
  data: userItem[];
  pagination: {
    current_page: number;
    limit: number;
    next_url: string;
    offset: number;
    total: number;
    total_pages: number;
  };
}

function CheckboxRowSelectionDemo() {

  const [users, setUsers] = useState<userItem[]>([]);
  const [rowClick, setRowClick] = useState(true);
  const [selectedArtworks, setSelectedArtworks] = useState<userItem[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [first, setFirst] = useState<number>(0);
  const [rows, setRows] = useState<number>(12);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [bulkSelectCount, setBulkSelectCount] = useState<number | null>(null);
  const overlayRef = useRef<OverlayPanel>(null);


  const bulkSelect = async () => {
    if (!bulkSelectCount) return;
    
    const newSelectedIds = new Set<number>();
    let currentIndex = 0;
    let page = 1;
    
    while (currentIndex < bulkSelectCount) {
      try {
        const response = await axios.get<ApiResponse>(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=12`);
        const items = response.data.data;
        
        for (const item of items) {
          if (currentIndex >= bulkSelectCount) break;
          newSelectedIds.add(item.id);
          currentIndex++;
        }
        page++;
      } catch (err) {
        console.error(err);
        break;
      }
    }
    
    setSelectedIds(newSelectedIds);
    overlayRef.current?.hide();
  };

  const customHeader = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Button 
        icon="pi pi-chevron-down" 
        size="small" 
        text 
        onClick={(e) => overlayRef.current?.toggle(e)}
      />
      <OverlayPanel ref={overlayRef}>
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Select rows (0-based index):</label>
          <InputNumber 
            value={bulkSelectCount} 
            onValueChange={(e:any) => setBulkSelectCount(e.value)} 
            placeholder="e.g., 100"
          />
          <Button label="Select" onClick={bulkSelect} size="small" />
        </div>
      </OverlayPanel>
    </div>
  );

  useEffect(() => {
    const page = Math.floor(first / rows) + 1;
    setLoading(true);
    axios
      .get<ApiResponse>(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rows}`)
      .then((response) => {
        setUsers(response.data.data);
        setTotalRecords(response.data.pagination.total);
                const currentPageSelected = response.data.data.filter(item => selectedIds.has(item.id));
        setSelectedArtworks(currentPageSelected);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [first, rows, selectedIds]);

  return (
    <div className="card">

      <DataTable<userItem[]>
        value={users}
        lazy
        selectionMode={rowClick ? undefined : 'checkbox'}
        selection={selectedArtworks}
        onSelectionChange={(e: any) => {
          const selected = e.value as userItem[];
          setSelectedArtworks(selected);
          const newSelectedIds = new Set(selectedIds);   
          users.forEach(item => newSelectedIds.delete(item.id));
          selected.forEach(item => newSelectedIds.add(item.id));
          
          setSelectedIds(newSelectedIds);
        }}
        dataKey="id"
        paginator
        rows={rows}
        first={first}
        totalRecords={totalRecords}
        rowsPerPageOptions={[12, 24, 36]}
        onPage={(e) => {
          setFirst(e.first);
          setRows(e.rows);
        }}
        loading={loading}
        tableStyle={{ minWidth: '60rem' }}
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} header={customHeader} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </div>

  )
}



export default CheckboxRowSelectionDemo;


