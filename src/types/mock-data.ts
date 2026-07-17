export type DataType = "customer" | "product" | "employee";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  country?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  stock: number;
  description: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  department: string;
  salary: number;
  country?: string;
}

export type MockRecord = Customer | Product | Employee;

export interface GenerateResponse {
  success: true;
  type: DataType;
  count: number;
  country?: string;
  data: MockRecord[];
}
