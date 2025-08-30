import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold">A Marketplace platform combining integrations, ai analytics and automations to streamline operations and unlock growth.</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Welcome, {session.user?.name}</span>
              <a href="/api/auth/signout" className="text-sm text-red-600 hover:text-red-800">
                Sign Out
              </a>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Integrations</h3>
            <p className="text-2xl font-bold text-blue-600">0</p>
            <p className="text-sm text-gray-500">Total integrationss</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">AIAnalytics</h3>
            <p className="text-2xl font-bold text-blue-600">0</p>
            <p className="text-sm text-gray-500">Total aianalyticss</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Automations</h3>
            <p className="text-2xl font-bold text-blue-600">0</p>
            <p className="text-sm text-gray-500">Total automationss</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <a href="/integrations" 
               className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">Manage Integrationss</h3>
              <p className="text-sm text-gray-600">Create and manage integrationss</p>
            </a>
            <a href="/aianalytics" 
               className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">Manage AIAnalyticss</h3>
              <p className="text-sm text-gray-600">Create and manage aianalyticss</p>
            </a>
            <a href="/automations" 
               className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">Manage Automationss</h3>
              <p className="text-sm text-gray-600">Create and manage automationss</p>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}