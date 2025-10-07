# 🔥 Firestore Database Structure

## 📊 Collections Overview

```
firestore/
├─ users/                    # User accounts
├─ subscriptions/            # Stripe subscriptions
├─ sites/                    # Connected stores
│  └─ {siteId}/
│     ├─ products/           # Subcollection: Products
│     ├─ faqs/               # Subcollection: FAQs
│     ├─ llms_files/         # Subcollection: llms.txt versions
│     └─ analytics/          # Subcollection: Daily analytics
├─ usage_logs/               # AI usage tracking
└─ jobs/                     # Background jobs queue
```

---

## 💰 Firestore FREE Tier Limits

```
✅ FREE Spark Plan:
├─ 1 GiB storage
├─ 50K document reads/day
├─ 20K document writes/day
├─ 20K document deletes/day
├─ 10 GiB/month network egress
└─ PERFECT pentru start!

📊 La 500 utilizatori:
├─ Storage: ~500MB (✅ sub 1GB)
├─ Reads: ~15K/day (✅ sub 50K)
├─ Writes: ~5K/day (✅ sub 20K)
└─ 100% FREE! 🎉

⚠️ Când trebuie upgrade (1000+ users):
├─ Blaze Plan (Pay-as-you-go)
├─ $0.06 per 100K reads
├─ $0.18 per 100K writes
├─ $0.02 per 100K deletes
├─ $0.18/GB storage
└─ Still VERY cheap!
```

---

## 📋 Collection: `users`

```typescript
{
  id: string;                    // Auto-generated
  email: string;                 // Unique
  name: string | null;
  emailVerified: boolean;
  image: string | null;
  password: string | null;       // Hashed with bcrypt
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ email (unique)
└─ createdAt (for sorting)

Security Rules:
├─ Read: Own document only
├─ Write: Own document only
└─ Create: Auth required
```

---

## 📋 Collection: `subscriptions`

```typescript
{
  id: string;
  userId: string;                // Foreign key to users
  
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
  
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ userId (for user lookup)
├─ stripeCustomerId (for Stripe webhooks)
└─ status (for active subscriptions query)

Security Rules:
├─ Read: Own subscription only
├─ Write: Server-side only (via API)
└─ No client writes allowed
```

---

## 📋 Collection: `sites`

```typescript
{
  id: string;
  userId: string;
  
  // Site info
  name: string;
  url: string;
  domain: string;
  platform: 'woocommerce' | 'shopify';
  
  // Connection credentials (ENCRYPTED!)
  woocommerceUrl?: string;
  woocommerceKey?: string;
  woocommerceSecret?: string;
  shopifyDomain?: string;
  shopifyAccessToken?: string;
  
  // FTP config (ENCRYPTED!)
  ftpHost?: string;
  ftpPort?: number;
  ftpUsername?: string;
  ftpPassword?: string;
  ftpPath?: string;
  
  // Settings
  autoSync: boolean;
  syncFrequency: 'daily' | 'weekly' | 'manual';
  aiModel: string;
  aiQuality: 'low' | 'medium' | 'high';
  
  // llms.txt
  llmsFileUrl?: string;
  llmsLastGenerated?: Timestamp;
  llmsVersion: number;
  
  // Usage
  productsCount: number;
  
  // Status
  status: 'active' | 'paused' | 'error';
  lastSyncAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ userId (for user's sites)
├─ platform (for platform-specific queries)
└─ status (for active sites)

Security Rules:
├─ Read: Own sites only
├─ Write: Own sites only
└─ Credentials: Server-side decryption only

Subcollections:
├─ products/
├─ faqs/
├─ llms_files/
└─ analytics/
```

---

## 📋 Subcollection: `sites/{siteId}/products`

```typescript
{
  id: string;
  siteId: string;                // Parent site ID
  
  // Platform-specific
  externalId: string;            // WooCommerce/Shopify ID
  platform: 'woocommerce' | 'shopify';
  
  // Product data
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  sku?: string;
  price: number;
  regularPrice?: number;
  salePrice?: number;
  
  // Details
  categories: string[];
  tags: string[];
  images: string[];
  inStock: boolean;
  stockQuantity?: number;
  
  // Shopify specific
  vendor?: string;
  productType?: string;
  
  // AI content
  hasFaq: boolean;
  faqGeneratedAt?: Timestamp;
  
  // Metadata
  views: number;
  aiMentions: number;
  lastSyncAt: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ siteId + externalId (composite, unique)
├─ slug (for URL lookups)
├─ hasFaq (for FAQ generation queue)
└─ lastSyncAt (for sync tracking)

Why Subcollection:
├─ Better organization (products belong to sites)
├─ Automatic cleanup (delete site = delete products)
├─ Efficient queries (query products per site)
└─ Better security rules
```

---

## 📋 Subcollection: `sites/{siteId}/products/{productId}/faqs`

```typescript
{
  id: string;
  productId: string;
  
  question: string;
  answer: string;
  category?: string;
  order: number;
  
  // AI metadata
  generatedBy: string;
  confidence?: number;
  
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ productId (for product's FAQs)
├─ order (for sorting)
└─ isActive (for active FAQs only)

Why Nested Subcollection:
├─ FAQs belong to specific products
├─ Automatic cleanup
├─ Efficient queries
└─ Clear data hierarchy
```

---

## 📋 Subcollection: `sites/{siteId}/llms_files`

```typescript
{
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
  
  createdAt: Timestamp;
}

Indexes:
├─ siteId + version (composite)
└─ createdAt (for version history)

Why Subcollection:
├─ Version history per site
├─ Easy rollback
└─ Clean organization
```

---

## 📋 Subcollection: `sites/{siteId}/analytics`

```typescript
{
  id: string;                    // Format: YYYY-MM-DD
  siteId: string;
  date: string;                  // YYYY-MM-DD
  
  // Metrics
  productViews: number;
  aiMentions: number;
  llmsDownloads: number;
  apiCalls: number;
  
  // AI costs
  openaiCost: number;
  tokensUsed: number;
  
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ siteId + date (composite, unique)
└─ date (for time-series queries)

Why Subcollection:
├─ Analytics per site
├─ Easy aggregation
└─ Time-series data
```

---

## 📋 Collection: `usage_logs`

```typescript
{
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

Indexes:
├─ userId + createdAt (composite)
├─ siteId + createdAt (composite)
└─ action (for action-specific queries)

TTL (Time To Live):
├─ Auto-delete after 90 days
└─ Keeps storage costs low
```

---

## 📋 Collection: `jobs`

```typescript
{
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
  
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

Indexes:
├─ status + createdAt (composite)
├─ type + status (composite)
└─ siteId (for site-specific jobs)

TTL (Time To Live):
├─ Auto-delete completed jobs after 7 days
├─ Keep failed jobs for 30 days
└─ Keeps queue clean
```

---

## 🔒 Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users
    match /users/{userId} {
      allow read: if isOwner(userId);
      allow write: if isOwner(userId);
    }
    
    // Subscriptions (read-only for users, write via API)
    match /subscriptions/{subscriptionId} {
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      allow write: if false; // Only via server-side API
    }
    
    // Sites
    match /sites/{siteId} {
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      allow write: if isAuthenticated() && 
                      resource.data.userId == request.auth.uid;
      
      // Products subcollection
      match /products/{productId} {
        allow read: if isAuthenticated();
        allow write: if false; // Only via server-side sync
      }
      
      // FAQs subcollection
      match /products/{productId}/faqs/{faqId} {
        allow read: if isAuthenticated();
        allow write: if false; // Only via server-side generation
      }
      
      // llms_files subcollection
      match /llms_files/{fileId} {
        allow read: if isAuthenticated();
        allow write: if false; // Only via server-side generation
      }
      
      // Analytics subcollection
      match /analytics/{analyticsId} {
        allow read: if isAuthenticated();
        allow write: if false; // Only via server-side tracking
      }
    }
    
    // Usage logs (read-only)
    match /usage_logs/{logId} {
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      allow write: if false; // Only via server-side logging
    }
    
    // Jobs (read-only)
    match /jobs/{jobId} {
      allow read: if isAuthenticated();
      allow write: if false; // Only via server-side queue
    }
  }
}
```

---

## 📊 Query Examples

### Get user's sites
```typescript
const sitesRef = collection(db, 'sites');
const q = query(
  sitesRef,
  where('userId', '==', userId),
  where('status', '==', 'active'),
  orderBy('createdAt', 'desc')
);
const snapshot = await getDocs(q);
```

### Get site's products
```typescript
const productsRef = collection(db, `sites/${siteId}/products`);
const q = query(
  productsRef,
  where('inStock', '==', true),
  orderBy('name')
);
const snapshot = await getDocs(q);
```

### Get product's FAQs
```typescript
const faqsRef = collection(db, `sites/${siteId}/products/${productId}/faqs`);
const q = query(
  faqsRef,
  where('isActive', '==', true),
  orderBy('order')
);
const snapshot = await getDocs(q);
```

### Get usage logs for user
```typescript
const logsRef = collection(db, 'usage_logs');
const q = query(
  logsRef,
  where('userId', '==', userId),
  where('createdAt', '>=', startDate),
  where('createdAt', '<=', endDate),
  orderBy('createdAt', 'desc'),
  limit(100)
);
const snapshot = await getDocs(q);
```

---

## 💰 Cost Optimization Strategies

### 1. Use Subcollections
```
✅ Better:
sites/{siteId}/products/{productId}

❌ Worse:
products/{productId} with siteId field

Why: Subcollections allow better query optimization
```

### 2. Batch Writes
```typescript
const batch = writeBatch(db);
products.forEach(product => {
  const ref = doc(db, `sites/${siteId}/products`, product.id);
  batch.set(ref, product);
});
await batch.commit(); // 1 write operation!
```

### 3. Cache Aggressively
```typescript
// Use Redis for frequently accessed data
const cached = await redis.get(`site:${siteId}`);
if (cached) return JSON.parse(cached);

// Only query Firestore if not cached
const site = await getDoc(doc(db, 'sites', siteId));
await redis.setex(`site:${siteId}`, 3600, JSON.stringify(site.data()));
```

### 4. Use TTL for Logs
```typescript
// Auto-delete old logs to save storage
const logsRef = collection(db, 'usage_logs');
const oldLogs = query(
  logsRef,
  where('createdAt', '<', thirtyDaysAgo)
);
// Delete in batches
```

### 5. Optimize Queries
```typescript
// ✅ Good: Use composite indexes
where('userId', '==', userId)
  .where('status', '==', 'active')
  .orderBy('createdAt', 'desc')

// ❌ Bad: Multiple separate queries
```

---

## 🚀 Migration from Prisma/PostgreSQL

If you ever need to migrate:

```typescript
// Export from PostgreSQL
const products = await prisma.product.findMany();

// Import to Firestore (batch)
const batch = writeBatch(db);
products.forEach(product => {
  const ref = doc(db, `sites/${product.siteId}/products`, product.id);
  batch.set(ref, {
    ...product,
    createdAt: Timestamp.fromDate(product.createdAt),
    updatedAt: Timestamp.fromDate(product.updatedAt),
  });
});
await batch.commit();
```

---

## ✅ Advantages of Firestore

```
✅ Pros:
├─ Real-time updates (perfect pentru dashboard)
├─ Offline support (PWA ready)
├─ Auto-scaling (no manual sharding)
├─ FREE tier generos (perfect pentru start)
├─ Simple pricing (pay per operation)
├─ No server management
├─ Built-in security rules
└─ Global CDN (fast worldwide)

⚠️ Cons:
├─ No complex joins (use denormalization)
├─ Limited query capabilities (vs SQL)
├─ Eventual consistency (not immediate)
└─ Learning curve (different from SQL)
```

---

**Firestore este PERFECT pentru ChatGPTforShops.com!** 🚀
