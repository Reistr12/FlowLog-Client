interface CompleteTaskModalProps {
    task: any
    completing: boolean
    onConfirm: () => void
    onCancel: () => void
}

export function CompleteTaskModal({ task, completing, onConfirm, onCancel }: CompleteTaskModalProps) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="task-details-modal complete-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Confirmar Conclusão</h2>
                    <button className="close-modal-btn" onClick={onCancel}>
                        ✕
                    </button>
                </div>
                <div className="modal-content">
                    <div className="complete-question">
                        <h3>Você já concluiu a tarefa hoje?</h3>
                        <p className="task-title-preview">{task.title}</p>
                        <h5 style={{ color: 'red', marginTop: '5px'}}>essa ação não poderá ser desfeita</h5>
                    </div>
                    <div className="complete-actions">
                        <button 
                            className="complete-yes-btn" 
                            onClick={onConfirm}
                            disabled={completing}
                        >
                            {completing ? 'Processando...' : 'Sim, concluí hoje'}
                        </button>
                        <button 
                            className="complete-no-btn" 
                            onClick={onCancel}
                            disabled={completing}
                        >
                            Não, ainda não concluí
                        </button>
                        <button 
                            className="cancel-btn" 
                            onClick={onCancel}
                            disabled={completing}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

