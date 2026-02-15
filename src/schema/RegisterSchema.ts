import z from 'zod'

export const schema=z.object({
    name:z.string().nonempty("this field can't be empty").min(2,'min length is 2 char').max(15,'max length is 15 char'),
    email:z.email().nonempty("this field can't be empty"),
     password:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'“Your password should be at least 8 characters and include uppercase & lowercase letters, a number, and a special character.”'),
     rePassword:z.string(),
     phone:z.string().regex(/^01[0125][0-9]{8}$/,'Enter a valid Egyptian mobile number'),
}).refine((object)=>{
    return object.password==object.rePassword
},{
    error:'password and rePassword not match',
    path:['rePassword']
})

export type  registertype=z.infer<typeof schema>