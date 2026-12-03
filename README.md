# Aline Bronze · Banhos & Spa Corporais

Site institucional (Next.js 15 + TypeScript + Tailwind CSS 4, estrutura shadcn/ui).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

`predev`/`prebuild` copiam o worker do MapLibre para `public/vendor/` (o bundler não o encontra sozinho).

Em produção, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (ex.: `https://alinebronze.com.br`) para
o Open Graph e o JSON-LD saírem com o endereço certo. Na Vercel isso é automático.

## Onde editar

| O quê | Arquivo |
|---|---|
| Contatos, endereço, coordenadas, horários, serviços, itens inclusos, legendas do espaço, crédito do rodapé | `content/site.ts` |
| Textos sugeridos para a Aline revisar | procure `TEXTO SUGERIDO` |
| Fotos que faltam | procure `TROCAR:` (espaço e resultados) |
| Cores e animações | `app/globals.css` |

## Estrutura

- `components/sections/` — uma seção por arquivo (header, hero, sobre, serviços, cuidado, galerias, curso, horários, onde-estamos, rodapé, botão flutuante)
- `components/booking/` — janela de agendamento (envia pelo WhatsApp)
- `components/ui/` — ShinyButton, carrossel dourado, calendário, placeholder de foto, ícones, textura de mármore
- `lib/horarios.ts` — status "Aberto/Fechado" e horários disponíveis, sempre no fuso `America/Porto_Velho`

## Coordenadas

`-8.7649088, -63.8976112` — da ficha do Google do próprio estabelecimento (R. Joaquim Nabuco, 1919 – Areal,
CEP 76801-101), conferidas contra a geometria da Rua Joaquim Nabuco no OpenStreetMap.
