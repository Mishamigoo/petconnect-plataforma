// Este array funciona como nosso "banco de dados" temporário.
// Aqui guardamos todas as informações dos pets que serão exibidos no site.
const pets = [
    {
        id: 1,
        nome: "Max",
        especie: "Cachorro",
        raca: "Vira-lata",
        idade: "2 anos",
        descricao: "Max é um cachorro brincalhão e cheio de energia. Adora correr no parque e se dá bem com crianças. Ele está castrado e com a vacinação em dia.",
        imagem: "images/max.png"
    },
    {
        id: 2,
        nome: "Mia",
        especie: "Gato",
        raca: "Siamês",
        idade: "1 ano",
        descricao: "Mia é uma gatinha calma e curiosa. Adora tirar sonecas ao sol e é muito carinhosa. Mia é ideal para apartamentos e está castrada.",
        imagem: "images/mia.png"
    },
    {
        id: 3,
        nome: "Bolinha",
        especie: "Cachorro",
        raca: "Poodle",
        idade: "4 anos",
        descricao: "Bolinha é um poodle super dócil e adora colo. Foi resgatado de uma situação de abandono e busca um lar tranquilo. É sociável com outros pets.",
        imagem: "images/bolinha.png"
    },
    {
        id: 4,
        nome: "Tigrão",
        especie: "Gato",
        raca: "Mestiço",
        idade: "6 meses",
        descricao: "Tigrão é um filhote muito esperto e brincalhão. Ele adora caçar bolinhas e precisa de um lar que possa lhe dar muita atenção e espaço para brincar.",
        imagem: "images/tigrao.png"
    },
    {
        id: 5,
        nome: "Jade",
        especie: "Cachorro",
        raca: "Pastor Alemão",
        idade: "3 anos",
        descricao: "Jade é uma cadela protetora e leal. Ela precisa de um dono experiente e um espaço grande para se exercitar. É muito obediente e inteligente.",
        imagem: "images/jade.png"
    }
];

// Esta função é responsável por criar e exibir os cards de cada pet na página de adoção.
function carregarPets() {
    // A gente só executa se estiver na página correta (para evitar erros).
    const petCardsContainer = document.querySelector('.pet-cards-container');
    if (petCardsContainer) {
        // Para cada pet no nosso array, criamos um novo card.
        pets.forEach(pet => {
            const petCard = document.createElement('div');
            petCard.classList.add('pet-card');

            // Aqui usamos um "template string" para montar o HTML do cartão de forma fácil e rápida.
            petCard.innerHTML = `
                <img src="${pet.imagem}" alt="Foto de ${pet.nome}">
                <div class="card-content">
                    <h3>${pet.nome}</h3>
                    <p>Espécie: ${pet.especie}</p>
                    <p>Idade: ${pet.idade}</p>
                    <a href="detalhes.html?id=${pet.id}" class="btn-detalhes">Ver Detalhes</a>
                </div>
            `;
            // Adicionamos o cartão pronto ao contêiner na página.
            petCardsContainer.appendChild(petCard);
        });
    }
}

// Esta função pega o ID do pet na URL e carrega as informações na página de detalhes.
function carregarDetalhesDoPet() {
    // Novamente, só executamos na página certa.
    const detalhesDoPetContainer = document.getElementById('detalhes-do-pet');
    if (detalhesDoPetContainer) {
        // Pega o ID que está na URL, por exemplo: ?id=1.
        const urlParams = new URLSearchParams(window.location.search);
        const petId = parseInt(urlParams.get('id'));

        // Procura no array de pets o pet que tem o ID igual ao da URL.
        const pet = pets.find(p => p.id === petId);

        if (pet) {
            // Se o pet foi encontrado, montamos o HTML com todas as informações dele.
            detalhesDoPetContainer.innerHTML = `
                <img src="${pet.imagem}" alt="Foto de ${pet.nome}">
                <h1>${pet.nome}</h1>
                <p><strong>Espécie:</strong> ${pet.especie}</p>
                <p><strong>Raça:</strong> ${pet.raca}</p>
                <p><strong>Idade:</strong> ${pet.idade}</p>
                <p>${pet.descricao}</p>
                <a href="pets.html" class="btn-detalhes">Voltar para a lista</a>
            `;
        } else {
            // Se o ID não for válido, exibimos uma mensagem de erro.
            detalhesDoPetContainer.innerHTML = `<p>Pet não encontrado.</p>`;
        }
    }
}

// Este é o "gatilho". Ele espera a página ser completamente carregada antes de executar as funções.
// Isso garante que os elementos HTML já existem antes de tentarmos manipulá-los.
document.addEventListener('DOMContentLoaded', () => {
    carregarPets();
    carregarDetalhesDoPet();
});