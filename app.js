// Main Application with Composition API
const { createApp, computed, ref, onMounted } = Vue;

// Create the app
const app = createApp({
    setup() {
        const darkTheme = ref(false);
        const currentYear = new Date().getFullYear();
        
        // Computed properties
        const incompleteTodos = computed(() => {
            return store.getters.incompleteTodos;
        });
        
        const themeIcon = computed(() => {
            return darkTheme.value ? 'bi-sun' : 'bi-moon';
        });
        
        // Methods
        const toggleTheme = () => {
            darkTheme.value = !darkTheme.value;
            if (darkTheme.value) {
                document.body.classList.add('dark-mode');
                const footer = document.querySelector('footer');
                if (footer) {
                    footer.classList.remove('bg-light');
                    footer.classList.add('bg-dark');
                }
            } else {
                document.body.classList.remove('dark-mode');
                const footer = document.querySelector('footer');
                if (footer) {
                    footer.classList.remove('bg-dark');
                    footer.classList.add('bg-light');
                }
            }
        };
        
        // Lifecycle
        onMounted(() => {
            // Carregar todos do LocalStorage
            store.dispatch('fetchTodos');
        });
        
        return {
            darkTheme,
            currentYear,
            incompleteTodos,
            themeIcon,
            toggleTheme
        };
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
// No app.js, adicione após os outros componentes:
app.component('ConfirmationModal', ConfirmationModal);

// Mount the app
app.mount('#app');

console.log('Todo List Vue 3 App initialized');
