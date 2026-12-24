import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import InputField from "../components/form/InputField";
import PasswordField from "../components/form/PasswordField";
import Button from "../components/form/Button";
import { useAuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuthContext();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      if (state === "login") {
        await login({ email, password });
        navigate("/", { replace: true });
      } else {
        const response = await register({ name, email, password });
        setState("login");
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error("Authentication error:", error);
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AuthLayout title={state === "login" ? "User Login" : "Create Account"}>
        <form
          onSubmit={onSubmitHandler}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-4 "
        >
          {state === "register" && (
            <InputField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          )}
          <InputField
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          <PasswordField
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          <div className="w-full flex justify-between">
            {state === "register" ? (
              <p className="text-gray-300 text-xs">
                Already have account?{" "}
                <span
                  onClick={() => setState("login")}
                  className="text-gray-300 cursor-pointer"
                >
                  click here
                </span>
              </p>
            ) : (
              <p className="text-gray-700 text-xs">
                Create an account?{" "}
                <span
                  onClick={() => setState("register")}
                  className="text-gray-600 cursor-pointer"
                >
                  click here
                </span>
              </p>
            )}
            <span
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-xs text-gray-800 hover:underline"
            >
              Forgot Password?
            </span>
          </div>
          <Button loading={submitting} loadingText="Please wait...">
            {state === "login" ? "Login" : "Create Account"}
          </Button>
        </form>
      </AuthLayout>
    </>
  );
};

export default Login;
