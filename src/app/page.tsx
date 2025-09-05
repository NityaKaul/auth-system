// src/app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold">🚀 Welcome to the Space Auth App</h1>
      <p className="mt-4 text-lg">Login or Signup to continue</p>

      <div className="mt-6 flex gap-4">
        <a
          href="/login"
          className="px-4 py-2 bg-purple-600 hover:bg-purple-800 rounded-lg shadow-md"
        >
          Login
        </a>
        <a
          href="/signup"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-800 rounded-lg shadow-md"
        >
          Signup
        </a>
      </div>
    </main>
  );
}
