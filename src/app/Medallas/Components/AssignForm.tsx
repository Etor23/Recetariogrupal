import React, { useState, useEffect } from 'react';
import { Relation } from '../Models/Medal';
import './Styles/MedalForm.css';

interface RelationProps{
    relation: Relation | null;
    onSave: (relation : Relation) => void;
    onCancel: () => void;
}

const AssignForm: React.FC<RelationProps> = ({ relation, onSave, onCancel }) => {
    const [formData, setFormData] = useState<Omit<Relation,'user'>>({
        nombre: '',
        email: '',
    });
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (relation) {
          setFormData({
            nombre: relation.nombre,
            email: relation.email,
          });
        }
      }, [relation]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData((prev) => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value,
        }));
      };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
    
        try {
            if(relation)
            {
                onSave(formData)
            }
        } catch (error) {
          console.error('Error al guardar:', error);
          alert('Error al guardar');
        } finally {
          setLoading(false);
        }
      };

    return (
    <div className="form-overlay">
        <div className="form-container">
            <h3>Asignar Medalla</h3>
            <form onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor="Nombre">Medalla:</label>
                    <input 
                        type="text" 
                        id="nombre"
                        name="nombre"
                        onChange={handleChange}
                        value={formData.nombre}
                        required
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor="Email">Email:</label>
                    <input 
                        type="text" 
                        id="email"
                        name="email"
                        onChange={handleChange}
                        value={formData.email}
                        required
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading || uploading}>
                    {loading ? 'Guardando...' : 'Guardar'}
                    </button>

                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Cancelar
                    </button>
                </div>

            </form>
        </div>
    </div>
  );
};

export default AssignForm;