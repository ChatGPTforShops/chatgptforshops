# 🔥 Firebase Credentials - ChatGPTforShops

## ✅ Credentials Tale Firebase

Am detectat că ai creat deja Firebase project! Iată credentials-urile tale:

### **Client-side (Web SDK) - READY TO USE**

```env
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyDk-BzZsf0u6lCTvN1B4BfvLijMrNXREXQ"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="chatgptforshops.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="chatgptforshops"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="chatgptforshops.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="911682605875"
NEXT_PUBLIC_FIREBASE_APP_ID="1:911682605875:web:328243e74ed82cd5792446"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="G-8D9F3VTWPC"
```

✅ **Acestea sunt deja configurate în `lib/firebase/client.ts` ca fallback values!**

---

## 🔐 Server-side Credentials (Admin SDK) - TREBUIE ADĂUGATE

Pentru server-side (API routes), ai nevoie de Service Account credentials.

### **Cum le obții:**

1. Mergi la: https://console.firebase.google.com/project/chatgptforshops/settings/serviceaccounts/adminsdk

2. Click pe **"Generate new private key"**

3. Click **"Generate key"** în dialog

4. Se va descărca un fișier JSON (ex: `chatgptforshops-firebase-adminsdk-xxxxx.json`)

5. Deschide fișierul JSON și vei vedea ceva similar cu:

```json
{
  "type": "service_account",
  "project_id": "chatgptforshops",
  "private_key_id": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@chatgptforshops.iam.gserviceaccount.com",
  "client_id": "xxxxxxxxxxxxxxxxxxxxx",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40chatgptforshops.iam.gserviceaccount.com"
}
```

6. **Copiază aceste 3 valori:**
   - `project_id`
   - `private_key` (PĂSTREAZĂ `\n` în string!)
   - `client_email`

---

## 📝 Creează .env.local

**Rulează în terminal:**

```bash
cd /Users/teraki/Desktop/LLMs/chatgptforshops
cp .env.example .env.local
```

**Apoi deschide `.env.local` și adaugă:**

```env
# ============================================
# FIREBASE (Server-side - Admin SDK)
# ============================================
FIREBASE_PROJECT_ID="chatgptforshops"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@chatgptforshops.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n"

# ============================================
# FIREBASE (Client-side - Web SDK)
# ============================================
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyDk-BzZsf0u6lCTvN1B4BfvLijMrNXREXQ"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="chatgptforshops.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="chatgptforshops"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="chatgptforshops.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="911682605875"
NEXT_PUBLIC_FIREBASE_APP_ID="1:911682605875:web:328243e74ed82cd5792446"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="G-8D9F3VTWPC"

# ============================================
# NEXTAUTH
# ============================================
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# ============================================
# OAUTH PROVIDERS (Optional - pentru mai târziu)
# ============================================
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ============================================
# REDIS (Upstash) - TREBUIE CONFIGURAT
# ============================================
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""

# ============================================
# OPENAI - TREBUIE CONFIGURAT
# ============================================
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-4o-mini"

# ============================================
# STRIPE - TREBUIE CONFIGURAT
# ============================================
STRIPE_SECRET_KEY=""
STRIPE_PUBLISHABLE_KEY=""
STRIPE_WEBHOOK_SECRET=""
STRIPE_PRICE_ID_STARTER=""
STRIPE_PRICE_ID_PROFESSIONAL=""
STRIPE_PRICE_ID_ENTERPRISE=""

# ============================================
# EMAIL (Resend) - TREBUIE CONFIGURAT
# ============================================
RESEND_API_KEY=""
RESEND_FROM_EMAIL="noreply@chatgptforshops.com"

# ============================================
# FILE STORAGE (Vercel Blob) - TREBUIE CONFIGURAT
# ============================================
BLOB_READ_WRITE_TOKEN=""

# ============================================
# ENCRYPTION
# ============================================
ENCRYPTION_KEY="generate-with: openssl rand -hex 16"

# ============================================
# CRON JOBS
# ============================================
CRON_SECRET="generate-with: openssl rand -hex 32"

# ============================================
# ENVIRONMENT
# ============================================
NODE_ENV="development"
```

---

## 🚀 Next Steps

### **1. Enable Firestore Database**

1. Mergi la: https://console.firebase.google.com/project/chatgptforshops/firestore
2. Click **"Create database"**
3. Selectează **"Start in production mode"**
4. Location: **"europe-west"** (cel mai aproape de România)
5. Click **"Enable"**

### **2. Enable Authentication**

1. Mergi la: https://console.firebase.google.com/project/chatgptforshops/authentication
2. Click **"Get started"**
3. Enable **"Email/Password"**
4. (Optional) Enable **"Google"** sign-in

### **3. Setup Firestore Security Rules**

1. Mergi la: https://console.firebase.google.com/project/chatgptforshops/firestore/rules
2. Copiază rules din `FIRESTORE_STRUCTURE.md`
3. Click **"Publish"**

### **4. Install Dependencies**

```bash
cd /Users/teraki/Desktop/LLMs/chatgptforshops
npm install
```

### **5. Run Development Server**

```bash
npm run dev
```

Open: http://localhost:3000

---

## ✅ Checklist

```
□ Firebase project creat ✅ (DONE!)
□ Service Account credentials descărcate
□ .env.local creat și completat
□ Firestore Database enabled
□ Authentication enabled
□ Security Rules published
□ npm install rulat
□ npm run dev funcționează
```

---

## 🔒 Security Notes

⚠️ **IMPORTANT:**

1. **NU commit-ui NICIODATĂ `.env.local`** în Git
2. `.env.local` este deja în `.gitignore` ✅
3. Client-side credentials (NEXT_PUBLIC_*) sunt OK să fie publice
4. Server-side credentials (FIREBASE_PRIVATE_KEY) TREBUIE să rămână secrete
5. Pentru production, folosește Vercel Environment Variables

---

**Ai nevoie de ajutor? Verifică `SETUP_GUIDE.md` pentru instrucțiuni detaliate!**
