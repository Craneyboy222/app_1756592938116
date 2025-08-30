export default function SettingsPage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="font-semibold mb-2">Profile</h2>
          <p className="text-gray-600 text-sm">Manage your personal information.</p>
        </section>
        <section className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="font-semibold mb-2">Notifications</h2>
          <p className="text-gray-600 text-sm">Control email and in-app notifications.</p>
        </section>
      </div>
    </div>
  );
}