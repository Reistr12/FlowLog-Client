import React from 'react'
import type { TaskFilters } from '../../../services/tasks/types'

interface FiltersPanelProps {
    filters: TaskFilters
    onFilterChange: (key: keyof TaskFilters, value: string | number | undefined) => void
    onClearFilters: () => void
    onClose: () => void
}

export function FiltersPanel({ filters, onFilterChange, onClearFilters, onClose }: FiltersPanelProps) {
    return (
        <div className="filters-panel">
            <div className="filters-header">
                <h3>Filtros</h3>
                <button className="close-filters-btn" onClick={onClose}>
                    ✕
                </button>
            </div>
            <div className="filters-content">
                <div className="filter-row">
                    <div className="filter-group">
                        <label>Título</label>
                        <input
                            type="text"
                            placeholder="Buscar por título..."
                            value={filters.TITLE || ''}
                            onChange={(e) => onFilterChange('TITLE', e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Descrição</label>
                        <input
                            type="text"
                            placeholder="Buscar por descrição..."
                            value={filters.DESCRIPTION || ''}
                            onChange={(e) => onFilterChange('DESCRIPTION', e.target.value)}
                        />
                    </div>
                </div>
                
                <div className="filter-row">
                    <div className="filter-group">
                        <label>Tipo</label>
                        <input
                            type="text"
                            placeholder="Filtrar por tipo..."
                            value={filters.TYPE || ''}
                            onChange={(e) => onFilterChange('TYPE', e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Frequência</label>
                        <input
                            type="text"
                            placeholder="Filtrar por frequência..."
                            value={filters.FREQUENCY || ''}
                            onChange={(e) => onFilterChange('FREQUENCY', e.target.value)}
                        />
                    </div>
                </div>

                <div className="filter-row">
                    <div className="filter-group">
                        <label>Data Início</label>
                        <input
                            type="date"
                            value={filters.START_DATE && typeof filters.START_DATE === 'string' ? filters.START_DATE : ''}
                            onChange={(e) => onFilterChange('START_DATE', e.target.value || undefined)}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Data Fim</label>
                        <input
                            type="date"
                            value={filters.END_DATE && typeof filters.END_DATE === 'string' ? filters.END_DATE : ''}
                            onChange={(e) => onFilterChange('END_DATE', e.target.value || undefined)}
                        />
                    </div>
                </div>

                <div className="filter-row">
                    <div className="filter-group">
                        <label>Streak (sequência)</label>
                        <input
                            type="number"
                            placeholder="Filtrar por streak..."
                            value={filters.STREAK || ''}
                            onChange={(e) => onFilterChange('STREAK', e.target.value ? parseInt(e.target.value) : undefined)}
                            min="0"
                        />
                    </div>
                </div>

                <div className="filters-actions">
                    <button className="clear-filters-btn" onClick={onClearFilters}>
                        Limpar Filtros
                    </button>
                </div>
            </div>
        </div>
    )
}

