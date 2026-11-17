import { Input, Button, toast, Spinner } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { logInSchema, type LoginFormScheme } from "../../../schema/login";
import { signIn } from "../../../services/auth.service";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

export default function LoginForm() {
  const navigate = useNavigate();
  const { saveUserToken, saveCurrentuserInfo } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormScheme>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(logInSchema),
  });

  async function onSubmit(data: LoginFormScheme) {
    try {
      const { message, token, user } = await signIn(data);
      console.log(user);

      toast.success(message);
      saveUserToken(token);
      saveCurrentuserInfo(user);
      navigate("/");
    } catch (error) {
      console.log(error);
      if (axios.isAxiosError(error)) {
        toast.danger("Something went error");
      }
    }
  }

  return (
    <div className="mb-20 px-20">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-extrabold text-slate-900">Welcome back</h2>
      </div>
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register("email")}
            aria-label="Full Name"
            fullWidth
            placeholder="Enter your name"
          ></Input>

          {errors.email && (
            <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
              {errors.email.message}
            </p>
          )}

          <Input
            {...register("password")}
            aria-label="Password"
            fullWidth
            placeholder="Enter Password"
            type="password"
          ></Input>
          {errors.password && (
            <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
              {errors.password.message}
            </p>
          )}

          <Button
            isDisabled={isSubmitting}
            isPending={isSubmitting}
            type="submit"
            fullWidth
            className="bg-primary font-extrabold text-white hover:bg-primary-hover"
          >
            {({ isPending }) => (
              <>
                {isPending ? <Spinner color="current" size="sm" /> : null}
                Login
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
