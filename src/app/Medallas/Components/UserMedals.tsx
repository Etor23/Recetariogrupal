import React, { useState, useEffect } from 'react';
import { Medal } from '../Models/Medal';
import { medalService } from '../Services/MedalService';
import { userService } from '../Services/UserService';
import './Styles/UserMedals.css';

const UserMedals: React.FC = () => {
  const [medals, setMedals] = useState<Medal[]>([]);
  const [userMedalIds, setUserMedalIds] = useState<number[]>([]);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    Promise.all([medalService.getAll(), userService.getUserMedalIds()]).then(
      ([allMedals, ids]) => {
        setMedals(allMedals.filter((m) => m.habilitada));
        setUserMedalIds(ids);
      }
    );
  }, []);

  const loadMedals = () => {
    Promise.all([medalService.getAll(), userService.getUserMedalIds()]).then(
      ([allMedals, ids]) => {
        setMedals(allMedals.filter((m) => m.habilitada));
        setUserMedalIds(ids);
      });
  };

  const toggleOverlay = () => {setShowOverlay(!showOverlay); loadMedals();};

  const isOwned = (medalId: number) => userMedalIds.includes(medalId);

  return (
    <div className="user-container">
      <button className="btn btn-primary" onClick={toggleOverlay}>
        {showOverlay ? 'Cerrar' : 'Ver Medallas'}
      </button>

      {showOverlay && (
        <div className="overlay" onClick={toggleOverlay}>
          <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
            <h3>Mis Medallas</h3>
            <div className="medals-grid">
              {medals.map((medal) => (
                <div
                  key={medal.id}
                  className={`medal-card ${!isOwned(medal.id) ? 'not-owned' : ''}`}
                  title={medal.descripcion}
                >
                  <div className="medal-icon">
                    <img src={medal.icono} alt={medal.icono} />
                  </div>
                  <div className="medal-name">{medal.nombre}</div>
                  <div className="medal-description">{medal.descripcion}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMedals;