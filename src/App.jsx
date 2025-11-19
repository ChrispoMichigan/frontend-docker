import { useState } from 'react'
import './App.css'
import { ToastContainer, toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    numero: '',
    email: ''
  })
  const [submittedData, setSubmittedData] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i

  const onDataSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.nombre === ''){
      toast.error('El campo nombre no puede estar vacío')
      return
    }
    if (formData.numero === ''){
      toast.error('El campo número no puede estar vacío')
      return
    }

    if (formData.numero.length != 10){
      toast.error('El campo número debe ser de 10 dígitos')
      return
    }

    if (!emailRegex.test(formData.email)){
      toast.error('El campo email debe ser válido')
      return
    }

    try {
      await postData(formData) // Usar formData, no submittedData
      setSubmittedData(formData) // Guardar solo si el envío fue exitoso
      toast.success('Datos enviados correctamente')
    } catch (error) {
      toast.error(error.message)
    }
  }

  async function postData(data = {}) {
    try {
      const response = await fetch(`${API_URL}/form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data) 
      });
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.mensaje);
      }
      
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error:', error);
      throw error; // Re-lanzar el error para manejarlo en onDataSubmit
    }
  }

  return (
    <>
      <ToastContainer theme="dark"/>
        {/* Mostrar los datos enviados */}
        {submittedData ? (
          <div className="submitted-data">
            <h3>Datos enviados:</h3>
            <p><strong>Nombre:</strong> {submittedData.nombre}</p>
            <p><strong>Número:</strong> {submittedData.numero}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
          </div>
        )
        :
        (
          <div className='container'>
            <form onSubmit={onDataSubmit}>
              <label>Nombre</label>
              <input 
                type="text" 
                name="nombre"
                placeholder='Juan'
                value={formData.nombre}
                onChange={handleInputChange}
              />
              <label>Número</label>
              <input 
                type="number" 
                name="numero"
                placeholder='6651334678'
                value={formData.numero}
                onChange={handleInputChange}
              />
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                placeholder='email@email'
                value={formData.email}
                onChange={handleInputChange}
              />
              <button type="submit">Enviar</button>
            </form>
          </div>
        )
      }
      
    </>
  )
}

export default App