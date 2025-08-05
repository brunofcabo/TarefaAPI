document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const button = document.querySelector('button[type="submit"]');
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        fetch(`http://localhost:3000/products/${productId}`)
            .then(response => response.json())
            .then(product => {
                document.getElementById('nome').value = product.name;
                document.getElementById('preco').value = product.price;
                document.getElementById('imagem').value = product.image;
                document.getElementById('categoria').value = product.category;
                document.getElementById('descricao').value = product.description;
                document.getElementById('avaliacao').value = product.rating;
            })
            .catch(error => console.error('Error fetching product:', error));
    }

    button.addEventListener('click', (e) => {
        e.preventDefault();

        const updatedProduct = {
            name: document.getElementById('nome').value,
            price: parseFloat(document.getElementById('preco').value),
            image: document.getElementById('imagem').value,
            category: document.getElementById('categoria').value,
            description: document.getElementById('descricao').value,
            rating: parseFloat(document.getElementById('avaliacao').value)
        };

        fetch(`http://localhost:3000/products/${productId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        })
        .then(response => {
            if (response.ok) {
                alert('Produto atualizado com sucesso!');
                window.location.href = 'index.html';
            } else {
                alert('Erro ao atualizar o produto.');
            }
        })
        .catch(error => console.error('Error updating product:', error));
    });
});