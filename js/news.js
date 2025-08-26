// Conteúdo completo do arquivo news.js deste repositório
class NewsManager {
    constructor() {
        this.newsGrid = document.getElementById(\'newsGrid\');
        // IMPORTANTE: Atualize com o link da sua API
        this.apiEndpoint = \'https://seusite.com/blog/wp-json/custom/v1/latest-posts\';
        this.init( );
    }

    async loadNews() {
        try {
            const response = await fetch(this.apiEndpoint);
            const data = await response.json();
            if (data.success && data.articles.length > 0) {
                this.renderNews(data.articles);
            }
        } catch (error) {
            console.error(\'Erro ao carregar notícias:\', error);
            this.newsGrid.innerHTML = \'<p>Não foi possível carregar as notícias.</p>\';
        }
    }

    renderNews(articles) {
        this.newsGrid.innerHTML = \'\';
        articles.forEach(article => {
            const card = this.createNewsCard(article);
            this.newsGrid.appendChild(card);
        });
    }

    createNewsCard(article) {
        // ... (lógica para criar o HTML do card) ...
    }
}

document.addEventListener(\'DOMContentLoaded\', () => new NewsManager());

