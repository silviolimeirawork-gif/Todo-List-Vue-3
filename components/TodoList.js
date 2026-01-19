// TodoList Component
const TodoList = {
    template: `
        <div class="todo-list">
            <!-- Loading State -->
            <div v-if="store.state.loading" class="text-center py-4">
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
                
                <!-- Todos -->
                <div class="list-group">
                    <todo-item 
                        v-for="todo in filteredTodos" 
                        :key="todo.id" 
                        :todo="todo"
                        @toggle="toggleTodo"
                        @delete="deleteTodo"
                        @edit="editTodo"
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
                        @click="clearCompleted"
                        class="btn btn-sm btn-outline-danger"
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
            store: window.store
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
        
        deleteTodo(id) {
            if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
                this.store.dispatch('deleteTodo', id);
            }
        },
        
        editTodo(todo) {
            const title = prompt('Editar título:', todo.title);
            if (title && title.trim() !== '') {
                const description = prompt('Editar descrição:', todo.description);
                const updatedTodo = {
                    ...todo,
                    title: title.trim(),
                    description: description ? description.trim() : ''
                };
                this.store.dispatch('updateTodo', updatedTodo);
            }
        },
        
        clearCompleted() {
            if (confirm('Excluir todas as tarefas concluídas?')) {
                this.store.getters.completedTodos.forEach(todo => {
                    this.store.dispatch('deleteTodo', todo.id);
                });
            }
        }
    }
};

// Export for global use
window.TodoList = TodoList;
