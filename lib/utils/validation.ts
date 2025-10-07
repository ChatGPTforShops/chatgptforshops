import { z } from 'zod';

// ============================================
// USER SCHEMAS
// ============================================

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// ============================================
// SITE SCHEMAS
// ============================================

export const siteBaseSchema = z.object({
  name: z.string().min(1, 'Site name is required').max(100),
  url: z.string().url('Invalid URL'),
  domain: z.string().min(1, 'Domain is required'),
  platform: z.enum(['woocommerce', 'shopify']),
});

export const woocommerceSiteSchema = siteBaseSchema.extend({
  platform: z.literal('woocommerce'),
  woocommerceUrl: z.string().url('Invalid WooCommerce URL'),
  woocommerceKey: z.string().min(1, 'Consumer Key is required'),
  woocommerceSecret: z.string().min(1, 'Consumer Secret is required'),
});

export const shopifySiteSchema = siteBaseSchema.extend({
  platform: z.literal('shopify'),
  shopifyDomain: z
    .string()
    .regex(/^[a-z0-9-]+\.myshopify\.com$/, 'Must be a valid Shopify domain (e.g., mystore.myshopify.com)'),
  shopifyAccessToken: z.string().min(1, 'Access Token is required'),
});

export const siteSchema = z.discriminatedUnion('platform', [
  woocommerceSiteSchema,
  shopifySiteSchema,
]);

export const ftpConfigSchema = z.object({
  ftpHost: z.string().min(1, 'FTP Host is required'),
  ftpPort: z.number().int().min(1).max(65535).default(21),
  ftpUsername: z.string().min(1, 'FTP Username is required'),
  ftpPassword: z.string().min(1, 'FTP Password is required'),
  ftpPath: z.string().default('/'),
});

// ============================================
// PRODUCT SCHEMAS
// ============================================

export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  slug: z.string().min(1, 'Product slug is required'),
  description: z.string().optional(),
  shortDescription: z.string().optional(),
  sku: z.string().optional(),
  price: z.number().min(0, 'Price must be positive'),
  regularPrice: z.number().min(0).optional(),
  salePrice: z.number().min(0).optional(),
  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  images: z.array(z.string().url()).default([]),
  inStock: z.boolean().default(true),
  stockQuantity: z.number().int().min(0).optional(),
});

// ============================================
// FAQ SCHEMAS
// ============================================

export const faqSchema = z.object({
  question: z.string().min(5, 'Question must be at least 5 characters'),
  answer: z.string().min(10, 'Answer must be at least 10 characters'),
  category: z.string().optional(),
  order: z.number().int().min(0).default(0),
});

// ============================================
// SUBSCRIPTION SCHEMAS
// ============================================

export const subscriptionSchema = z.object({
  planTier: z.enum(['starter', 'professional', 'enterprise', 'custom']),
  planPrice: z.number().min(0),
  productLimit: z.number().int().min(1),
  storeLimit: z.number().int().min(1),
});

// ============================================
// API QUERY SCHEMAS
// ============================================

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const sortSchema = z.object({
  sortBy: z.string().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const searchSchema = z.object({
  q: z.string().optional(),
});

// ============================================
// WEBHOOK SCHEMAS
// ============================================

export const stripeWebhookSchema = z.object({
  type: z.string(),
  data: z.object({
    object: z.any(),
  }),
});

// ============================================
// TYPE EXPORTS
// ============================================

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type SiteInput = z.infer<typeof siteSchema>;
export type WooCommerceSiteInput = z.infer<typeof woocommerceSiteSchema>;
export type ShopifySiteInput = z.infer<typeof shopifySiteSchema>;
export type FtpConfigInput = z.infer<typeof ftpConfigSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type FaqInput = z.infer<typeof faqSchema>;
export type SubscriptionInput = z.infer<typeof subscriptionSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type SortInput = z.infer<typeof sortSchema>;
export type SearchInput = z.infer<typeof searchSchema>;
