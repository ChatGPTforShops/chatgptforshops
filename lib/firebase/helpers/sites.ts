import { db } from '../config';
import { COLLECTIONS, Site } from '../collections';
import { Timestamp } from 'firebase-admin/firestore';
import { encrypt, decrypt } from '@/lib/utils/encryption';

/**
 * Create new site
 */
export async function createSite(
  userId: string,
  data: Omit<Site, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'productsCount' | 'llmsVersion' | 'status'>
): Promise<Site> {
  const siteRef = db.collection(COLLECTIONS.SITES).doc();

  // Encrypt sensitive credentials
  const encryptedData: any = { ...data };

  if (data.woocommerceKey) {
    encryptedData.woocommerceKey = await encrypt(data.woocommerceKey);
  }
  if (data.woocommerceSecret) {
    encryptedData.woocommerceSecret = await encrypt(data.woocommerceSecret);
  }
  if (data.shopifyAccessToken) {
    encryptedData.shopifyAccessToken = await encrypt(data.shopifyAccessToken);
  }
  if (data.shopifyApiKey) {
    encryptedData.shopifyApiKey = await encrypt(data.shopifyApiKey);
  }
  if (data.shopifyApiSecret) {
    encryptedData.shopifyApiSecret = await encrypt(data.shopifyApiSecret);
  }
  if (data.ftpUsername) {
    encryptedData.ftpUsername = await encrypt(data.ftpUsername);
  }
  if (data.ftpPassword) {
    encryptedData.ftpPassword = await encrypt(data.ftpPassword);
  }

  const site: Site = {
    id: siteRef.id,
    userId,
    ...encryptedData,
    productsCount: 0,
    llmsVersion: 0,
    status: 'active',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };

  await siteRef.set(site);
  return site;
}

/**
 * Get site by ID
 */
export async function getSiteById(siteId: string): Promise<Site | null> {
  const doc = await db.collection(COLLECTIONS.SITES).doc(siteId).get();

  if (!doc.exists) {
    return null;
  }

  return doc.data() as Site;
}

/**
 * Get all sites for user
 */
export async function getUserSites(userId: string): Promise<Site[]> {
  const snapshot = await db
    .collection(COLLECTIONS.SITES)
    .where('userId', '==', userId)
    .where('status', '==', 'active')
    .orderBy('createdAt', 'desc')
    .get();

  return snapshot.docs.map((doc) => doc.data() as Site);
}

/**
 * Update site
 */
export async function updateSite(
  siteId: string,
  data: Partial<Omit<Site, 'id' | 'userId' | 'createdAt'>>
): Promise<void> {
  // Encrypt sensitive fields if provided
  const encryptedData: any = { ...data };

  if (data.woocommerceKey) {
    encryptedData.woocommerceKey = await encrypt(data.woocommerceKey);
  }
  if (data.woocommerceSecret) {
    encryptedData.woocommerceSecret = await encrypt(data.woocommerceSecret);
  }
  if (data.shopifyAccessToken) {
    encryptedData.shopifyAccessToken = await encrypt(data.shopifyAccessToken);
  }
  if (data.ftpUsername) {
    encryptedData.ftpUsername = await encrypt(data.ftpUsername);
  }
  if (data.ftpPassword) {
    encryptedData.ftpPassword = await encrypt(data.ftpPassword);
  }

  await db
    .collection(COLLECTIONS.SITES)
    .doc(siteId)
    .update({
      ...encryptedData,
      updatedAt: Timestamp.now(),
    });
}

/**
 * Delete site (soft delete)
 */
export async function deleteSite(siteId: string): Promise<void> {
  await db.collection(COLLECTIONS.SITES).doc(siteId).update({
    status: 'deleted',
    updatedAt: Timestamp.now(),
  });
}

/**
 * Get decrypted site credentials
 */
export async function getDecryptedSiteCredentials(site: Site): Promise<{
  woocommerce?: {
    url: string;
    key: string;
    secret: string;
  };
  shopify?: {
    domain: string;
    accessToken: string;
    apiKey?: string;
    apiSecret?: string;
  };
  ftp?: {
    host: string;
    port: number;
    username: string;
    password: string;
    path: string;
  };
}> {
  const credentials: any = {};

  // WooCommerce
  if (site.platform === 'woocommerce' && site.woocommerceUrl && site.woocommerceKey && site.woocommerceSecret) {
    credentials.woocommerce = {
      url: site.woocommerceUrl,
      key: await decrypt(site.woocommerceKey),
      secret: await decrypt(site.woocommerceSecret),
    };
  }

  // Shopify
  if (site.platform === 'shopify' && site.shopifyDomain && site.shopifyAccessToken) {
    credentials.shopify = {
      domain: site.shopifyDomain,
      accessToken: await decrypt(site.shopifyAccessToken),
    };

    if (site.shopifyApiKey) {
      credentials.shopify.apiKey = await decrypt(site.shopifyApiKey);
    }
    if (site.shopifyApiSecret) {
      credentials.shopify.apiSecret = await decrypt(site.shopifyApiSecret);
    }
  }

  // FTP
  if (site.ftpHost && site.ftpUsername && site.ftpPassword) {
    credentials.ftp = {
      host: site.ftpHost,
      port: site.ftpPort || 21,
      username: await decrypt(site.ftpUsername),
      password: await decrypt(site.ftpPassword),
      path: site.ftpPath || '/',
    };
  }

  return credentials;
}

/**
 * Update site products count
 */
export async function updateSiteProductsCount(siteId: string, count: number): Promise<void> {
  await db.collection(COLLECTIONS.SITES).doc(siteId).update({
    productsCount: count,
    updatedAt: Timestamp.now(),
  });
}

/**
 * Update site last sync time
 */
export async function updateSiteLastSync(siteId: string): Promise<void> {
  await db.collection(COLLECTIONS.SITES).doc(siteId).update({
    lastSyncAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}
