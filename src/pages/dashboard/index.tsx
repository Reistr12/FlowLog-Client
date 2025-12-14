import { useState } from 'react'
import './style.css'
import type { TaskFilters, CreateTask } from '../../services/tasks/types'
import { useAuth } from './hooks/useAuth'
import { useTasks } from './hooks/useTasks'
import { useTaskEditing } from './hooks/useTaskEditing'
import { DashboardHeader } from './components/DashboardHeader'
import { StatsCards } from './components/StatsCards'
import { TasksList } from './components/TasksList'
import { FiltersPanel } from './components/FiltersPanel'
import { TaskDetailsModal } from './components/TaskDetailsModal'
import { CreateTaskModal } from './components/CreateTaskModal'
import { CompleteTaskModal } from './components/CompleteTaskModal'

export function Dashboard() {
    const { userEmail, handleLogout } = useAuth()
    
    const [showFilters, setShowFilters] = useState<boolean>(false)
    const [selectedTask, setSelectedTask] = useState<any | null>(null)
    const [originalTask, setOriginalTask] = useState<any | null>(null)
    const [showTaskDetails, setShowTaskDetails] = useState<boolean>(false)
    const [showCreateModal, setShowCreateModal] = useState<boolean>(false)
    const [showCompleteModal, setShowCompleteModal] = useState<boolean>(false)
    const [taskToComplete, setTaskToComplete] = useState<any | null>(null)
    const [completing, setCompleting] = useState<boolean>(false)
    const [creating, setCreating] = useState<boolean>(false)
    
    const [filters, setFilters] = useState<TaskFilters>({
        TITLE: '',
        DESCRIPTION: '',
        TYPE: '',
        FREQUENCY: '',
        START_DATE: '',
        END_DATE: '',
        STREAK: undefined,
    })

    const [newTask, setNewTask] = useState<CreateTask>({
        title: '',
        description: '',
        type: 'pontual',
        frequency: undefined,
        startDate: undefined,
        endDate: undefined,
    })

    const { tasks, loading, error, updateTaskStatus, addTask, removeTask, setTasks } = useTasks(filters)
    
    const {
        editingField,
        editValues,
        saving,
        setEditValues,
        setSelectedTask: setEditingSelectedTask,
        handleStartEdit,
        handleCancelEdit,
        handleSaveField
    } = useTaskEditing(selectedTask, setSelectedTask, setTasks, originalTask, setOriginalTask)

    const pendingTasks = tasks.filter(task => task.status === 'pending').length
    const completedTasks = tasks.filter(task => task.status === 'completed').length

    const toggleTaskStatus = (id: string, e?: React.MouseEvent) => {
        // Previne o toggle se o clique foi no botão de menu
        if (e && (e.target as HTMLElement).closest('.task-menu-btn')) {
            return
        }
        
        const task = tasks.find(t => t.id === id)
        if (!task) return

        // Se a tarefa já está concluída, não permite alterar o status
        if (task.status === 'completed') {
            return
        }

        // Se está pendente, abre o modal de confirmação
        setTaskToComplete(task)
        setShowCompleteModal(true)
    }

    const handleConfirmComplete = async () => {
        if (!taskToComplete) return

        try {
            setCompleting(true)
            await updateTaskStatus(taskToComplete.id, { status: 'completed' })
            
            setShowCompleteModal(false)
            setTaskToComplete(null)
        } catch (err) {
            console.error('Erro ao completar task:', err)
            alert(`Erro ao marcar tarefa como concluída: ${(err as Error).message}`)
        } finally {
            setCompleting(false)
        }
    }


    const handleShowTaskDetails = (task: any, e: React.MouseEvent) => {
        e.stopPropagation()
        setSelectedTask(task)
        setOriginalTask({ ...task })
        setShowTaskDetails(true)
    }

    const handleCreateTask = async () => {
        try {
            setCreating(true)
            // Validação básica
            if (!newTask.title.trim()) {
                alert('O título é obrigatório')
                return
            }

            // Se tipo for recorrente, garante que tenha frequência
            if (newTask.type === 'recorrente' && !newTask.frequency) {
                alert('Tarefas recorrentes precisam ter uma frequência')
                return
            }

            await addTask(newTask)

            // Reseta o formulário e fecha o modal
            setNewTask({
                title: '',
                description: '',
                type: 'pontual',
                frequency: undefined,
                startDate: undefined,
                endDate: undefined,
            })
            setShowCreateModal(false)
        } catch (err) {
            console.error('Erro ao criar task:', err)
            alert(`Erro ao criar tarefa: ${(err as Error).message}`)
        } finally {
            setCreating(false)
        }
    }

    const handleDeleteTask = async () => {
        if (!selectedTask) return

        const confirmDelete = window.confirm(`Tem certeza que deseja deletar a tarefa "${selectedTask.title}"?`)
        if (!confirmDelete) return

        try {
            await removeTask(selectedTask.id)
            
            // Fecha o modal
            setShowTaskDetails(false)
            setSelectedTask(null)
        } catch (err) {
            console.error('Erro ao deletar task:', err)
            alert(`Erro ao deletar tarefa: ${(err as Error).message}`)
        }
    }

    const handleFilterChange = (key: keyof TaskFilters, value: string | number | undefined) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleClearFilters = () => {
        setFilters({
            TITLE: '',
            DESCRIPTION: '',
            TYPE: '',
            FREQUENCY: '',
            START_DATE: '',
            END_DATE: '',
            STREAK: undefined,
        })
    }

    const hasActiveFilters = () => {
        return !!(
            filters.TITLE || 
            filters.DESCRIPTION || 
            filters.TYPE || 
            filters.FREQUENCY || 
            filters.START_DATE || 
            filters.END_DATE || 
            (filters.STREAK !== undefined && filters.STREAK !== null)
        )
    }

    return (
        <div className="dashboard-container">
            <DashboardHeader userEmail={userEmail} onLogout={handleLogout} />

            <main className="dashboard-main">
                <StatsCards 
                    pendingTasks={pendingTasks}
                    completedTasks={completedTasks}
                    totalTasks={tasks.length}
                />

                <div className="tasks-section">
                    <div className="section-header">
                        <h2>Suas Tarefas</h2>
                        <div className="header-actions">
                            <button 
                                className={`filter-btn ${hasActiveFilters() ? 'active' : ''}`}
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" fill="currentColor"/>
                                </svg>
                                Filtros
                                {hasActiveFilters() && <span className="filter-badge"></span>}
                            </button>
                            <button className="add-task-btn" onClick={() => setShowCreateModal(true)}>
                                + Nova Tarefa
                            </button>
                        </div>
                    </div>

                    {showFilters && (
                        <FiltersPanel
                            filters={filters}
                            onFilterChange={(key, value) => handleFilterChange(key as keyof TaskFilters, value)}
                            onClearFilters={handleClearFilters}
                            onClose={() => setShowFilters(false)}
                        />
                    )}

                    <div className="tasks-list">
                        <TasksList
                            tasks={tasks}
                            loading={loading}
                            error={error}
                            onTaskClick={(taskId, e) => toggleTaskStatus(taskId, e)}
                            onTaskMenuClick={handleShowTaskDetails}
                        />
                    </div>
                </div>
            </main>

            {showTaskDetails && selectedTask && (
                <TaskDetailsModal
                    task={selectedTask}
                    editingField={editingField}
                    editValues={editValues}
                    saving={saving}
                    onClose={() => {
                        setShowTaskDetails(false)
                        setSelectedTask(null)
                        setOriginalTask(null)
                    }}
                    onStartEdit={handleStartEdit}
                    onCancelEdit={handleCancelEdit}
                    onSaveField={handleSaveField}
                    onEditValuesChange={setEditValues}
                    onSelectedTaskChange={(task) => {
                        setSelectedTask(task)
                        setEditingSelectedTask(task)
                    }}
                    onDelete={handleDeleteTask}
                />
            )}

            {showCreateModal && (
                <CreateTaskModal
                    newTask={newTask}
                    creating={creating}
                    onTaskChange={setNewTask}
                    onCreate={handleCreateTask}
                    onClose={() => {
                        setShowCreateModal(false)
                        setNewTask({
                            title: '',
                            description: '',
                            type: 'pontual',
                            frequency: undefined,
                            startDate: undefined,
                            endDate: undefined,
                        })
                    }}
                />
            )}

            {showCompleteModal && taskToComplete && (
                <CompleteTaskModal
                    task={taskToComplete}
                    completing={completing}
                    onConfirm={handleConfirmComplete}
                    onCancel={() => {
                        setShowCompleteModal(false)
                        setTaskToComplete(null)
                    }}
                />
            )}
        </div>
    )
}
