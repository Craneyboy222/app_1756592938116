export default function AuthError() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold mb-2 text-red-600">Authentication Error</h1>
        <p className="text-gray-600">Please try signing in again.</p>
      </div>
    </main>
  );
}