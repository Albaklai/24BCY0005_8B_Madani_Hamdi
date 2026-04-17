import LoginForm from '@/components/LoginForm';

export default function Home() {
  return (
    <main className="w-full max-w-md mx-auto p-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-6">Login</h1>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
