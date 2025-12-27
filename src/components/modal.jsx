import React, {useState}from 'react'
import './modal.css'

function Modal({closeModal,addRow, defaultValues}) {
    const [formData, setFormData] = useState(
        defaultValues || {
        id: '',
        name: '',
        sex: '',
        phone: '',
        email: '',
        position: '',
        salary: ''
    });
    const validatForm = () => {
        if (formData.id && formData.name  && formData.sex  && formData.phone  && formData.email  && formData.position  && formData.salary) {
            return true;
        }else{
            return false;
        }
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validatForm()) {
            alert("Please fill in all fields.");
            return;
        }
        addRow(formData);
        closeModal();
    }
    return (
        <div>
            <div className="modal-container">
                <div className="modal">
                    <form>
                        <h2>{defaultValues ? "Edit Staff" : "Add New Staff"}</h2>
                        <label>ID:</label>
                        <input type="text" name="id" required  value={formData.id} onChange={handleChange} />
                        <label>Name:</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} />
                        <label>Gender:</label>
                        <select name="sex" required value={formData.sex} onChange={handleChange}>
                            <option hidden>Select Gender</option>
                            <option value="Male"> Male</option>
                            <option value="Female"> Female</option>
                        </select>
                        <label>Phone:</label>
                        <input type="text" name="phone" required value={formData.phone} onChange={handleChange} />
                        <label>Email:</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} />
                        <label>Position:</label>
                        <input type="text" name="position" required value={formData.position} onChange={handleChange} />
                        <label>Salary:</label>
                        <input type="number" name="salary" required value={formData.salary} onChange={handleChange} />
                        <div className="modal-buttons">
                            <button type="submit" className="save-btn" onClick={handleSubmit}>Save</button>
                            <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Modal