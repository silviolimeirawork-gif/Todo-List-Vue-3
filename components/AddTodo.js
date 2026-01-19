// AddTodo Component
const AddTodo = {
    template: `
        <div class="add-todo mb-4">
            <form @submit.prevent="addTodo" class="card border-0 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title mb-3">
                        <i class="bi bi-plus-circle me-2"></i>
                        Adicionar Nova Tarefa
                    </h5>
                    
                    <!-- Title Input -->
                    <div class="mb-3">
                        <label for="todoTitle" class="form-label">
                            Título <span class="text-danger">*</span>
                        </label>
                        <input 
                            type="text" 
                            class="form-control" 
                            id="todoTitle"
                            v-model="newTodo.title"
                            placeholder="O que precisa ser feito?"
                            required
                            maxlength="100"
                            :disabled="store.state.loading"
                        >
                        <div class="form-text">
                            {{ newTodo.title.length }}/100 caracteres
                        </div>
                    </div>
                    
                    <!-- Description Input -->
                    <div class="mb-3">
                        <label for="todoDescription" class="form-label">
                            Descrição (opcional)
                        </label>
                        <textarea 
                            class="form-control" 
                            id="todoDescription"
                            v-model="newTodo.description"
                            rows="2"
                            placeholder="Detalhes da tarefa..."
                            maxlength="500"
                            :disabled="store.state.loading"
                        ></textarea>
                        <div class="form-text">
                            {{ newTodo.description.length }}/500 caracteres
                        </div>
                    </div>
                    
                    <!-- Priority Selection -->
                    <div class="mb-3">
                        <label class="form-label">Prioridade</label>
                        <div class="btn-group w-100" role="group">
                            <input 
                                type="radio" 
                                class="btn-check" 
                                name="priority" 
                                id="priorityLow" 
                                value="low"
                                v-model="newTodo.priority"
                                :disabled="store.state.loading"
                            >
                            <label class="btn btn-outline-success" for="priorityLow">
                                <i class="bi bi-arrow-down me-1"></i>Baixa
                            </label>
                            
                            <input 
                                type="radio" 
                                class="btn-check" 
                                name="priority" 
                                id="priorityMedium" 
                                value="medium"
                                v-model="newTodo.priority"
                                checked
                                :disabled="store.state.loading"
                            >
                            <label class="btn btn-outline-warning" for="priorityMedium">
                                <i class="bi bi-dash me-1"></i>Média
                            </label>
                            
                            <input 
                                type="radio" 
                                class="btn-check" 
                                name="priority" 
                                id="priorityHigh" 
                                value="high"
                                v-model="newTodo.priority"
                                :disabled="store.state.loading"
                            >
                            <label class="btn btn-outline-danger" for="priorityHigh">
                                <i class="bi bi-arrow-up me-1"></i>Alta
                            </label>
                        </div>
                    </div>
                    
                    <!-- Submit Button -->
                    <div class="d-flex justify-content-between align-items-center">
                        <button 
                            type="submit" 
                            class="btn btn-primary"
                            :disabled="!newTodo.title.trim() || store.state.loading"
                        >
                            <i class="bi bi-plus-lg me-1"></i>
                            Adicionar Tarefa
                            <span v-if="store.state.loading" class="spinner-border spinner-border-sm ms-2"></span>
                        </button>
                        
                        <button 
                            type="button" 
                            class="btn btn-outline-secondary"
                            @click="resetForm"
                            :disabled="store.state.loading"
                        >
                            Limpar
                        </button>
                    </div>
                </div>
            </form>
        </div>
    `,
    
    data() {
        return {
            newTodo: {
                title: '',
                description: '',
                priority: 'medium'
            },
            store: window.store
        };
    },
    
    methods: {
        async addTodo() {
            if (!this.newTodo.title.trim()) return;
            
            try {
                await this.store.dispatch('addTodo', {
                    title: this.newTodo.title.trim(),
                    description: this.newTodo.description.trim(),
                    priority: this.newTodo.priority
                });
                
                this.resetForm();
                
                // Feedback visual
                const btn = document.querySelector('.btn-primary');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="bi bi-check2 me-1"></i> Adicionado!';
                btn.classList.add('btn-success');
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success');
                }, 1500);
                
            } catch (error) {
                alert('Erro ao adicionar tarefa. Por favor, tente novamente.');
            }
        },
        
        resetForm() {
            this.newTodo = {
                title: '',
                description: '',
                priority: 'medium'
            };
        }
    }
};

// Export for global use
window.AddTodo = AddTodo;
