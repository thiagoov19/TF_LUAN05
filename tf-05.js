const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

// Caminhos
const pastaStorage = path.join(__dirname, 'storage');
const arquivo = path.join(pastaStorage, 'aula05.txt');

// Conteúdo do arquivo
const conteudo = `Aula 05 - Manipulação de arquivos com Node.js.

Arquivo criado com sucesso durante a atividade final.`;

// Função principal usando async/await
async function executar() {
    try {
        console.log(chalk.blue(' Iniciando aplicação...'));

        // 1. Criar pasta storage se não existir
        if (!fs.existsSync(pastaStorage)) {
            fs.mkdirSync(pastaStorage);
            console.log(chalk.yellow(' Pasta storage criada.'));
        } else {
            console.log(chalk.gray(' Pasta storage já existe.'));
        }

        // 2. Criar o arquivo e escrever conteúdo
        await fs.promises.writeFile(arquivo, conteudo);
        console.log(chalk.green('Arquivo criado com sucesso!'));

        // 3. Ler o arquivo
        const dados = await fs.promises.readFile(arquivo, 'utf-8');

        console.log(chalk.cyan('\n Conteúdo do arquivo:'));
        console.log(chalk.white(dados));

        console.log(chalk.green('\n Processo finalizado com sucesso!'));

    } catch (erro) {
        console.log(chalk.red(' Erro durante a execução:'));
        console.error(erro);
    }
}

// Executar
executar();