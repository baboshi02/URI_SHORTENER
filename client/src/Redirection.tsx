import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";
const Redirection = () => {
  const [originalURL, setOriginalURL] = useState("");
  const { url } = useParams();
  useEffect(() => {
    const fetchUrl = async () => {
      const res = await fetch(`http://www.localhost:3000/${url}`);
      const data = await res.json();
      setOriginalURL(data.url);
    };
    fetchUrl();
  }, []);
  return originalURL ? <Navigate to={originalURL} /> : <div>Loading</div>;
};

export default Redirection;
