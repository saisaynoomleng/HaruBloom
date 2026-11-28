'use client';

import { createUserTestimonial } from '@/actions/user/testimonial.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useCreateTestimonial = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUserTestimonial,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.testimonials.all,
      });
    },

    onError: async () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
