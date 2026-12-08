import { createContext, type Dispatch, type SetStateAction } from "react"

export interface Student {
    name: string
    id: string
    avatar: string
    gpa: number
    major: string
    courses: string[]
}

export type SortBy = "default" | "name" | "gpa"

export interface StudentContextValue {
    students: Student[]
    setStudents: Dispatch<SetStateAction<Student[]>>
    query: string
    setQuery: Dispatch<SetStateAction<string>>
    favorites: string[]
    setFavorites: Dispatch<SetStateAction<string[]>>
    sortBy: SortBy
    setSortBy: Dispatch<SetStateAction<SortBy>>
}

export const StudentContext = createContext<StudentContextValue | null>(null)
