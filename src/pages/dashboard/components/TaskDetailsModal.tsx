import React from 'react'
import { formatDate, translateType, translateFrequency } from '../utils/formatters'

interface TaskDetailsModalProps {
    task: any
    editingField: string | null
    editValues: any
    saving: boolean
    onClose: () => void
    onStartEdit: (field: string, value: any) => void
    onCancelEdit: () => void
    onSaveField: (field: string) => void
    onEditValuesChange: (values: any) => void
    onSelectedTaskChange: (task: any) => void
    onDelete: () => void
}

export function TaskDetailsModal({
    task,
    editingField,
    editValues,
    saving,
    onClose,
    onStartEdit,
    onCancelEdit,
    onSaveField,
    onEditValuesChange,
    onSelectedTaskChange,
    onDelete
}: TaskDetailsModalProps) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="task-details-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Detalhes da Tarefa</h2>
                    <button className="close-modal-btn" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div className="modal-content">
                    <div className="detail-section">
                        <h3>Título</h3>
                        {editingField === 'title' ? (
                            <div className="edit-field">
                                <input
                                    type="text"
                                    value={editValues.title || task.title}
                                    onChange={(e) => onEditValuesChange({ ...editValues, title: e.target.value })}
                                    className="edit-input"
                                    autoFocus
                                />
                                <div className="edit-actions">
                                    <button 
                                        className="save-btn" 
                                        onClick={() => onSaveField('title')}
                                        disabled={saving}
                                    >
                                        {saving ? 'Salvando...' : 'Salvar'}
                                    </button>
                                    <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                </div>
                            </div>
                        ) : (
                            <p onClick={() => onStartEdit('title', task.title)} className="editable-field">
                                {task.title}
                            </p>
                        )}
                    </div>

                    <div className="detail-section">
                        <h3>Descrição</h3>
                        {editingField === 'description' ? (
                            <div className="edit-field">
                                <textarea
                                    value={editValues.description !== undefined ? editValues.description : (task.description || '')}
                                    onChange={(e) => onEditValuesChange({ ...editValues, description: e.target.value })}
                                    className="edit-input"
                                    rows={4}
                                    autoFocus
                                />
                                <div className="edit-actions">
                                    <button 
                                        className="save-btn" 
                                        onClick={() => onSaveField('description')}
                                        disabled={saving}
                                    >
                                        {saving ? 'Salvando...' : 'Salvar'}
                                    </button>
                                    <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                </div>
                            </div>
                        ) : (
                            <p onClick={() => onStartEdit('description', task.description || '')} className="editable-field">
                                {task.description || 'Sem descrição'}
                            </p>
                        )}
                    </div>

                    <div className="detail-grid">
                        <div className="detail-item">
                            <h4>Tipo</h4>
                            {editingField === 'type' ? (
                                <div className="edit-field">
                                    <select
                                        value={editValues.type !== undefined ? editValues.type : task.type}
                                        onChange={(e) => {
                                            const newType = e.target.value
                                            onEditValuesChange({ ...editValues, type: newType })
                                            
                                            // Atualiza temporariamente o selectedTask para refletir a mudança visual
                                            onSelectedTaskChange({ ...task, type: newType })
                                            
                                            // Se mudou para recorrente e não há frequência, define padrão
                                            if (newType === 'recorrente' && !task.frequency) {
                                                onEditValuesChange((prev: any) => ({ ...prev, type: newType, frequency: 'daily' }))
                                                onSelectedTaskChange((prev: any) => ({ ...prev, type: newType, frequency: 'daily' }))
                                            }
                                            // Se mudou para pontual, remove frequência
                                            if (newType === 'pontual') {
                                                onEditValuesChange((prev: any) => {
                                                    const { frequency, ...rest } = prev
                                                    return { ...rest, type: newType }
                                                })
                                                onSelectedTaskChange((prev: any) => ({ ...prev, type: newType, frequency: null }))
                                            }
                                        }}
                                        className="edit-input"
                                        autoFocus
                                    >
                                        <option value="recorrente">Recorrente</option>
                                        <option value="pontual">Pontual</option>
                                    </select>
                                    <div className="edit-actions">
                                        <button 
                                            className="save-btn" 
                                            onClick={() => onSaveField('type')}
                                            disabled={saving}
                                        >
                                            {saving ? 'Salvando...' : 'Salvar'}
                                        </button>
                                        <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                    </div>
                                </div>
                            ) : (
                                <span 
                                    className="detail-badge type editable-badge" 
                                    onClick={() => onStartEdit('type', task.type)}
                                >
                                    {translateType(task.type)}
                                </span>
                            )}
                        </div>

                        <div className="detail-item">
                            <h4>Frequência</h4>
                            {editingField === 'frequency' ? (
                                <div className="edit-field">
                                    <select
                                        value={editValues.frequency !== undefined ? editValues.frequency : (task.frequency || 'daily')}
                                        onChange={(e) => onEditValuesChange({ ...editValues, frequency: e.target.value })}
                                        className="edit-input"
                                        autoFocus
                                        disabled={task.type === 'pontual'}
                                    >
                                        <option value="">Selecione...</option>
                                        <option value="daily">Diária</option>
                                        <option value="weekly">Semanal</option>
                                        <option value="monthly">Mensal</option>
                                    </select>
                                    <div className="edit-actions">
                                        <button 
                                            className="save-btn" 
                                            onClick={() => onSaveField('frequency')}
                                            disabled={saving || task.type === 'pontual' || !editValues.frequency}
                                        >
                                            {saving ? 'Salvando...' : 'Salvar'}
                                        </button>
                                        <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                    </div>
                                </div>
                            ) : (
                                <span 
                                    className={`detail-badge frequency editable-badge ${task.type !== 'recorrente' ? 'disabled' : ''}`}
                                    onClick={() => {
                                        if (task.type === 'recorrente') {
                                            onStartEdit('frequency', task.frequency || 'daily')
                                        }
                                    }}
                                >
                                    {task.type === 'recorrente' 
                                        ? translateFrequency(task.frequency || 'daily')
                                        : 'N/A'
                                    }
                                </span>
                            )}
                        </div>

                        <div className="detail-item">
                            <h4>Status</h4>
                            {editingField === 'status' ? (
                                <div className="edit-field">
                                    <select
                                        value={editValues.status !== undefined ? editValues.status : task.status}
                                        onChange={(e) => onEditValuesChange({ ...editValues, status: e.target.value })}
                                        className="edit-input"
                                        autoFocus
                                        disabled={task.status === 'completed'}
                                    >
                                        <option value="pending">Pendente</option>
                                        <option value="completed">Concluída</option>
                                        <option value="missed">Perdida</option>
                                    </select>
                                    <div className="edit-actions">
                                        <button 
                                            className="save-btn" 
                                            onClick={() => onSaveField('status')}
                                            disabled={saving || task.status === 'completed'}
                                        >
                                            {saving ? 'Salvando...' : 'Salvar'}
                                        </button>
                                        <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                    </div>
                                </div>
                            ) : (
                                <span 
                                    className={`detail-badge ${task.status === 'completed' ? 'completed' : task.status === 'missed' ? 'missed' : 'pending'} ${task.status === 'completed' ? '' : 'editable-badge'}`}
                                    onClick={() => {
                                        if (task.status !== 'completed') {
                                            onStartEdit('status', task.status)
                                        }
                                    }}
                                    style={{ cursor: task.status === 'completed' ? 'not-allowed' : 'pointer' }}
                                >
                                    {task.status === 'completed' ? 'Concluída' : task.status === 'missed' ? 'Perdida' : 'Pendente'}
                                </span>
                            )}
                        </div>

                        <div className="detail-item">
                            <h4>Streak</h4>
                            {editingField === 'streak' ? (
                                <div className="edit-field">
                                    <input
                                        type="number"
                                        value={editValues.streak !== undefined ? editValues.streak : (task.streak || 0)}
                                        onChange={(e) => onEditValuesChange({ ...editValues, streak: parseInt(e.target.value) || 0 })}
                                        className="edit-input"
                                        min="0"
                                        autoFocus
                                    />
                                    <div className="edit-actions">
                                        <button 
                                            className="save-btn" 
                                            onClick={() => onSaveField('streak')}
                                            disabled={saving}
                                        >
                                            {saving ? 'Salvando...' : 'Salvar'}
                                        </button>
                                        <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                    </div>
                                </div>
                            ) : (
                                <span 
                                    className="detail-value editable-value" 
                                    onClick={() => onStartEdit('streak', task.streak || 0)}
                                >
                                    {task.streak || 0}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3>Datas</h3>
                        <div className="dates-grid">
                            <div className="date-item">
                                <strong>Data de Início:</strong>
                                {editingField === 'startDate' ? (
                                    <div className="edit-field">
                                        <input
                                            type="datetime-local"
                                            value={editValues.startDate !== undefined ? editValues.startDate : (task.startDate ? new Date(task.startDate).toISOString().slice(0, 16) : '')}
                                            onChange={(e) => onEditValuesChange({ ...editValues, startDate: e.target.value })}
                                            className="edit-input"
                                            autoFocus
                                        />
                                        <div className="edit-actions">
                                            <button 
                                                className="save-btn" 
                                                onClick={() => onSaveField('startDate')}
                                                disabled={saving}
                                            >
                                                {saving ? 'Salvando...' : 'Salvar'}
                                            </button>
                                            <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                        </div>
                                    </div>
                                ) : (
                                    <span 
                                        className="editable-field" 
                                        onClick={() => onStartEdit('startDate', task.startDate ? new Date(task.startDate).toISOString().slice(0, 16) : '')}
                                    >
                                        {formatDate(task.startDate)}
                                    </span>
                                )}
                            </div>
                            <div className="date-item">
                                <strong>Data de Término:</strong>
                                {editingField === 'endDate' ? (
                                    <div className="edit-field">
                                        <input
                                            type="datetime-local"
                                            value={editValues.endDate !== undefined ? editValues.endDate : (task.endDate ? new Date(task.endDate).toISOString().slice(0, 16) : '')}
                                            onChange={(e) => onEditValuesChange({ ...editValues, endDate: e.target.value || null })}
                                            className="edit-input"
                                            autoFocus
                                        />
                                        <div className="edit-actions">
                                            <button 
                                                className="save-btn" 
                                                onClick={() => onSaveField('endDate')}
                                                disabled={saving}
                                            >
                                                {saving ? 'Salvando...' : 'Salvar'}
                                            </button>
                                            <button className="cancel-btn" onClick={onCancelEdit}>Cancelar</button>
                                        </div>
                                    </div>
                                ) : (
                                    <span 
                                        className="editable-field" 
                                        onClick={() => onStartEdit('endDate', task.endDate ? new Date(task.endDate).toISOString().slice(0, 16) : '')}
                                    >
                                        {formatDate(task.endDate)}
                                    </span>
                                )}
                            </div>
                            <div className="date-item">
                                <strong>Criada em:</strong>
                                <span>{formatDate(task.createdAt)}</span>
                            </div>
                            <div className="date-item">
                                <strong>Atualizada em:</strong>
                                <span>{formatDate(task.updatedAt)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button 
                            className="delete-task-btn" 
                            onClick={onDelete}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
                            </svg>
                            Deletar Tarefa
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

