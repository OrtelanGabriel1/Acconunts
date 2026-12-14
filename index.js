const chalk = require("chalk");
const inquirer = require("inquirer");

const fs = require("fs");

function operacao() {
  inquirer
    .prompt([
      {
        type: "list",
        name: "action",
        message: "O que você deseja fazer?",
        choices: [
          "Criar conta",
          "Consultar saldo",
          "Depositar",
          "Sacar",
          "Sair",
        ],
      },
    ])
    .then((answer) => {
      const action = answer["action"];
      if (action==="Criar conta"){
        criarConta()
      }
    })
    .catch((err) => console.log(err));
}

operacao();

function criarConta() {
  console.log(chalk.bgGreen.black("Parabéns por escolher nosso banco!"));
  console.log(chalk.green("Defina as opções da sua conta a seguir"));
  construirConta();
}

function construirConta() {
  inquirer
    .prompt([
      {
        name: "nomeConta",
        message: "Digite um nome para sua conta:",
      },
    ])
    .then((answer) => {
      const nomeConta = answer["nomeConta"];

      if (!fs.existsSync("accounts")) {
        fs.mkdirSync("accounts");
      }

      if (fs.existsSync(`accounts/${nomeConta}.json`)) {
        console.log(
          chalk.bgRed.black(
            "Já existe uma conta com esse nome, escolha outro nome",
          ),
        );
        construirConta();
      } else{

        fs.writeFileSync(
          `accounts/${nomeConta}.json`,
          '{"balance":0}',
          function (err) {
            console.log(err);
          },
        );

        console.log(chalk.green('Parabéns, sua conta foi criada com sucesso!!!!'))
        operacao ()
      
    }})
    .catch((err) => console.log(err));
}
