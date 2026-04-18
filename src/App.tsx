import { useEffect, useState } from 'react'
import type { User } from './types/User.types'  
import SearchBar from './components/SearchBar'
import UserList from './components/UserList'

function App() {
  // Alla användare från API
  const [users, setUsers] = useState<User[]>([])
  
  // Det användaren skriver i sökfältet 
  const [search, setSearch] = useState<string>("")
  
  // Debounced version av search 
  const [debouncedSearch, setDebouncedSearch] = useState<string>("")
  
  // Loading och error states
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")

  // Körs en gång när komponenten mountas 
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      try {
        // Hämta från JSONPlaceholder
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        const data: User[] = await res.json()
        setUsers(data)
      } catch {
        setError("Något gick fel när vi hämtade data!")
      } finally {
        // finally körs alltid, oavsett try eller catch
        setLoading(false)
      }
    }

    fetchUsers()
  }, []) // Tom array = körs bara när komponenten mountas

  // Varje gång search ändras, väntar vi 400ms innan vi uppdaterar `debouncedSearch`
  useEffect(() => {
    // Sätt en timer som körs efter 400ms
    const timeout = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)

    // CLEANUP-FUNKTION: Om search ändras innan 400ms är slut, clear timern
    // Så timern startar om från början
    return () => clearTimeout(timeout)
  }, [search]) // Körs varje gång search ändras

  // Använd debouncedSearch 
  // Så sökningen händer bara 400ms efter att användaren slutade skriva
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  // RENDER 
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>User Dashboard</h1>

      {/* SearchBar - användaren skriver här */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* Visa loading meddelande */}
      {loading && <p>Laddar användare...</p>}

      {/* Visa error meddelande */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Visa den filtrerade listan (med debouncing) */}
      {!loading && !error && <UserList users={filteredUsers} />}
    </div>
  )
}

export default App