import { Link } from "react-router-dom";

function Users() {
  const users = [
    { id: 1, name: "Amit" },
    { id: 2, name: "Rahul" },
  ];

  return (
    <div>
      <h3>Users List</h3>
      {users.map(u => (
        <div key={u.id}>
          <Link to={`/users/${u.id}`}>{u.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;
