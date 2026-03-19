
class Venda {
    constructor(id, vendedor, valor) {
        this.id = id;
        this.vendedor = vendedor;
        this.valor = parseFloat(valor);
        
        this.desconto = this.valor * 0.10;
        this.valorFinal = this.valor - this.desconto;

        const dataAtual = new Date();
        this.dataCadastro = dataAtual.toLocaleDateString('pt-BR') + ', ' + dataAtual.toLocaleTimeString('pt-BR');
    }
}

let vendas = [];
let contadorId = 1;

function cadastrarVenda() {

    const inputNome = document.getElementById('vendedor');
    const inputValor = document.getElementById('valorVenda');

    const nome = inputNome.value.trim();
    const valor = inputValor.value;

    if (!nome || !valor) {
        alert("Erro: Preencha todos os campos antes de cadastrar!");
        return;
    }
    if (isNaN(valor) || Number(valor) <= 0) {
        alert("Erro: Insira um valor numérico válido para a venda!");
        return;
    }

    const novaVenda = new Venda(contadorId++, nome, valor);

    vendas.push(novaVenda);

    inputNome.value = '';
    inputValor.value = '';
    inputNome.focus();

    atualizarTabela();
}

function atualizarTabela() {
    const tbody = document.getElementById('listaVendas');
    
    tbody.innerHTML = ''; 

    vendas.forEach(venda => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${venda.id}</td>
            <td>${venda.vendedor}</td>
            <td>R$ ${venda.valor.toFixed(2)}</td>
            <td>R$ ${venda.desconto.toFixed(2)}</td>
            <td>R$ ${venda.valorFinal.toFixed(2)}</td>
            <td>${venda.dataCadastro}</td>
            <td><button class="btn-remover" onclick="removerItem(${venda.id})">Remover</button></td>
        `;

        tbody.appendChild(tr);
    });
}

function removerItem(id) {
    vendas = vendas.filter(venda => venda.id !== id);
    atualizarTabela();
}

function removerUltimaVenda() {
    if (vendas.length === 0) {
        alert("Aviso: A lista já está vazia.");
        return;
    }
    const removida = vendas.pop();
    alert(`Última venda (ID: ${removida.id}) removida.`);
    atualizarTabela();
}

function limparTudo() {
    if (vendas.length === 0) {
        alert("Aviso: A lista já está vazia.");
        return;
    }
    
    if (confirm("Tem certeza que deseja apagar todas as vendas cadastradas?")) {
        vendas = [];
        contadorId = 1;
        atualizarTabela();
    }
}