import z from 'zod'

export const resetPasswordSchema=z.object({
    email:z.email().nonempty("this field can't be empty"),
     newPassword:z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'“Your password should be at least 8 characters and include uppercase & lowercase letters, a number, and a special character.”'),
})

export type  resetPasswordType=z.infer<typeof resetPasswordSchema>