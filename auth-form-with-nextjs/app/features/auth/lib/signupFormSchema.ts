import { z } from "zod";

export const signupFormSchema = z.object({
    username: z.string().min(2,"ユーザー名は２文字以上で入力してください。"),
    email: z.string().email("メールアドレスが正しくありません"),
    password: z.string().min(6,"パスワードは6文字以上で入力してください。").max(10,"パスワードは１０文字以内で入力してください。Ï"),

})