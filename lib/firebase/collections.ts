/**
 * Firestore Collections Structure
 * 
 * This file defines all Firestore collections and their TypeScript types
 */

import { Timestamp, FieldValue } from 'firebase-admin/firestore';

// ============================================
// USERS
// ============================================

export interface User {
  id: string;
  email: string;
  name: string | null;
  emailVerified: boolean;
  image: string | null;
  password: string | null; // Hashed
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// SUBSCRIPTIONS
// ============================================

export interface Subscription {
  id: string;
  userId: string;
  
  // Stripe
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  stripeCurrentPeriodEnd: Timestamp;
  
  // Plan
  planTier: 'starter' | 'professional' | 'enterprise' | 'custom';
  planPrice: number;
  
  // Limits
  productLimit: number;
  storeLimit: number;
  
  // Status
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  cancelAtPeriodEnd: boolean;
  
  // Dates
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// SITES
// ============================================

export interface Site {
  id: string;
  userId: string;
  
  // Site info
  name: string;
  url: string;
  domain: string;
  
  // Platform type
  platform: 'woocommerce' | 'shopify';
  
  // WooCommerce connection
  woocommerceUrl?: string;
  woocommerceKey?: string; // Encrypted
  woocommerceSecret?: string; // Encrypted
  
  // Shopify connection
  shopifyDomain?: string;
  shopifyAccessToken?: string; // Encrypted
  shopifyApiKey?: string; // Encrypted
  shopifyApiSecret?: string; // Encrypted
  
  // FTP configuration
  ftpHost?: string;
  ftpPort?: number;
  ftpUsername?: string; // Encrypted
  ftpPassword?: string; // Encrypted
  ftpPath?: string;
  
  // Settings
  autoSync: boolean;
  syncFrequency: 'daily' | 'weekly' | 'manual';
  
  // AI Settings
  aiModel: string;
  aiQuality: 'low' | 'medium' | 'high';
  
  // llms.txt
  llmsFileUrl?: string;
  llmsLastGenerated?: Timestamp;
  llmsVersion: number;
  
  // Usage tracking
  productsCount: number;
  
  // Metadata
  status: 'active' | 'paused' | 'error';
  lastSyncAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// PRODUCTS
// ============================================

export interface Product {
  id: string;
  siteId: string;
  
  // Platform-specific IDs
  externalId: string;
  platform: 'woocommerce' | 'shopify';
  
  // Product data (universal)
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  sku?: string;
  price: number;
  regularPrice?: number;
  salePrice?: number;
  
  // Product details
  categories: string[];
  tags: string[];
  images: string[];
  inStock: boolean;
  stockQuantity?: number;
  
  // Shopify specific
  vendor?: string;
  productType?: string;
  
  // AI Generated content
  hasFaq: boolean;
  faqGeneratedAt?: Timestamp;
  
  // Metadata
  views: number;
  aiMentions: number;
  lastSyncAt: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// FAQs
// ============================================

export interface Faq {
  id: string;
  productId: string;
  
  question: string;
  answer: string;
  category?: string;
  order: number;
  
  // AI metadata
  generatedBy: string;
  confidence?: number;
  
  // Metadata
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// LLMS FILES
// ============================================

export interface LlmsFile {
  id: string;
  siteId: string;
  
  version: number;
  content: string;
  fileUrl?: string;
  fileSize: number;
  
  // Generation metadata
  productsCount: number;
  faqsCount: number;
  generatedBy: string;
  generationTime: number;
  
  // Deployment
  isDeployed: boolean;
  deployedAt?: Timestamp;
  deployMethod?: 'ftp' | 'manual';
  
  // Metadata
  createdAt: Timestamp;
}

// ============================================
// ANALYTICS
// ============================================

export interface Analytics {
  id: string;
  siteId: string;
  date: string; // YYYY-MM-DD format
  
  // Metrics
  productViews: number;
  aiMentions: number;
  llmsDownloads: number;
  apiCalls: number;
  
  // AI costs
  openaiCost: number;
  tokensUsed: number;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// USAGE LOGS
// ============================================

export interface UsageLog {
  id: string;
  userId: string;
  siteId?: string;
  
  // What happened
  action: string;
  aiModel?: string;
  
  // Costs
  tokensUsed: number;
  costUSD: number;
  
  // Metadata
  duration?: number;
  success: boolean;
  error?: string;
  
  createdAt: Timestamp;
}

// ============================================
// JOBS
// ============================================

export interface Job {
  id: string;
  
  type: 'sync-products' | 'generate-faq' | 'generate-llms' | 'deploy-llms';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  
  // Job data
  siteId?: string;
  productId?: string;
  data?: Record<string, any>;
  
  // Results
  result?: Record<string, any>;
  error?: string;
  
  // Timing
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  duration?: number;
  
  // Retry
  attempts: number;
  maxAttempts: number;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// COLLECTION NAMES
// ============================================

export const COLLECTIONS = {
  USERS: 'users',
  SUBSCRIPTIONS: 'subscriptions',
  SITES: 'sites',
  PRODUCTS: 'products',
  FAQS: 'faqs',
  LLMS_FILES: 'llms_files',
  ANALYTICS: 'analytics',
  USAGE_LOGS: 'usage_logs',
  JOBS: 'jobs',
} as const;
