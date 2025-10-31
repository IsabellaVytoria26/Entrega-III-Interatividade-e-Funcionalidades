// Sistema SPA Básico
// Seção: Roteamento e Navegação
const routes = {
    '/': 'index',
    '/projetos': 'projetos',
    '/cadastro': 'cadastro'
};

function navigateTo(route) {
    if (routes[route]) {
        history.pushState(null, null, route);
        loadPage(route);
    }
}

function loadPage(route) {
    const mainContent = document.getElementById('main-content');
    const page = routes[route];

    // Carregar conteúdo via templates JS (simulando fetch)
    let content = '';
    if (page === 'index') {
        content = getHomeTemplate();
    } else if (page === 'projetos') {
        content = getProjectsTemplate();
    } else if (page === 'cadastro') {
        content = getCadastroTemplate();
    }

    mainContent.innerHTML = content;
    updateNavActive(route);
}

// Seção: Atualização de Navegação Ativa
function updateNavActive(currentRoute) {
    const links = document.querySelectorAll('.nav-menu a[data-route]');
    links.forEach(link => {
        link.removeAttribute('aria-current');
        if (link.getAttribute('data-route') === currentRoute) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

// Seção: Eventos de Navegação
document.addEventListener('DOMContentLoaded', function() {
    // Interceptar cliques em links de nav
    document.addEventListener('click', function(e) {
        if (e.target.matches('.nav-menu a[data-route]')) {
            e.preventDefault();
            navigateTo(e.target.getAttribute('data-route'));
        }
    });

    // Suporte ao botão voltar/avançar do navegador
    window.addEventListener('popstate', function() {
        loadPage(window.location.pathname);
    });

    // Carregar página inicial
    loadPage(window.location.pathname || '/');
});