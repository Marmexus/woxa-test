import z from "zod";

export const addAssetSchema = z.object({
  symbol: z.string().min(1, { message: "Symbol is required" }),
  quantity: z
    .number()
    .min(1, { message: "Quantity must be greater than 1" })
    .max(1_000_000, { message: "Quantity must be less than 1,000,000" }),
  price: z
    .number()
    .min(1, { message: "Price must be greater than 1" })
    .max(1_000_000, { message: "Price must be less than 1,000,000" }),
});

export type AddAssetSchema = z.infer<typeof addAssetSchema>;

export const editAssetSchema = z.object({
  quantity: z
    .number()
    .min(1, { message: "Quantity must be greater than 1" })
    .max(1_000_000, { message: "Quantity must be less than 1,000,000" }),
});

export type EditAssetSchema = z.infer<typeof editAssetSchema>;
