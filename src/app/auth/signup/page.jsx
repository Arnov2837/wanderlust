"use client";
import { authClient } from "@/lib/auth-client";
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import Link from "next/link";


const SignUp = () => {

  const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userdata = Object.fromEntries(formData.entries());
    console.log("partaci",userdata);

    const { data, error } = await authClient.signUp.email({
  name: userdata.name,
  email: userdata.email,
  password: userdata.password,
  callbackURL:"/auth/loging"
});

console.log("DATA:", data);
console.log("ERROR:", error);
    
  
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-10">
  <div className="w-full max-w-md">

    {/* Signup Card */}
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-2xl">

      {/* Heading */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Create Account
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Sign up to get started with us
        </p>
      </div>

      <Form
        className="flex w-full flex-col gap-5"
        onSubmit={onSubmit}
      >

        {/* Name */}
        <TextField
          isRequired
          name="name"
          validate={(value) => {
            if (value.length < 3) {
              return "Name must be at least 3 characters";
            }
            return null;
          }}
        >
          <Label className="mb-2 block text-sm font-semibold text-gray-700">
            Name
          </Label>

          <Input
            name="name"
            placeholder="Your name"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />

          <FieldError className="mt-1 text-sm text-red-500" />
        </TextField>

        {/* Email */}
        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label className="mb-2 block text-sm font-semibold text-gray-700">
            Email
          </Label>

          <Input
            name="email"
            placeholder="Input your email"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />

          <FieldError className="mt-1 text-sm text-red-500" />
        </TextField>

        {/* Password */}
        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label className="mb-2 block text-sm font-semibold text-gray-700">
            Password
          </Label>

          <Input
            name="password"
            placeholder="Enter your password"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />

          <Description className="mt-2 text-xs text-gray-500">
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>

          <FieldError className="mt-1 text-sm text-red-500" />
        </TextField>

        {/* Buttons */}
        <div className="flex gap-3 pt-3">

          <Button
            type="submit"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-95"
          >
            <Check />
            Submit
          </Button>

          <Button
            type="reset"
            variant="secondary"
            className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95"
          >
            Reset
          </Button>

        </div>
      </Form>

      {/* Bottom Text */}
      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
    href="/auth/signin"
    className="cursor-pointer font-semibold text-blue-600 hover:underline"
  >
    Login
  </Link>
      </p>

    </div>
  </div>
</div>

  );
};

export default SignUp;