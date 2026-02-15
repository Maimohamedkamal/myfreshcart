import z from 'zod'

export const forgetpaddwordschema=z.object({
    email:z.email().nonempty("this field can't be empty"),
    
})

export type  forgetpasswordtype=z.infer<typeof forgetpaddwordschema>