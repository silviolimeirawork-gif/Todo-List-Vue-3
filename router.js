// Vue Router Configuration
const { createRouter, createWebHashHistory } = VueRouter;

// Define routes
const routes = [
    {
        path: '/',
        name: 'Home',
        component: {
            template: `
                <div class="row justify-content-center">
                    <div class="col-md-8 col-lg-6">
                        <div class="card shadow">
                            <div class="card-header bg-white">
                                <h4 class="mb-0">
                                    <i class="bi bi-check2-square me-2"></i>
                                    Minhas Tarefas
                                </h4>
                            </div>
                            <div class="card-body">
                                <add-todo></add-todo>
                                <todo-list></todo-list>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }
    },
    {
        path: '/about',
        name: 'About',
        component: {
            template: '<about-page></about-page>'
        }
    }
];

// Create router instance
const router = createRouter({
    history: createWebHashHistory(),
    routes
});

// Export for use in app.js
window.router = router;
