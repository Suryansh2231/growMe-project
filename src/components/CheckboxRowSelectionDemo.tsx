import {useState,useEffect} from 'react';
import axios from "axios";

import { DataTable} from 'primereact/datatable';
import { Column } from 'primereact/column';
// import { InputSwitch } from 'primereact/inputswitch';
// import { OverlayPanel } from 'primereact/overlaypanel';
import { Paginator, PaginatorPageChangeEvent } from 'primereact/paginator';

         
interface userItem {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

function CheckboxRowSelectionDemo() {

  const [users, setUsers] = useState<userItem[]>([]);
  const [rowClick ,setRowClick] = useState(true);
  const [selectedArtworks,setSelectedArtworks] = useState<userItem[]>([])
  const [first, setFirst] = useState<number>(0);
    const [rows, setRows] = useState<number>(10);

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    };

useEffect(() => {
  axios
    .get<{ data: userItem[] }>("https://api.artic.edu/api/v1/artworks?page=1")
    .then((response) => {
      console.log("data", response.data.data); // access the "data" array
      setUsers(response.data.data);           // update state with artworks
    })
    .catch((err) => console.error(err));
}, []);

  return (
     <div className="card">
              {/* <div className="flex justify-content-center align-items-center mb-4 gap-2">
                <InputSwitch inputId="input-rowclick" checked={rowClick} onChange={(e) => setRowClick(e.value)} />
                <label htmlFor="input-rowclick">Row Click</label>
            </div> */}
            {/* <DataTable 
              selectionMode={rowClick ? null : 'checkbox'} 
                selection={selectedArtworks} 
                onSelectionChange={(e:any) => setSelectedArtworks(e.value)}
                value={users}
                dataKey="id" 
                paginator 
                rows={12}
                tableStyle={{ minWidth: '60rem' }}
            >
                <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
                <Column field="title" header="Title" body ={users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}></Column>
                <Column field="place_of_origin" header="Place of Origin" body ={users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}></Column>
                <Column field="artist_display" header="Artist" body ={users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}></Column>
                <Column field="inscriptions" header="Inscriptions" body ={users.map((user) => (
        <li key={user.id}>{user.name}</li> 
      ))}></Column>
                <Column field="date_start" header="Start Date" body ={users.map((user) => (
        <li key={user.id}>{user.street}</li>
      ))}></Column>
                <Column field="date_end" header="End Date" body ={users.map((user) => (
        <li key={user.id}>{user.city}</li>
      ))}></Column>
            </DataTable>
             */}
                    <DataTable<userItem[]>
    value={users}
    selectionMode={rowClick ? undefined : 'checkbox'}
    selection={selectedArtworks}
    onSelectionChange={(e:any) => setSelectedArtworks(e.value as userItem[])}
    dataKey="id"
    paginator
    rows={12}
    tableStyle={{ minWidth: '60rem' }}
>
    <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
    <Column field="title" header="Title" />
    <Column field="place_of_origin" header="Place of Origin" />
    <Column field="artist_display" header="Artist" />
    <Column field="inscriptions" header="Inscriptions" />
    <Column field="date_start" header="Start Date" />
    <Column field="date_end" header="End Date" />
</DataTable>

<div className="card">
            <Paginator first={first} rows={rows} totalRecords={120} rowsPerPageOptions={[12, 24, 36]} onPageChange={onPageChange} />
        </div>
        
        </div>
    
)}

  

export default CheckboxRowSelectionDemo;


// Paginator
// OverlayPanel 
// chevron down icon


