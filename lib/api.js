import axios from "axios"

export const ENDPOINT = {

    // auth
    login: "/auth/login",
    signup: "/auth/signup",
    profile: "/auth/profile",
    forgetPassword: "/auth/forgetPassword",
    resetPassword: "/auth/resetPassword",
    logout: "/auth/logout",

    // category
    createCategory: "/categories/createCategory",
    getAllCategory: "/categories/allCategory",
updateCategory: (id) => `/categories/updateCategory/${id}`,
    deleteCategory: (id) => `/categories/deleteCategory/${id}`,
}



export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})
