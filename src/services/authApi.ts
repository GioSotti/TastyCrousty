export interface LoginPayload {
  identifiant: string;
  password: string;
}

export interface RegisterPayload {
  nom: string;
  prenom: string;
  identifiant: string;
  password: string;
  role: 'administrateur' | 'personnel' | 'direction';
  restaurant: string;
}

// TODO: brancher sur POST /api/auth/login une fois le backend FastAPI en place.
export async function login(_payload: LoginPayload): Promise<never> {
  throw new Error("L'API n'est pas encore disponible — backend à venir.");
}

// TODO: brancher sur POST /api/users une fois le backend FastAPI en place.
export async function register(_payload: RegisterPayload): Promise<never> {
  throw new Error("L'API n'est pas encore disponible — backend à venir.");
}
