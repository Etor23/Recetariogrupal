export interface Medal {
  id: number;
  nombre: string;
  descripcion: string;
  icono: string;       // URL o clase de icono (ej. '🏅' o 'fa-solid fa-medal')
  tipoReq: string;     // Tipo de requisito (ej. 'puntos', 'partidos')
  cantidadReq: number; // Cantidad necesaria
  habilitada: boolean; // Si está activa (visible para usuarios)
}

export interface MedalDetail extends Medal {
  usuarioIds: string[]; // Array de IDs de usuarios que poseen la medalla
}

export interface Relation {
  nombre: string;
  email: string;
}