# 🛠️ Setup Guide - ChatGPTforShops.com

**Ghid complet pas cu pas pentru setup local și deployment**

---

## 📋 Checklist Înainte de a Începe

```
□ Node.js 18.17.0+ instalat
□ npm 9.0.0+ instalat
□ Git instalat
□ Cont GitHub creat
□ Cont Vercel creat
□ Editor de cod (VS Code recomandat)
□ Terminal/Command Line access
```

---

## 🎯 Partea 1: Setup Local (30-45 minute)

### **Step 1: Clone Repository**

```bash
# Clone proiectul
cd ~/Desktop/LLMs
cd chatgptforshops

# Verifică că ești în directorul corect
pwd
# Output: /Users/teraki/Desktop/LLMs/chatgptforshops
```

### **Step 2: Install Dependencies**

```bash
# Install toate pachetele
npm install

# Așteaptă 2-3 minute până se instalează tot
# Vei vedea: added XXX packages
```

### **Step 3: Create .env.local**

```bash
# Copiază template-ul
cp .env.example .env.local

# Deschide în editor
code .env.local
# SAU
nano .env.local
```

---

## 🔥 Partea 2: Setup Firebase (15-20 minute)

### **Step 1: Create Firebase Project**

1. Mergi la: https://console.firebase.google.com/
2. Click **"Add project"** (sau "Adaugă proiect")
3. Nume proiect: `chatgptforshops` (sau alt nume)
4. Disable Google Analytics (nu e necesar pentru început)
5. Click **"Create project"**
6. Așteaptă 30-60 secunde

### **Step 2: Enable Firestore**

1. În sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Selectează **"Start in production mode"** (vom adăuga rules manual)
4. Location: Alege **"europe-west"** (cel mai aproape de România)
5. Click **"Enable"**
6. Așteaptă 1-2 minute

### **Step 3: Setup Firestore Security Rules**

1. Click pe tab-ul **"Rules"**
2. Șterge tot ce e acolo
3. Copiază și paste următoarele:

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
    
    // Users collection
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    // Subscriptions (read-only for users)
    match /subscriptions/{subscriptionId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow write: if false; // Only server-side
    }
    
    // Sites and subcollections
    match /sites/{siteId} {
      allow read, write: if isAuthenticated() && resource.data.userId == request.auth.uid;
      
      // All subcollections (products, faqs, llms_files, analytics)
      match /{document=**} {
        allow read: if isAuthenticated();
        allow write: if false; // Only server-side
      }
    }
    
    // Usage logs (read-only)
    match /usage_logs/{logId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow write: if false;
    }
    
    // Jobs (read-only)
    match /jobs/{jobId} {
      allow read: if isAuthenticated();
      allow write: if false;
    }
  }
}
```

4. Click **"Publish"**

### **Step 4: Enable Authentication**

1. În sidebar, click **"Authentication"**
2. Click **"Get started"**
3. Click pe **"Email/Password"**
4. Enable **"Email/Password"** (primul toggle)
5. Click **"Save"**
6. (Optional) Enable **"Google"** sign-in:
   - Click pe "Google"
   - Enable toggle
   - Alege email pentru support
   - Click "Save"

### **Step 5: Get Firebase Credentials**

#### **A. Server-side (Admin SDK)**

1. Click pe ⚙️ (Settings) → **"Project settings"**
2. Click pe tab-ul **"Service accounts"**
3. Click **"Generate new private key"**
4. Click **"Generate key"** în dialog
5. Se va descărca un fișier JSON
6. Deschide fișierul JSON și copiază:

```json
{
  "project_id": "chatgptforshops-xxxxx",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@chatgptforshops-xxxxx.iam.gserviceaccount.com"
}
```

7. Adaugă în `.env.local`:

```env
FIREBASE_PROJECT_ID="chatgptforshops-xxxxx"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@..."
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

⚠️ **IMPORTANT:** Păstrează `\n` în private key!

#### **B. Client-side (Web SDK)**

1. În **"Project settings"** → **"General"** tab
2. Scroll down la **"Your apps"**
3. Click pe **"</>"** (Web app icon)
4. App nickname: `chatgptforshops-web`
5. **NU** bifa "Firebase Hosting"
6. Click **"Register app"**
7. Copiază config-ul:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "chatgptforshops-xxxxx.firebaseapp.com",
  projectId: "chatgptforshops-xxxxx",
  storageBucket: "chatgptforshops-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

8. Adaugă în `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="chatgptforshops-xxxxx.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="chatgptforshops-xxxxx"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="chatgptforshops-xxxxx.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789012"
NEXT_PUBLIC_FIREBASE_APP_ID="1:123456789012:web:xxxxxxxxxxxxx"
```

✅ **Firebase Setup Complete!**

---

## 🔴 Partea 3: Setup Upstash Redis (5-10 minute)

### **Step 1: Create Account**

1. Mergi la: https://console.upstash.com/
2. Sign up cu GitHub (recomandat) sau email
3. Verifică email-ul dacă e necesar

### **Step 2: Create Redis Database**

1. Click **"Create Database"**
2. Name: `chatgptforshops-cache`
3. Type: **"Regional"** (FREE)
4. Region: **"eu-west-1"** (Ireland - aproape de România)
5. Click **"Create"**

### **Step 3: Get Credentials**

1. Click pe database-ul creat
2. Scroll down la **"REST API"** section
3. Copiază:
   - **UPSTASH_REDIS_REST_URL**
   - **UPSTASH_REDIS_REST_TOKEN**

4. Adaugă în `.env.local`:

```env
UPSTASH_REDIS_REST_URL="https://eu1-xxxxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="AXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXx"
```

✅ **Upstash Setup Complete!**

---

## 🤖 Partea 4: Setup OpenAI (5 minute)

### **Step 1: Create Account**

1. Mergi la: https://platform.openai.com/
2. Sign up sau login
3. Verifică email-ul

### **Step 2: Add Payment Method**

1. Click pe profilul tău (dreapta sus)
2. Click **"Billing"**
3. Click **"Payment methods"**
4. Add credit card
5. (Optional) Set usage limits:
   - Click **"Usage limits"**
   - Set **"Hard limit"**: $10/month (pentru început)

### **Step 3: Create API Key**

1. Click pe **"API keys"** în sidebar
2. Click **"Create new secret key"**
3. Name: `chatgptforshops-production`
4. Click **"Create secret key"**
5. **COPIAZĂ IMEDIAT** (nu vei mai putea vedea!)

6. Adaugă în `.env.local`:

```env
OPENAI_API_KEY="sk-proj-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
OPENAI_MODEL="gpt-4o-mini"
```

✅ **OpenAI Setup Complete!**

---

## 💳 Partea 5: Setup Stripe (15-20 minute)

### **Step 1: Create Account**

1. Mergi la: https://dashboard.stripe.com/register
2. Sign up cu email
3. Verifică email-ul
4. Completează business details (poți pune info personale pentru început)

### **Step 2: Activate Test Mode**

1. În dashboard, asigură-te că ești în **"Test mode"** (toggle în stânga sus)
2. Vei vedea "Test mode" badge

### **Step 3: Get API Keys**

1. Click pe **"Developers"** în sidebar
2. Click pe **"API keys"**
3. Copiază:
   - **Publishable key** (începe cu `pk_test_`)
   - **Secret key** (click "Reveal" apoi copiază, începe cu `sk_test_`)

4. Adaugă în `.env.local`:

```env
STRIPE_SECRET_KEY="sk_test_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
STRIPE_PUBLISHABLE_KEY="pk_test_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

### **Step 4: Create Products**

1. Click pe **"Products"** în sidebar
2. Click **"Add product"**

#### **Product 1: Starter Plan**

- Name: `Starter Plan`
- Description: `Up to 500 products, 1 store`
- Pricing:
  - Model: **Recurring**
  - Price: **$29**
  - Billing period: **Monthly**
- Click **"Save product"**
- **COPIAZĂ Price ID** (începe cu `price_`)

#### **Product 2: Professional Plan**

- Name: `Professional Plan`
- Description: `Up to 6,000 products, 3 stores`
- Pricing:
  - Model: **Recurring**
  - Price: **$79**
  - Billing period: **Monthly**
- Click **"Save product"**
- **COPIAZĂ Price ID**

#### **Product 3: Enterprise Plan**

- Name: `Enterprise Plan`
- Description: `Up to 10,000 products per store, unlimited stores`
- Pricing:
  - Model: **Recurring**
  - Price: **$199**
  - Billing period: **Monthly**
- Click **"Save product"**
- **COPIAZĂ Price ID**

5. Adaugă în `.env.local`:

```env
STRIPE_PRICE_ID_STARTER="price_XXXXXXXXXXXXXXXXXXXXXX"
STRIPE_PRICE_ID_PROFESSIONAL="price_XXXXXXXXXXXXXXXXXXXXXX"
STRIPE_PRICE_ID_ENTERPRISE="price_XXXXXXXXXXXXXXXXXXXXXX"
```

### **Step 5: Setup Webhook (mai târziu, după deployment)**

⚠️ Acest pas se face DUPĂ ce ai deployed pe Vercel!

✅ **Stripe Setup Complete (partial)!**

---

## 📧 Partea 6: Setup Resend (5-10 minute)

### **Step 1: Create Account**

1. Mergi la: https://resend.com/signup
2. Sign up cu email
3. Verifică email-ul

### **Step 2: Create API Key**

1. În dashboard, click pe **"API Keys"**
2. Click **"Create API Key"**
3. Name: `chatgptforshops-production`
4. Permissions: **"Full access"** (sau "Sending access")
5. Click **"Create"**
6. **COPIAZĂ IMEDIAT**

7. Adaugă în `.env.local`:

```env
RESEND_API_KEY="re_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
RESEND_FROM_EMAIL="noreply@chatgptforshops.com"
```

⚠️ **IMPORTANT:** Pentru production, trebuie să verifici domeniul!
- Pentru development, poți folosi `onboarding@resend.dev`

✅ **Resend Setup Complete!**

---

## 🔐 Partea 7: Generate Secrets (2 minute)

### **Step 1: Generate NextAuth Secret**

```bash
# În terminal
openssl rand -base64 32
```

Copiază output-ul și adaugă în `.env.local`:

```env
NEXTAUTH_SECRET="output-ul-de-mai-sus"
```

### **Step 2: Generate Encryption Key**

```bash
# Generează un string random de 32 caractere
openssl rand -hex 16
```

Adaugă în `.env.local`:

```env
ENCRYPTION_KEY="output-ul-de-mai-sus"
```

### **Step 3: Generate Cron Secret**

```bash
openssl rand -hex 32
```

Adaugă în `.env.local`:

```env
CRON_SECRET="output-ul-de-mai-sus"
```

### **Step 4: Set NextAuth URL**

```env
NEXTAUTH_URL="http://localhost:3000"
```

✅ **Secrets Generated!**

---

## 🚀 Partea 8: Run Development Server (2 minute)

### **Step 1: Start Server**

```bash
npm run dev
```

Vei vedea:

```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- Environments: .env.local

✓ Ready in 2.3s
```

### **Step 2: Open Browser**

1. Deschide browser
2. Mergi la: http://localhost:3000
3. Ar trebui să vezi landing page-ul!

✅ **Development Server Running!**

---

## 🐛 Troubleshooting

### **Error: Firebase credentials invalid**

```
Solution:
1. Verifică că ai copiat corect toate credentials
2. Asigură-te că private_key are \n păstrate
3. Restart dev server: Ctrl+C apoi npm run dev
```

### **Error: Cannot connect to Firestore**

```
Solution:
1. Verifică că ai enabled Firestore în Firebase Console
2. Verifică security rules
3. Verifică că project_id e corect
```

### **Error: Module not found**

```
Solution:
1. Șterge node_modules: rm -rf node_modules
2. Șterge package-lock.json: rm package-lock.json
3. Reinstall: npm install
```

### **Error: Port 3000 already in use**

```
Solution:
1. Kill procesul: lsof -ti:3000 | xargs kill -9
2. SAU folosește alt port: npm run dev -- -p 3001
```

---

## ✅ Final Checklist

```
□ Firebase setup complet
□ Upstash Redis setup complet
□ OpenAI API key adăugat
□ Stripe setup complet (test mode)
□ Resend API key adăugat
□ Toate secrets generate
□ .env.local completat
□ npm install rulat cu succes
□ npm run dev pornește fără erori
□ Browser arată landing page

🎉 GATA! Ești ready să începi development!
```

---

## 📚 Next Steps

1. **Citește documentația:**
   - [README.md](./README.md)
   - [FIRESTORE_STRUCTURE.md](./FIRESTORE_STRUCTURE.md)
   - [REVENUE_STRATEGY.md](./REVENUE_STRATEGY.md)

2. **Începe development:**
   - Creează primul component
   - Testează authentication
   - Implementează prima feature

3. **Deploy când ești gata:**
   - Push la GitHub
   - Deploy pe Vercel
   - Setup webhooks

---

**Succes! 🚀**
