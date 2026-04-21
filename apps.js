import { Cliente } from './classes.js';
import { API_URL, formatarNome, calcularTotal } from './utils.js';

const form = document.getElementById('cliente-form');
const listaUl = document.getElementById('lista-clientes');
const displayTotal = document.getElementById('total-clientes');

// --- READ (Busca e renderiza com Map) ---
async function carregarDados() {
    try {
        const response = await fetch(API_URL);
        const dados = await response.json();
        
        // Transformando dados brutos em instâncias da classe Cliente usando Map
        const clientesObj = dados.map(d => new Cliente(d._id, d.nome, d.email));
        
        renderizar(clientesObj);
        displayTotal.innerText = calcularTotal(clientesObj);
    } catch (err) {
        console.error("Erro ao carregar:", err);
    }
}

function renderizar(lista) {
    listaUl.innerHTML = lista.map(cliente => `
        <li>
            <div>
                <strong>${formatarNome(cliente.nome)}</strong><br>
                <span>${cliente.email}</span>
            </div>
            <button class="btn-delete" data-id="${cliente.id}">Excluir</button>
        </li>
    `).join('');

    // Adicionando eventos aos botões criados dinamicamente
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = () => deletarCliente(btn.getAttribute('data-id'));
    });
}

// --- CREATE ---
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email })
    });

    form.reset();
    carregarDados();
});

// --- DELETE ---
async function deletarCliente(id) {
    if (confirm("Deseja excluir?")) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        carregarDados();
    }
}

// Inicialização
carregarDados();