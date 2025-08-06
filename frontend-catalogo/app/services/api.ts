import axios, { type AxiosInstance, type AxiosResponse } from "axios"

class ApiService {
  private api: AxiosInstance
  private readonly baseURL: string

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000"
    this.api = this.createAxiosInstance()
    this.setupInterceptors()
  }

  private createAxiosInstance(): AxiosInstance {
    return axios.create({
      baseURL: this.baseURL,
      timeout: 8000,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        return config
      },
      (error) => {
        console.error("❌ Request Error:", error)
        return Promise.reject(error)
      },
    )

    // Response interceptor
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response
      },
      (error) => {
        return Promise.reject(this.handleError(error))
      },
    )
  }

  private handleError(error: any): Error {
    if (error.code === "ECONNREFUSED" || error.message === "Network Error") {
      return new Error("BACKEND_UNAVAILABLE")
    }

    if (error.response?.status >= 500) {
      return new Error("SERVER_ERROR")
    }

    if (error.response?.status >= 400) {
      return new Error(error.response.data?.message || "CLIENT_ERROR")
    }

    return error
  }

  async get<T>(url: string): Promise<T> {
    const response = await this.api.get<T>(url)
    return response.data
  }

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.post<T>(url, data)
    return response.data
  }

  async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.patch<T>(url, data)
    return response.data
  }

  async delete<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.delete<T>(url, { data })
    return response.data
  }

  getBaseURL(): string {
    return this.baseURL
  }
}

export const apiService = new ApiService()
