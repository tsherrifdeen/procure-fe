import { Link } from "react-router";
import type { Route } from "../+types/home";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../../schemas/userSchema";
import type { UserFormData } from "../../schemas/userSchema";
import FormInput from "../../components/Input";
import Button from "~/components/Button";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Procureiq Sign in" },
    { name: "description", content: "Sign up/ Login" },
  ];
}

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = (data: UserFormData) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className="p-4 w-full min-h-screen flex justify-center flex-col items-center">
      <div className="w-full max-w-md">
        <div className="text-center">
          <h1 className="font-bold text-4xl text-blue-400 mb-2">ProcureIQ</h1>
          <h3 className="text-xl font-bold">Create your account</h3>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 mt-8 border border-gray-200 lg:p-12 rounded-lg bg-white shadow-sm "
        >
          <FormInput
            label="Name"
            placeholder="Enter your name"
            registration={register("name")}
            error={errors.name}
          />

          <FormInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            registration={register("email")}
            error={errors.email}
          />

          <FormInput
            label="Password"
            type="password"
            placeholder="Enter password"
            registration={register("password")}
            error={errors.password}
          />

          <FormInput
            label="Confirm Password"
            type="password"
            placeholder="Confirm password"
            registration={register("confirmPassword")}
            error={errors.confirmPassword}
          />
          <Button>Sign up</Button>
          <p className="text-sm text-center text-gray-600">
            Already a member? {""}
            <Link to="/signin" className="text-blue-400">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
