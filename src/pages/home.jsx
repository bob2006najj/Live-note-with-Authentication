import { Link } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";
function Home() {
  const [user] = useAuthState(auth);
  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert(error);
    }
  };
  return (
    <div className="home">
      {user ? <h1>Welcome {user.email}</h1> : <h1>Welcome to my App!</h1>}
      <p>Please Signup or Login to continue.</p>
      <div>
        <Link to="/signUp">
          <button className="btn btn-primary">Sign Up</button>
        </Link>
        <Link to="/Login">
          <button className="btn btn-secondary">Login</button>
        </Link>
        {user && (
          <button className="btn btn-secondary" onClick={handleSignOut}>
            Sign Out
          </button>
        )}
        <Link to="/notes">
          <button className="btn btn-secondary">Notes</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
