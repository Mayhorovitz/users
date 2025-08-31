export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  phone: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  phone: string;
}
