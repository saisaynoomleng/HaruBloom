'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createUserTestimonial } from '@/actions/user/testimonial.action';
import { queryKeys } from '@/lib/queryKeys';

export const useCreateTestimonial = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUserTestimonial,

    onSuccess: async (result) => {
      if (!result.success) {
        throw new Error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.testimonials.all,
      });

      toast.success(result.message);
    },

    onError: async () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
