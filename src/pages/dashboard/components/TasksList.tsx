import React from 'react'

interface TasksListProps {
    tasks: any[]
    loading: boolean
    error: string
    onTaskClick: (taskId: string, e: React.MouseEvent) => void
    onTaskMenuClick: (task: any, e: React.MouseEvent) => void
}

export function TasksList({ tasks, loading, error, onTaskClick, onTaskMenuClick }: TasksListProps) {
    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#6B7280' }}>
                Carregando tarefas...
            </div>
        )
    }

    if (error) {
        return (
            <div style={{ 
                background: '#FEE2E2', 
                color: '#EF4444', 
                padding: '1rem', 
                borderRadius: '8px',
                marginBottom: '1rem'
            }}>
                {error}
            </div>
        )
    }

    if (tasks.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#6B7280' }}>
                Nenhuma tarefa encontrada. Crie sua primeira tarefa!
            </div>
        )
    }

    return (
        <>
            {tasks.map(task => (
                <div 
                    key={task.id} 
                    className={`task-item ${task.status} ${task.priority || ''}`}
                    onClick={(e) => {
                        // Tarefas concluídas não podem ser clicadas para alterar status
                        if (task.status !== 'completed') {
                            onTaskClick(task.id, e)
                        }
                    }}
                    style={{ cursor: task.status === 'completed' ? 'default' : 'pointer' }}
                >
                    <div className="task-checkbox">
                        {task.status === 'completed' && (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
                            </svg>
                        )}
                    </div>
                    <div className="task-content">
                        <h3 className={task.status === 'completed' ? 'completed' : ''}>
                            {task.title}
                        </h3>
                    </div>
                    <button 
                        className="task-menu-btn"
                        onClick={(e) => onTaskMenuClick(task, e)}
                        title="Ver detalhes"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="5" r="2" fill="currentColor"/>
                            <circle cx="12" cy="12" r="2" fill="currentColor"/>
                            <circle cx="12" cy="19" r="2" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            ))}
        </>
    )
}

