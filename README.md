# 🎮 GameStore

Projeto front-end de e-commerce gamer desenvolvido para estudos e portfólio, com foco em experiência visual, navegação rápida e fluxo completo de compra (catálogo → carrinho → checkout → conta).

## 🔗 Repositório
[Projeto_GamesStore](https://github.com/maliraa07/Projeto_GamesStore.git)

## 🌐 Demonstração online
[Acessar projeto publicado](https://maliraa07.github.io/Projeto_GamesStore/)

## 📌 Visão geral

A GameStore simula uma loja digital de jogos para PC e console, com:

- catálogo filtrável;
- sistema de favoritos;
- carrinho persistente em `localStorage`;
- aplicação de cupom;
- fluxo de checkout por etapas;
- área de conta com histórico;
- página de promoções com foco em marketing e conversão.

Toda a aplicação é construída com HTML, CSS e JavaScript puro, sem framework.

---

## ✨ Principais funcionalidades

### 1) Catálogo e loja
- Busca por nome, gênero e plataforma.
- Ordenação por preço e nome.
- Filtros de categoria e faixa de preço.
- Botão de limpar filtros.
- Contador de resultados exibido em tempo real.

### 2) Produtos
- Página de detalhes por ID (`shop-details.html?id=...`).
- Seção de produtos relacionados.
- Adição ao carrinho diretamente dos cards.

### 3) Carrinho e checkout
- Itens persistidos com `localStorage`.
- Cálculo automático de subtotal, desconto e total.
- Cupons disponíveis: `GAME10` e `ULTRA20`.
- Checkout em 3 passos (dados, pagamento e confirmação).

### 4) Conta do usuário
- Login e cadastro local (simulação para estudo).
- Histórico de pedidos.
- Lista de favoritos.

### 5) Promoções (marketing)
- Página com contagem regressiva.
- Filtro por faixa de desconto (`10%+`, `20%+`, `30%+`).
- Gatilhos de urgência (ex.: últimas horas, estoque restante).
- Prova social (volume de vendas por oferta).

### 6) UX e interface
- Tema escuro fixo.
- Transições de navegação leves.
- Scroll reveal em componentes.
- Layout responsivo para desktop, tablet e mobile.

---

## 🧱 Tecnologias utilizadas

- **HTML5**
- **CSS3** (layout responsivo, animações, gradientes e componentes visuais)
- **JavaScript (Vanilla)** para lógica de interface e estado local
- **localStorage** para persistência de carrinho, usuário, favoritos e pedidos

---

## 📁 Estrutura de pastas

```text
Projeto_GamesStore/
├─ index.html
├─ index-teste.html
├─ README.md
├─ assets/
│  ├─ css/
│  │  └─ styles.css
│  ├─ js/
│  │  └─ script.js
│  └─ icons/
│     └─ favicon.svg
└─ pages/
   ├─ 404.html
   ├─ account.html
   ├─ cadastro.html
   ├─ carrinho.html
   ├─ checkout.html
   ├─ coming-soon.html
   ├─ contact.html
   ├─ login.html
   ├─ shop-details.html
   └─ shop.html
```

---

## 🚀 Como executar localmente

Como é um projeto estático, você pode abrir o `index.html` direto no navegador.

Para uma experiência melhor, rode com servidor local:

```bash
python -m http.server 5500
```

Depois acesse:

[http://localhost:5500](http://localhost:5500)

---

## 🧭 Navegação principal

- Início
- Loja
- Promoções
- Carrinho
- Minha conta

O link de contato fica disponível no footer em todas as páginas.

---

## 📈 Melhorias futuras (roadmap)

- Integração com backend real para autenticação e pedidos.
- API de produtos e estoque real.
- Integração com gateway de pagamento.
- Painel administrativo para gestão de catálogo.
- Testes automatizados (unitários e e2e).
- Otimização avançada de SEO e performance.

---

## 📄 Licença

Este projeto foi desenvolvido por **Maria Fernanda Silva Lira** para fins educacionais, estudos e composição de portfólio profissional.

O uso, modificação e compartilhamento são permitidos para aprendizado e referência, mantendo os devidos créditos à autora.

---

## 👩‍💻 Desenvolvedora

**Maria Fernanda Silva Lira**  
Analista de TI | Desenvolvedora Full Stack em formação

