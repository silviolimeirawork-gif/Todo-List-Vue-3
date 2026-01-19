// TodoList Component with improved deletion management
const TodoList = {
    template: `
        <div class="todo-list">
            <!-- Toast Container -->
            <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1055">
                <div v-for="(toast, index) in toasts" :key="index" 
                     class="toast align-items-center border-0"
                     :class="'text-bg-' + toast.type"
                     role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="d-flex">
                        <div class="toast-body">
                            <i :class="toastIcon(toast.type)" class="me-2"></i>
                            {{ toast.message }}
                        </div>
                        <button type="button" class="btn-close btn-close-white me-2 m-auto" 
                                @click="removeToast(index)"></button>
                    </div>
                </div>
            </div>
            
            <!-- Confirmation Modal -->
            <div class="modal fade" id="confirmationModal" tabindex="-1" aria-labelledby="confirmationModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirmationModalLabel">
                                <i :class="deleteModal.icon" class="me-2"></i>
                                {{ deleteModal.title }}
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="d-flex align-items-center mb-3">
                                <div class="me-3">
                                    <i :class="deleteModal.icon + ' display-6 text-' + deleteModal.color"></i>
                                </div>
                                <div>
                                    <h6 class="mb-1">{{ deleteModal.message }}</h6>
                                    <p class="text-muted small mb-0" v-if="deleteModal.details">{{ deleteModal.details }}</p>
                                </div>
                            </div>
                            <div class="alert alert-warning small" v-if="deleteModal.warning">
                                <i class="bi bi-exclamation-triangle me-1"></i>
                                {{ deleteModal.warning }}
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                <i class="bi bi-x-lg me-1"></i>
                                Cancelar
                            </button>
                            <button 
                                type="button" 
                                class="btn" 
                                :class="'btn-' + deleteModal.color"
                                @click="confirmDelete"
                                data-bs-dismiss="modal"
                                :disabled="deleteModal.loading"
                            >
                                <i :class="deleteModal.confirmIcon" class="me-1"></i>
                                Confirmar
                                <span v-if="deleteModal.loading" class="spinner-border spinner-border-sm ms-2"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Loading State -->
            <div v-if="store.state.loading && !isDeleting" class="text-center py-4">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Carregando...</span>
                </div>
                <p class="mt-2 text-muted">Carregando tarefas...</p>
            </div>
            
            <!-- Error State -->
            <div v-else-if="store.state.error" class="alert alert-danger">
                <i class="bi bi-exclamation-triangle me-2"></i>
                {{ store.state.error }}
                <button @click="store.dispatch('fetchTodos')" class="btn btn-sm btn-outline-danger ms-2">
                    Tentar novamente
                </button>
            </div>
            
            <!-- Empty State -->
            <div v-else-if="store.getters.allTodos.length === 0" class="text-center py-5">
                <i class="bi bi-check2-all display-1 text-muted"></i>
                <h5 class="mt-3 text-muted">Nenhuma tarefa encontrada</h5>
                <p class="text-muted">Adicione sua primeira tarefa usando o formulário acima.</p>
            </div>
            
            <!-- Todos List -->
            <div v-else>
                <!-- Tabs -->
                <ul class="nav nav-tabs mb-3">
                    <li class="nav-item">
                        <button 
                            class="nav-link" 
                            :class="{ active: filter === 'all' }"
                            @click="filter = 'all'"
                        >
                            Todas ({{ store.getters.allTodos.length }})
                        </button>
                    </li>
                    <li class="nav-item">
                        <button 
                            class="nav-link" 
                            :class="{ active: filter === 'active' }"
                            @click="filter = 'active'"
                        >
                            Pendentes ({{ store.getters.incompleteTodos }})
                        </button>
                    </li>
                    <li class="nav-item">
                        <button 
                            class="nav-link" 
                            :class="{ active: filter === 'completed' }"
                            @click="filter = 'completed'"
                        >
                            Concluídas ({{ store.getters.completedTodos.length }})
                        </button>
                    </li>
                </ul>
                
                <!-- Priority Filter -->
                <div class="mb-3">
                    <select v-model="priorityFilter" class="form-select form-select-sm w-auto">
                        <option value="all">Todas prioridades</option>
                        <option value="high">Alta prioridade</option>
                        <option value="medium">Média prioridade</option>
                        <option value="low">Baixa prioridade</option>
                    </select>
                </div>
                
                <!-- Deletion Progress -->
                <div v-if="isDeleting" class="alert alert-info alert-dismissible fade show">
                    <div class="d-flex align-items-center">
                        <div class="spinner-border spinner-border-sm me-2" role="status"></div>
                        <div class="flex-grow-1">
                            Excluindo tarefa...
                            <div class="progress mt-1" style="height: 5px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated" 
                                     style="width: 100%"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Todos -->
                <div class="list-group">
                    <todo-item 
                        v-for="todo in filteredTodos" 
                        :key="todo.id" 
                        :todo="todo"
                        @toggle="toggleTodo"
                        @delete-request="showDeleteConfirmation"
                        @update="updateTodo"
                    />
                </div>
                
                <!-- Stats -->
                <div class="mt-3 d-flex justify-content-between align-items-center text-muted small">
                    <span>
                        <i class="bi bi-info-circle me-1"></i>
                        {{ statsText }}
                    </span>
                    <button 
                        v-if="filter === 'completed' && store.getters.completedTodos.length > 0"
                        @click="showBulkDeleteConfirmation"
                        class="btn btn-sm btn-outline-danger"
                        :disabled="store.state.loading"
                    >
                        <i class="bi bi-trash me-1"></i>
                        Limpar concluídas
                    </button>
                </div>
            </div>
        </div>
    `,
    
    data() {
        return {
            filter: 'all',
            priorityFilter: 'all',
            store: window.store,
            toasts: [],
            deleteModal: {
                title: 'Confirmar Exclusão',
                message: '',
                details: '',
                warning: '',
                icon: 'bi bi-trash',
                color: 'danger',
                confirmIcon: 'bi bi-trash',
                loading: false,
                todoId: null,
                isBulk: false
            },
            isDeleting: false
        };
    },
    
    computed: {
        filteredTodos() {
            let todos = this.store.getters.allTodos;
            
            // Apply status filter
            if (this.filter === 'active') {
                todos = todos.filter(todo => !todo.completed);
            } else if (this.filter === 'completed') {
                todos = todos.filter(todo => todo.completed);
            }
            
            // Apply priority filter
            if (this.priorityFilter !== 'all') {
                todos = todos.filter(todo => todo.priority === this.priorityFilter);
            }
            
            // Sort by priority and completion
            return todos.sort((a, b) => {
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
                if (priorityDiff !== 0) return priorityDiff;
                return new Date(b.updatedAt) - new Date(a.updatedAt);
            });
        },
        
        statsText() {
            const total = this.store.getters.allTodos.length;
            const completed = this.store.getters.completedTodos.length;
            const pending = total - completed;
            
            return `${pending} pendente${pending !== 1 ? 's' : ''}, ${completed} concluída${completed !== 1 ? 's' : ''}`;
        }
    },
    
    methods: {
        toggleTodo(id) {
            this.store.dispatch('toggleTodo', id);
        },
        
        updateTodo(updatedTodo) {
            this.store.dispatch('updateTodo', updatedTodo);
            this.showToast('success', 'Tarefa atualizada com sucesso!');
        },
        
        showDeleteConfirmation({ id, title }) {
            this.deleteModal = {
                title: 'Confirmar Exclusão',
                message: `Deseja realmente excluir a tarefa "${title}"?`,
                details: 'Esta ação não pode ser desfeita.',
                warning: 'A exclusão será permanente.',
                icon: 'bi bi-trash',
                color: 'danger',
                confirmIcon: 'bi bi-trash',
                loading: false,
                todoId: id,
                isBulk: false
            };
            
            // Show modal
            const modalElement = document.getElementById('confirmationModal');
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        },
        
        async confirmDelete() {
            if (this.deleteModal.isBulk) {
                await this.clearCompleted();
                return;
            }
            
            if (!this.deleteModal.todoId) return;
            
            this.deleteModal.loading = true;
            this.isDeleting = true;
            
            try {
                await this.store.dispatch('deleteTodo', this.deleteModal.todoId);
                
                // Show success toast
                this.showToast('success', 'Tarefa excluída com sucesso!');
                
                // Reset modal
                this.deleteModal = {
                    title: '',
                    message: '',
                    details: '',
                    warning: '',
                    icon: 'bi bi-trash',
                    color: 'danger',
                    confirmIcon: 'bi bi-trash',
                    loading: false,
                    todoId: null,
                    isBulk: false
                };
                
            } catch (error) {
                this.showToast('error', 'Erro ao excluir tarefa');
            } finally {
                this.deleteModal.loading = false;
                this.isDeleting = false;
            }
        },
        
        showBulkDeleteConfirmation() {
            const count = this.store.getters.completedTodos.length;
            
            this.deleteModal = {
                title: 'Excluir Tarefas Concluídas',
                message: `Deseja excluir todas as ${count} tarefas concluídas?`,
                details: 'Esta ação removerá permanentemente todas as tarefas marcadas como concluídas.',
                warning: 'Esta ação não pode ser desfeita!',
                icon: 'bi bi-exclamation-triangle',
                color: 'danger',
                confirmIcon: 'bi bi-trash',
                loading: false,
                todoId: null,
                isBulk: true
            };
            
            const modalElement = document.getElementById('confirmationModal');
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        },
        
        async clearCompleted() {
            const completedTodos = this.store.getters.completedTodos;
            this.isDeleting = true;
            this.deleteModal.loading = true;
            
            try {
                // Delete all completed todos
                for (const todo of completedTodos) {
                    await this.store.dispatch('deleteTodo', todo.id);
                }
                
                this.showToast('success', `${completedTodos.length} tarefas excluídas com sucesso!`);
                
                // Reset modal
                this.deleteModal = {
                    title: '',
                    message: '',
                    details: '',
                    warning: '',
                    icon: 'bi bi-trash',
                    color: 'danger',
                    confirmIcon: 'bi bi-trash',
                    loading: false,
                    todoId: null,
                    isBulk: false
                };
                
            } catch (error) {
                this.showToast('error', 'Erro ao excluir tarefas');
            } finally {
                this.isDeleting = false;
                this.deleteModal.loading = false;
            }
        },
        
        showToast(type, message) {
            const toast = {
                type,
                message,
                id: Date.now()
            };
            
            this.toasts.push(toast);
            
            // Auto-remove toast after 5 seconds
            setTimeout(() => {
                this.removeToastById(toast.id);
            }, 5000);
        },
        
        removeToast(index) {
            this.toasts.splice(index, 1);
        },
        
        removeToastById(id) {
            const index = this.toasts.findIndex(t => t.id === id);
            if (index !== -1) {
                this.toasts.splice(index, 1);
            }
        },
        
        toastIcon(type) {
            const icons = {
                success: 'bi bi-check-circle',
                error: 'bi bi-x-circle',
                warning: 'bi bi-exclamation-triangle',
                info: 'bi bi-info-circle'
            };
            return icons[type] || 'bi bi-info-circle';
        }
    }
};

// Export for global use
window.TodoList = TodoList;
