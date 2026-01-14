import { useParams, Link, Outlet } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();

  return (
    <div>
      <h3>User ID: {id}</h3>
      <Link to="profile">Profile</Link> |{" "}
      <Link to="settings">Settings</Link>
      <hr />
      <Outlet />
    </div>
  );
}

export default UserDetails;
