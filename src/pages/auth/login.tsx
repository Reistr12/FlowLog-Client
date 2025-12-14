import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { login as loginService } from '../../services/auth/integration'
import './style.css'

export function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [pass, setPass] = useState('')
    const [error, setError] = useState('')
    const [sucess, setSuccess] = useState('')

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        setSuccess('')
        try {
            const data = await loginService(email, pass)
            localStorage.setItem('token', data.accessToken)
            setSuccess('Login realizado com sucesso!')
            setTimeout(() => {
                navigate('/dashboard')
            }, 1000)
        } catch (err) {
            setError(`${(err as Error).message}`)
        }
    }

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h2>Login FlowLog</h2>
                <p>organize suas tarefas de maneira fácil e objetiva!</p>

                <input 
                  type="text" 
                  placeholder="Seu email"
                  value={email}
                  onChange={(e)=> setEmail(e.target.value)}
                />

                <input 
                  type="password" 
                  placeholder="Seu senha"
                  value={pass}
                  onChange={(e)=> setPass(e.target.value)}
                />

                <button type="submit">Logar</button>

                {error && <p className="error-message">{error}</p>}
                {sucess && <p className="success-message">{sucess}</p>}
            </form>
        </div>
    )
}