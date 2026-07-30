import { useNavigate } from "react-router-dom";
import LoginSignupComponent from "../../components/LoginSignupComponent";
import useAuth from "../../hooks/useAuth";
import { useState } from "react";
import { type LoginSignupForm, type LoginSignupFormError } from "../../types";

export default function Signupscreen() {
  const [signupFormError, setError] = useState<LoginSignupFormError>({
    name: "",
    password: "",
  });
  const { users } = useAuth();
  const navigate = useNavigate();
  //This is destructuring syntax which means only take signup property from the object
  const { signup } = useAuth();
  function redirectToLogin() {
    navigate("/");
  }
  function validateSignup(form: LoginSignupForm) {
    setError({ name: "", password: "" });
    if (form.name.trim().length < 3) {
      setError((prev) => ({ ...prev, name: "Username too short" }));
      return;
    }
    if (users.some((user) => user.name == form.name.trim())) {
      setError((prev) => ({ ...prev, name: "Username not available" }));
      return;
    }
    if (form.password.trim().length < 8) {
      setError((prev) => ({ ...prev, password: "Password too short" }));
      return;
    }
    signup(form);
    navigate("/user");
  }

  return (
    <>
      <LoginSignupComponent
        errors={signupFormError}
        redirect={redirectToLogin}
        onSubmit={validateSignup}
        header="Create account"
        buttonLabel="Sign up"
      />
    </>
  );
}
