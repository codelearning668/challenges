export interface UserRegistrationRequest {
  username: string
  password: string
  emailAddress?: string | null
}

export interface UserInfoResponse {
  username: string
  emailAddress?: string | null
  roles: string[]
}

export interface User {
  username: string
  emailAddress?: string | null
  authorities: string[]
}

export interface UserEmailAddressUpdateRequest {
  emailAddress: string | null
}

export type Authority = 'ADMIN' | 'PARTICIPANT'