import { useState, type FormEvent } from "react";

const URLForm = () => {
  const [urlInput, setUrlInput] = useState("");
  const [url, setUrl] = useState("");
  const backendurl = "http://localhost:3000";
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log("url input: ", urlInput);
    const response = await fetch(backendurl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: urlInput }),
    });
    const data = await response.json();
    setUrl(backendurl + "/" + data.url);
    setUrlInput("");
  };
  return (
    <div className="rounded-2xl flex flex-col gap-3 p-3 h-1/2 justify-between bg-blue-100 shadow">
      <h1 className="bg-green-100">URL SHORTENER</h1>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Enter URL you want shortened"
        />
      </form>
      {url && <a href={url}>{url}</a>}
    </div>
  );
};

export default URLForm;
