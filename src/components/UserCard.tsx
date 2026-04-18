import type { User } from "../types"

interface UserCardProps {
  user: User
}

function UserCard({ user }: UserCardProps) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px 0", padding: "15px", borderRadius: "5px" }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Stad: {user.address.city}</p>
    </div>
  )
}

export default UserCard