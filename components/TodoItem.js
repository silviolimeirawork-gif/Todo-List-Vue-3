// TodoItem Component with improved deletion
const TodoItem = {
    template: `
        <div v-if="!editing" 
            class="list-group-item todo-item d-flex align-items-center gap-3 py-3"
            :class="[
                todo.completed ? 'completed' : '',
                'priority-' + todo.priority,
                deleting ? 'deleting' : ''
            ]"
        >
            <!-- Checkbox -->
            <div class="form-check">
                <input 
                    type="checkbox" 
                    class="form-check-input" 
                    :checked="todo.completed"
                    @change="toggleTodo"
                    :id="'todo-' + todo.id"
                    :disabled="deleting"
                >
                <label 
                    class="form-check-label" 
                    :for="'todo-' + todo.id"
                >
                </label>
            </div>
            
            <!-- Todo Content -->
            <div class="flex-grow-1">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="mb-1" :class="{ 'text-decoration-line-through': todo.completed }">
                            {{ todo.title }}
                            <span class="badge ms-2" :class="priorityClass">
                                {{ priorityText }}
                            </span>
                            <span v-if="todo.completed" class="badge bg-success ms-1">
                                <i class="bi bi-check"></i>
                            </span>
                            <span v-if="deleting" class="badge bg-danger ms-1">
                                <i class="bi bi-hourglass-split"></i> Excluindo...
                            </span>
                        </h6>
                        <p class="mb-1 text-muted small" v-if="todo.description">
                            {{ todo.description }}
                        </p>
                        <small class="text-muted">
                            <i class="bi bi-calendar3 me-1"></i>
                            {{ formattedDate }}
                        </small>
                    </div>
                    
                    <!-- Actions -->
                    <div class="btn-group btn-group-sm" v-if="!deleting">
                        <button 
                            @click="startEditing"
                            class="btn btn-outline-primary"
                            title="Editar"
                            :disabled="store.state.loading"
                        >
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button 
                            @click="requestDelete"
                            class="btn btn-outline-danger"
                            title="Excluir"
                            :disabled="store.state.loading"
                        >
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                    <div v-else class="text-danger">
                        <i class="bi bi-hourglass-split me-1"></i>
                        <small>Excluindo...</small>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Edit Form -->
        <div v-else class="list-group-item">
            <form @submit.prevent="saveEdit" class="edit-form">
                <div class="mb-3">
                    <label class="form-label small">Título</label>
                    <input 
                        type="text" 
                        class="form-control form-control-sm" 
                        v-model="editData.title"
                        required
                        maxlength="100"
                        :disabled="store.state.loading"
                    >
                    <div class="form-text text-end small">
                        {{ editData.title.length }}/100
                    </div>
                </div>
                
                <div class="mb-3">
                    <label class="form-label small">Descrição</label>
                    <textarea 
                        class="form-control form-control-sm" 
                        v-model="editData.description"
                        rows="2"
                        maxlength="500"
                        :disabled="store.state.loading"
                    ></textarea>
                    <div class="form-text text-end small">
                        {{ editData.description.length }}/500
                    </div>
                </div>
                
                <div class="mb-3">
                    <label class="form-label small">Prioridade</label>
                    <div class="btn-group w-100" role="group">
                        <input 
                            type="radio" 
                            class="btn-check" 
                            name="edit-priority" 
                            id="edit-priority-low" 
                            value="low"
                            v-model="editData.priority"
                            :disabled="store.state.loading"
                        >
                        <label class="btn btn-sm btn-outline-success" for="edit-priority-low">
                            <i class="bi bi-arrow-down"></i> Baixa
                        </label>
                        
                        <input 
                            type="radio" 
                            class="btn-check" 
                            name="edit-priority" 
                            id="edit-priority-medium" 
                            value="medium"
                            v-model="editData.priority"
                            :disabled="store.state.loading"
                        >
                        <label class="btn btn-sm btn-outline-warning" for="edit-priority-medium">
                            <i class="bi bi-dash"></i> Média
                        </label>
                        
                        <input 
                            type="radio" 
                            class="btn-check" 
                            name="edit-priority" 
                            id="edit-priority-high" 
                            value="high"
                            v-model="editData.priority"
                            :disabled="store.state.loading"
                        >
                        <label class="btn btn-sm btn-outline-danger" for="edit-priority-high">
                            <i class="bi bi-arrow-up"></i> Alta
                        </label>
                    </div>
                </div>
                
                <div class="mb-2">
                    <div class="form-check">
                        <input 
                            type="checkbox" 
                            class="form-check-input" 
                            id="edit-completed"
                            v-model="editData.completed"
                            :disabled="store.state.loading"
                        >
                        <label class="form-check-label small" for="edit-completed">
                            Tarefa concluída
                        </label>
                    </div>
                </div>
                
                <div class="d-flex justify-content-between mt-3">
                    <button 
                        type="button" 
                        class="btn btn-sm btn-outline-secondary"
                        @click="cancelEdit"
                        :disabled="store.state.loading"
                    >
                        <i class="bi bi-x-lg"></i> Cancelar
                    </button>
                    <div>
                        <button 
                            type="submit" 
                            class="btn btn-sm btn-primary me-2"
                            :disabled="store.state.loading"
                        >
                            <i class="bi bi-check-lg"></i> Salvar
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-sm btn-outline-danger"
                            @click="requestDelete"
                            :disabled="store.state.loading"
                        >
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    `,
    
    props: {
        todo: {
            type: Object,
            required: true
        }
    },
    
    data() {
        return {
            editing: false,
            deleting: false,
            editData: {
                title: '',
                description: '',
                priority: 'medium',
                completed: false
            },
            store: window.store
        };
    },
    
    computed: {
        priorityClass() {
            const classes = {
                high: 'bg-danger',
                medium: 'bg-warning text-dark',
                low: 'bg-success'
            };
            return classes[this.todo.priority] || 'bg-secondary';
        },
        
        priorityText() {
            const texts = {
                high: 'Alta',
                medium: 'Média',
                low: 'Baixa'
            };
            return texts[this.todo.priority] || this.todo.priority;
        },
        
        formattedDate() {
            const date = new Date(this.todo.updatedAt);
            return date.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    },
    
    methods: {
        startEditing() {
            this.editData = {
                title: this.todo.title,
                description: this.todo.description || '',
                priority: this.todo.priority,
                completed: this.todo.completed
            };
            this.editing = true;
        },
        
        async saveEdit() {
            if (!this.editData.title.trim()) {
                this.showToast('error', 'O título é obrigatório!');
                return;
            }
            
            try {
                const updatedTodo = {
                    ...this.todo,
                    title: this.editData.title.trim(),
                    description: this.editData.description.trim(),
                    priority: this.editData.priority,
                    completed: this.editData.completed,
                    updatedAt: new Date().toISOString()
                };
                
                await this.store.dispatch('updateTodo', updatedTodo);
                this.editing = false;
                this.showToast('success', 'Tarefa atualizada com sucesso!');
                
            } catch (error) {
                this.showToast('error', 'Erro ao atualizar tarefa');
            }
        },
        
        cancelEdit() {
            this.editing = false;
        },
        
        toggleTodo() {
            this.store.dispatch('toggleTodo', this.todo.id);
        },
        
        requestDelete() {
            // Emitir evento para o TodoList mostrar o modal de confirmação
            this.$emit('delete-request', {
                id: this.todo.id,
                title: this.todo.title
            });
        },
        
        showToast(type, message) {
            // Emitir evento para mostrar toast
            this.$emit('show-toast', { type, message });
        }
    }
};

// Export for global use
window.TodoItem = TodoItem;
