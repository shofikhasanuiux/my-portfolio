export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      
      <h1 className="text-5xl md:text-7xl font-bold text-center">
        I build clean, scalable
        <br />
        digital products.
      </h1>

      <p className="mt-6 text-lg text-gray-400 text-center max-w-xl">
        Junior Developer crafting modern web experiences with performance and simplicity in mind.
      </p>

      <button className="mt-8 px-6 py-3 bg-white text-black rounded-full font-semibold hover:opacity-80 transition">
        View Projects
      </button>

    </main>
  );
}