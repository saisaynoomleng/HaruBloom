import { isImageTooLarge } from '@/lib/formatter';
import { ALLOW_IMAGE_TYPES } from '@/lib/helper';
import { clsx, twMerge } from 'cn';
import React, {
  useEffect,
  useId,
  useState,
  type ComponentPropsWithoutRef,
} from 'react';
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type UseFormSetError,
} from 'react-hook-form';
import { Input } from '../ui/input';
import Image from 'next/image';
import { FiEdit } from 'react-icons/fi';
import { Field, FieldLabel } from '../ui/field';

type FormImageInputFieldProps<T extends FieldValues> = {
  className?: string;
  name: Path<T>;
  control: Control<T>;
  useAs?: 'profile' | 'upload';
  setError?: UseFormSetError<T>;
  label: string;
  description?: string;
  defaultPreview?: string;
} & Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'name'
  | 'value'
  | 'defaultValue'
  | 'ref'
  | 'id'
  | 'onChange'
  | 'onBlur'
  | 'type'
  | 'aria-invalid'
>;

export const FormImageInputField = <T extends FieldValues>({
  className,
  control,
  name,
  useAs = 'upload',
  setError,
  defaultPreview,
  description,
  label,
  ...inputProps
}: FormImageInputFieldProps<T>) => {
  const id = useId();
  const [preview, setPreview] = useState<string>('');

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const reject = (message: string) => {
            e.target.value = '';
            setError?.(name, { message });
          };

          if (!ALLOW_IMAGE_TYPES.includes(file.type)) {
            return reject('Only images are accepted.');
          }

          if (isImageTooLarge(file.size, 1)) {
            return reject('Image size cannot exceeds 1MB.');
          }

          const previewUrl = URL.createObjectURL(file);

          setPreview(previewUrl);
          field.onChange(file);
        };

        const src = preview || defaultPreview;

        return useAs === 'profile' ? (
          <div className={twMerge(clsx('relative size-24', className))}>
            <Input
              {...inputProps}
              id={id}
              type="file"
              accept="image/*"
              name={field.name}
              onBlur={field.onBlur}
              onChange={handleChange}
              aria-invalid={fieldState.invalid}
              className="sr-only"
            />

            {src ? (
              <Image
                src={src}
                alt="Profile preview"
                width={96}
                height={96}
                unoptimized
                className="bg-muted size-24 rounded-full"
              />
            ) : (
              <div className="bg-muted size-24 rounded-full" />
            )}

            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={id}>{label}</FieldLabel>
            </Field>

            <button type="button">
              <FiEdit aria-hidden />
              <span className="sr-only">Edit image</span>
            </button>
          </div>
        ) : (
          <div></div>
        );
      }}
    />
  );
};
