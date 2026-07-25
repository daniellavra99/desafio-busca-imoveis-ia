# Projeto Desafio - Busca por imóveis com o auxílio da IA

## Alunos
- Daniel Lavra
- Edinaldo Gaspar

## Como executar

### 1) Instalar dependências do backend
Abra um terminal em `backend` e execute:

```bash
npm install
```

### 2) Configurar variáveis de ambiente
Copie o arquivo `.env.example` para `.env` e adicione sua chave de API do Gemini:

```bash
cd backend
copy .env.example .env
```

Edite `.env` e defina:

```env
GEMINI_API_KEY=seu_token_aqui
PORT=3000
```

### 3) Iniciar o servidor backend
No diretório `backend`, execute:

```bash
node server.js
```

O servidor ficará disponível em `http://localhost:3000`.

### 4) Abrir local para utilizar a IA

curl -X POST http://localhost:3000/chat -H "Content-Type: application/json" -d "{\"pergunta\":\"Tem alguma opção boa para idoso?\"}"

### 4) Abrir o frontend
Abra `frontend/index.html` em seu navegador.

> Se você quiser usar um servidor local para o frontend, pode usar uma extensão como Live Server ou um servidor HTTP simples.

## Observações
- `backend/imoveis.json` contém os imóveis usados pela API.
- A API expõe o endpoint `POST /chat` para enviar perguntas ao assistente virtual.
- O endpoint de teste é `GET /health`.
