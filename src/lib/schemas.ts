import { z } from "zod";

export const DataTypeSchema = z.enum(["customer", "product", "employee"]);

export const GenerateRequestSchema = z.object({
  type: DataTypeSchema,
  count: z.number().int().min(1).max(100),
  country: z.string().trim().min(2).max(100).optional(),
});

export const CustomerSchema = z.object({
  id: z.string().regex(/^CUS-\d{3}$/),
  name: z.string().min(1),
  email: z.string().email().regex(/@example\.com$/i),
  phone: z.string().min(3),
  city: z.string().min(1),
  country: z.string().min(2),
});

export const ProductSchema = z.object({
  id: z.string().regex(/^PRD-\d{3}$/),
  name: z.string().min(1),
  category: z.string().min(1),
  price: z.number().positive(),
  currency: z.string().min(3),
  stock: z.number().int().nonnegative(),
  description: z.string().min(1),
});

export const EmployeeSchema = z.object({
  id: z.string().regex(/^EMP-\d{3}$/),
  name: z.string().min(1),
  email: z.string().email().regex(/@example\.com$/i),
  phone: z.string().min(3),
  jobTitle: z.string().min(1),
  department: z.string().min(1),
  salary: z.number().positive(),
  country: z.string().min(2),
});

export const schemaByType = {
  customer: CustomerSchema,
  product: ProductSchema,
  employee: EmployeeSchema,
} as const;

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;

export function outputSchemaFor(request: GenerateRequest) {
  if (!request.country && request.type === "customer") {
    return z.object({
      data: z.array(CustomerSchema.omit({ country: true })).length(request.count),
    });
  }

  if (!request.country && request.type === "employee") {
    return z.object({
      data: z.array(EmployeeSchema.omit({ country: true })).length(request.count),
    });
  }

  return z.object({
    data: z.array(schemaByType[request.type]).length(request.count),
  });
}
