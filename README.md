# 🌤️ Clima Tempo

<div align="center">

### Modern Weather Forecast Application

**Uma aplicação de consulta climática em tempo real, desenvolvida com HTML5, CSS3 e JavaScript moderno, utilizando funções serverless para proteger credenciais e otimizar as requisições à API.**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/clima-tempo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)

**[Demo](https://clima-tempo.vercel.app) · [Funcionalidades](#-funcionalidades) · [Tecnologias](#-tecnologias) · [Instalação](#-instalação-e-execução) · [API](#-api) · [Segurança](#-segurança)**

</div>

---

## 📖 Sobre o projeto

**Clima Tempo** é uma aplicação web para consulta de condições climáticas em tempo real, oferecendo informações meteorológicas de diferentes localidades por meio de uma interface intuitiva, responsiva e acessível.

O usuário pode pesquisar cidades manualmente ou utilizar a geolocalização do dispositivo para obter informações como:

- Temperatura atual.
- Sensação térmica.
- Condições meteorológicas.
- Umidade relativa do ar.
- Velocidade do vento.

A versão 2 representa uma reestruturação significativa da aplicação, com foco em segurança, organização, performance e adoção de recursos modernos do ecossistema web.

### Principais melhorias da v2

| Área | Implementação |
|---|---|
| Segurança | API Key isolada no backend por meio de Vercel Functions |
| Arquitetura | Separação entre interface e serviço de consulta climática |
| JavaScript | ES Modules, Fetch API e AbortController |
| CSS | Cascade Layers, Custom Properties e funções modernas |
| Performance | Cache HTTP/CDN e estratégias de revalidação |
| Acessibilidade | HTML semântico, atributos ARIA e navegação por teclado |
| Experiência | Interface responsiva e suporte automático a temas |

---

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 🔍 Busca por cidade | Pesquisa meteorológica por nome da cidade |
| 📍 Geolocalização | Consulta automática utilizando a localização do dispositivo |
| 🌡️ Informações climáticas | Temperatura, sensação térmica, umidade e vento |
| 🌤️ Condições meteorológicas | Descrição textual e ícones representativos do clima |
| 💾 Persistência local | Armazenamento da última cidade consultada via localStorage |
| 🎨 Tema automático | Alternância entre modo claro e escuro conforme o sistema |
| 📱 Design responsivo | Layout adaptável a dispositivos móveis, tablets e desktops |
| ♿ Acessibilidade | Suporte a leitores de tela, foco visível e navegação por teclado |
| ⚡ Cache inteligente | Cache CDN com revalidação de dados |
| 🛡️ Proteção de credenciais | Chave da API mantida exclusivamente no ambiente server-side |
| 🔇 Movimento reduzido | Respeito à preferência prefers-reduced-motion |

---

## 🖼️ Demonstração

<div align="center">

**Aplicação em funcionamento**

[🌐 Acessar Clima Tempo](https://clima-tempo.vercel.app)

</div>

### Interface

| Tema claro | Tema escuro |
|---|---|
| ![Light Mode](./.github/preview-light.png) | ![Dark Mode](./.github/preview-dark.png) |

> Para visualizar as capturas de tela, adicione os arquivos `preview-light.png` e `preview-dark.png` ao diretório `.github/`.

---

## 🧱 Tecnologias

O projeto utiliza tecnologias nativas do desenvolvimento web moderno, com uma arquitetura enxuta e sem dependência de frameworks frontend.

### Frontend

- **HTML5:** estrutura semântica e acessível.
- **CSS3:** estilização moderna, responsividade e gerenciamento de temas.
- **JavaScript ES2022+:** módulos, programação assíncrona e manipulação da interface.

### Backend e infraestrutura

- **Node.js 20+:** ambiente de execução da função serverless.
- **Vercel Functions:** camada intermediária responsável pelas requisições à API.
- **Vercel CDN:** distribuição e cache das respostas.
- **WeatherAPI:** provedor externo de dados meteorológicos.

### Recursos modernos utilizados

**CSS**
- Cascade Layers (`@layer`).
- CSS Custom Properties.
- `light-dark()`.
- `clamp()` e `dvh`.
- `backdrop-filter`.
- `prefers-color-scheme`.
- `prefers-reduced-motion`.

**JavaScript**
- ES Modules.
- Fetch API.
- AbortController.
- AbortSignal.timeout().
- Intl.DateTimeFormat.
- localStorage.
- Geolocation API.

---

## 🏗️ Arquitetura

A aplicação utiliza uma arquitetura cliente-servidor com uma função serverless atuando como intermediária entre o frontend e o provedor meteorológico.

```text
                  USER
                    |
                    v
          +-------------------+
          |    FRONTEND       |
          |                   |
          | HTML / CSS / JS   |
          +-------------------+
                    |
                    | GET /api/weather
                    v
          +-------------------+
          |  VERCEL FUNCTION  |
          |                   |
          | Input Validation  |
          | API Authentication|
          | Timeout Handling  |
          +-------------------+
                    |
                    | HTTPS Request
                    v
          +-------------------+
          |    WEATHER API    |
          |                   |
          | Meteorological    |
          | Data Provider     |
          +-------------------+
                    |
                    v
          +-------------------+
          | NORMALIZED RESPONSE|
          +-------------------+
                    |
                    v
          +-------------------+
          |    FRONTEND       |
          | UI Update / Cache |
          +-------------------+
```

### Fluxo de funcionamento

1. O usuário informa uma cidade ou solicita sua localização.
2. O frontend envia uma requisição para `/api/weather`.
3. A Vercel Function valida e sanitiza os parâmetros recebidos.
4. O backend consulta a WeatherAPI utilizando a chave armazenada em variável de ambiente.
5. A resposta é normalizada para um contrato interno estável.
6. Os dados são enviados ao frontend e apresentados na interface.

Essa separação permite substituir o provedor meteorológico sem exigir alterações significativas na implementação do cliente.

---

## 📁 Estrutura do projeto

```text
clima-tempo/
├── api/
│   └── weather.js
│
├── images/
│   ├── 3.png
│   ├── 4.png
│   ├── 25501.jpg
│   └── Group-(16).png
│
├── js/
│   └── script.js
│
├── styles/
│   └── styles.css
│
├── .github/
│   ├── preview-light.png
│   └── preview-dark.png
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
├── LICENSE
└── README.md
```

| Diretório/arquivo | Responsabilidade |
|---|---|
| `api/` | Funções serverless e integração com serviços externos |
| `images/` | Recursos visuais e elementos gráficos |
| `js/` | Lógica da aplicação e integração com a API |
| `styles/` | Estilos, temas e responsividade |
| `.env.example` | Modelo das variáveis de ambiente |
| `vercel.json` | Configurações opcionais de hospedagem e segurança |

---

## 🚀 Instalação e execução

### Pré-requisitos

| Ferramenta | Versão |
|---|---|
| Node.js | 20 ou superior |
| npm | 10 ou superior |
| Vercel CLI | Última versão |
| WeatherAPI | Conta e API Key |

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/clima-tempo.git

cd clima-tempo
```

### 2. Instalar a Vercel CLI

```bash
npm install -g vercel
```

### 3. Configurar as variáveis de ambiente

```bash
cp .env.example .env
```

Configure o arquivo `.env`:

```env
WEATHER_API_KEY=sua_chave_aqui
```

### 4. Executar localmente

```bash
vercel dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

> **Importante:** não abra o `index.html` diretamente pelo navegador. A rota `/api/weather` depende do runtime serverless da Vercel. Utilize `vercel dev` para executar a aplicação corretamente.

### Obtendo uma API Key

1. Crie uma conta em [WeatherAPI](https://www.weatherapi.com/signup.aspx).
2. Acesse o [painel da WeatherAPI](https://www.weatherapi.com/my/).
3. Gere ou copie sua chave de acesso.
4. Configure a variável `WEATHER_API_KEY` no arquivo `.env`.

---

## 🔌 API

A aplicação disponibiliza um endpoint serverless responsável por consultar e normalizar os dados meteorológicos.

### Consultar condições climáticas

```http
GET /api/weather?city={cidade}
```

**Parâmetros**

| Parâmetro | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `city` | string | Sim | Nome da cidade, coordenadas ou CEP. Máximo de 120 caracteres |

### Exemplo de requisição

```bash
curl "http://localhost:3000/api/weather?city=Curitiba"
```

### Resposta de sucesso

**HTTP 200 OK**

```json
{
  "city": "São Paulo",
  "region": "Sao Paulo",
  "country": "Brazil",
  "temp": 24,
  "feelsLike": 25,
  "condition": "Parcialmente nublado",
  "icon": "https://cdn.weatherapi.com/weather/64x64/day/116.png",
  "humidity": 68,
  "wind": 11,
  "updatedAt": 1733081400
}
```

### Cache HTTP

As respostas utilizam cabeçalhos de cache para reduzir requisições desnecessárias ao provedor externo.

```http
Cache-Control: public, s-maxage=300, stale-while-revalidate=600
```

### Tratamento de erros

Todas as respostas de erro seguem um contrato padronizado:

```json
{
  "error": {
    "code": 400,
    "message": "Descrição do erro"
  }
}
```

| HTTP | Código | Descrição |
|---|---|---|
| 400 | 1003 | Cidade não informada |
| 400 | 1006 | Cidade não encontrada |
| 405 | 405 | Método HTTP não permitido |
| 500 | 500 | WEATHER_API_KEY não configurada |
| 502 | 502 | Serviço meteorológico indisponível |
| 504 | 504 | Timeout na comunicação com a WeatherAPI |

---

## 📦 Deploy

A aplicação foi projetada para hospedagem na plataforma Vercel.

### Opção 1: Deploy pela CLI

```bash
vercel deploy --prod
```

### Opção 2: Deploy pelo GitHub

1. Acesse a [Vercel](https://vercel.com/).
2. Importe o repositório do GitHub.
3. Configure as variáveis de ambiente.
4. Execute o deploy.

### Configuração das variáveis

No painel da Vercel:

`Project → Settings → Environment Variables`

Adicione:

| Variável | Valor | Ambientes |
|---|---|---|
| `WEATHER_API_KEY` | Sua chave da WeatherAPI | Production, Preview e Development |

Após modificar variáveis de ambiente, realize um novo deploy para aplicar as alterações.

### Headers de segurança opcionais

Exemplo de configuração no `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

---

## 🔐 Segurança

A segurança das credenciais e a separação de responsabilidades foram pontos centrais na reestruturação da aplicação.

### Proteção da API Key

Na versão anterior, a chave de acesso da WeatherAPI estava diretamente presente no JavaScript executado pelo navegador.

Na v2, essa abordagem foi substituída por uma função serverless, garantindo que a credencial permaneça no ambiente do servidor.

**Práticas implementadas:**

- ✅ API Key armazenada exclusivamente em variáveis de ambiente.
- ✅ Comunicação HTTPS com o provedor externo.
- ✅ Validação e sanitização do parâmetro `city`.
- ✅ Timeout de 8 segundos nas requisições externas.
- ✅ Cache HTTP/CDN para reduzir chamadas desnecessárias.
- ✅ Headers adicionais de segurança.
- ✅ Manipulação segura de conteúdo utilizando `textContent`.
- ✅ Separação entre frontend e integração com serviços externos.

### Atenção: versão anterior

Se você utilizou uma versão antiga do projeto que continha uma chave diretamente no JavaScript, considere essa credencial comprometida.

1. Acesse o [painel da WeatherAPI](https://www.weatherapi.com/my/).
2. Revogue ou regenere a chave antiga.
3. Gere uma nova credencial.
4. Configure a nova chave exclusivamente como variável de ambiente.

**Nunca publique credenciais, tokens ou chaves de API em repositórios públicos.**

---

## 🧪 Tratamento de falhas

A aplicação contempla diferentes cenários de falha para proporcionar uma experiência mais previsível ao usuário.

| Cenário | Tratamento |
|---|---|
| Cidade não encontrada | Retorno de erro com mensagem apropriada |
| Localização negada | Orientação para habilitar a permissão |
| Geolocalização indisponível | Tratamento de indisponibilidade |
| Timeout da API | Interrupção da requisição após 8 segundos |
| Falha do provedor | Resposta padronizada de indisponibilidade |
| API Key ausente | Erro de configuração no servidor |
| Requisições concorrentes | Controle com AbortController |

---

## 🗺️ Roadmap

Evoluções planejadas para as próximas versões:

- [x] v2 — Reestruturação da aplicação.
- [x] Integração serverless com Vercel Functions.
- [x] Proteção das credenciais no backend.
- [x] Interface responsiva e temas automáticos.
- [ ] Previsão meteorológica para os próximos cinco dias.
- [ ] Histórico das últimas cinco cidades consultadas.
- [ ] PWA com suporte offline e instalação.
- [ ] Testes automatizados com Vitest.
- [ ] Testes end-to-end com Playwright.
- [ ] Internacionalização (pt-BR / en).
- [ ] Migração gradual para TypeScript.
- [ ] Avaliação da migração para Open-Meteo.

---

## ❓ FAQ e troubleshooting

<details>
<summary><strong>Servidor da API indisponível ao executar localmente</strong></summary>

A aplicação provavelmente foi aberta diretamente pelo navegador.

Execute:

```bash
vercel dev
```

A rota `/api/weather` depende do ambiente serverless.

</details>

<details>
<summary><strong>WEATHER_API_KEY não configurada</strong></summary>

Verifique se a variável está presente no arquivo `.env` ou nas configurações do projeto na Vercel.

Para consultar as variáveis:

```bash
vercel env ls
```

Para sincronizar as variáveis do projeto:

```bash
vercel env pull .env
```

</details>

<details>
<summary><strong>Limite de consultas atingido</strong></summary>

Verifique o consumo da API no [painel da WeatherAPI](https://www.weatherapi.com/my/).

Caso necessário, avalie a utilização de outro provedor meteorológico.

</details>

<details>
<summary><strong>Geolocalização não funciona</strong></summary>

A Geolocation API exige um contexto seguro, como HTTPS ou localhost.

Acesse a aplicação por HTTPS em produção e verifique as permissões de localização do navegador.

</details>

<details>
<summary><strong>Ícones meteorológicos não aparecem</strong></summary>

Os ícones são carregados a partir do CDN da WeatherAPI.

Verifique a conexão e possíveis bloqueios de rede ou extensões do navegador.

</details>

---

## 🤝 Contribuindo

Contribuições são bem-vindas!

Para contribuir:

1. Faça um fork do repositório.
2. Crie uma branch para sua implementação.
3. Realize as alterações.
4. Envie um Pull Request.

```bash
git checkout -b feat/minha-feature

git add .

git commit -m "feat: adiciona nova funcionalidade"

git push origin feat/minha-feature
```

### Convenção de commits

O projeto utiliza o padrão Conventional Commits.

| Prefixo | Finalidade |
|---|---|
| `feat` | Nova funcionalidade |
| `fix` | Correção de problemas |
| `refactor` | Refatoração de código |
| `style` | Alterações de formatação |
| `docs` | Atualização da documentação |
| `chore` | Manutenção e dependências |
| `perf` | Melhorias de performance |
| `test` | Inclusão ou alteração de testes |

---

## 📄 Licença

Este projeto está distribuído sob a licença **MIT**.

Consulte o arquivo [LICENSE](./LICENSE) para obter mais informações.

---

## 🙏 Créditos

- **Dados meteorológicos:** [WeatherAPI](https://www.weatherapi.com/)
- **Hospedagem e infraestrutura:** [Vercel](https://vercel.com/)
- **Tipografia:** [Google Fonts](https://fonts.google.com/)
- **Ilustrações:** Storyset (conforme os recursos utilizados no projeto).

---

<div align="center">

### Desenvolvido com ☕ e 🩵

**Clima Tempo**

Se este projeto foi útil ou interessante para você, considere deixar uma ⭐ no repositório!

</div>