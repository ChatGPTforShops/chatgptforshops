# 🚀 ChatGPTforShops.com

**Make Your Store AI-Ready in Minutes**

Optimize your WooCommerce or Shopify store for AI assistants like ChatGPT, Claude, and other LLMs.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## ✨ Features

### **Multi-Platform Support**
- ✅ WooCommerce integration
- ✅ Shopify integration
- ✅ Manage multiple stores in one dashboard

### **AI-Powered Content**
- 🤖 Automatic FAQ generation for products
- 📝 llms.txt file generation
- 🎯 SEO-optimized content
- 💡 Multi-model AI support (GPT-4o-mini, Claude, etc.)

### **Automation**
- 🔄 Auto-sync products via webhooks
- ⏰ Scheduled llms.txt generation
- 📤 FTP deployment
- 📊 Usage tracking & analytics

### **Subscription Tiers**
- 💳 Stripe integration
- 📦 Starter, Professional, Enterprise, Custom plans
- 🎨 White-label option
- 🔌 API access

---

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

### **Backend**
- **Next.js API Routes** - Serverless functions
- **Firebase/Firestore** - Database (NoSQL)
- **NextAuth.js** - Authentication
- **Upstash Redis** - Caching & rate limiting

### **AI & Integrations**
- **OpenAI API** - GPT models
- **Anthropic API** - Claude models (optional)
- **WooCommerce REST API** - WooCommerce integration
- **Shopify Admin API** - Shopify integration
- **Stripe API** - Payments

### **Infrastructure**
- **Vercel** - Hosting & deployment
- **Vercel Blob** - File storage
- **Resend** - Email service
- **Vercel Analytics** - Performance monitoring

---

## 🚀 Getting Started

### **Prerequisites**

- Node.js 18.17.0 or higher
- npm 9.0.0 or higher
- Git

### **1. Clone the Repository**

```bash
git clone https://github.com/yourusername/chatgptforshops.git
cd chatgptforshops
```

### **2. Install Dependencies**

```bash
npm install
```

### **3. Setup Environment Variables**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Then fill in your credentials:

```env
# Firebase
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="your-service-account-email"
FIREBASE_PRIVATE_KEY="your-private-key"

# Firebase Client (Web)
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# Upstash Redis
UPSTASH_REDIS_REST_URL="your-redis-url"
UPSTASH_REDIS_REST_TOKEN="your-redis-token"

# OpenAI
OPENAI_API_KEY="sk-your-api-key"
OPENAI_MODEL="gpt-4o-mini"

# Stripe
STRIPE_SECRET_KEY="sk_test_your-key"
STRIPE_PUBLISHABLE_KEY="pk_test_your-key"
STRIPE_WEBHOOK_SECRET="whsec_your-secret"

# Resend
RESEND_API_KEY="re_your-key"
RESEND_FROM_EMAIL="noreply@chatgptforshops.com"

# Vercel Blob
BLOB_READ_WRITE_TOKEN="your-blob-token"

# Encryption
ENCRYPTION_KEY="generate-32-character-key"

# Cron Secret
CRON_SECRET="generate-random-secret"
```

### **4. Setup Firebase**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Enable Authentication (Email/Password + Google)
5. Generate service account credentials:
   - Go to Project Settings → Service Accounts
   - Click "Generate New Private Key"
   - Copy the credentials to your `.env.local`
6. Get Web App credentials:
   - Go to Project Settings → General
   - Add a Web App
   - Copy the config to your `.env.local`

### **5. Setup Firestore Security Rules**

Go to Firestore → Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    match /subscriptions/{subscriptionId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow write: if false;
    }
    
    match /sites/{siteId} {
      allow read, write: if isAuthenticated() && resource.data.userId == request.auth.uid;
      
      match /{document=**} {
        allow read: if isAuthenticated();
        allow write: if false;
      }
    }
    
    match /usage_logs/{logId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow write: if false;
    }
    
    match /jobs/{jobId} {
      allow read: if isAuthenticated();
      allow write: if false;
    }
  }
}
```

### **6. Setup Other Services**

#### **Upstash Redis**
1. Go to [Upstash Console](https://console.upstash.com/)
2. Create a new Redis database
3. Copy REST URL and Token to `.env.local`

#### **OpenAI**
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create API key
3. Add to `.env.local`

#### **Stripe**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get API keys (test mode)
3. Create products and prices
4. Copy price IDs to `.env.local`
5. Setup webhook endpoint: `https://yourdomain.com/api/webhooks/stripe`

#### **Resend**
1. Go to [Resend](https://resend.com/)
2. Create API key
3. Verify your domain
4. Add to `.env.local`

#### **Vercel Blob**
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create Blob store
3. Get token
4. Add to `.env.local`

### **7. Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
chatgptforshops/
├── app/                          # Next.js 14 App Router
│   ├── (auth)/                   # Auth pages (login, register)
│   ├── (dashboard)/              # Dashboard pages
│   ├── (marketing)/              # Marketing pages (landing, pricing)
│   ├── api/                      # API routes
│   │   ├── auth/                 # NextAuth routes
│   │   ├── sites/                # Sites CRUD
│   │   ├── products/             # Products CRUD
│   │   ├── llms/                 # llms.txt generation
│   │   ├── webhooks/             # Stripe & platform webhooks
│   │   └── cron/                 # Scheduled jobs
│   ├── globals.css               # Global styles
│   └── layout.tsx                # Root layout
│
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   ├── dashboard/                # Dashboard components
│   ├── sites/                    # Sites components
│   ├── products/                 # Products components
│   └── shared/                   # Shared components
│
├── lib/                          # Utility libraries
│   ├── firebase/                 # Firebase config & helpers
│   │   ├── config.ts             # Admin SDK config
│   │   ├── client.ts             # Client SDK config
│   │   └── collections.ts        # Firestore types
│   ├── ai/                       # AI integrations
│   │   ├── openai.ts             # OpenAI client
│   │   ├── anthropic.ts          # Claude client
│   │   └── prompts/              # AI prompts
│   ├── integrations/             # E-commerce integrations
│   │   ├── woocommerce.ts        # WooCommerce API
│   │   ├── shopify.ts            # Shopify API
│   │   └── product-adapter.ts    # Universal adapter
│   ├── redis/                    # Redis utilities
│   │   ├── client.ts             # Upstash client
│   │   ├── cache.ts              # Caching utilities
│   │   └── rate-limit.ts         # Rate limiting
│   ├── email/                    # Email utilities
│   │   ├── client.ts             # Resend client
│   │   └── templates/            # Email templates
│   ├── storage/                  # File storage
│   │   └── blob.ts               # Vercel Blob client
│   └── utils/                    # General utilities
│       ├── encryption.ts         # Encryption helpers
│       ├── format.ts             # Formatting helpers
│       └── validation.ts         # Validation schemas
│
├── types/                        # TypeScript types
│   ├── index.ts                  # Global types
│   ├── api.ts                    # API types
│   └── database.ts               # Database types
│
├── public/                       # Static assets
│   ├── images/
│   └── icons/
│
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
├── README.md                     # This file
├── FIRESTORE_STRUCTURE.md        # Firestore data model
├── FIRESTORE_COSTS.md            # Cost analysis
└── REVENUE_STRATEGY.md           # Business strategy
```

---

## 📚 Documentation

- **[Firestore Structure](./FIRESTORE_STRUCTURE.md)** - Database schema and queries
- **[Firestore Costs](./FIRESTORE_COSTS.md)** - Cost analysis and optimization
- **[Revenue Strategy](./REVENUE_STRATEGY.md)** - Business model and projections
- **[Development Plan](./6_DEVELOPMENT_PRIME_FREE.md)** - Complete development roadmap

---

## 🚀 Deployment

### **Deploy to Vercel**

1. Push your code to GitHub:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables from `.env.local`
6. Click "Deploy"

### **Setup Cron Jobs**

Add to `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/sync-products",
      "schedule": "0 2 * * *"
    },
    {
      "path": "/api/cron/generate-llms",
      "schedule": "0 3 * * *"
    }
  ]
}
```

### **Setup Webhooks**

#### **Stripe Webhook**
- URL: `https://yourdomain.com/api/webhooks/stripe`
- Events: `customer.subscription.*`, `invoice.*`

#### **WooCommerce Webhook**
- URL: `https://yourdomain.com/api/webhooks/woocommerce`
- Events: `product.created`, `product.updated`, `product.deleted`

#### **Shopify Webhook**
- URL: `https://yourdomain.com/api/webhooks/shopify`
- Events: `products/create`, `products/update`, `products/delete`

---

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

---

## 📈 Monitoring

- **Vercel Analytics** - Performance monitoring
- **Firestore Console** - Database monitoring
- **Stripe Dashboard** - Payment monitoring
- **OpenAI Usage** - AI costs tracking

---

## 🤝 Contributing

This is a private project. For questions or suggestions, contact the team.

---

## 📄 License

Proprietary - All rights reserved

---

## 🎯 Roadmap

### **Phase 1: MVP (Weeks 1-8)** ✅
- [x] Project setup
- [ ] Authentication
- [ ] WooCommerce integration
- [ ] Shopify integration
- [ ] FAQ generation
- [ ] llms.txt generation
- [ ] Basic dashboard
- [ ] Stripe integration

### **Phase 2: Launch (Week 9)**
- [ ] Beta testing
- [ ] Bug fixes
- [ ] Documentation
- [ ] Marketing materials
- [ ] Public launch

### **Phase 3: Growth (Months 2-6)**
- [ ] Advanced analytics
- [ ] A/B testing
- [ ] White-label option
- [ ] API access
- [ ] Mobile app (optional)

### **Phase 4: Scale (Months 7-12)**
- [ ] Enterprise features
- [ ] Multi-language support
- [ ] Advanced AI models
- [ ] Custom integrations
- [ ] Team collaboration

---

## 💡 Support

For support, email support@chatgptforshops.com or join our Discord community.

---

**Built with ❤️ by the ChatGPTforShops team**
