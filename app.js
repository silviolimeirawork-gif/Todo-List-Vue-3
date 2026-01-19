// Main Application
const { createApp } = Vue;

// Create the app
const app = createApp({
    data() {
        return {
            darkTheme: localStorage.getItem('darkTheme') === 'true',
            currentYear: new Date().getFullYear()
        };
    },
    
    computed: {
        incompleteTodos() {
            return store.getters.incompleteTodos;
        },
        
        themeIcon() {
            return this.darkTheme ? 'bi-sun' : 'bi-moon';
        }
    },
    
    methods: {
        toggleTheme() {
            this.darkTheme = !this.darkTheme;
            localStorage.setItem('darkTheme', this.darkTheme);
            this.applyTheme();
        },
        
        applyTheme() {
            if (this.darkTheme) {
                document.body.classList.add('dark-mode');
                const footer = document.querySelector('footer');
                if (footer) {
                    footer.classList.remove('bg-light');
                    footer.classList.add('bg-dark');
                }
                
                // Update all badges with bg-light
                document.querySelectorAll('.badge.bg-light').forEach(badge => {
                    badge.classList.remove('bg-light');
                    badge.classList.add('bg-secondary');
                });
                
            } else {
                document.body.classList.remove('dark-mode');
                const footer = document.querySelector('footer');
                if (footer) {
                    footer.classList.remove('bg-dark');
                    footer.classList.add('bg-light');
                }
                
                // Restore badges with bg-light
                document.querySelectorAll('.badge.bg-secondary').forEach(badge => {
                    if (badge.textContent.includes('Alta') || 
                        badge.textContent.includes('Média') || 
                        badge.textContent.includes('Baixa')) {
                        return; // Don't change priority badges
                    }
                    badge.classList.remove('bg-secondary');
                    badge.classList.add('bg-light');
                });
            }
        }
    },
    
    mounted() {
        // Apply saved theme
        this.applyTheme();
        
        // Carregar todos do LocalStorage
        store.dispatch('fetchTodos');
    }
});

// Use Vuex and Vue Router
app.use(store);
app.use(router);

// Register components globally
app.component('TodoList', TodoList);
app.component('TodoItem', TodoItem);
app.component('AddTodo', AddTodo);
app.component('AboutPage', AboutPage);
app.component('ConfirmationModal', ConfirmationModal);

// Mount the app
app.mount('#app');

console.log('Todo List Vue 3 App initialized');
