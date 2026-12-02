# Instituto PSI&DH — site institucional

Site da psicóloga Kelly Cristina, feito em **React + Vite**, com **React Router** para a navegação entre as páginas.

## Como rodar no seu computador

Precisa do **Node.js 20.19 ou mais novo** (ou 22.12+). Para conferir: `node -v`.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre o site em http://localhost:5173
```

Para gerar a versão final, que vai para a hospedagem:

```bash
npm run build    # cria a pasta dist/
npm run preview  # testa a versão final localmente
```

> A pasta está no OneDrive. A `node_modules` tem milhares de arquivos e o OneDrive vai tentar sincronizar todos.
> Se ficar lento, pause a sincronização enquanto instala ou mova o projeto para uma pasta fora do OneDrive.

## Páginas

| Endereço             | Página                                      |
| -------------------- | ------------------------------------------- |
| `/`                  | Início                                      |
| `/sobre`             | Sobre (Kelly + origem no mergulho)          |
| `/areas-de-atuacao`  | Áreas de atuação (com barra entre as áreas) |
| `/para-empresas`     | Para escolas e empresas                     |
| `/blog`              | Blog (com filtro por assunto)               |
| `/blog/:slug`        | Página de cada artigo                       |
| `/contato`           | Contato                                     |

## O que editar e onde

| Quero mudar…                                    | Arquivo                       |
| ----------------------------------------------- | ----------------------------- |
| WhatsApp, e-mail, Instagram, CRP, link da landing page | `src/config/contato.js` |
| Artigos do blog                                 | `src/data/posts.js`           |
| Nome e resumo das 4 áreas                       | `src/data/areas.js`           |
| Cores e fontes                                  | `src/styles/global.css` (no topo, em `:root`) |
| Itens do menu                                   | `src/components/Cabecalho.jsx` (`PAGINAS`) |
| Textos de cada página                           | `src/pages/NomeDaPagina.jsx`  |

**Fotos:** os quadros com "Foto: …" são provisórios (classe `imagem-provisoria`).
Coloque a foto em `src/assets/`, importe no topo da página e troque o quadro por uma imagem:

```jsx
import fotoKelly from '../assets/kelly.jpg'
// ...
<img src={fotoKelly} alt="Kelly Cristina" />
```

## Estrutura

```
src/
  assets/logo/     logo (cérebro e letreiro PSI & DH)
  components/      peças repetidas: cabeçalho, rodapé, botão flutuante, cards…
  config/          dados de contato
  data/            áreas de atuação e artigos do blog
  pages/           cada página tem um arquivo .jsx e um .css
  styles/          estilos globais (cores, fontes, botões)
  App.jsx          rotas (qual endereço abre qual página)
  main.jsx         ponto de entrada
```

## Publicação

O site é uma SPA (uma página só que troca o conteúdo). Na hospedagem, todos os endereços precisam
apontar para o `index.html`, senão um link direto como `/sobre` dá erro 404:

- **Vercel**: funciona sem configurar nada para projetos Vite.
- **Netlify**: crie o arquivo `public/_redirects` com a linha `/*  /index.html  200`.
