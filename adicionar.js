document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const createButton = document.querySelector('button[type="submit"]');

    if (!form || !createButton) {
        console.error('Formulário ou botão "Criar peça" não encontrado.');
        return;
    }
    
    createButton.addEventListener('click', (e) => {
        e.preventDefault(); 

        const newProduct = {
            name: document.getElementById('nome').value,
            price: parseFloat(document.getElementById('preco').value),
            image: document.getElementById('imagem').value,
            category: document.getElementById('categoria').value,
            description: document.getElementById('descricao').value,
            rating: parseFloat(document.getElementById('avaliacao').value),
            inStock: true 
        };

        fetch('http://localhost:3000/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        })
        .then(response => {
            if (response.ok) {
                alert('Produto adicionado com sucesso!');
                form.reset(); 
            } else {
                alert('Erro ao adicionar o produto.');
            }
        })
        .catch(error => console.error('Erro ao adicionar produto:', error));
    });
});