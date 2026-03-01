import React, { useState } from "react";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();
  const [state, setState] = React.useState("Sign Up");

  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitionHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

    <form
      onSubmit={onSubmitionHandler}
      className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
    >

      <h2 className="text-2xl font-semibold text-gray-800">
        {state === "Sign Up" ? "Create Account" : "Login"}
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        Please {state === "Sign Up" ? "create an account" : "log in"} to book an appointment
      </p>

      <div className="mt-6 space-y-4">

        {state === "Sign Up" && (
          <div>
            <label className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full border border-gray-300 rounded-lg p-3 
                         focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        )}

        <div>
          <label className="text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            required
            className="mt-1 w-full border border-gray-300 rounded-lg p-3 
                       focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 w-full border border-gray-300 rounded-lg p-3 
                       focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-indigo-500 hover:bg-indigo-600 
                   text-white py-3 rounded-lg transition-all duration-300"
      >
        {state === "Sign Up" ? "Create Account" : "Login"}
      </button>

      <p className="text-sm text-gray-600 mt-6 text-center">
        {state === "Sign Up" ? (
          <>
            Already have an account?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-indigo-500 font-medium cursor-pointer hover:underline"
            >
              Login
            </span>
          </>
        ) : (
          <>
            Don’t have an account?{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-indigo-500 font-medium cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </>
        )}
      </p>

    </form>

  </div>
);

};

export default Login;
