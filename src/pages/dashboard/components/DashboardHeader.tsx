import React from 'react'

interface DashboardHeaderProps {
    userEmail: string
    onLogout: () => void
}

export function DashboardHeader({ userEmail, onLogout }: DashboardHeaderProps) {
    return (
        <header className="dashboard-header">
            <div className="header-content">
                <div className="logo-section">
                    <h1>FlowLog</h1>
                    <p>Organize suas tarefas de maneira fácil e objetiva!</p>
                </div>
                <div className="user-section">
                    <div className="user-info">
                        <span className="user-email">{userEmail}</span>
                    </div>
                    <button className="logout-btn" onClick={onLogout}>
                        Sair
                    </button>
                </div>
            </div>
        </header>
    )
}

