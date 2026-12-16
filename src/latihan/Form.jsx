import { useState } from "react";
import axios from "axios";

const Form = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [goals, setGoals] = useState(null);

const fetchGoals = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Token tidak ditemukan setelah login.");
  }

  const response = await axios.get("https://jwt-auth-eight-neon.vercel.app/goals", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (import.meta.env.DEV) {
    console.log("[GET /goals] Response:", response.data);
  }

  const payload = response.data?.data ?? response.data;
  const firstGoal = Array.isArray(payload) ? payload[0] : payload;

  if (!firstGoal || typeof firstGoal !== "object") {
    throw new Error("Respons goals tidak berisi data yang valid.");
  }

  setGoals(firstGoal);
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setGoals(null);

  try {
    const response = await axios.post(
      "https://jwt-auth-eight-neon.vercel.app/login",
      { email, password },
    );

    console.log(response.data);
    localStorage.setItem("token", response.data.refreshToken);
    await fetchGoals();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="p-4">
        <form onSubmit={handleSubmit}>
        Email :<input type="text" id="email" name="email" className="border" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
        Password :
        <input type="text" id="password" name="password" className="border" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />
        <input type="submit" value="send" className="bg-gray-200 p-2" />
      </form>
      {goals && (
        <>
          <hr className="py-4" />
          Present amount : {goals.present_amount}
          <br />
          Target Amount : {goals.target_amount}
        </>
      )}
    </div>
  );
};

export default Form;