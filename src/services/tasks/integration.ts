import type { TaskFilters, UpdateTask, CreateTask } from './types'

export async function getTasks(token: string, filters?: TaskFilters) {
    const isDevelopment = import.meta.env.DEV
    const apiBaseUrl = isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000')
    
    const queryParams = new URLSearchParams()
    if (filters) {
        if (filters.TITLE) queryParams.append('TITLE', filters.TITLE)
        if (filters.DESCRIPTION) queryParams.append('DESCRIPTION', filters.DESCRIPTION)
        if (filters.TYPE) queryParams.append('TYPE', filters.TYPE)
        if (filters.FREQUENCY) queryParams.append('FREQUENCY', filters.FREQUENCY)
        if (filters.START_DATE) {
            const startDate = filters.START_DATE instanceof Date 
                ? filters.START_DATE.toISOString() 
                : filters.START_DATE
            queryParams.append('START_DATE', startDate)
        }
        if (filters.END_DATE) {
            const endDate = filters.END_DATE instanceof Date 
                ? filters.END_DATE.toISOString() 
                : filters.END_DATE
            queryParams.append('END_DATE', endDate)
        }
        if (filters.STREAK !== undefined) queryParams.append('STREAK', filters.STREAK.toString())
    }
    
    const queryString = queryParams.toString()
    const url = `${apiBaseUrl}/tasks${queryString ? `?${queryString}` : ''}`
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erro ao buscar tarefas' }))
        throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
}

export async function updateTask(token: string, taskId: string, data: UpdateTask) {
    const isDevelopment = import.meta.env.DEV
    const apiBaseUrl = isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000')
    
    const url = `${apiBaseUrl}/tasks/${taskId}`
    
    // Prepara os dados para envio
    const payload: any = {}
    if (data.title !== undefined) payload.title = data.title
    if (data.description !== undefined) payload.description = data.description
    if (data.type !== undefined) payload.type = data.type
    if (data.frequency !== undefined) payload.frequency = data.frequency
    if (data.status !== undefined) payload.status = data.status
    if (data.streak !== undefined) payload.streak = data.streak
    if (data.startDate !== undefined) {
        payload.startDate = data.startDate instanceof Date 
            ? data.startDate.toISOString() 
            : data.startDate
    }
    if (data.endDate !== undefined) {
        payload.endDate = data.endDate instanceof Date 
            ? data.endDate.toISOString() 
            : data.endDate
    }
    
    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erro ao atualizar tarefa' }))
        throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
}

export async function createTask(token: string, data: CreateTask) {
    const isDevelopment = import.meta.env.DEV
    const apiBaseUrl = isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000')
    
    const url = `${apiBaseUrl}/tasks`
    
    // Prepara os dados para envio
    const payload: any = {
        title: data.title,
        type: data.type,
    }
    
    if (data.description !== undefined) payload.description = data.description
    if (data.frequency !== undefined) payload.frequency = data.frequency
    if (data.streak !== undefined) payload.streak = data.streak
    if (data.startDate !== undefined) {
        payload.startDate = data.startDate instanceof Date 
            ? data.startDate.toISOString() 
            : data.startDate
    }
    if (data.endDate !== undefined) {
        payload.endDate = data.endDate instanceof Date 
            ? data.endDate.toISOString() 
            : data.endDate
    }
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erro ao criar tarefa' }))
        throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
}

export async function deleteTask(token: string, taskId: string) {
    const isDevelopment = import.meta.env.DEV
    const apiBaseUrl = isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000')
    
    const url = `${apiBaseUrl}/tasks/${taskId}`
    
    const response = await fetch(url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erro ao deletar tarefa' }))
        throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
}