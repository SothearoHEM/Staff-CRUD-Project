import React from 'react'
import './table.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons'

const Table = ({ rows, deleteRow , editRow}) => {
  return (
    <div className="table-container">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Sex</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Salary</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.name}</td>
                        <td>{row.sex}</td>
                        <td>{row.phone}</td>
                        <td>{row.email}</td>
                        <td>{row.position}</td>
                        <td>{row.salary}</td>
                        <td className="action-buttons">
                            <button className="edit-btn" onClick={() => editRow(row.id)}><FontAwesomeIcon icon={faEdit} />Edit</button>
                            <button className="delete-btn" onClick={() => deleteRow(row.id)}><FontAwesomeIcon icon={faTrash} />Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default Table