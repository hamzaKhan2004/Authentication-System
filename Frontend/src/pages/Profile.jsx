import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";
import Card from "../componenets/Card";
import Button from "../componenets/Button";

const Profile = () => {
  const { user, loading, handleLogOut } = useAuth();
  const navigate = useNavigate();
  if (loading) {
    return <h1>Loading...</h1>;
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleLogOut();
    if (success) {
      navigate("/signin");
    }
  };
  return (
    <div className="w-full h-screen pt-1">
      <Card title={"Profile"} className={"profile m-5"}>
        <h4>Username: {user?.username}</h4>

        <h4>Email: {user?.email}</h4>
        <hr />
        <div className="btns flex flex-col gap-4 my-5">
          <Link
            className="px-3 py-2  rounded-2xl w-50 border-2"
            to={"/profile-update"}
          >
            Update Profile
          </Link>
          <Link
            className="px-3 py-2  rounded-2xl w-50 border-2"
            to={"/password-update"}
          >
            Change Password
          </Link>
          <Button
            onClick={handleSubmit}
            className="px-3 py-2 outline outline-red-500  rounded-2xl w-50 cursor-pointer"
          >
            Logout
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
