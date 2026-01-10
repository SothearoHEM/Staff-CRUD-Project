import React,{useState} from 'react'
import './App.css'
import Table from './components/table.jsx'
import Modal from './components/modal.jsx'

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rows, setRows] = useState([
        { id: '01', name: 'Sok Dara', sex: 'Male', phone: '0987654321', email: 'sokdara@example.com', position: 'Manager', 
            salary: 5000 },
        { id: '02', name: 'Chan Rithy', sex: 'Female', phone: '0976543210', email: 'chanrithy@example.com', position: 'Developer', 
            salary: 4000 },
        { id: '03', name: 'Lim Vanna', sex: 'Female', phone: '0965432109', email: 'limvanna@example.com', position: 'Designer', 
            salary: 3500 },
    ]);
    const [rowToEdit, setRowToEdit] = useState(null);
    const deleteRow = (id) => {
        setRows(rows.filter(row => row.id !== id));
    }
    
    const addRow = (newRow) => {
        rowToEdit === null ?
        setRows([...rows, newRow]):
        setRows(rows.map(row => (row.id === newRow.id ? newRow : row)));
    }

    const editRow = (idx) => {
        setRowToEdit(idx);
        setIsModalOpen(true);
    };
  return (
    <div className="App">
        <nav>
            <span>Staff Management System</span>
            <button className="add-staff-btn" onClick={() => setIsModalOpen(true)}>Add Staff</button>
        </nav>
        <Table rows={rows} deleteRow={deleteRow} editRow={editRow} />
        {isModalOpen && <Modal closeModal={() => {setIsModalOpen(false); setRowToEdit(null);}} 
            addRow={addRow} 
            defaultValues={rowToEdit !== null ? rows.find(row => row.id === rowToEdit) : null}
        />}
    </div>
  )
}

export default App
