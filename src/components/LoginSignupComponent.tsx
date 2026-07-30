import {
  MDBCard,
  MDBCardBody,
  MDBCol,
  MDBContainer,
  MDBRow,
} from "mdb-react-ui-kit";
import { motion } from "framer-motion";
import Button from "./ButtonComponent";
import InputComponent from "./InputComponent";
import { useState } from "react";
import type { LoginSignupForm, LoginSignupFormError } from "../types";

export default function LoginSignupComponent({
  buttonLabel,
  header,
  onSubmit,
  redirect,
  errors,
}: {
  buttonLabel: string;
  header: string;
  errors: LoginSignupFormError;
  onSubmit: (user: LoginSignupForm) => void;
  redirect: () => void;
}) {
  const [form, setForm] = useState<LoginSignupForm>({ name: "", password: "" });
  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }
  function handleSubmit() {
    console.log(buttonLabel);
    onSubmit(form);
  }

  return (
    <MDBContainer>
      <MDBRow className="justify-content-center mt-5">
        <MDBCol size={5} className="mt-5">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MDBCard className=" shadow-5 d-flex flex-column gap-3">
              <MDBCardBody className=" d-flex flex-column gap-3">
                <h1 className="text-center ">{header}</h1>
                <InputComponent
                  value={form.name}
                  name="name"
                  onChange={onInputChange}
                  label="Username"
                  error={errors.name}
                />

                <InputComponent
                  value={form.password}
                  name="password"
                  onChange={onInputChange}
                  label="Password"
                  type="password"
                  error={errors.password}
                />

                <Button
                  onClick={handleSubmit}
                  color="success"
                  className="w-75 align-self-center rounded-7"
                >
                  {buttonLabel}
                </Button>
                {header == "Good to see you again" ? (
                  <div className="d-flex mx-3 justify-content-between">
                    {/* Add Router here */}
                    <p onClick={redirect}>Don't have an account?</p>
                    <p>Forgot password?</p>
                  </div>
                ) : (
                  <div onClick={redirect} className="align-self-center">
                    Already a user?
                  </div>
                )}
              </MDBCardBody>
            </MDBCard>
          </motion.div>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}
