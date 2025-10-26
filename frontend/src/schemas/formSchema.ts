import { z } from 'zod';

// Form validation schema with comprehensive error messages
export const formSchema = z
  .object({
    companySymbol: z
      .string({ required_error: 'Company symbol is required' })
      .min(1, 'Please select a company'),
    startDate: z
      .string({ required_error: 'Start date is required' })
      .min(1, 'Start date is required')
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format')
      .refine((val) => {
        const date = new Date(val);
        return !isNaN(date.getTime());
      }, 'Start date must be a valid date')
      .refine((val) => new Date(val) <= new Date(), {
        message: 'Start date cannot be in the future',
      }),
    endDate: z
      .string({ required_error: 'End date is required' })
      .min(1, 'End date is required')
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'End date must be in YYYY-MM-DD format')
      .refine((val) => {
        const date = new Date(val);
        return !isNaN(date.getTime());
      }, 'End date must be a valid date')
      .refine((val) => new Date(val) <= new Date(), {
        message: 'End date cannot be in the future',
      }),
    email: z
      .string({ required_error: 'Email is required' })
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
  })
  .refine((data) => new Date(data.startDate) <= new Date(data.endDate), {
    message: 'Start date must be before or equal to end date',
    path: ['startDate'],
  });
