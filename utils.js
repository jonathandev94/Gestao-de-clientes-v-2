// Função pura para formatar nomes (Programação Funcional)
export const formatarNome = (nome) => nome.trim().toUpperCase();

// Uso de Reduce para contar clientes (Programação Funcional)
export const calcularTotal = (lista) => {
    return lista.reduce((acc) => acc + 1, 0);
};

// Configurações de API
export const API_ID = "6840b5c2960a40b48dae2001b2edda55"; 
export const API_URL = `https://crudcrud.com/api/${API_ID}/clientes`;