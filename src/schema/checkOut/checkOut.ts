import z from 'zod'

export const checkOutSchema=z.object({
    details:z.string().nonempty("this field can't be empty").min(5,'city name grater than 5'),
     phone:z.string().regex(/^01[0125][0-9]{8}$/,'Enter a valid Egyptian mobile number'),
     city:z.string().nonempty("this field can't be empty").min(3,'city name grater than 3')
})

export type  checkOutType=z.infer<typeof checkOutSchema>