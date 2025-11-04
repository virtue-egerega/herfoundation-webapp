export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';
export const AUTH = "/auth"

export const USER = "/user"
export const ADMIN = "/admin"
export const DOCTOR = "/doctor"
export const PATIENT = "/patient"

export const CREATE_ADMIN = `${AUTH}/register`
export const LOGIN = `${AUTH}/login`
export const LOGOUT = `${AUTH}/logout`

export const GET_USERS_LIST = `${ADMIN}/users`

export const CONSULTATIONS = "/consultations"