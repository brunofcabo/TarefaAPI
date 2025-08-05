document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.querySelector('.products-container');
    const prevButton = document.getElementById('prev-page');
    const nextButton = document.getElementById('next-page');
    const pageNumbersContainer = document.querySelector('.pagination-container .page-numbers');

    let currentPage = 1;
    const limit = 6; 

    window.excluirProduto = (id) => {
        if (confirm('Tem certeza que deseja excluir este produto?')) {
            fetch(`http://localhost:3000/products/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    alert('Produto excluído com sucesso!');
                    fetchProducts(currentPage);
                } else {
                    alert('Erro ao excluir o produto.');
                }
            })
            .catch(error => console.error('Erro ao excluir o produto:', error));
        }
    };

    const fetchProducts = async (page) => {
        try {
            const response = await fetch(`http://localhost:3000/products?_page=${page}&_limit=${limit}`);
            const products = await response.json();
            const totalCount = response.headers.get('X-Total-Count');
            const totalPages = Math.ceil(totalCount / limit);

            renderProducts(products);
            renderPagination(page, totalPages); 
            updateButtonState(page, totalPages); 

        } catch (error) {
            console.error('Erro ao buscar os produtos:', error);
        }
    };

    const renderProducts = (products) => {
        productsContainer.innerHTML = ''; 
        
        if (products && products.length > 0) {
            products.forEach(produto => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.innerHTML = `
                    <div class="imagemComBotoesEpop" style="background-image: url('${produto.image}'); background-size: cover;">
                        <div class="botoesEpop">
                            <div class="pop">
                                <p>${produto.rating}</p>
                                <img src="./assets/logoEstrela.png" alt="">
                            </div>
                            <div class="botoes">
                                <button onclick="excluirProduto(${produto.id})"><img src="./assets/logoDeletar.png" alt="Excluir"></button>
                                <a href="./editar.html?id=${produto.id}"><img src="./assets/logoEditar.png" alt="Editar"></a>
                            </div>
                        </div>
                    </div>
                    <div class="descProd">
                        <div class="nameEdesc">
                            <h2>${produto.name.toUpperCase()}</h2>
                            <h3>${produto.category.toUpperCase()}</h3>
                        </div>
                        <div class="desc">
                            <p>${produto.description}</p>
                        </div>
                        <div class="preco">
                            <p>R$ ${produto.price.toFixed(2)}</p>
                        </div>
                    </div>
                `;
                productsContainer.appendChild(card);
            });
        } else {
            productsContainer.innerHTML = '<p>Nenhum produto encontrado.</p>';
        }
    };

    function renderPagination(page, totalPages) {
        pageNumbersContainer.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const pageSpan = document.createElement('span');
            pageSpan.classList.add('page-number');
            pageSpan.textContent = i;

            if (i === page) {
                pageSpan.classList.add('active');
            }

            pageSpan.addEventListener('click', () => {
                currentPage = i;
                fetchProducts(currentPage);
            });

            pageNumbersContainer.appendChild(pageSpan);
        }
    }

    function updateButtonState(page, totalPages) {
        prevButton.disabled = page === 1;
        nextButton.disabled = page === totalPages;
    }

    prevButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            fetchProducts(currentPage);
        }
    });

    nextButton.addEventListener('click', () => {
        currentPage++;
        fetchProducts(currentPage);
    });

    fetchProducts(currentPage);
});