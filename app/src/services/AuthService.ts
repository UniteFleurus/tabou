import axios from 'axios'
import { ref } from 'vue'
import type { TokenResponse, LoginCredentials, AuthState, AuthError } from '@/types/auth'

const AUTH_STORAGE_KEY = 'auth_state'
const CLIENT_ID = 'HfklzFtWfWxubcc3UjbJrpNaMtffc9CrH7bw4yN7' // Replace with your actual client ID
const TOKEN_ENDPOINT = 'http://localhost:8080/o/token/'

class AuthService {
  private state = ref<AuthState>({
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
    expiresAt: null
  })

  private refreshTimeout: number | null = null

  constructor() {
    this.loadState()
    this.setupAxiosInterceptors()
  }

  private loadState(): void {
    const savedState = localStorage.getItem(AUTH_STORAGE_KEY)
    if (savedState) {
      const parsedState = JSON.parse(savedState) as AuthState
      this.state.value = parsedState

      if (parsedState.expiresAt && parsedState.expiresAt > Date.now()) {
        this.scheduleTokenRefresh()
      } else if (parsedState.refreshToken) {
        this.refreshToken()
      }
    }
  }

  private saveState(): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(this.state.value))
  }

  private scheduleTokenRefresh(): void {
    if (this.refreshTimeout) {
      window.clearTimeout(this.refreshTimeout)
    }

    const expiresAt = this.state.value.expiresAt
    if (!expiresAt) return

    const delay = expiresAt - Date.now() - 60000 // Refresh 1 minute before expiration
    if (delay > 0) {
      this.refreshTimeout = window.setTimeout(() => this.refreshToken(), delay)
    }
  }

  private setupAxiosInterceptors(): void {
    axios.interceptors.request.use(
      (config) => {
        if (this.state.value.accessToken) {
          config.headers.Authorization = `Bearer ${this.state.value.accessToken}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            await this.refreshToken()
            originalRequest.headers.Authorization = `Bearer ${this.state.value.accessToken}`
            return axios(originalRequest)
          } catch (refreshError) {
            this.logout()
            return Promise.reject(refreshError)
          }
        }

        return Promise.reject(error)
      }
    )
  }

  async login(credentials: LoginCredentials): Promise<void> {
    try {
      const formData = new FormData()
      formData.append('grant_type', 'password')
      formData.append('client_id', CLIENT_ID)
      formData.append('username', credentials.username)
      formData.append('password', credentials.password)

      const response = await axios.post<TokenResponse>(TOKEN_ENDPOINT, formData, {
        headers: {
          //'Access-Control-Allow-Origin': '*',
          //'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS'
        }
      })

      const { access_token, refresh_token, expires_in } = response.data
      const expiresAt = Date.now() + expires_in * 1000

      this.state.value = {
        isAuthenticated: true,
        accessToken: access_token,
        refreshToken: refresh_token,
        expiresAt
      }

      this.saveState()
      this.scheduleTokenRefresh()
    } catch (error) {
      throw this.handleAuthError(error)
    }
  }

  async refreshToken(): Promise<void> {
    if (!this.state.value.refreshToken) {
      throw new Error('No refresh token available')
    }

    try {
      const response = await axios.post<TokenResponse>(TOKEN_ENDPOINT, {
        grant_type: 'refresh_token',
        client_id: CLIENT_ID,
        refresh_token: this.state.value.refreshToken
      })

      const { access_token, refresh_token, expires_in } = response.data
      const expiresAt = Date.now() + expires_in * 1000

      this.state.value = {
        ...this.state.value,
        accessToken: access_token,
        refreshToken: refresh_token,
        expiresAt
      }

      this.saveState()
      this.scheduleTokenRefresh()
    } catch (error) {
      this.logout()
      throw this.handleAuthError(error)
    }
  }

  logout(): void {
    this.state.value = {
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,
      expiresAt: null
    }

    if (this.refreshTimeout) {
      window.clearTimeout(this.refreshTimeout)
      this.refreshTimeout = null
    }

    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  isAuthenticated(): boolean {
    return (
      this.state.value.isAuthenticated &&
      !!this.state.value.accessToken &&
      (this.state.value.expiresAt ?? 0) > Date.now()
    )
  }

  getToken(): string | null {
    return this.state.value.accessToken
  }

  private handleAuthError(error: any): AuthError {
    if (axios.isAxiosError(error)) {
      return {
        message: error.response?.data?.error_description || 'Authentication failed',
        code: error.response?.data?.error
      }
    }
    return {
      message: 'An unexpected error occurred'
    }
  }
}

export const authService = new AuthService()
