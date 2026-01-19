// AboutPage Component
const AboutPage = {
    template: `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow">
                    <div class="card-header bg-white">
                        <h4 class="mb-0">
                            <i class="bi bi-info-circle me-2"></i>
                            Sobre o Projeto
                        </h4>
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-4 text-center mb-4 mb-md-0">
                                <div class="display-1 text-primary mb-3">
                                    <i class="bi bi-check2-all"></i>
                                </div>
                                <h5>Todo List Vue 3</h5>
                                <p class="text-muted">Versão 1.0.0</p>
                            </div>
                            <div class="col-md-8">
                                <h5 class="mb-3">Tecnologias Utilizadas</h5>
                                <div class="row g-3 mb-4">
                                    <div class="col-6 col-md-3">
                                        <div class="card border-0 bg-light text-center p-3">
                                            <div class="text-primary mb-2">
                                                <i class="bi bi-filetype-js fs-3"></i>
                                            </div>
                                            <small>Vue 3</small>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                        <div class="card border-0 bg-light text-center p-3">
                                            <div class="text-success mb-2">
                                                <i class="bi bi-box-seam fs-3"></i>
                                            </div>
                                            <small>Vuex 4</small>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                        <div class="card border-0 bg-light text-center p-3">
                                            <div class="text-info mb-2">
                                                <i class="bi bi-signpost-split fs-3"></i>
                                            </div>
                                            <small>Vue Router</small>
                                        </div>
                                    </div>
                                    <div class="col-6 col-md-3">
                                        <div class="card border-0 bg-light text-center p-3">
                                            <div class="text-warning mb-2">
                                                <i class="bi bi-bootstrap fs-3"></i>
                                            </div>
                                            <small>Bootstrap 5</small>
                                        </div>
                                    </div>
                                </div>
                                
                                <h5 class="mb-3">Funcionalidades</h5>
                                <ul class="list-group list-group-flush">
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Adicionar, editar e excluir tarefas
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Marcar tarefas como concluídas
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Filtros por status e prioridade
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Persistência com LocalStorage
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Integração com API mock
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Tema claro/escuro
                                    </li>
                                    <li class="list-group-item d-flex align-items-center">
                                        <i class="bi bi-check2 text-success me-2"></i>
                                        Sistema de confirmação para exclusão
                                    </li>
                                </ul>
                                
                                <div class="mt-4">
                                    <h5 class="mb-3">Instruções de Uso</h5>
                                    <ol class="ps-3">
                                        <li class="mb-2">Use o formulário para adicionar novas tarefas</li>
                                        <li class="mb-2">Clique na checkbox para marcar como concluída</li>
                                        <li class="mb-2">Clique no botão de lápis para editar uma tarefa</li>
                                        <li class="mb-2">Clique no botão de lixeira para excluir (com confirmação)</li>
                                        <li class="mb-2">Filtre por status usando as abas</li>
                                        <li>Selecione a prioridade desejada para cada tarefa</li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer bg-white text-center">
                        <small class="text-muted">
                            Este é um projeto demonstrativo usando Vue 3 Composition API
                        </small>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    mounted() {
        console.log('About page loaded');
    }
};

// Export for global use
window.AboutPage = AboutPage;
