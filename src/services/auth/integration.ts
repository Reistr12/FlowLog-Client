export async function login(email: string, password: string) {
    const isDevelopment = import.meta.env.DEV
    const apiBaseUrl = isDevelopment 
        ? '/api' 
        : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000')
    
    const url = `${apiBaseUrl}/auth/login`
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    })

    if(!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erro desconhecido' }))
        throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
}