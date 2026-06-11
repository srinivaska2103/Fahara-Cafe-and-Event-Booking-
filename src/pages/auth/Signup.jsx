import { useState } from "react";
import { useNavigate } from "react-router-dom";
import pb from "../../api/pocketbase";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  async function signup() {
    try {
      await pb.collection("users").create({
        name: form.name,
        email: form.email,
        phoneNumber:
          form.phoneNumber,
        password: form.password,
        passwordConfirm:
          form.password,
        userType: "customer",
      });

      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-background">

      <div className="bg-white p-8 rounded-3xl shadow-xl w-96">

        <h1 className="text-3xl font-bold mb-5">
          Signup
        </h1>

        <input
          placeholder="Name"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          placeholder="Email"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          placeholder="Phone"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              phoneNumber:
                e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              password:
                e.target.value,
            })
          }
        />

        <button
          onClick={signup}
          className="w-full bg-primary text-white p-3 rounded-xl"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}