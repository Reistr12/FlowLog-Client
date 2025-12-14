/**
 * Decodifica um JWT token e retorna o payload
 */
export function decodeJWT(token: string): any | null {
    try {
        // JWT tem o formato: header.payload.signature
        const parts = token.split('.')
        if (parts.length !== 3) {
            return null
        }

        // O payload é a segunda parte
        const payload = parts[1]
        
        // Decodifica do base64
        // Adiciona padding se necessário
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
        const padded = base64 + '='.repeat((4 - base64.length % 4) % 4)
        
        // Decodifica
        const decoded = atob(padded)
        
        // Converte para objeto JSON
        return JSON.parse(decoded)
    } catch (error) {
        console.error('Erro ao decodificar JWT:', error)
        return null
    }
}

/**
 * Extrai o email do token JWT
 */
export function getEmailFromToken(token: string): string | null {
    const payload = decodeJWT(token)
    if (!payload) {
        return null
    }

    // Tenta diferentes possíveis campos onde o email pode estar
    return payload.email || payload.Email || payload.userEmail || payload.sub || null
}

/**
 * Verifica se o token está expirado
 */
export function isTokenExpired(token: string): boolean {
    const payload = decodeJWT(token)
    if (!payload || !payload.exp) {
        return true
    }

    // exp está em segundos desde epoch
    const expirationTime = payload.exp * 1000
    return Date.now() >= expirationTime
}

