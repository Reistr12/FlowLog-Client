import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTasks, updateTask, createTask, deleteTask } from '../../../services/tasks/integration'
import type { TaskFilters, UpdateTask, CreateTask } from '../../../services/tasks/types'

export function useTasks(filters: TaskFilters) {
    const navigate = useNavigate()
    const [tasks, setTasks] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>('')

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true)
                setError('')
                const token = localStorage.getItem('token')
                
                if (!token) {
                    navigate('/')
                    return
                }
                
                // Remove filtros vazios antes de enviar
                const activeFilters: TaskFilters = {}
                if (filters.TITLE) activeFilters.TITLE = filters.TITLE
                if (filters.DESCRIPTION) activeFilters.DESCRIPTION = filters.DESCRIPTION
                if (filters.TYPE) activeFilters.TYPE = filters.TYPE
                if (filters.FREQUENCY) activeFilters.FREQUENCY = filters.FREQUENCY
                if (filters.START_DATE) activeFilters.START_DATE = filters.START_DATE
                if (filters.END_DATE) activeFilters.END_DATE = filters.END_DATE
                if (filters.STREAK !== undefined && filters.STREAK !== null) activeFilters.STREAK = filters.STREAK
                
                const response = await getTasks(token, Object.keys(activeFilters).length > 0 ? activeFilters : undefined)
                
                // Verifica se a resposta tem o formato esperado
                if (response && Array.isArray(response.data)) {
                    setTasks(response.data)
                } else if (Array.isArray(response)) {
                    setTasks(response)
                } else {
                    setTasks([])
                    setError('Formato de resposta inesperado da API')
                }
            } catch (err) {
                console.error('Erro ao buscar tasks:', err)
                setError('Erro ao carregar tarefas. Tente novamente.')
                setTasks([]) 
            } finally {
                setLoading(false)
            }
        }
        fetchTasks()
    }, [navigate, filters])

    const updateTaskStatus = async (taskId: string, data: UpdateTask) => {
        try {
            const token = localStorage.getItem('token')
            if (!token) {
                navigate('/')
                return
            }

            await updateTask(token, taskId, data)
            
            setTasks((currentTasks) => {
                const updatedTask = { ...currentTasks.find(t => t.id === taskId), ...data }
                if (updatedTask.type === 'pontual') {
                    updatedTask.frequency = null
                }
                if (updatedTask.type === 'recorrente' && !updatedTask.frequency) {
                    updatedTask.frequency = 'daily'
                }
                return currentTasks.map(task => task.id === taskId ? updatedTask : task)
            })
            
            return tasks.find(t => t.id === taskId)
        } catch (err) {
            console.error('Erro ao atualizar task:', err)
            throw err
        }
    }

    const addTask = async (data: CreateTask) => {
        try {
            const token = localStorage.getItem('token')
            if (!token) {
                navigate('/')
                return
            }

            const response = await createTask(token, data)
            
            setTasks((currentTasks) => {
                if (response && response.data) {
                    return [...currentTasks, response.data]
                } else if (Array.isArray(response)) {
                    return [...currentTasks, ...response]
                } else {
                    return [...currentTasks, response]
                }
            })
            
            return response
        } catch (err) {
            console.error('Erro ao criar task:', err)
            throw err
        }
    }

    const removeTask = async (taskId: string) => {
        try {
            const token = localStorage.getItem('token')
            if (!token) {
                navigate('/')
                return
            }

            await deleteTask(token, taskId)
            setTasks((currentTasks) => currentTasks.filter(task => task.id !== taskId))
        } catch (err) {
            console.error('Erro ao deletar task:', err)
            throw err
        }
    }

    return {
        tasks,
        loading,
        error,
        updateTaskStatus,
        addTask,
        removeTask,
        setTasks
    }
}

