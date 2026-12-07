# JS × AERA · Concept Preview 2027 (V01)

Demonstração privada. Sem deploy, sem analytics, sem formulário. `robots` bloqueia indexação, mas isso não substitui controle de acesso se um dia for publicada.

## Rodar

```bash
npm run dev
```

Abre em http://localhost:3130. `npm run build` e `npm run lint` passam.

## Onde mexer

- Conteúdo de todos os blocos: `src/data/site.ts`
- Manifesto de imagens (origem, página do PDF, tipo): `src/data/images.ts`
- Tema e tokens: `src/app/globals.css`
- Blocos: `src/components/sections/`

## Filme da hero

Coloque os arquivos em `public/hero/` e preencha `hero.video` em `src/data/site.ts` (`mp4`, `webm`, `mobileMp4`). Sem vídeo, a hero usa o pôster. Com movimento reduzido no sistema, o vídeo não carrega. Pôsteres: `public/img/hero-poster.webp` e `hero-poster-mobile.webp`.

## Imagens

`public/img` contém derivados de `03_ASSETS/Preprocessed` (recorte das molduras do PDF, WebP em 800 e 1600 px). Os originais não foram alterados. Na V02, trocar pelos masters aprovados em `03_ASSETS/Final_Selected` mantendo os nomes, ou ajustar `file` no manifesto.

## Desligado até validação

- Números de infraestrutura: `capabilities.metrics.enabled` em `src/data/site.ts`
- Clientes, parcerias, normas e certificações: não entram no conteúdo
