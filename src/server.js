require('dontev').config();

const app = require('./app');
const { conectar } = require('./config/database');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await conectar();
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
        process.exit(1);
    }
}

iniciarServidor();