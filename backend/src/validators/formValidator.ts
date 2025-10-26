import { z } from 'zod';

// Form validation schema
export const formSchema = z.object({
  companySymbol: z.string().nonempty(),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((val) => new Date(val) <= new Date(), {
      message: 'Start date cannot be in the future',
    }),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((val) => new Date(val) <= new Date(), {
      message: 'End date cannot be in the future',
    }),
  email: z.string().email(),
}).refine((data) => new Date(data.startDate) <= new Date(data.endDate), {
  message: 'Start date must be before or equal to end date',
  path: ['startDate'],
});
