// TodoItem Component with Edit Form
const TodoItem = {
    template: `
        <div v-if="!editing" 
            class="list-group-item todo-item d-flex align-items-center gap-3 py-3"
            :class="[
                todo.completed ? 'completed' : '',
                'priority-' + todo.priority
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
                    <div class="btn-group btn-group-sm">
                        <button 
                            @click="startEditing"
                            class="btn btn-outline-primary"
                            title="Editar"
                        >
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button 
                            @click="deleteTodo"
                            class="btn btn-outline-danger"
                            title="Excluir"
                        >
                            <i class="bi bi-trash"></i>
                        </button>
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
                    >
                        <i class="bi bi-x-lg"></i> Cancelar
                    </button>
                    <div>
                        <button 
                            type="submit" 
                            class="btn btn-sm btn-primary me-2"
                        >
                            <i class="bi bi-check-lg"></i> Salvar
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-sm btn-outline-danger"
                            @click="deleteTodo"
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
            editData: {
                title: '',
                description: '',
                priority: 'medium',
                completed: false
            }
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
        
        saveEdit() {
            if (!this.editData.title.trim()) {
                alert('O título é obrigatório!');
                return;
            }
            
            const updatedTodo = {
                ...this.todo,
                title: this.editData.title.trim(),
                description: this.editData.description.trim(),
                priority: this.editData.priority,
                completed: this.editData.completed,
                updatedAt: new Date().toISOString()
            };
            
            this.$emit('update', updatedTodo);
            this.editing = false;
        },
        
        cancelEdit() {
            this.editing = false;
        },
        
        toggleTodo() {
            this.$emit('toggle', this.todo.id);
        },
        
        deleteTodo() {
            if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
                this.$emit('delete', this.todo.id);
            }
        }
    }
};

// Export for global use
window.TodoItem = TodoItem;
