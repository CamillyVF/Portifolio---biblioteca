# Vesper Doone — Portfólio "Biblioteca Mágica"

Portfólio com tema de biblioteca/magia, construído com **React + Vite + Tailwind CSS**.

## O que é cada coisa (para quem está aprendendo)

| Ferramenta | Para que serve aqui |
|---|---|
| **React** | A biblioteca que organiza a página em "componentes" (pedaços reutilizáveis de UI), cada um no seu próprio arquivo `.jsx`. |
| **Vite** | O servidor de desenvolvimento + empacotador. É ele que roda `npm run dev` e recarrega a página automaticamente quando você salva um arquivo. |
| **Tailwind CSS** | Em vez de escrever CSS em arquivos separados, escrevemos classes utilitárias direto no HTML/JSX, como `bg-shelf-dark` ou `text-ember-bright`. |

## Como rodar o projeto

Você vai precisar do [Node.js](https://nodejs.org) instalado (versão 18 ou mais recente).

```bash
# 1. Entre na pasta do projeto
cd biblioteca-magica

# 2. Instale as dependências (só precisa fazer isso uma vez)
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Depois disso, o terminal vai mostrar um endereço, geralmente:

```
http://localhost:5173
```

Abra esse endereço no navegador. Qualquer alteração que você salvar em um arquivo `.jsx` aparece na hora, sem precisar recarregar a página manualmente.

### Gerar a versão final (para publicar)

```bash
npm run build
```

Isso cria uma pasta `dist/` com arquivos HTML, CSS e JS já otimizados — é essa pasta que você sobe para o ar (Vercel, Netlify, GitHub Pages, etc).

Para conferir como ficou antes de publicar:

```bash
npm run preview
```

## Estrutura de arquivos

```
biblioteca-magica/
├── index.html              ← HTML raiz (carrega as fontes e o JS do React)
├── package.json             ← lista de dependências e scripts (dev/build/preview)
├── vite.config.js           ← configuração do Vite (mínima, usando o plugin do React)
├── tailwind.config.js       ← AQUI estão as cores, fontes e animações personalizadas
├── postcss.config.js        ← liga o Tailwind ao processo de build do CSS
└── src/
    ├── main.jsx              ← ponto de entrada: "monta" o <App /> na página
    ├── index.css             ← diretivas do Tailwind + estilos globais
    ├── App.jsx                ← junta todas as seções na ordem certa
    └── components/
        ├── Atmosphere.jsx     ← partículas de luz, vinheta e textura de fundo
        ├── Header.jsx         ← menu fixo no topo
        ├── Hero.jsx           ← seção inicial com a vela animada
        ├── About.jsx          ← seção "Sobre"
        ├── Catalog.jsx        ← gavetas de habilidades (clicáveis)
        ├── Shelf.jsx          ← estante de projetos ("tomos")
        ├── Testimonials.jsx   ← depoimentos em forma de pergaminho
        ├── Contact.jsx        ← formulário de contato
        └── Footer.jsx         ← rodapé
```

## Como personalizar

- **Seu nome e textos**: edite `Header.jsx` (nome no topo) e `Hero.jsx` / `About.jsx` (textos de apresentação).
- **Habilidades**: edite a lista `drawers` no topo de `Catalog.jsx`.
- **Projetos**: edite a lista `shelves` no topo de `Shelf.jsx`. Cada "livro" tem `title`, `description`, `tags` e um `gradient` de cor.
- **Depoimentos**: edite a lista `testimonials` em `Testimonials.jsx`.
- **Cores**: todas as cores do tema (roxo + preto) estão centralizadas em `tailwind.config.js`, dentro de `theme.extend.colors`. Trocar os valores hexadecimais ali muda a cor em todo o site de uma vez.
- **Formulário de contato**: por padrão ele só simula o envio (veja o comentário em `Contact.jsx`). Para enviar e-mails de verdade, troque a função `handleSubmit` por uma chamada à sua API ou a um serviço como [Formspree](https://formspree.io) ou [EmailJS](https://www.emailjs.com).

## Por que separar em componentes?

Cada seção da página (Hero, Sobre, Catálogo...) é um arquivo próprio dentro de `src/components/`. Isso facilita:

- **Encontrar** o que você quer editar (quer mudar o formulário? abra só `Contact.jsx`).
- **Reordenar** a página (basta mudar a ordem das linhas dentro de `App.jsx`).
- **Reaproveitar** pedaços em outros projetos futuros.

## Acessibilidade e boas práticas já incluídas

- Foco de teclado visível em links, botões e campos de formulário.
- As gavetas do catálogo funcionam com teclado (`Tab` + `Enter`/`Espaço`), não só com clique do mouse.
- As animações de partículas respeitam a preferência do sistema `prefers-reduced-motion`.
- Layout responsivo (testado mentalmente para mobile, tablet e desktop usando os prefixos `sm:` / `md:` / `lg:` do Tailwind).
