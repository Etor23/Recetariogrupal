import React, { useState, useEffect } from 'react';
import { Medal } from '../Models/Medal';
import { iconService } from '../Services/IconService';
import './Styles/MedalForm.css';

interface MedalFormProps {
  medal: Medal | null;
  onSave: (medal: Medal) => void;
  onCancel: () => void;
}

const MedalForm: React.FC<MedalFormProps> = ({ medal, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Medal, 'id'>>({
    nombre: '',
    descripcion: '',
    icono: '',
    tipoReq: '',
    cantidadReq: 0,
    habilitada: true,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [availableIcons, setAvailableIcons] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    iconService.getAll()
      .then(setAvailableIcons)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (medal) {
      setFormData({
        nombre: medal.nombre,
        descripcion: medal.descripcion,
        icono: medal.icono,
        tipoReq: medal.tipoReq,
        cantidadReq: medal.cantidadReq,
        habilitada: medal.habilitada,
      });
    }
  }, [medal]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSelectIcon = (iconUrl: string) => {
    setFormData(prev => ({ ...prev, icono: iconUrl }));
    setSelectedFile(null);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      let iconoUrl = formData.icono;

      if (selectedFile) {
        setUploading(true);
        const { url } = await iconService.upload(selectedFile);
        iconoUrl = url;
        setUploading(false);
      }

      const medalData = { ...formData, icono: iconoUrl };
      if (medal) {
        onSave({ ...medalData, id: medal.id });
      } else {
        onSave({ ...medalData, id: 0 });
      }
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error al guardar la medalla');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h3>{medal ? 'Editar Medalla' : 'Nueva Medalla'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="descripcion">Descripción:</label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Icono:</label>
            <div className="icon-selection">
              <div className="icon-gallery">
                <p>Selecciona un icono existente:</p>
                <div className="icon-grid">
                  {availableIcons.map((iconUrl) => (
                    <div
                      key={iconUrl}
                      className={`icon-item ${formData.icono === iconUrl ? 'selected' : ''}`}
                      onClick={() => handleSelectIcon(iconUrl)}
                    >
                      <img src={iconUrl} alt="icono" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="icon-upload">
                <p>O sube uno nuevo:</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {selectedFile && <span>Archivo: {selectedFile.name}</span>}
              </div>
              {formData.icono && !selectedFile && (
                <div className="icon-preview">
                  <p>Icono seleccionado:</p>
                  <img src={formData.icono} alt="icono seleccionado" style={{ maxWidth: '100px' }} />
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tipoReq">Tipo Requisito:</label>
            <input
              type="text"
              id="tipoReq"
              name="tipoReq"
              value={formData.tipoReq}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cantidadReq">Cantidad Requerida:</label>
            <input
              type="number"
              id="cantidadReq"
              name="cantidadReq"
              value={formData.cantidadReq}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group checkbox">
            <label>
              <input
                type="checkbox"
                name="habilitada"
                checked={formData.habilitada}
                onChange={handleChange}
              />
              Habilitada
            </label>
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

export default MedalForm;