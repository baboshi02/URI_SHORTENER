import URLForm from "./URLForm";

function App() {
  return (
    <main className="h-screen text-2xl flex flex-col">
      <div className="bg-blue-400 p-2 ">URL Shortener</div>
      <div className="grow bg-blue-200 flex justify-center items-center">
        <URLForm />
      </div>
    </main>
  );
}

export default App;
