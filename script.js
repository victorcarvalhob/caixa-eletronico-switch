let saldo = 1000;

function operacao(opcao) {
    let tela = document.getElementById("tela");

    switch (opcao) {
        case 1:
            tela.innerHTML = `<p>Seu saldo atual é: <strong>R$ ${saldo}</strong></p>`;
            break;

        case 2:
            let deposito = Number(prompt("Digite o valor para depositar:"));
            if (deposito > 0) {
                saldo += deposito;
                tela.innerHTML = `<p>Depósito de R$ ${deposito} realizado!</p>`;
            } else {
                tela.innerHTML = `<p>Valor inválido para depósito!</p>`;
            }
            break;

        case 3:
            let saque = Number(prompt("Digite o valor para sacar:"));
            if (saque > 0 && saque <= saldo) {
                saldo -= saque;
                tela.innerHTML = `<p>Saque de R$ ${saque} realizado!</p>`;
            } else {
                tela.innerHTML = `<p>Saldo insuficiente ou valor inválido!</p>`;
            }
            break;

        case 4:
            tela.innerHTML = `<p>Obrigado por usar nosso banco!</p>`;
            break;

        default:
            tela.innerHTML = `<p>Opção inválida, tente novamente.</p>`;
    }
}