import React from 'react'

interface StatsCardsProps {
    pendingTasks: number
    completedTasks: number
    totalTasks: number
}

export function StatsCards({ pendingTasks, completedTasks, totalTasks }: StatsCardsProps) {
    return (
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon pending">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
                    </svg>
                </div>
                <div className="stat-content">
                    <h3>{pendingTasks}</h3>
                    <p>Tarefas Pendentes</p>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon completed">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
                    </svg>
                </div>
                <div className="stat-content">
                    <h3>{completedTasks}</h3>
                    <p>Tarefas Concluídas</p>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon total">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor"/>
                    </svg>
                </div>
                <div className="stat-content">
                    <h3>{totalTasks}</h3>
                    <p>Total de Tarefas</p>
                </div>
            </div>
        </div>
    )
}

