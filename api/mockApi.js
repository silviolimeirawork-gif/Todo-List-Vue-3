// Mock API Simulation
const mockApi = {
    // Simula delay de rede
    delay(ms = 500) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    async getTodos() {
        await this.delay();
        
        // Dados iniciais mockados
        const mockTodos = [
            {
                id: 1,
                title: 'Aprender Vue 3',
                description: 'Estudar Composition API e Vuex 4',
                completed: true,
                priority: 'high',
                createdAt: '2024-01-01T10:00:00Z',
                updatedAt: '2024-01-02T15:30:00Z'
            },
            {
                id: 2,
                title: 'Comprar mantimentos',
                description: 'Leite, ovos, pão e frutas',
                completed: false,
                priority: 'medium',
                createdAt: '2024-01-03T09:15:00Z',
                updatedAt: '2024-01-03T09:15:00Z'
            },
            {
                id: 3,
                title: 'Fazer exercícios',
                description: '30 minutos de caminhada',
                completed: false,
                priority: 'low',
                createdAt: '2024-01-02T18:00:00Z',
                updatedAt: '2024-01-02T18:00:00Z'
            }
        ];
        
        return mockTodos;
    },
    
    async addTodo(todo) {
        await this.delay();
        console.log('Todo added to API:', todo);
        return { success: true, data: todo };
    },
    
    async updateTodo(todo) {
        await this.delay();
        console.log('Todo updated in API:', todo);
        return { success: true, data: todo };
    },
    
    async deleteTodo(id) {
        await this.delay();
        console.log('Todo deleted from API:', id);
        return { success: true };
    }
};

// Export for global use
window.mockApi = mockApi;

