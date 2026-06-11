import { useState } from "react";
import { useNavigate } from "react-router-dom";
import pb from "../../api/pocketbase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  async function handleLogin() {
    try {
      await pb
        .collection("users")
        .authWithPassword(
          email,
          password
        );

      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-background">

      <div className="bg-white p-8 rounded-3xl shadow-xl w-96">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          className="w-full border p-3 rounded-xl mb-4"
          placeholder="Email"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="w-full border p-3 rounded-xl mb-4"
          placeholder="Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-primary text-white p-3 rounded-xl"
        >
          Login
        </button>

      </div>

    </div>
  );
}