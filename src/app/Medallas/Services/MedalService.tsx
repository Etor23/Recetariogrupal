import { Medal,MedalDetail, Relation } from '../Models/Medal';

const API_BASE_URL = "https://localhost:7019/api/Medallas";

export const medalService = {
  getAll: async (): Promise<Medal[]> => {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  getById: async (id: number): Promise<MedalDetail> => {
    const response = await fetch(`${API_BASE_URL}/${id}/usuarios`);
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  // Crear una nueva medalla
  create: async (medal: Omit<Medal, 'id'>): Promise<Medal> => {
    const response = await fetch(`${API_BASE_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(medal),
    });
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  // Actualizar una medalla existente
  update: async (medal: Medal): Promise<Medal> => {
    const response = await fetch(`${API_BASE_URL}/${medal.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(medal),
    });
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },

  // Deshabilitar una medalla
  disable: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ habilitada: false }),
    });
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return;
  },

  //Crear una relación
  CreateRelation: async (relation: Relation): Promise<void> =>{
    //{medallaId}/usuarios/{userId}
    const response = await fetch(`${API_BASE_URL}/${relation.nombre}/${relation.email}`,{
      method: 'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(relation),
    });
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }
};