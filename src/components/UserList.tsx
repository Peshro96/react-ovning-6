import type { User } from "../types"
import UserCard from "./UserCard"

interface UserListProps {
  users: User[]
}

function UserList({ users }: UserListProps) {
  // Om inga användare hittades - visa meddelande
  if (users.length === 0) {
    return <p>Inga användare hittades</p>
  }

  // Annars loopa och visa alla
  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}

export default UserList