export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            A Marketplace platform combining integrations, ai analytics and automations to streamline operations and unlock growth.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Professional enterprise solution with advanced features
          </p>
          <div className="flex justify-center gap-4">
            <a href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Get Started
            </a>
            <a href="/auth/signin" className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50">
              Sign In
            </a>
          </div>
        </div>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">Integrations</h3>
            <p className="text-gray-600">Enterprise-grade integrations with advanced security and compliance.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">AI Analytics</h3>
            <p className="text-gray-600">Enterprise-grade ai analytics with advanced security and compliance.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">Automations</h3>
            <p className="text-gray-600">Enterprise-grade automations with advanced security and compliance.</p>
          </div>
        </div>
      </div>
    </main>
  );
}