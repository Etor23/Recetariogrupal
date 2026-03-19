import React, { useState, useEffect } from 'react';
import { Medal, MedalDetail, Relation } from '../Models/Medal';
import { medalService } from '../Services/MedalService';
import AssignForm from './AssignForm';
import MedalForm from './MedalForm';
import './Styles/AdminMedals.css';

const AdminMedals: React.FC = () => {
  const [medals, setMedals] = useState<Medal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedMedal, setSelectedMedal] = useState<Medal | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<MedalDetail | null>(null);
  const [showFormAssign, setShowFormAssign] = useState(false);

  useEffect(() => {
    loadMedals();
  }, []);

  const loadMedals = () => {
    medalService.getAll().then(setMedals).catch(console.error);
  };

  const handleCreate = () => {
    setSelectedMedal(null);
    setShowForm(true);
  };

  const handleAssign = () => {
    setShowFormAssign(true);
  };

  const handleEdit = (medal: Medal) => {
    setSelectedMedal(medal);
    setShowForm(true);
  };

  const handleDisable = (id: number) => {
    if (window.confirm('¿Está seguro de deshabilitar esta medalla?')) {
      medalService.disable(id).then(() => loadMedals()).catch(console.error);
    }
  };

  const handleViewUsers = (medal: Medal) => {
    medalService.getById(medal.id)
      .then(detail => {
        setSelectedDetail(detail);
      })
      .catch(err => {
        console.error(err);
      });
  };

  const handleCloseDetail = () => {
    setSelectedDetail(null);
  };

  const handleFormSave = (medal: Medal) => {
    if (selectedMedal) {
      medalService.update(medal).then(() => {
        loadMedals();
        setShowForm(false);
      }).catch(console.error);
    } else {
      medalService.create(medal).then(() => {
        loadMedals();
        setShowForm(false);
      }).catch(console.error);
    }
  };

  const handleAssignSave = (relation: Relation) =>{
    medalService.CreateRelation(relation).then(()=>{
      setShowFormAssign(false);
    }).catch(console.error);
  }

  const handleFormCancel = () => {
    setShowForm(false);
  };

  const handleAssignCancel = () => {
    setShowFormAssign(false);
  };

  return (
    <div className="admin-container">
      <h2>Administración de Medallas</h2>
      <button className="btn btn-primary" onClick={handleCreate}>
        + Nueva Medalla
      </button>

      <button className='btn btn-primary' onClick={handleAssign}>
        + Asignar Medalla
      </button>

      <table className="medals-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Icono</th>
            <th>Tipo Requisito</th>
            <th>Cantidad</th>
            <th>Habilitada</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {medals.map((medal) => (
            <tr key={medal.id}>
              <td>{medal.id}</td>
              <td>{medal.nombre}</td>
              <td>{medal.descripcion}</td>
              <td>
                <img src={medal.icono} alt={medal.icono} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
              </td>
              <td>{medal.tipoReq}</td>
              <td>{medal.cantidadReq}</td>
              <td>{medal.habilitada ? 'Sí' : 'No'}</td>
              <td>
                <button className="btn btn-secondary" onClick={() => handleEdit(medal)}>
                  Editar
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDisable(medal.id)}
                  disabled={!medal.habilitada}
                >
                  Deshabilitar
                </button>
                <button className="btn btn-info" onClick={() => handleViewUsers(medal)}>
                  Ver usuarios
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedDetail && (
        <div className="detail-section">
          <h3>Usuarios con la medalla "{selectedDetail.nombre}"</h3>
          {selectedDetail.usuarioIds.length === 0 ? ( <p>No hay usuarios que posean esta medalla.</p>) : 
          (
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID de Usuario</th>
                </tr>
              </thead>
              <tbody>
                {selectedDetail.usuarioIds.map((userId) => (
                  <tr key={userId}>
                    <td>{userId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <button className="btn btn-secondary" onClick={handleCloseDetail}>
            Cerrar
          </button>
        </div>
      )}

      {showForm && (
        <MedalForm
          medal={selectedMedal}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
        />
      )}

      {/* {showFormAssign &&( */}
        {/* <AssignForm  */}
          {/* relation={null} */}
          {/* onSave={handleAssignSave} */}
          {/* onCancel={handleAssignCancel} */}
        {/* /> */}
      {/* )} */}
    </div>
  );
};

export default AdminMedals;