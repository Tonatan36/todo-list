let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function salvar() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function renderizar() {
    const lista = document.getElementById('listaTarefas');
    lista.innerHTML = '';

    tarefas.forEach(function(tarefa, index) {
        const li = document.createElement('li');
        li.className = tarefa.concluida ? 'concluida' : '';

        const span = document.createElement('span');
        span.textContent = tarefa.texto;
        span.onclick = function() { toggleConcluida(index); };

        const btn = document.createElement('button');
        btn.className = 'btn-deletar';
        btn.textContent = '🗑️';
        btn.onclick = function() { deletar(index); };

        li.appendChild(span);
        li.appendChild(btn);
        lista.appendChild(li);
    });

    const pendentes = tarefas.filter(function(t) { return !t.concluida; }).length;
    document.getElementById('contagem').textContent = pendentes + ' tarefas pendentes';
}

function adicionar() {
    const input = document.getElementById('inputTarefa');
    const texto = input.value.trim();
    if (!texto) return;

    tarefas.push({ texto: texto, concluida: false });
    input.value = '';
    salvar();
    renderizar();
}

function toggleConcluida(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    salvar();
    renderizar();
}

function deletar(index) {
    tarefas.splice(index, 1);
    salvar();
    renderizar();
}

function limparConcluidas() {
    tarefas = tarefas.filter(function(t) { return !t.concluida; });
    salvar();
    renderizar();
}

document.getElementById('btnAdicionar').addEventListener('click', adicionar);
document.getElementById('btnLimpar').addEventListener('click', limparConcluidas);
document.getElementById('inputTarefa').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') adicionar();
});

renderizar();
