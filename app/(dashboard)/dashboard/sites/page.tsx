import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Store, ExternalLink, Settings, RefreshCw } from 'lucide-react';

export default function SitesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sites</h1>
          <p className="text-gray-500 mt-1">Manage your connected stores</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add New Site
        </Button>
      </div>

      {/* Empty State */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No sites connected</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Connect your WooCommerce or Shopify store to start optimizing for AI assistants
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Connect WooCommerce
              </Button>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Connect Shopify
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example Site Card (commented out for now) */}
      {/* 
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <CardTitle>My Store</CardTitle>
                <CardDescription>mystore.com</CardDescription>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="success">Active</Badge>
              <Badge variant="secondary">WooCommerce</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">Products</p>
              <p className="text-2xl font-bold">245</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Last Sync</p>
              <p className="text-sm font-medium">2 hours ago</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">llms.txt</p>
              <p className="text-sm font-medium">v3 (today)</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Now
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Site
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </CardContent>
      </Card>
      */}
    </div>
  );
}
