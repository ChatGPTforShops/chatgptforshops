import { Product } from '@/lib/firebase/collections';

export interface GeneratedFAQ {
  question: string;
  answer: string;
  category: string;
}

/**
 * Generate FAQ prompt for a product
 */
export function generateFAQPrompt(product: Product): string {
  return `You are an expert e-commerce assistant. Generate 5-10 frequently asked questions (FAQs) for the following product.

Product Information:
- Name: ${product.name}
- Price: $${product.price}
${product.regularPrice ? `- Regular Price: $${product.regularPrice}` : ''}
${product.salePrice ? `- Sale Price: $${product.salePrice}` : ''}
${product.description ? `- Description: ${product.description}` : ''}
${product.shortDescription ? `- Short Description: ${product.shortDescription}` : ''}
${product.sku ? `- SKU: ${product.sku}` : ''}
${product.categories.length > 0 ? `- Categories: ${product.categories.join(', ')}` : ''}
${product.tags.length > 0 ? `- Tags: ${product.tags.join(', ')}` : ''}
${product.vendor ? `- Vendor: ${product.vendor}` : ''}
${product.productType ? `- Product Type: ${product.productType}` : ''}
- In Stock: ${product.inStock ? 'Yes' : 'No'}
${product.stockQuantity ? `- Stock Quantity: ${product.stockQuantity}` : ''}

Generate FAQs that cover:
1. Product features and specifications
2. Pricing and value
3. Shipping and delivery
4. Returns and warranty
5. Usage and care instructions
6. Compatibility or sizing (if applicable)

Return ONLY a JSON object with this structure:
{
  "faqs": [
    {
      "question": "Question text",
      "answer": "Detailed answer",
      "category": "general|technical|shipping|pricing|usage"
    }
  ]
}

Make answers helpful, accurate, and customer-friendly. Base answers on the product information provided.`;
}

/**
 * Generate batch FAQ prompt for multiple products
 */
export function generateBatchFAQPrompt(products: Product[]): string {
  const productsInfo = products
    .map(
      (p, i) => `
Product ${i + 1}:
- ID: ${p.id}
- Name: ${p.name}
- Price: $${p.price}
- Description: ${p.shortDescription || p.description || 'N/A'}
`
    )
    .join('\n');

  return `You are an expert e-commerce assistant. Generate 5 FAQs for each of the following products.

${productsInfo}

Return ONLY a JSON object with this structure:
{
  "products": [
    {
      "productId": "product-id-here",
      "faqs": [
        {
          "question": "Question text",
          "answer": "Detailed answer",
          "category": "general|technical|shipping|pricing|usage"
        }
      ]
    }
  ]
}

Make answers helpful and based on the product information provided.`;
}

/**
 * Adapt FAQ for similar product
 */
export function generateAdaptFAQPrompt(existingFAQs: GeneratedFAQ[], newProduct: Product): string {
  const faqsText = existingFAQs.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`).join('\n\n');

  return `Adapt the following FAQs for a new product. Keep the same questions but modify answers to match the new product details.

Existing FAQs:
${faqsText}

New Product:
- Name: ${newProduct.name}
- Price: $${newProduct.price}
- Description: ${newProduct.description || newProduct.shortDescription || 'N/A'}

Return ONLY a JSON object with this structure:
{
  "faqs": [
    {
      "question": "Question text",
      "answer": "Adapted answer for new product",
      "category": "general|technical|shipping|pricing|usage"
    }
  ]
}`;
}
