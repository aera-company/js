# JS × AERA · Concept Preview 2027 (V02)

Demonstração privada da landing institucional da JS Montagem e Manutenção On-Offshore. Uma página, seis momentos. Sem CMS, formulário ou analytics.

## Rodar

```bash
npm run dev
```

Abre em http://localhost:3130. `npm run build` e `npm run lint` passam.

## Onde mexer

- Conteúdo de todos os blocos: `src/data/site.ts`
- Manifesto de imagens: `src/data/images.ts`
- Tema e tokens: `src/app/globals.css`
- Blocos: `src/components/sections/`
- Movimento (revelações, máscara, parallax): `src/components/ui/Reveal.tsx`

## Imagens

`public/img` guarda cada imagem em dois tamanhos, `<nome>-800.webp` e `<nome>-1600.webp`. Para trocar, substitua o par mantendo o nome ou ajuste `file` no manifesto. Imagens com `kind: "conceitual"` recebem o aviso "Imagem ilustrativa" automaticamente.

## Vídeo da hero (opcional)

Arquivos em `public/hero/` e caminhos em `hero.video`, em `src/data/site.ts`. Sem vídeo, ou com movimento reduzido no sistema, a hero usa a fotografia.

## Proteção de acesso

`src/proxy.ts` aplica HTTP Basic quando as variáveis `PREVIEW_USER` e `PREVIEW_PASSWORD` existem no ambiente. Sem elas a página fica aberta. Definir na Vercel e publicar de novo. `robots` e a meta `noindex` continuam ativos nos dois casos.

## Desligado até validação

- Números de infraestrutura: `infrastructure.metrics`
- Marcas de clientes e parceiros: `clients.items` (em desenvolvimento a faixa aparece com espaços vazios; em produção só com marcas)
- Normas e qualificações: `capabilities.pendingStandards`
