export default function SignIn() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
        <p className="text-gray-600 mb-6">Authenticate to access your dashboard</p>
        <a className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md" href="/api/auth/login">Continue</a>
      </div>
    </main>
  );
}