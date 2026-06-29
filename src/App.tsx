import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import "./App.sass";

interface TrialData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const schema = yup.object({
  firstName: yup.string().required("First Name is required"),
  lastName: yup.string().required("Last Name is required"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = (data: TrialData) => {
    console.log("Form submitted successfully:", data);
  };

  return (
    <main>
      <div className="description">
        <h2>Learn to code by watching others</h2>
        <p>
          See how experienced developers solve problems in real-time. Watching
          scripted tutorials is great, but understanding how developers think is
          invaluable.{" "}
        </p>
      </div>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <div className="formGroup">
          <input
            type="text"
            placeholder="First Name"
            className={errors.firstName ? "errorInput" : ""}
            {...register("firstName")}
          />
          <span className="error">
            {errors.firstName && errors.firstName.message}
          </span>
        </div>
        <div className="formGroup">
          <input
            type="text"
            placeholder="Last Name"
            className={errors.lastName ? "errorInput" : ""}
            {...register("lastName")}
          />
          <span className="error">
            {errors.lastName && errors.lastName.message}
          </span>
        </div>
        <div className="formGroup">
          <input
            type="email"
            placeholder="Email Address"
            className={errors.email ? "errorInput" : ""}
            {...register("email")}
          />
          <span className="error">{errors.email && errors.email.message}</span>
        </div>
        <div className="formGroup">
          <input
            type="password"
            placeholder="Password"
            className={errors.password ? "errorInput" : ""}
            {...register("password")}
          />
          <span className="error">
            {errors.password && errors.password.message}
          </span>
        </div>
        <button
          type="submit"
          className={Object.keys(errors).length > 0 ? "errorSubmit" : ""}
        >
          CLAIM YOUR FREE TRIAL
        </button>
      </form>
    </main>
  );
}

export default App;
