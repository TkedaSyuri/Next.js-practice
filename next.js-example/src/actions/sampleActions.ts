'use server '

interface FormState {
    error: string
}

export const  createTask = async (taskId:number, state: FormState,formdata: FormData)=>{
    //DBにタスクを作成する
    console.log('タスクを作成しました')
    console.log(formdata.get("name"))
    console.log(taskId)
    state.error = 'エラーが発生しました';
    return state
}