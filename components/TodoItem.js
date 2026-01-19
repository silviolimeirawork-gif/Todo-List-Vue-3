// TodoItem Component
const TodoItem = {
    template: `
        <div 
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
                    @change="$emit('toggle', todo.id)"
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
                            @click="$emit('edit', todo)"
                            class="btn btn-outline-primary"
                            title="Editar"
                        >
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button 
                            @click="$emit('delete', todo.id)"
                            class="btn btn-outline-danger"
                            title="Excluir"
                        >
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    props: {
        todo: {
            type: Object,
            required: true
        }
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
    }
};

// Export for global use
window.TodoItem = TodoItem;
