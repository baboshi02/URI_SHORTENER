import { Input } from "@heroui/input";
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
    <div className="rounded-2xl  flex overflow-hidden flex-col gap-3 text-center border border-[#121212]    h-1/2 justify-between bg-[#b0b0b0] shadow">
      <h1 className="bg-[#444444] text-[#e0e0e0]">URL SHORTENER</h1>
      <div className="flex flex-col gap-1">
        <form onSubmit={onSubmit}>
          <input
            type="text"
            name="url"
            value={urlInput}
            className="text-center bg-gray-200"
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="www.website.com"
          />
        </form>
        {url && (
          <a className="bg-gray-300 p-1.5" href={url}>
            {url}
          </a>
        )}
      </div>
    </div>
  );
};

export default URLForm;
