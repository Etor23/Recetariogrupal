const API_BASE_URL = 'https://localhost:7019/api/Medallas/usuarios';

export const userService = {
  getUserMedalIds: async (): Promise<number[]> => {
    const response = await fetch(`${API_BASE_URL}/e268af8f-e78a-4938-9515-01df67dd080d`);//ID DE PRUEBA
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    const data = await response.json();
    
    return data.map((item: any) => item.id);
  },
};