import { z } from "zod";

const MAX_MB = 5;
const MAX_FILE_SIZE = MAX_MB * 1024 * 1024;
const ACCEPT_IMAGE_TYPE = [
  "image/jpeg",
  "imgae/jpg",
  "imgae/png",
  "imgae/webp",
  
]

export const formSchema = z.object({
  username: z.string().min(2, "ユーザー名は２文字以上で入力してください"),
  subject: z.string().min(2, "主題は２文字以上で入力してください"),
  email: z.string().email("正しいメールを入力してください。"),
  content: z
    .string()
    .min(2, "本文は２文字以上で入力してください")
    .max(100, "本文は100文字以内で入力してください。"),
  file: z
    .custom<FileList>()
    .refine((files) => files?.length !== 0, "ファイル画像が必要です。")
    .refine(
      (files) => files?.[0].size <= MAX_FILE_SIZE,
      `画像ファイルは${MAX_MB}MBまでです`
    ).refine((files)=>ACCEPT_IMAGE_TYPE.includes(files?.[0]?.type),".jpeg, .jpg, .png, .webp形式のファイルのみ利用できます。"),
});
