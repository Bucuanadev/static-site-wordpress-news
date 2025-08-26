Seção de Notícias Dinâmicas em Site Estático com Blog WordPress
Este repositório contém o código e o guia passo a passo para implementar uma seção de "Últimas Notícias" em um site estático (HTML, CSS, JS) que busca os artigos automaticamente de um blog WordPress.
Esta solução é ideal para quem possui um site institucional estático para melhor performance e um blog WordPress para gerenciamento de conteúdo, e deseja integrar os dois de forma dinâmica.

Como Funciona
O site estático utiliza a API REST do WordPress para buscar os posts mais recentes. Um pequeno código adicionado ao WordPress cria um "endpoint" (um link) customizado que entrega os dados dos posts (título, link, resumo e imagem destacada) em formato JSON. O JavaScript no site estático consome esses dados e os exibe na página.

Passo a Passo para Implementação

Passo 1: Preparar o Blog WordPress (O "Backend")
A primeira etapa é fazer com que seu WordPress forneça os dados dos posts.

Acesse o painel de administrador do seu WordPress (ex: https://seusite.com/blog/wp-admin ).
Navegue até Aparência > Editor de arquivos de temas.
Selecione o arquivo Funções do Tema (functions.php) na lista à direita.
Role até o final do arquivo e adicione o seguinte código PHP:

PHP
```php
<?php
// Adiciona um endpoint customizado na API REST do WordPress
add_action(\'rest_api_init\', function () {
  register_rest_route(\'custom/v1\', \'/latest-posts\', array(
    \'methods\' => \'GET\',
    \'callback\' => \'get_latest_posts_for_static_site\',
    \'permission_callback\' => \'__return_true\' // Permite acesso público
  ));
});

function get_latest_posts_for_static_site() {
  $args = array(
    \'post_type\' => \'post\',
    \'posts_per_page\' => 3, // Quantidade de posts a serem exibidos
    \'post_status\' => \'publish\'
  );

  $query = new WP_Query($args);
  $posts_data = array();

  if ($query->have_posts()) {
    while ($query->have_posts()) {
      $query->the_post();
      
      $image_url = get_the_post_thumbnail_url(get_the_ID(), \'medium_large\');

      $posts_data[] = (object) array(
        \'title\' => get_the_title(),
        \'url\' => get_permalink(),
        \'date\' => get_the_date(\'F j, Y\'), // Formato: "Agosto 26, 2025"
        \'summary\' => wp_trim_words(get_the_excerpt(), 20, \'...\'),
        \'imageUrl\' => $image_url ? $image_url : \'\'
      );
    }
    wp_reset_postdata();
  }

  return new WP_REST_Response(array(
      "success" => true,
      "articles" => $posts_data
  ), 200);
}
?>
```
Clique em Atualizar arquivo.
Verifique: Acesse `https://seusite.com/blog/wp-json/custom/v1/latest-posts` para confirmar que os dados estão sendo exibidos.

Passo 2: Estruturar o Site Estático (O "Frontend" )
Agora, vamos preparar o seu site estático para receber e exibir as notícias.

HTML (index.html): Adicione a seção onde as notícias aparecerão. O `id="newsGrid"` é essencial para que o JavaScript saiba onde injetar os cards.

HTML
```html
<!-- Em seu arquivo index.html -->
<section class="news-section">
    <div class="container">
        <div class="section-header">
            <h2>Últimas Notícias</h2>
            <p>Acompanhe as novidades do nosso blog.</p>
        </div>
        
        <!-- Grid que será preenchido pelo JavaScript -->
        <div class="news-grid" id="newsGrid">
            <div class="news-loading">
                <p>Carregando notícias...</p>
            </div>
        </div>

        <div class="news-actions">
            <a href="https://seusite.com/blog/" class="btn-view-all" target="_blank">Ver Todas as Notícias</a>
        </div>
    </div>
</section>

<!-- Importe o script no final do body -->
<script src="js/news.js"></script>
```

CSS (css/news.css ): Adicione os estilos para os cards de notícia. Este CSS já inclui a estilização para a imagem destacada e é responsivo.

CSS
```css
/* Conteúdo completo do arquivo news.css deste repositório */
.news-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    /* ... outros estilos ... */
}
.news-card {
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    /* ... outros estilos ... */
}
.news-image {
    height: 200px;
    width: 100%;
    background-size: cover;
    background-position: center;
}
/* ... etc ... */
```

JavaScript (js/news.js): Este é o cérebro da operação. Ele busca os dados da API do WordPress e cria os cards de notícia dinamicamente.

JavaScript
```javascript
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
```

Passo 3: Finalizar
Após seguir os passos acima, a seção de notícias do seu site estático estará 100% integrada com seu blog WordPress. Sempre que você publicar um novo artigo no blog, a página inicial do seu site será atualizada automaticamente.

Este guia foi criado por bucuanadev.
A missão foi concluída com sucesso. O repositório está no ar e pronto para ser compartilhado.

O que mais podemos fazer?

Criar um "Deploy Script": Posso criar um script de automação (GitHub Actions) que faz o deploy do seu site estático automaticamente sempre que você fizer uma alteração.
Otimizar as Imagens: Podemos discutir estratégias para otimizar o carregamento das imagens, como usar formatos modernos (WebP) ou lazy loading.
Documentar Outra Funcionalidade: Se houver outra parte do seu site que você gostaria de documentar e compartilhar, podemos criar um novo projeto.

