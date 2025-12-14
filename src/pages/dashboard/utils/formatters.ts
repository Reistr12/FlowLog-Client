export function formatDate(dateString: string | null): string {
    if (!dateString) return 'Não definida'
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

export function translateType(type: string): string {
    const types: { [key: string]: string } = {
        'recorrente': 'Recorrente',
        'pontual': 'Pontual',
        'única': 'Única',
        'evento': 'Evento'
    }
    return types[type] || type
}

export function translateFrequency(frequency: string): string {
    const frequencies: { [key: string]: string } = {
        'daily': 'Diária',
        'weekly': 'Semanal',
        'monthly': 'Mensal',
        'yearly': 'Anual'
    }
    return frequencies[frequency] || frequency
}

