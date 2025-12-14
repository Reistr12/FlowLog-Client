import React from 'react'
import type { CreateTask } from '../../../services/tasks/types'

interface CreateTaskModalProps {
    newTask: CreateTask
    creating: boolean
    onTaskChange: (task: CreateTask) => void
    onCreate: () => void
    onClose: () => void
}

export function CreateTaskModal({ newTask, creating, onTaskChange, onCreate, onClose }: CreateTaskModalProps) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="task-details-modal create-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Nova Tarefa</h2>
                    <button className="close-modal-btn" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div className="modal-content">
                    <div className="detail-section">
                        <h3>Título *</h3>
                        <input
                            type="text"
                            placeholder="Digite o título da tarefa..."
                            value={newTask.title}
                            onChange={(e) => onTaskChange({ ...newTask, title: e.target.value })}
                            className="edit-input"
                        />
                    </div>

                    <div className="detail-section">
                        <h3>Descrição</h3>
                        <textarea
                            placeholder="Digite a descrição da tarefa..."
                            value={newTask.description || ''}
                            onChange={(e) => onTaskChange({ ...newTask, description: e.target.value })}
                            className="edit-input"
                            rows={4}
                        />
                    </div>

                    <div className="detail-grid">
                        <div className="detail-item">
                            <h4>Tipo *</h4>
                            <select
                                value={newTask.type}
                                onChange={(e) => {
                                    const type = e.target.value as 'recorrente' | 'pontual'
                                    onTaskChange({ 
                                        ...newTask, 
                                        type,
                                        // Remove frequência se mudar para pontual
                                        frequency: type === 'pontual' ? undefined : newTask.frequency
                                    })
                                }}
                                className="edit-input"
                            >
                                <option value="pontual">Pontual</option>
                                <option value="recorrente">Recorrente</option>
                            </select>
                        </div>

                        <div className="detail-item">
                            <h4>Frequência {newTask.type === 'recorrente' && '*'}</h4>
                            <select
                                value={newTask.frequency || ''}
                                onChange={(e) => onTaskChange({ ...newTask, frequency: e.target.value as 'daily' | 'weekly' | 'monthly' })}
                                className="edit-input"
                                disabled={newTask.type === 'pontual'}
                            >
                                <option value="">Selecione...</option>
                                <option value="daily">Diária</option>
                                <option value="weekly">Semanal</option>
                                <option value="monthly">Mensal</option>
                            </select>
                        </div>

                        <div className="detail-item">
                            <h4>Streak</h4>
                            <input
                                type="number"
                                placeholder="0"
                                value={newTask.streak || ''}
                                onChange={(e) => onTaskChange({ ...newTask, streak: e.target.value ? parseInt(e.target.value) : undefined })}
                                className="edit-input"
                                min="0"
                            />
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3>Datas</h3>
                        <div className="dates-grid">
                            <div className="date-item">
                                <strong>Data de Início:</strong>
                                <input
                                    type="datetime-local"
                                    value={newTask.startDate ? (typeof newTask.startDate === 'string' ? new Date(newTask.startDate).toISOString().slice(0, 16) : new Date(newTask.startDate).toISOString().slice(0, 16)) : ''}
                                    onChange={(e) => onTaskChange({ ...newTask, startDate: e.target.value ? new Date(e.target.value).toISOString() : undefined })}
                                    className="edit-input"
                                />
                            </div>
                            <div className="date-item">
                                <strong>Data de Término:</strong>
                                <input
                                    type="datetime-local"
                                    value={newTask.endDate ? (typeof newTask.endDate === 'string' ? new Date(newTask.endDate).toISOString().slice(0, 16) : new Date(newTask.endDate).toISOString().slice(0, 16)) : ''}
                                    onChange={(e) => onTaskChange({ ...newTask, endDate: e.target.value ? new Date(e.target.value).toISOString() : undefined })}
                                    className="edit-input"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button 
                            className="cancel-btn" 
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                        <button 
                            className="save-btn" 
                            onClick={onCreate}
                            disabled={creating || !newTask.title.trim() || (newTask.type === 'recorrente' && !newTask.frequency)}
                        >
                            {creating ? 'Criando...' : 'Criar Tarefa'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

