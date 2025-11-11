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
    { title: "Procureiq Login/Sign Up" },
    { name: "description", content: "Sign up/ Login" },
  ];
}

export default function AuthIndex() {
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
          <h3 className="text-xl font-bold">Sign in to your account</h3>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 mt-8 border border-gray-200 lg:p-12 rounded-lg bg-white shadow-sm "
        >
          <FormInput
            label="Email address"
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
          <Link
            to="#"
            className="text-blue-400 text-right text-sm mb-4 -mt-3 w-full block"
          >
            Forgot password?
          </Link>
          <Button>Login</Button>
          <p className="text-sm text-center text-gray-600">
            Not a member?{" "}
            <Link to="#" className="text-blue-400">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
