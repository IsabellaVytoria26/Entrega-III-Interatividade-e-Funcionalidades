// Sistema de Templates JavaScript
// Seção: Templates de Páginas
function getHomeTemplate() {
    return `
        <section id="sobre" class="col-12 md:col-8 lg:col-6" aria-labelledby="titulo-sobre">
            <h1 id="titulo-sobre">Sobre a ONG Exemplo</h1>
            <img src="assets/img/missao.jpg" alt="Imagem representando nossa missão" loading="lazy">
            <h2>Missão</h2>
            <p>Promover o desenvolvimento sustentável e a inclusão social.</p>
            <h2>Visão</h2>
            <p>Ser referência em projetos sociais inovadores.</p>
            <h2>Valores</h2>
            <p>Transparência, solidariedade e inovação.</p>
        </section>
        <section id="conquistas" class="col-12 md:col-4 lg:col-6" aria-labelledby="titulo-conquistas">
            <h2 id="titulo-conquistas">Nossas Conquistas</h2>
            <ul>
                <li>500 famílias assistidas</li>
                <li>100 voluntários ativos</li>
                <li>R$ 200.000 em doações</li>
            </ul>
        </section>
        <section id="contato" class="col-12" aria-labelledby="titulo-contato">
            <h2 id="titulo-contato">Entre em Contato</h2>
            <img src="assets/img/contato.jpg" alt="Imagem de contato" loading="lazy">
            <form action="#" method="post" class="form">
                <label for="nome">Nome:</label>
                <input type="text" id="nome" name="nome" required>
                <label for="email">E-mail:</label>
                <input type="email" id="email" name="email" required>
                <label for="mensagem">Mensagem:</label>
                <textarea id="mensagem" name="mensagem" required></textarea>
                <button type="submit" class="btn">Enviar</button>
            </form>
        </section>
    `;
}

function getProjectsTemplate() {
    return `
        <section id="projetos" class="col-12" aria-labelledby="titulo-projetos">
            <h1 id="titulo-projetos">Nossos Projetos Sociais</h1>
            <div class="cards-container">
                ${getCardTemplate('Educação', 'assets/img/projeto1.jpg', 'Projeto Educação para Todos', 'Aulas gratuitas para crianças.')}
                ${getCardTemplate('Sustentabilidade', 'assets/img/projeto2.jpg', 'Projeto Sustentabilidade Verde', 'Plantio de árvores.')}
            </div>
        </section>
    `;
}

function getCadastroTemplate() {
    return `
        <section id="cadastro" class="col-12 md:col-8 lg:col-6" aria-labelledby="titulo-cadastro">
            <h1 id="titulo-cadastro">Cadastro para Voluntariado ou Doações</h1>
            <form id="form-cadastro" action="#" method="post" novalidate class="form">
                <fieldset>
                    <legend>Dados Pessoais</legend>
                    <label for="nome">Nome Completo:</label>
                    <input type="text" id="nome" name="nome" required>
                    <span id="erro-nome" class="erro"></span>
                    <label for="email">E-mail:</label>
                    <input type="email" id="email" name="email" required>
                    <span id="erro-email" class="erro"></span>
                    <label for="cpf">CPF:</label>
                    <input type="text" id="cpf" name="cpf" pattern="\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}" placeholder="000.000.000-00" required>