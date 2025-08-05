import { formSchema } from "@/lib/formSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";


export const useMailForm =()=>{
    const form = useForm({resolver: zodResolver(formSchema),defaultValues: {
        username: "",
        subject: "",
        email: "",
        content: "",
        file: undefined
      }})
    
    const  onSubmit=useCallback((values: unknown)=>{
console.log(values)
    },[])
    return {form, onSubmit}
    
}


