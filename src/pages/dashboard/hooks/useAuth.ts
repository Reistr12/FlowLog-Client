import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEmailFromToken } from '../../../utils/jwt'

export function useAuth() {
    const navigate = useNavigate()
    const [userEmail, setUserEmail] = useState<string>('')

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/')
            return
        }

        // Extrai o email do token JWT
        const email = getEmailFromToken(token)
        if (email) {
            setUserEmail(email)
        } else {
            const savedEmail = localStorage.getItem('userEmail')
            setUserEmail(savedEmail || '')
        }
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/')
    }

    return {
        userEmail,
        handleLogout
    }
}

