// Vuex Store
const { createStore } = Vuex;

const store = createStore({
    state() {
        return {
            todos: [],
            loading: false,
            error: null
        };
    },
    
    mutations: {
        SET_TODOS(state, todos) {
            state.todos = todos;
            // Salvar no LocalStorage
            localStorage.setItem('vue3-todos', JSON.stringify(todos));
        },
        
        ADD_TODO(state, todo) {
            state.todos.unshift(todo);
            localStorage.setItem('vue3-todos', JSON.stringify(state.todos));
        },
        
        UPDATE_TODO(state, updatedTodo) {
            const index = state.todos.findIndex(t => t.id === updatedTodo.id);
            if (index !== -1) {
                state.todos.splice(index, 1, updatedTodo);
                localStorage.setItem('vue3-todos', JSON.stringify(state.todos));
            }
        },
        
        DELETE_TODO(state, todoId) {
            state.todos = state.todos.filter(t => t.id !== todoId);
            localStorage.setItem('vue3-todos', JSON.stringify(state.todos));
        },
        
        SET_LOADING(state, loading) {
            state.loading = loading;
        },
        
        SET_ERROR(state, error) {
            state.error = error;
        }
    },
    
    actions: {
        async fetchTodos({ commit }) {
            commit('SET_LOADING', true);
            commit('SET_ERROR', null);
            
            try {
                // Primeiro tenta carregar do LocalStorage
                const localTodos = localStorage.getItem('vue3-todos');
                
                if (localTodos) {
                    commit('SET_TODOS', JSON.parse(localTodos));
                } else {
                    // Se não houver no LocalStorage, busca da API mock
                    const apiTodos = await window.mockApi.getTodos();
                    commit('SET_TODOS', apiTodos);
                }
            } catch (error) {
                commit('SET_ERROR', 'Erro ao carregar tarefas');
                console.error('Erro:', error);
            } finally {
                commit('SET_LOADING', false);
            }
        },
        
        async addTodo({ commit }, todoData) {
            commit('SET_ERROR', null);
            
            try {
                // Primeiro adiciona localmente
                const newTodo = {
                    id: Date.now(),
                    title: todoData.title,
                    description: todoData.description || '',
                    completed: false,
                    priority: todoData.priority || 'medium',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                
                commit('ADD_TODO', newTodo);
                
                // Simula chamada à API
                await window.mockApi.addTodo(newTodo);
                
                return newTodo;
            } catch (error) {
                commit('SET_ERROR', 'Erro ao adicionar tarefa');
                throw error;
            }
        },
        
        async updateTodo({ commit }, todo) {
            commit('SET_ERROR', null);
            
            try {
                const updatedTodo = {
                    ...todo,
                    updatedAt: new Date().toISOString()
                };
                
                commit('UPDATE_TODO', updatedTodo);
                
                // Simula chamada à API
                await window.mockApi.updateTodo(updatedTodo);
                
                return updatedTodo;
            } catch (error) {
                commit('SET_ERROR', 'Erro ao atualizar tarefa');
                throw error;
            }
        },
        
        async deleteTodo({ commit }, todoId) {
            commit('SET_ERROR', null);
            
            try {
                commit('DELETE_TODO', todoId);
                
                // Simula chamada à API
                await window.mockApi.deleteTodo(todoId);
            } catch (error) {
                commit('SET_ERROR', 'Erro ao excluir tarefa');
                throw error;
            }
        },
        
        async toggleTodo({ commit, state }, todoId) {
            const todo = state.todos.find(t => t.id === todoId);
            if (todo) {
                const updatedTodo = {
                    ...todo,
                    completed: !todo.completed,
                    updatedAt: new Date().toISOString()
                };
                
                await this.dispatch('updateTodo', updatedTodo);
            }
        }
    },
    
    getters: {
        allTodos: state => state.todos,
        completedTodos: state => state.todos.filter(todo => todo.completed),
        incompleteTodos: state => state.todos.filter(todo => !todo.completed).length,
        todosByPriority: state => priority => 
            state.todos.filter(todo => todo.priority === priority),
        isLoading: state => state.loading,
        error: state => state.error
    }
});

// Export for use in app.js
window.store = store;
