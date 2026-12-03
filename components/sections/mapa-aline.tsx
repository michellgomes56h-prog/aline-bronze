"use client";

import * as React from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
import { empresa } from "@/content/site";

const ESTILO = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

const COR = {
  terra: "#F6E9DC",
  verde: "#F0E2D1",
  agua: "#E6D3BE",
  predio: "#EEDCCA",
  predioContorno: "#E4CDB5",
  rua: "#FFF8F0",
  ruaContorno: "#E9D3BA",
  trilho: "#E2CCB3",
  limite: "#D8C0A4",
  rotulo: "#6B4A38",
  halo: "#F6E9DC",
};

/** Recolore o Positron na paleta da marca (camada por camada — nada de filtro CSS no mapa). */
function recolorir(map: MapLibreMap) {
  for (const camada of map.getStyle().layers ?? []) {
    const id = camada.id;
    const set = (prop: string, valor: unknown) => {
      try {
        (map.setPaintProperty as (l: string, p: string, v: unknown) => void).call(map, id, prop, valor);
      } catch {
        /* camada sem essa propriedade */
      }
    };
    if (camada.type === "background") set("background-color", COR.terra);
    else if (camada.type === "fill") {
      if (id === "water") set("fill-color", COR.agua);
      else if (id.startsWith("building")) {
        set("fill-color", COR.predio);
        set("fill-outline-color", COR.predioContorno);
      } else if (id.startsWith("park") || id === "landcover") set("fill-color", COR.verde);
      else if (id.startsWith("landuse")) set("fill-color", COR.terra);
    } else if (camada.type === "line") {
      if (id === "waterway") set("line-color", COR.agua);
      else if (/_case/.test(id)) set("line-color", COR.ruaContorno);
      else if (/rail/.test(id)) set("line-color", id.endsWith("dash") ? COR.rua : COR.trilho);
      else if (/boundary/.test(id)) set("line-color", COR.limite);
      else if (/^(road|bridge|tunnel|aeroway)/.test(id)) set("line-color", COR.rua);
    } else if (camada.type === "symbol" && id !== "housenumber") {
      set("text-color", COR.rotulo);
      set("text-halo-color", COR.halo);
      set("icon-color", COR.rotulo);
    }
  }
}

const SOL_SVG = `<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><path fill="#3B2418" d="M30.75 15.05L32 2L33.25 15.05Z M37.56 15.94L41.18 9.83L39.43 16.71Z M43.11 19.13L53.21 10.79L44.87 20.89Z M47.29 24.57L54.17 22.82L48.06 26.44Z M48.95 30.75L62 32L48.95 33.25Z M48.06 37.56L54.17 41.18L47.29 39.43Z M44.87 43.11L53.21 53.21L43.11 44.87Z M39.43 47.29L41.18 54.17L37.56 48.06Z M33.25 48.95L32 62L30.75 48.95Z M26.44 48.06L22.82 54.17L24.57 47.29Z M20.89 44.87L10.79 53.21L19.13 43.11Z M16.71 39.43L9.83 41.18L15.94 37.56Z M15.05 33.25L2 32L15.05 30.75Z M15.94 26.44L9.83 22.82L16.71 24.57Z M19.13 20.89L10.79 10.79L20.89 19.13Z M24.57 16.71L22.82 9.83L26.44 15.94Z"/><circle cx="32" cy="32" r="12.5" fill="#3B2418"/></svg>`;

export default function MapaAline({ rotasHref }: { rotasHref: string }) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let map: MapLibreMap | undefined;
    let cancelado = false;

    (async () => {
      const maplibregl = await import("maplibre-gl");
      if (cancelado || !ref.current) return;
      // Worker servido de public/ (copiado por scripts/copiar-worker-maplibre.mjs)
      maplibregl.setWorkerUrl("/vendor/maplibre-gl-worker.mjs");
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const m = new maplibregl.Map({
        container: ref.current,
        style: ESTILO,
        center: [empresa.lng, empresa.lat],
        zoom: 16,
        cooperativeGestures: true,
        attributionControl: { compact: false },
        fadeDuration: reduzir ? 0 : 300,
        locale: {
          "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + roda do mouse para dar zoom no mapa",
          "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + roda do mouse para dar zoom no mapa",
          "CooperativeGesturesHandler.MobileHelpText": "Use dois dedos para mover o mapa",
          "NavigationControl.ZoomIn": "Aproximar",
          "NavigationControl.ZoomOut": "Afastar",
          "NavigationControl.ResetBearing": "Voltar para o norte",
          "Popup.Close": "Fechar",
          "Map.Title": "Mapa",
          "Marker.Title": "Aline Bronze",
          "AttributionControl.ToggleAttribution": "Mostrar/ocultar atribuição",
          "AttributionControl.MapFeedback": "Sugerir correção no mapa",
        },
      });
      map = m;
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      m.on("style.load", () => recolorir(m));

      // Pino personalizado: círculo dourado metálico com o sol da logo + anel pulsante
      const el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", "Aline Bronze – ver endereço");
      el.style.cssText = "position:relative;width:48px;height:48px;border:0;padding:0;background:none;";
      el.innerHTML = `
        <span class="pino-pulso" style="position:absolute;inset:0;border-radius:999px;border:2px solid #C9A24B;"></span>
        <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:999px;background:linear-gradient(135deg,#9C7A2E 0%,#E8CC7A 35%,#C9A24B 55%,#F5E3A8 75%,#9C7A2E 100%);box-shadow:0 0 0 3px #FBF7F2, 0 10px 24px -6px rgba(59,36,24,.45);">${SOL_SVG}</span>`;

      const popup = new maplibregl.Popup({ offset: 30, maxWidth: "260px", focusAfterOpen: true }).setHTML(`
        <p style="font-family:var(--font-cormorant),serif;font-size:20px;font-weight:600;line-height:1.1;margin:0;color:#3B2418">Aline Bronze</p>
        <p style="font-size:13px;line-height:1.5;margin:6px 0 10px;color:#6B4A38">${empresa.endereco}<br/>${empresa.cidade}</p>
        <a href="${rotasHref}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;min-height:36px;font-size:13px;font-weight:600;color:#3B2418;text-decoration:underline;text-decoration-color:#C9A24B;text-underline-offset:5px">Como chegar →</a>
      `);

      new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([empresa.lng, empresa.lat])
        .setPopup(popup)
        .addTo(m);
    })();

    return () => {
      cancelado = true;
      map?.remove();
    };
  }, [rotasHref]);

  return (
    <div
      ref={ref}
      className="mapa-aline h-full w-full"
      role="region"
      aria-label={`Mapa com a localização da Aline Bronze: ${empresa.endereco}, ${empresa.cidade}`}
    />
  );
}
