// ConfirmationModal Component
const ConfirmationModal = {
    template: `
        <div class="modal fade" id="confirmationModal" tabindex="-1" aria-labelledby="confirmationModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="confirmationModalLabel">
                            <i :class="iconClass" class="me-2"></i>
                            {{ title }}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="d-flex align-items-center mb-3">
                            <div class="me-3">
                                <i :class="iconClass + ' display-6 text-' + colorClass"></i>
                            </div>
                            <div>
                                <h6 class="mb-1">{{ message }}</h6>
                                <p class="text-muted small mb-0" v-if="details">{{ details }}</p>
                            </div>
                        </div>
                        <div class="alert alert-warning small" v-if="warning">
                            <i class="bi bi-exclamation-triangle me-1"></i>
                            {{ warning }}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                            <i class="bi bi-x-lg me-1"></i>
                            {{ cancelText }}
                        </button>
                        <button 
                            type="button" 
                            class="btn" 
                            :class="'btn-' + colorClass"
                            @click="confirm"
                            data-bs-dismiss="modal"
                            :disabled="loading"
                        >
                            <i :class="confirmIconClass" class="me-1"></i>
                            {{ confirmText }}
                            <span v-if="loading" class="spinner-border spinner-border-sm ms-2"></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    props: {
        title: {
            type: String,
            default: 'Confirmação'
        },
        message: {
            type: String,
            required: true
        },
        details: {
            type: String,
            default: ''
        },
        warning: {
            type: String,
            default: ''
        },
        cancelText: {
            type: String,
            default: 'Cancelar'
        },
        confirmText: {
            type: String,
            default: 'Confirmar'
        },
        type: {
            type: String,
            default: 'warning', // 'warning', 'danger', 'info', 'success'
            validator: value => ['warning', 'danger', 'info', 'success'].includes(value)
        },
        loading: {
            type: Boolean,
            default: false
        }
    },
    
    computed: {
        iconClass() {
            const icons = {
                warning: 'bi bi-exclamation-triangle',
                danger: 'bi bi-trash',
                info: 'bi bi-info-circle',
                success: 'bi bi-check-circle'
            };
            return icons[this.type] || icons.warning;
        },
        
        colorClass() {
            const colors = {
                warning: 'warning',
                danger: 'danger',
                info: 'info',
                success: 'success'
            };
            return colors[this.type] || colors.warning;
        },
        
        confirmIconClass() {
            const icons = {
                warning: 'bi bi-check-lg',
                danger: 'bi bi-trash',
                info: 'bi bi-check-lg',
                success: 'bi bi-check-lg'
            };
            return icons[this.type] || icons.warning;
        }
    },
    
    methods: {
        show() {
            const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
            modal.show();
        },
        
        hide() {
            const modal = bootstrap.Modal.getInstance(document.getElementById('confirmationModal'));
            if (modal) {
                modal.hide();
            }
        },
        
        confirm() {
            this.$emit('confirm');
        }
    }
};

// Export for global use
window.ConfirmationModal = ConfirmationModal;
