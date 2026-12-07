import { useState, useEffect } from "react";
import axios from "axios";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    axios
      .get(url, { signal: controller.signal })
      .then((response) => {
        const type = response.headers["content-type"] || "";

        if (!type.includes("application/json")) {
          throw new Error("A resposta não veio em formato JSON");
        }

        setData(response.data);
      })
      .catch((err) => {
        if (!axios.isCancel(err)) setError("Falha ao carregar dados");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  function reload() {
    setReloadKey((current) => current + 1);
  }

  return { data, loading, error, reload };
}