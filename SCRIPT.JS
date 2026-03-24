const logElement = document.getElementById('log');
const API_URL = 'https://jsonplaceholder.typicode.com';

async function buscarTarefa() {
    try {
        const response = await fetch(`${API_URL}/1`);
        
        if (response.ok) {
            const tarefa = await response.json();
            console.log("Título da Tarefa:", tarefa.title);
            logElement.innerText = `Tarefa: ${tarefa.title}`;
        } else {
            logElement.innerText = "Erro ao buscar tarefa.";
        }
    } catch (error) {
        console.error("Erro na requisição GET:", error);
    }
}

async function cadastrarTarefa() {
    const novaTarefa = {
        title: "Estudar APIs no SENAI",
        completed: false,
        userId: 1
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(novaTarefa),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (response.status === 201) {
            const dados = await response.json();
            console.log("Sucesso POST:", dados);
            logElement.innerText = "Tarefa Criada (Status 201)!";
        }
    } catch (error) {
        console.error("Erro na requisição POST:", error);
    }
}

async function atualizarTarefa() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: 'PUT',
            body: JSON.stringify({
                id: 1,
                title: 'Tarefa Atualizada',
                completed: true,
                userId: 1,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (response.status === 200) {
            const dados = await response.json();
            console.log("Sucesso PUT:", dados);
            logElement.innerText = "Tarefa Atualizada (Status 200)!";
        }
    } catch (error) {
        console.error("Erro na requisição PUT:", error);
    }
}