const formTarefa = document.getElementById("formTarefa");

const listaAberto = document.getElementById("listaAberto");
const listaAndamento = document.getElementById("listaAndamento");
const listaFinalizada = document.getElementById("listaFinalizada");

const contadorBaixa = document.getElementById("contadorBaixa");
const contadorMedia = document.getElementById("contadorMedia");
const contadorAlta = document.getElementById("contadorAlta");

let tarefas = [];


formTarefa.addEventListener("submit", function(event) {

    event.preventDefault();

    // Pegando os valores dos campos
    const tarefa = document.getElementById("tarefa").value;
    const responsavel = document.getElementById("responsavel").value;
    const descricao = document.getElementById("descricao").value;
    const prioridade = document.getElementById("prioridade").value;
    const data = document.getElementById("data").value;


    // Criando a nova tarefa
    const novaTarefa = {
        id: Date.now(),
        tarefa: tarefa,
        responsavel: responsavel,
        descricao: descricao,
        prioridade: prioridade,
        data: data,
        status: "aberto"
    };


    // Adicionando no array
    tarefas.push(novaTarefa);

    console.log("Tarefa adicionada:");
    console.log(novaTarefa);

    // Atualizando a tela
    mostrarTarefas();
    atualizarContadores();

    // Limpando o formulário
    formTarefa.reset();
});



function mostrarTarefas() {

    // Limpa as colunas antes de mostrar novamente
    listaAberto.innerHTML = "";
    listaAndamento.innerHTML = "";
    listaFinalizada.innerHTML = "";


    tarefas.forEach(function(tarefa) {

        const card = document.createElement("div");

        // Classe do card + prioridade
        card.classList.add("card");
        card.classList.add(tarefa.prioridade);


        // Formatar data
        const dataFormatada = formatarData(tarefa.data);


        // Conteúdo do card
        card.innerHTML = `
            <h3>${tarefa.tarefa}</h3>

            <h2>Responsável: ${tarefa.responsavel}</h2>

            <h2>Data: ${dataFormatada}</h2>

            <h2>Prioridade: ${tarefa.prioridade}</h2>

            <p>${tarefa.descricao}</p>
        `;


        // Criar área dos botões
        const acoes = document.createElement("div");
        acoes.classList.add("acoes");


        // Se estiver ABERTA
        if (tarefa.status === "aberto") {

            const botaoAndamento = document.createElement("a");

            botaoAndamento.textContent = "Deixar em andamento";

            botaoAndamento.addEventListener("click", function() {
                mudarStatus(tarefa.id, "andamento");
            });


            const botaoFinalizar = document.createElement("a");

            botaoFinalizar.textContent = "Finalizar";

            botaoFinalizar.addEventListener("click", function() {
                mudarStatus(tarefa.id, "finalizada");
            });


            acoes.appendChild(botaoAndamento);
            acoes.appendChild(botaoFinalizar);

            card.appendChild(acoes);

            listaAberto.appendChild(card);
        }


        // Se estiver EM ANDAMENTO
        else if (tarefa.status === "andamento") {

            const botaoReabrir = document.createElement("a");

            botaoReabrir.textContent = "Reabrir";

            botaoReabrir.addEventListener("click", function() {
                mudarStatus(tarefa.id, "aberto");
            });


            const botaoFinalizar = document.createElement("a");

            botaoFinalizar.textContent = "Finalizar";

            botaoFinalizar.addEventListener("click", function() {
                mudarStatus(tarefa.id, "finalizada");
            });


            acoes.appendChild(botaoReabrir);
            acoes.appendChild(botaoFinalizar);

            card.appendChild(acoes);

            listaAndamento.appendChild(card);
        }


        // Se estiver FINALIZADA
        else if (tarefa.status === "finalizada") {

            const botaoReabrir = document.createElement("a");

            botaoReabrir.textContent = "Reabrir";

            botaoReabrir.addEventListener("click", function() {
                mudarStatus(tarefa.id, "aberto");
            });


            acoes.appendChild(botaoReabrir);

            card.appendChild(acoes);

            listaFinalizada.appendChild(card);
        }

    });

}



function mudarStatus(id, novoStatus) {

    tarefas.forEach(function(tarefa) {

        if (tarefa.id === id) {
            tarefa.status = novoStatus;
        }

    });


    mostrarTarefas();
}



function atualizarContadores() {

    let baixa = 0;
    let media = 0;
    let alta = 0;


    tarefas.forEach(function(tarefa) {

        if (tarefa.prioridade === "baixa") {
            baixa++;
        }

        else if (tarefa.prioridade === "media") {
            media++;
        }

        else if (tarefa.prioridade === "alta") {
            alta++;
        }

    });


    contadorBaixa.textContent = baixa;
    contadorMedia.textContent = media;
    contadorAlta.textContent = alta;
}



function formatarData(data) {

    if (!data) {
        return "";
    }

    const partes = data.split("-");

    return partes[2] + "/" + partes[1] + "/" + partes[0];
}