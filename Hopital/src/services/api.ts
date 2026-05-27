const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5150/api'

export type LoginResponse = {
  token: string
  tokenType: string
  expiresIn: number
  user: { id: number; name: string; email: string; role: string }
}

export type Service = {
  id: number
  slug: string
  name: string
  shortDescription: string
  description: string
  icon: string
  image: string
  phone: string
  hours: string
  departmentId: number | null
}

export type Department = {
  id: number
  slug: string
  name: string
  description: string
  head: string
  floor: string
  phone: string
  teamCount: number
  serviceId: number | null
}

export type Doctor = {
  id: number
  departmentId: number
  firstName: string
  lastName: string
  title: string
  specialty: string
  bio: string
  languages: string[]
  consultationDays: string[]
  phone: string
  email: string
  avatar: string
}

export type NewsArticle = {
  id: number
  title: string
  slug: string
  summary: string
  content: string
  category: string
  author: string
  publishedAt: string
  image: string
  tags: string[]
}

export type Homepage = {
  hero: {
    title: string
    subtitle: string
    cta: { label: string; href: string }
    ctaSecondary: { label: string; href: string }
  }
  stats: { label: string; value: string; icon: string }[]
  sections: { id: string; title: string; description: string }[]
}

export function getToken() {
  return localStorage.getItem('token')
}

export function getCurrentUser() {
  const raw = localStorage.getItem('user')
  return raw ? (JSON.parse(raw) as LoginResponse['user']) : null
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const cleanPath = path.startsWith('/') ? path : `/${path}`

  const headers = new Headers(options.headers)

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getToken()

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${cleanPath}`, {
    ...options,
    headers,
  })

  const text = await response.text()
  let payload: any = null

  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = text
    }
  }

  if (response.status === 401) {
    logout()
    throw new Error('Session expirée ou identifiants incorrects.')
  }

  if (!response.ok) {
    throw new Error(payload?.message || `Erreur API : ${response.status}`)
  }

  return payload as T
}

export async function login(email: string, password: string) {
  const data = await request<LoginResponse>('/patients/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify(data.user))

  return data
}

export const api = {
  homepage: () => request<Homepage>('/homepage'),

  services: () => request<Service[]>('/services'),

  departments: () => request<Department[]>('/departments'),

  team: () => request<Doctor[]>('/team'),

  news: () => request<NewsArticle[]>('/news'),

  contact: (body: {
    firstName: string
    lastName: string
    email: string
    subject: string
    message: string
  }) =>
    request<{ success: boolean; message: string; referenceId: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  appointment: (body: {
    firstName: string
    lastName: string
    email: string
    phone: string
    doctorId: number | null
    serviceId: number | null
    preferredDate: string
    reason: string
  }) =>
    request<{
      success: boolean
      message: string
      appointmentId: string
      status: string
      estimatedConfirmation: string
    }>('/appointments', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
}