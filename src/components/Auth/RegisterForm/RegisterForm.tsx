import {
  Input,
  RadioGroup,
  Radio,
  Button,
  toast,
  Spinner,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { registerSchema } from "../../../schema/register";
import type { RegisterFormScheme } from "../../../schema/register";
import { signUp } from "../../../services/auth.service";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const navigate = useNavigate();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormScheme>({
    mode: "onChange",
    defaultValues: {
      dateOfBirth: "",
      email: "",
      gender: "male",
      name: "",
      password: "",
      rePassword: "",
      username: "",
    },
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormScheme) {
    try {
      const { message, token } = await signUp(data);
      console.log("Token", token);
      toast.success(message);
      navigate("/auth/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.danger(error?.response?.data?.message ?? "Something went error");
      } else {
        toast.danger("Something went error");
      }
    }
  }

  return (
    <>
      <div className="mb-20 px-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Create new account
          </h2>
        </div>
        <div className="">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              {...register("name")}
              aria-label="Full Name"
              fullWidth
              placeholder="Enter your name"
            />
            {errors.name && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.name.message}
              </p>
            )}

            <Input
              {...register("username")}
              aria-label="Username"
              fullWidth
              placeholder="Enter your username"
            />
            {errors.username && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.username.message}
              </p>
            )}

            <Input
              {...register("email")}
              aria-label="Email"
              fullWidth
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.email.message}
              </p>
            )}

            <Input
              {...register("password")}
              aria-label="Password"
              fullWidth
              placeholder="Enter your password"
              type="password"
            />
            {errors.password && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.password.message}
              </p>
            )}

            <Input
              {...register("rePassword")}
              aria-label="Confirm Password"
              fullWidth
              placeholder="Enter  confirm password"
              type="password"
            />
            {errors.rePassword && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.rePassword.message}
              </p>
            )}

            <Input
              {...register("dateOfBirth")}
              aria-label="Date of Birth"
              fullWidth
              placeholder="Enter your birthday"
              type="date"
            />
            {errors.dateOfBirth && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.dateOfBirth.message}
              </p>
            )}

            <div className="flex flex-col gap-4">
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    aria-label="Gender"
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    orientation="horizontal"
                  >
                    <Radio value="male">
                      <Radio.Content>
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        Male
                      </Radio.Content>
                    </Radio>

                    <Radio value="female">
                      <Radio.Content>
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        Female
                      </Radio.Content>
                    </Radio>
                  </RadioGroup>
                )}
              />
            </div>
            {errors.gender && (
              <p className="mb-4 text-sm text-danger border border-danger w-fit rounded-2xl p-2">
                {errors.gender.message}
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
                  Create New Account
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
