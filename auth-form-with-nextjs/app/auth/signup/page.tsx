"use client";

import Button from "@/app/features/auth/components/Button";
import InputField from "@/app/features/auth/components/InputField";
import { useSignUpForm } from "@/app/features/auth/hooks/useSignUpForm";
import Link from "next/link";

const SignUpPage = () => {
  const { form, onSubmit } = useSignUpForm();

  return (
    <div className="mx-auto max-w-sm my-14 ">
      <h2 className="text-center font-medium text-2xl mb-4 ">新規登録</h2>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <InputField
          name="username"
          label="ユーザー名"
          type="text"
          placeholder="ユーザー名"
          register={form.register}
        />
        {form.formState.errors.username && (
          <p className="text-red-500 ">
            {form.formState.errors.username?.message}
          </p>
        )}
        <InputField
          name="email"
          label="メールアドレス"
          type="email"
          placeholder="メールアドレス"
          register={form.register}
        />
        {form.formState.errors.email && (
          <p className="text-red-500 ">
            {form.formState.errors.email?.message}
          </p>
        )}

        <InputField
          name="password"
          label="パスワード"
          type="password"
          placeholder="パスワード"
          register={form.register}
        />
        {form.formState.errors.password && (
          <p className="text-red-500 ">
            {form.formState.errors.password?.message}
          </p>
        )}

        <div className="mt-4ff">
          <Button type="submit" colorClass="bg-blue-500 hober:bg-blue-700">
            新規登録
          </Button>
        </div>
      </form>
      <div className="text-center">
        <Link href="/auth/signup" className="text-blue-500 ">
          すでに登録済みの方はこちら
        </Link>
      </div>
    </div>
  );
};

export default SignUpPage;
