import z from 'zod'

export const changepasswordschema=z.object({
    currentPassword:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'“Your password should be at least 8 characters and include uppercase & lowercase letters, a number, and a special character.”'),
     password:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'“Your password should be at least 8 characters and include uppercase & lowercase letters, a number, and a special character.”'),
     rePassword:z.string(),
}).refine((object)=>{
    return object.password==object.rePassword
},{
    error:'password and rePassword not match',
    path:['rePassword']
})

export type  changepasswordtype=z.infer<typeof changepasswordschema>