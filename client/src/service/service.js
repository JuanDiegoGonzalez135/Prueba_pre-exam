const ENV = import.meta.env;

//const API_URL = "http://localhost:8080/api/pre-exam/";
//const API_URL = `${ENV.VITE_API_PROTOCOL}://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`; <-- Descomentar para HTTPS
const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

export const sumar = async (operacion) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(operacion),
  });
  return await res.json();
};