import { useNavigate } from "react-router-dom";
import LoginSignupComponent from "../../components/LoginSignupComponent";
import useAuth from "../../hooks/useAuth";
import {
  type LoginSignupFormError,
  type LoginSignupForm,
  type User,
} from "../../types";
import { useState } from "react";
import { ROLE } from "../../enums";

export default function LoginScreen() {
  const [loginFormError, setError] = useState<LoginSignupFormError>({
    name: "",
    password: "",
  });
  const navigate = useNavigate();
  const { login } = useAuth();
  function validateLogin(form: LoginSignupForm): void {
    setError({ name: "", password: "" });
    if (form.name.trim().length < 3) {
      setError((prev) => ({ ...prev, name: "Username too short" }));
      return;
    }
    if (form.password.trim().length < 8) {
      setError((prev) => ({ ...prev, password: "Password too short" }));
      return;
    }
    const currentUser: User | null = login(form);
    if (currentUser) {
      const page = currentUser.role === ROLE.ADMIN ? "/admin" : "/user";
      navigate(page);
    } else {
      setError((prev) => ({ ...prev, password: "Invalid credentials" }));
    }
  }
  function redirectToSignup() {
    navigate("/signup");
  }
  return (
    <>
      <LoginSignupComponent
        errors={loginFormError}
        redirect={redirectToSignup}
        onSubmit={validateLogin}
        header="Good to see you again"
        buttonLabel="Log in"
      />
    </>
  );
}
