import React, { useState } from "react";
import InputField from "../component/InputField";
import Button from "../component/Button";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Login with: ${email}`);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <InputField value={email} onChange={e => setEmail(e.target.value)} placeholder="Email"/>
        <InputField type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <Button type="submit" className="mt-4 w-full">Login</Button>
      </form>
    </div>
  );
}

export default Login;