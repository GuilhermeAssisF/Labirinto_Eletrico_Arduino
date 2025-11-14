const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const { WebSocketServer } = require('ws');

// --- Configuração do WebSocket (Ponte para o Navegador) ---
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', ws => {
  console.log('Cliente (Navegador) conectado ao WebSocket!');
});

console.log('Servidor WebSocket rodando na porta 8080.');

// --- Configuração da Porta Serial (Ponte para o Arduino) ---

// ❗️❗️ MUDE "SUA_PORTA_COM_AQUI" para a porta do seu Arduino ❗️❗️
// Ex: "COM3" (Windows) ou "/dev/ttyUSB0" (Linux)
const portPath = 'COM3'; 
const baudRate = 9600;

try {
  const port = new SerialPort({ path: portPath, baudRate: baudRate });
  const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

  console.log(`Tentando conectar ao Arduino na porta ${portPath}...`);

  port.on('open', () => {
    console.log('Conexão Serial com Arduino estabelecida.');
  });

  // --- A MÁGICA ACONTECE AQUI ---
  // Quando o Arduino envia dados (parser.on('data'))...
  parser.on('data', data => {
    console.log(`Dados do Arduino: ${data}`);

    // ...nós retransmitimos esses dados para TODOS os clientes (navegadores) conectados.
    wss.clients.forEach(client => {
      if (client.readyState === client.OPEN) {
        client.send(data); // Envia "PERDEU", "GANHOU" ou "INICIOU"
      }
    });
  });

  port.on('error', err => {
    console.error('Erro na porta serial: ', err.message);
    console.log('Verifique se a porta COM está correta e se não está sendo usada por outro programa (como o Monitor Serial da IDE).');
  });

} catch (err) {
  console.error(`Falha ao tentar abrir a porta ${portPath}. Verifique o nome da porta.`);
}