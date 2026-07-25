require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { GoogleGenAI } = require('@google/genai');

// Inicializa o aplicativo Express e os middlewares
const app = express();
app.use(cors());
app.use(express.json());

// Inicializa o cliente do Gemini utilizando a chave de API segura do .env
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

//Rota básica para testar se o servidor está respondendo 
app.get('/health', (req, res) => {
    res.json({ status: 'OK', mensagem: 'Servidor da Imobiliária rodando com sucesso!' });
});

//Rota para receber a pergunta e retornar a resposta da IA 
app.post('/chat', async (req, res) => {
    try {
        // Recebe a pergunta do usuário através do corpo da requisição
        const { pergunta } = req.body;
        
        if (!pergunta) {
            return res.status(400).json({ erro: 'A pergunta é obrigatória.' });
        }

        // Lê o arquivo JSON simulando o banco de dados de imóveis
        const dadosImoveis = fs.readFileSync('./imoveis.json', 'utf-8');

        // Constrói as instruções (prompt de sistema) para guiar o comportamento da IA
        const contexto = `
        Você é um assistente virtual de uma imobiliária. 
        Sua função é responder perguntas dos clientes baseando-se ESTRITAMENTE nos imóveis disponíveis no catálogo abaixo:
        
        ${dadosImoveis}
        
        Regras:
        - Seja educado, prestativo e tenha um tom vendedor.
        - Se o cliente perguntar algo que não está no catálogo, informe gentilmente que não temos essa opção no momento.
        - Se o cliente demonstrar interesse, forneça o número de WhatsApp do imóvel para contato.
        - Se o cliente informar sobre ele, procurar imóveis com características específicas, como idosos prefere imóveis térreos, com acessibilidade, etc., responda de acordo com o catálogo.
        `;

        // Envia a instrução e a pergunta para o modelo do Gemini
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${contexto}\n\nPergunta do cliente: ${pergunta}`
        });

        const respostaIA = response.text;

        // --- INÍCIO DO CÓDIGO DO LOG ---
        const dataHora = new Date().toLocaleString('pt-BR');
        const conteudoLog = `[${dataHora}]\nPergunta: ${pergunta}\nResposta: ${respostaIA}\n----------------------------------------\n`;

        // Salva o log no arquivo "log_conversas.txt"
        fs.appendFile('log_conversas.txt', conteudoLog, (err) => {
            if (err) {
                console.error('Erro ao salvar o log no arquivo txt:', err);
            } else {
                console.log('Log da conversa salvo com sucesso!');
            }
        });
        

        // Retorna a resposta gerada para o cliente
        res.json({ resposta: respostaIA});

    } catch (error) {
        console.error('Erro na comunicação com a IA:', error);
        res.status(500).json({ erro: 'Ocorreu um erro interno ao processar a solicitação.' });
    }
});

// Define a porta do servidor e inicia a aplicação
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado na porta ${PORT}. Aguardando requisições...`);
});