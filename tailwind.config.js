/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        fundo: "#09090b",
        cartao: "#111113",
        campo: "#070708",
        linha: "#232327",
        texto: "#f4f4f5",
        suave: "#a1a1aa",
        verde: "#34d399",
        ciano: "#22d3ee",
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
