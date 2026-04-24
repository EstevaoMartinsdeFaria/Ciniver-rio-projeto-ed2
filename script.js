const API_KEY = '03dee71146c05f819dff81f925a42ce2' // A chave APi foi mantida em codigo por ser um trabalho academico e por sua obtenção ser demorada
const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w500'; // URL base para as imagens

// 2. Seleção de Elementos do HTML
const btnBuscar = document.getElementById('btn-buscar');
const inputData = document.getElementById('data-input');
const containerResultados = document.getElementById('container-resultados');

// 3. Função Principal de Busca
async function buscarFilmesPorAniversario() {
    const dataUsuario = inputData.value;
    
    if (!dataUsuario) {
        alert("Por favor, selecione uma data de nascimento!");
        return;
    }

    // mês e o dia (formato MM-DD)
    const ano = dataUsuario.substring(0, 4); 

    // URL para buscar filmes lançados naquela data
    const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=pt-BR&sort_by=popularity.desc&primary_release_year=${ano}`;
    try {
        containerResultados.innerHTML = "<p>Buscando...</p>"
        const response = await fetch(url);
        const data = await response.json();
        
        exibirResultados(data.results, ano);
    } catch (erro) {
        console.error("Erro ao buscar dados:", erro);
        containerResultados.innerHTML = "<p>Ops! Ocorreu um erro ao buscar os filmes.</p>";
    }
}

// 4. Função para "Desenhar" os cards na tela
function exibirResultados(filmes, ano) {
    containerResultados.innerHTML = ""; // Limpa a busca anterior

    if (filmes.length === 0) {
        containerResultados.innerHTML = `<p>Não encontramos nenhum grande lançamento em ${ano}, mas você ainda é uma estrela! ✨</p>`;
        return;
    }

    filmes.forEach(filme => {
        const cartao = document.createElement('article');
        cartao.classList.add('movie-card'); 
        cartao.innerHTML = `
            <img src="${IMG_URL + filme.poster_path}" alt="${filme.title}">
            <div class="info">
                <h3>${filme.title}</h3>
                <p>Lançado em: ${ano}</p>
                <span>⭐ ${filme.vote_average.toFixed(1)}</span>
            </div>
        `;
        
        containerResultados.appendChild(cartao);
    });
}

// 5. Ouvinte de Evento
btnBuscar.addEventListener('click', buscarFilmesPorAniversario);