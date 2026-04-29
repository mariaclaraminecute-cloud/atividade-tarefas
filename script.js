let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function addTask() {
  const nome = document.getElementById("nome").value;
  const horas = Number(document.getElementById("horas").value);
  const urgencia = Number(document.getElementById("urgencia").value);

  if (!nome || !horas) {
    alert("Preencha os campos!");
    return;
  }

  tarefas.push({ nome, horas, urgencia });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));

  render();

  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";
}

function render() {
  const lista = document.getElementById("lista");
  if (!lista) return;

  lista.innerHTML = "";

  tarefas.forEach((t, i) => {
    lista.innerHTML += `
      <li>
        ${t.nome} - ${t.horas}h
        <button onclick="remover(${i})">🗑️</button>
      </li>
    `;
  });
}

function remover(i) {
  tarefas.splice(i, 1);
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  render();
}

function irParaOrcamento() {
  const valorHora = document.getElementById("valorHora").value;
  const imposto = document.getElementById("imposto").value;

  localStorage.setItem("valorHora", valorHora);
  localStorage.setItem("imposto", imposto);

  window.location.href = "orcamento.html";
}

function carregarOrcamento() {
  const valorHora = Number(localStorage.getItem("valorHora"));
  const imposto = Number(localStorage.getItem("imposto"));

  const tabela = document.getElementById("tabela");

  let total = 0;
  let totalHoras = 0;

  tarefas.forEach(t => {
    let custo = t.horas * valorHora;
    custo *= (1 + t.urgencia / 100);

    tabela.innerHTML += `
      <tr>
        <td>${t.nome}</td>
        <td>R$ ${valorHora}</td>
        <td>${t.horas}h</td>
        <td>R$ ${custo.toFixed(2)}</td>
      </tr>
    `;

    total += custo;
    totalHoras += t.horas;
  });

  total *= (1 + imposto / 100);

  document.getElementById("totalTarefas").innerText = tarefas.length;
  document.getElementById("totalHoras").innerText = totalHoras + "h";
  document.getElementById("totalCusto").innerText = "R$ " + total.toFixed(2);
}

function voltar() {
  window.location.href = "index.html";
}

render();