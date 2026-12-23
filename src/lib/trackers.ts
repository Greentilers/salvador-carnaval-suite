const GA_ID = "G-J027NC66B3";
// Token do site "mauriciovieira.net" no Cloudflare Web Analytics. É público: vai no HTML de toda página medida.
const CF_TOKEN = "9b3c6b237e054b6e86ab548756f3de1c";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

const addScript = (src: string, cfBeacon?: string) => {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  if (cfBeacon) script.dataset.cfBeacon = cfBeacon;
  document.head.appendChild(script);
};

let loaded = false;

// Só o ConsentBanner chama, depois do aceite: os dois rastreadores entram juntos ou nenhum entra.
// A injeção automática do beacon da Cloudflare está desligada para os domínios do site (Configuration Rule na zona),
// menos em /cdn-cgi/rum, que continua recebendo os dados.
export function loadTrackers() {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  // O gtag.js só entende o objeto `arguments`, não um array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", GA_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  // Envia para o /cdn-cgi/rum do próprio domínio: o endereço padrão (cloudflareinsights.com) recusa o token de uma zona com proxy.
  addScript(
    "https://static.cloudflareinsights.com/beacon.min.js",
    JSON.stringify({ token: CF_TOKEN, send: { to: "/cdn-cgi/rum" } }),
  );
}
