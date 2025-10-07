export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            ChatGPTforShops
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Make Your Store AI-Ready in Minutes
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Optimize your WooCommerce or Shopify store for AI assistants like ChatGPT, Claude, and other LLMs.
            Get discovered by AI shopping assistants and boost your sales.
          </p>
          
          <div className="mt-12">
            <div className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
              Coming Soon
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="text-3xl mb-4">🤖</div>
              <h3 className="text-lg font-semibold mb-2">AI-Powered FAQs</h3>
              <p className="text-gray-600">Automatically generate product FAQs using advanced AI</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="text-3xl mb-4">📝</div>
              <h3 className="text-lg font-semibold mb-2">llms.txt Generation</h3>
              <p className="text-gray-600">Create optimized files for AI assistants</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="text-3xl mb-4">🛍️</div>
              <h3 className="text-lg font-semibold mb-2">Multi-Platform</h3>
              <p className="text-gray-600">Works with WooCommerce and Shopify</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
