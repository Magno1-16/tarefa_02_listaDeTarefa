let tarefas = [];

// Adiciona nova tarefa
function adicionar() {
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (titulo === "" || descricao === "") {
        alert("Preencha todos os campos.");
        return;
    }

    const tarefa = { titulo, descricao, prioridade, status: "pendente" };

    tarefas.push(tarefa);
    salvar(tarefas);
    limparCampos();
    mostrar();
}

// Mostra lista de tarefas e o filtro como opcional
function mostrar(filtro = "todas") {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        if (filtro === "todas" || tarefa.status === filtro) {
            const item = document.createElement("li");
            item.className = tarefa.status === "concluida" ? "concluida" : "";
            item.innerHTML = `
                <div>
                    <strong>${tarefa.titulo}</strong> - ${tarefa.descricao}
                    [${tarefa.prioridade}]
                </div>
                <div>
                    <button onclick="concluir(${index})">✓</button>
                    <button onclick="excluir(${index})">✗</button>
                </div>`;
            lista.appendChild(item);
        }
    });
}

// Marca tarefa como concluída
function concluir(i) {
    tarefas[i].status = "concluida";
    salvar(tarefas);
    mostrar();
}

// Exclui tarefa
function excluir(i) {
    tarefas.splice(i, 1);
    salvar(tarefas);
    mostrar();
}

// Limpa os campos de input
function limparCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("prioridade").value = "Alta";
}

// Limpa toda a lista
function limparLista() {
    if (confirm("Tem certeza que deseja apagar todas as tarefas?")) {
        tarefas = [];
        salvar(tarefas);
        mostrar();
    }
}

// Aplica filtro
function filtrar(status) {
    mostrar(status);
}

// Salva no as infromações dentro do localStorage
function salvar(tarefas) {
    localStorage.setItem('Tarefas', JSON.stringify(tarefas));
}

// Carrega as informações do localStorage
function carregar() {
    const tarefaJson = localStorage.getItem('Tarefas');
    return tarefaJson ? JSON.parse(tarefaJson) : [];
}

// Ao abrir a página, carrega tarefas salvas e mostra oque foi adicionado antes do site ser fechado
window.onload = function () {
    tarefas = carregar();
    mostrar();
};
