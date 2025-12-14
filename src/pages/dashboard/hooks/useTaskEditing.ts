import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type React from 'react'
import { updateTask } from '../../../services/tasks/integration'
import type { UpdateTask } from '../../../services/tasks/types'

export function useTaskEditing(
    selectedTask: any,
    setSelectedTask: (task: any) => void,
    setTasks: React.Dispatch<React.SetStateAction<any[]>>,
    originalTask: any,
    setOriginalTask: (task: any) => void
) {
    const navigate = useNavigate()
    const [editingField, setEditingField] = useState<string | null>(null)
    const [editValues, setEditValues] = useState<any>({})
    const [saving, setSaving] = useState<boolean>(false)

    const handleStartEdit = (field: string, currentValue: any) => {
        setEditingField(field)
        // Converte datas para formato datetime-local se necessário
        let value = currentValue
        if ((field === 'startDate' || field === 'endDate') && currentValue) {
            const date = new Date(currentValue)
            value = date.toISOString().slice(0, 16)
        }
        setEditValues({
            ...editValues,
            [field]: value
        })
    }

    const handleCancelEdit = () => {
        setEditingField(null)
        setEditValues({})
        // Restaura o estado original da task se existir
        if (originalTask) {
            setSelectedTask({ ...originalTask })
        }
    }

    const handleSaveField = async (field: string) => {
        try {
            setSaving(true)
            const token = localStorage.getItem('token')
            if (!token || !selectedTask) return

            const updateData: UpdateTask = {
                [field]: editValues[field]
            }

            // Se o tipo mudou para "pontual", remove a frequência
            if (field === 'type' && editValues[field] === 'pontual') {
                updateData.frequency = undefined
            }

            // Se o tipo mudou para "recorrente" e não há frequência, define uma padrão
            if (field === 'type' && editValues[field] === 'recorrente' && !selectedTask.frequency) {
                updateData.frequency = 'daily'
            }

            // Tratamento especial para campos de data
            if (field === 'startDate' || field === 'endDate') {
                if (editValues[field] && editValues[field] !== '') {
                    const dateValue = new Date(editValues[field])
                    updateData[field as 'startDate' | 'endDate'] = dateValue.toISOString()
                } else if (field === 'endDate') {
                    // Permite endDate ser null
                    updateData.endDate = null as any
                }
            }

            // Tratamento especial para streak (número)
            if (field === 'streak') {
                updateData.streak = parseInt(editValues[field]) || 0
            }

            await updateTask(token, selectedTask.id, updateData)
            
            // Atualiza a task local e a lista
            const updatedTask = { ...selectedTask, ...updateData }
            // Remove frequência se tipo for pontual
            if (updatedTask.type === 'pontual') {
                updatedTask.frequency = null
            }
            // Garante frequência padrão se tipo for recorrente e não houver frequência
            if (updatedTask.type === 'recorrente' && !updatedTask.frequency) {
                updatedTask.frequency = 'daily'
            }
            setSelectedTask(updatedTask)
            setOriginalTask({ ...updatedTask }) // Atualiza o estado original também
            setTasks((tasks: any[]) => tasks.map(task => task.id === selectedTask.id ? updatedTask : task))
            
            setEditingField(null)
            setEditValues({})
        } catch (err) {
            console.error('Erro ao atualizar task:', err)
            alert(`Erro ao atualizar: ${(err as Error).message}`)
        } finally {
            setSaving(false)
        }
    }

    return {
        editingField,
        editValues,
        saving,
        setEditValues,
        setSelectedTask,
        handleStartEdit,
        handleCancelEdit,
        handleSaveField
    }
}

