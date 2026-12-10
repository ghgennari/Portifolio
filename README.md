# Gustavo Gennari · Portfólio

Portfólio profissional de **Gustavo Henrique Gennari**, com trajetória em suporte de TI hospitalar, infraestrutura e automação. Desenvolvido em Angular e Bootstrap, com tema escuro fixo e navegação responsiva.

## O que você encontra

- Apresentação profissional e experiência na Unimed Sorocaba.
- Trajetória anterior na Santa Casa de Sorocaba e no Banco de Olhos de Sorocaba.
- Carrossel com laboratório pessoal de infraestrutura, automação em PowerShell e EstacionaTec.
- Detalhes dos projetos em diálogos, competências técnicas e formação na Fatec Itu.
- Contato por e-mail, LinkedIn e currículo para download.

As representações dos projetos são conceituais. O conteúdo diferencia experiência profissional, laboratório pessoal e desenvolvimento acadêmico, sem apresentar propostas como implantações em produção.

## Tecnologias

| Tecnologia | Aplicação |
| --- | --- |
| Angular 22 e TypeScript | Componentes standalone, Signals e estado da interface |
| Bootstrap 5.3.8 | Grade responsiva, navegação e estilos dos componentes |
| SCSS | Identidade visual e tema escuro |
| SVG | Ícones e ilustrações locais |
| Vitest e jsdom | Testes dos componentes e da navegação |

O CSS do Bootstrap faz parte da compilação. A página não depende de CDN para carregar estilos ou ícones.

## Executar localmente

Use Node.js nas faixas **^22.22.3, ^24.15.0 ou ^26.0.0**, declaradas em `package.json`, e npm 10 ou superior.

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/ghgennari/Portifolio.git
cd Portifolio
```

Instale as dependências conforme o lockfile e inicie:

```bash
npm ci
npm start
```

Abra **http://localhost:4200**. A aplicação deve ser executada pelo Angular; abrir `src/index.html` diretamente não carrega o portfólio.

## Testes e compilação

```bash
npm test
npm run build
```

Os testes verificam o conteúdo principal, a navegação do carrossel, a seleção de projetos e o uso do teclado. A compilação de produção é gerada em `dist/portfolio-gustavo/browser`.

Para hospedar o site, utilize o conteúdo dessa pasta. O envio deste código ao GitHub não publica automaticamente uma página no GitHub Pages.

## Estrutura

```text
public/
  documents/                 Currículo para download
  favicon.svg                Identidade do navegador
src/
  app/
    components/              Carrossel, representações visuais e ícones
    data/portfolio.ts        Experiências, competências e projetos
    app.html                 Seções do portfólio
    app.scss                 Estilos da página
    app.ts                   Navegação, diálogos e contato
    app.spec.ts              Testes dos componentes
  index.html                 Documento inicial com tema escuro
  styles.scss                Estilos globais
```

Para atualizar textos dos projetos ou experiências, edite `src/app/data/portfolio.ts`. Os textos de apresentação e formação estão em `src/app/app.html`. O currículo público está em `public/documents/`.

## Acessibilidade

O carrossel aceita teclado e gestos, possui indicadores e mantém slides inativos fora da navegação. Os diálogos podem ser fechados com Escape e devolvem o foco ao controle de origem. A interface respeita a preferência por movimento reduzido, inclui um atalho para o conteúdo e possui estilos de foco visíveis.

## Contato

[Gustavo Gennari no LinkedIn](https://www.linkedin.com/in/ghgennari/) · [Enviar e-mail](mailto:ghgennari@gmail.com)
