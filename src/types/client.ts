export interface Client {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  company: { name: string; title: string };
}

export interface ClientsResponse {
  users: Client[];
  total: number;
  skip: number;
  limit: number;
}