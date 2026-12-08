
import { useState, type ReactNode } from "react"
import { StudentContext, type SortBy, type Student } from "./StudentContext"

interface StudentProviderProps {
    children: ReactNode
}

export default function StudentProvider({ children }: StudentProviderProps) {
    const [students, setStudents] = useState<Student[]>([])
    const [query, setQuery] = useState<string>("")
    const [favorites, setFavorites] = useState<string[]>([])
    const [sortBy, setSortBy] = useState<SortBy>("default")

    return (
        <StudentContext.Provider value={{
            students,
            setStudents,
            query,
            setQuery,
            favorites,
            setFavorites,
            sortBy,
            setSortBy
        }}>
            {children}
        </StudentContext.Provider>
    )
}
