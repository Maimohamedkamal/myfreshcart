import z from 'zod'

export const schema=z.object({
    email:z.email().nonempty("this field can't be empty"),
     password:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'“Your password should be at least 8 characters and include uppercase & lowercase letters, a number, and a special character.”'),
})

export type  logintype=z.infer<typeof schema>