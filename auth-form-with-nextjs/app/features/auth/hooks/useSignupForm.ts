import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { signupFormSchema } from "../lib/signupFormSchema";
import { z } from "zod";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const useSignUpForm = () => {
  const [error, setError] = useState<string>("");

  const router = useRouter();
  const form = useForm<z.infer<typeof signupFormSchema>>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof signupFormSchema>> = async (data) => {
    const { username, email, password } = data;
    
    try {
      // サインアップ処理
      const { data: signupData, error: signUpError } = await supabase.auth.signUp({
        email,   // emailが必要
        password, // passwordが必要
      });

      if (signUpError) {
        console.error("SignUp Error:", signUpError); // エラーメッセージの表示
        setError(signUpError.message); // エラーメッセージの設定
        return;
      }

      // Userテーブルに挿入
      const { error: userError } = await supabase
        .from("User")
        .insert([{ id: signupData.user?.id, username, email }]); // usernameをここで挿入

      if (userError) {
        if (userError.message.includes("duplicate key value violates unique constraint")) {
          setError("既に存在するユーザーです。");
        } else {
          setError(userError.message);
        }
        return;
      }

      // 成功時にログインページへリダイレクト
      router.push("/auth/login");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message); // 不明なエラーの処理
      } else {
        setError("不明なエラーが発生しました。");
      }
    }
};

  return { form, onSubmit, error };
};
