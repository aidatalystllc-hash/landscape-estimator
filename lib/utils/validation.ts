import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .regex(/^[\d\s\-\(\)\+\.]+$/, 'Invalid phone number format'),
  address: z.string().min(5, 'Please enter your property address'),
});

export const propertyDetailsSchema = z.object({
  propertyType: z.enum(['residential', 'commercial', 'hoa']),
  lawnArea: z.number().min(100, 'Lawn area must be at least 100 sq ft').max(500000),
  lotSize: z.number().min(0),
  condition: z.enum(['good', 'fair', 'poor']),
  distanceMiles: z.number().min(0).max(100),
});

export const lineItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, 'Description is required'),
  quantity: z.number().min(0),
  unit: z.string().min(1),
  unitPrice: z.number().min(0),
  type: z.enum(['service', 'labor', 'material', 'equipment']),
  laborHours: z.number().min(0),
  laborRate: z.number().min(0),
});

export const quoteSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  customerName: z.string().min(2, 'Customer name is required'),
  customerEmail: z.string().email('Valid email required'),
  customerPhone: z.string().min(10, 'Valid phone required'),
  customerAddress: z.string().min(5, 'Address is required'),
  lineItems: z.array(lineItemSchema).min(1, 'At least one line item required'),
  notes: z.string().max(2000),
  terms: z.string().max(1000),
  validUntil: z.string().optional(),
  contingencyPct: z.number().min(0).max(50),
  taxRate: z.number().min(0).max(20),
  travelCharge: z.number().min(0),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type PropertyFormData = z.infer<typeof propertyDetailsSchema>;
export type QuoteFormData = z.infer<typeof quoteSchema>;

export function validateContact(data: unknown): { success: true; data: ContactFormData } | { success: false; errors: Record<string, string> } {
  const result = contactSchema.safeParse(data);
  if (result.success) return { success: true, data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as string;
    errors[field] = issue.message;
  }
  return { success: false, errors };
}
