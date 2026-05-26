// servidor_seguro.js
const PORTA = process.env.PORT || 3000; // Lê o arquivo .env externo
const API = process.env.API_URL;         // Pega a chave em segredo



// config_servidor.js
const PORTA_SERVIDOR = 3000; 
const LINK_API_EXTERNA = "https://api.pagamento.roblox.com/v1/secure_key_XYZ123"; //PERIGO!
const MODO_DO_SISTEMA = "PRODUCAO";



// jogo_servidor.js

//DESAFIO: Substitua os valores fixos abaixo para lerem do arquivo .env
const NOME_DO_MAPA = "Cidade_Cyberpunk"; // Mudar para ler do .env
const MULTIPLICADOR_XP = 1;              // Mudar para ler do .env (Atenção: converter para Number se precisar!)
const MODO_DE_JOGO = "NORMAL";           // Mudar para ler do .env (NORMAL, EVENTO ou MANUTENCAO)

// =========================================================
// LÓGICA DO SERVIDOR (PROIBIDO ALTERAR AS LINHAS ABAIXO)
// =========================================================
console.log(`\n=== SERVIDOR ONLINE ===`);
console.log(`Mapa Atual: ${NOME_DO_MAPA}`);

if (MODO_DE_JOGO === "MANUTENCAO") {
    console.log("STATUS: Servidor fechado para reparos. Erro 503.");
} else if (MODO_DE_JOGO === "EVENTO") {
    console.log(`STATUS: EVENTO ATIVO! Seu XP total modificado será: ${MULTIPLICADOR_XP * 2}`);
} else {
    console.log(`STATUS: Jogando normalmente. XP padrão: ${MULTIPLICADOR_XP}`);
}

