
import { z } from "zod";

const bboxSchema = z
  .array(z.number().min(0))
  .length(4)
  .nullable();

const fieldSchema = z
  .object({
    value: z.union([z.string(), z.number(), z.null()]),

    confidence: z
      .number()
      .default(0)
      .transform((val) => {
        if (val > 1) {
          return val / 100;
        }

        return val;
      })
      .pipe(z.number().min(0).max(1)),

    bbox: bboxSchema.default(null),
  })
  .nullable()
  .transform((value) => {
    if (value === null) {
      return {
        value: null,
        confidence: 0,
        bbox: null,
      };
    }

    return value;
  });

const lineItemSchema = z.object({
  description: fieldSchema,
  quantity: fieldSchema,
  unitPrice: fieldSchema,
  amount: fieldSchema,
});

export const invoiceExtractionSchema = z.object({
  invoiceNumber: fieldSchema,
  vendor: fieldSchema,
  invoiceDate: fieldSchema,
  dueDate: fieldSchema,
  subtotal: fieldSchema,
  tax: fieldSchema,
  totalAmount: fieldSchema,
  currency: fieldSchema,
  paymentMethod: fieldSchema,
  lineItems: z.array(lineItemSchema).default([]),
  isInvoice: z.boolean().default(true),
});

export const validateExtractionResponse = (data) => {
  const result = invoiceExtractionSchema.safeParse(data);

  if (!result.success) {
    throw new Error("SCHEMA_VALIDATION_FAILED");
  }

  return result.data;
};
