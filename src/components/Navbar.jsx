import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-primary text-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between">

        <Link
          to="/"
          className="font-bold text-2xl"
        >
          ☕ CafeBook
        </Link>

        <div className="flex gap-4 items-center">

          <Link to="/">Home</Link>

          {user && (
            <>
              <Link to="/my-bookings">
                My Bookings
              </Link>

              <button
                onClick={logout}
                className="bg-secondary px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

          {!user && (
            <>
              <Link to="/login">
                Login
              </Link>

              <Link to="/signup">
                Signup
              </Link>
            </>
          )}

        </div>
      </div>
    </header>
  );
}