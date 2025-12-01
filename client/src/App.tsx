import URLForm from "./URLForm";

function App() {
  return (
    <main className="h-screen text-lg  sm:xl md:text-2xl flex flex-col">
      <header className="bg-[#121212] text-[#e0e0e0] p-2 hidden sm:block ">
        URL Shortener
      </header>
      <div className="grow bg-[#e0e0e0] flex justify-center items-center">
        <URLForm />
      </div>
    </main>
  );
}

export default App;
