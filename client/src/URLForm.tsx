import { useState, type FormEvent } from "react";

const URLForm = () => {
  const host = window.location.host;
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
    setUrl(`${host}/${data.url}`);
    setUrlInput("");
  };
  return (
    <div className="rounded-2xl flex flex-col gap-3 p-3 h-1/2 justify-between bg-blue-100 shadow">
      <h1 className="bg-green-100">URL SHORTENER</h1>
      <form onSubmit={onSubmit} className="flex flex-col">
        <label htmlFor="url">Enter url in www.website.com form</label>
        <input
          type="text"
          name="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="URL"
        />
      </form>
      {url && <a href={url}>{url}</a>}
    </div>
  );
};

export default URLForm;
