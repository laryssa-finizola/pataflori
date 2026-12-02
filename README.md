# Pataflori

Página de apresentação da Pataflori, marca de acessórios para pets e suas pessoas. Feita em React + Vite a partir do layout em PNG.

## Rodar no computador

Precisa do Node.js 20.19 ou mais novo (ou 22.12+).

```bash
npm install
npm run dev
```

A página abre em http://localhost:5173. Para gerar a versão final, use `npm run build`; ela fica na pasta `dist`.

## Enviar para o GitHub

Crie um repositório vazio no GitHub (sem README) e rode, dentro desta pasta:

```bash
git init
git add .
git commit -m "Primeira versão da página"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/pataflori.git
git push -u origin main
```

## Publicar na Vercel

Na Vercel, importe o repositório. Ela reconhece o Vite sozinha: o comando de build é `npm run build` e a pasta de saída é `dist`. É só clicar em **Deploy**.

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Número do WhatsApp e mensagens prontas | `src/dados.js` (`WHATSAPP` e as mensagens) |
| Produtos, passos, depoimentos e perguntas | `src/dados.js` |
| Cores e tamanhos | começo de `src/styles.css` |
| Cada seção da página | `src/components/` (um arquivo por seção) |
| Imagens | `src/assets/` |
| Título, descrição e prévia do link | `index.html` |

## Antes de divulgar

- Troque `WHATSAPP` em `src/dados.js` pelo número do ateliê (55 + DDD + número, só dígitos).
- Os depoimentos estão marcados como **exemplo**, como no layout. Troque por depoimentos reais, com autorização do tutor, ou deixe a lista vazia: a seção some da página.
- Depois do primeiro deploy, troque `/og-image.jpg` no `index.html` pelo endereço completo (ex.: `https://pataflori.vercel.app/og-image.jpg`), para a prévia do link aparecer no WhatsApp.
- As imagens foram recortadas do layout em PNG. Se tiver os arquivos originais, substitua os de `src/assets/` mantendo os mesmos nomes, para ganhar nitidez.

## Estrutura

```
pataflori/
├── index.html          título, descrição e tags de compartilhamento
├── public/             favicon e imagem de compartilhamento
└── src/
    ├── main.jsx        ponto de entrada e fontes (Fredoka e Nunito)
    ├── App.jsx         ordem das seções
    ├── dados.js        textos, produtos e WhatsApp
    ├── styles.css      todo o visual
    ├── assets/         fotos dos produtos
    └── components/     uma seção por arquivo
```
