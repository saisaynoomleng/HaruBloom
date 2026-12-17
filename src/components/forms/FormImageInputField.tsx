import { cn } from 'cn';
import Image from 'next/image';
import React, {
  type ComponentPropsWithoutRef,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
  type UseFormClearErrors,
  type UseFormSetError,
} from 'react-hook-form';
import { FiEdit, FiX } from 'react-icons/fi';
import { GoFileMedia } from 'react-icons/go';

import { isImageTooLarge } from '@/lib/formatter';
import { ALLOW_IMAGE_TYPES } from '@/lib/helper';

import { Field, FieldDescription, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Attachment, AttachmentGroup, AttachmentMedia } from '../ui/attachment';

type FormImageInputFieldProps<T extends FieldValues> = {
  className?: string;
  name: Path<T>;
  control: Control<T>;

  useAs?: 'profile' | 'upload';
  setError?: UseFormSetError<T>;
  clearErrors?: UseFormClearErrors<T>;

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
  clearErrors,
  defaultPreview,
  description,
  label,
  ...inputProps
}: FormImageInputFieldProps<T>) => {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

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
            return reject('Image must be smaller than 1 MB.');
          }

          clearErrors?.(name);

          const previewUrl = URL.createObjectURL(file);

          setPreview(previewUrl);
          field.onChange(file);
        };

        const handleRemove = () => {
          setPreview(null);
          field.onChange(null);

          if (inputRef.current) {
            inputRef.current.value = '';
          }

          clearErrors?.(name);
        };

        const src = preview || defaultPreview;

        const fileInput = (
          <Input
            {...inputProps}
            ref={inputRef}
            id={id}
            type="file"
            accept={ALLOW_IMAGE_TYPES.join(',')}
            name={field.name}
            onBlur={field.onBlur}
            onChange={handleChange}
            aria-invalid={fieldState.invalid}
            className="sr-only"
          />
        );

        if (useAs === 'profile') {
          return (
            <div className={cn('relative size-24', className)}>
              {fileInput}

              {src ? (
                <Image
                  src={src}
                  alt="Profile preview"
                  width={96}
                  height={96}
                  unoptimized
                  className="bg-muted size-24 rounded-full object-cover"
                />
              ) : (
                <div className="bg-muted size-24 rounded-full" />
              )}

              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={id}>{label}</FieldLabel>
              </Field>

              <div className="absolute -right-1 -bottom-1 flex gap-1">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="bg-background rounded-full border p-2"
                  aria-label="Edit image"
                >
                  <FiEdit aria-hidden />
                </button>

                {src && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="bg-background rounded-full border p-2"
                    aria-label="Remove image"
                  >
                    <FiX aria-hidden />
                  </button>
                )}
              </div>

              {fieldState.error && (
                <p className="text-destructive text-sm">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          );
        }

        return (
          <div className={cn('flex flex-col', className)}>
            <Field data-invalid={fieldState.invalid}>
              {fileInput}

              <FieldLabel htmlFor={id}>{label}</FieldLabel>

              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}

              <AttachmentGroup className="flex w-full max-w-sm">
                <Attachment
                  onClick={() => inputRef.current?.click()}
                  className="h-40 rounded-lg border-2"
                >
                  {src ? (
                    <AttachmentMedia variant="image" className="mx-auto w-30">
                      <img
                        src={src}
                        alt="Selected image preview"
                        className=""
                      />
                    </AttachmentMedia>
                  ) : (
                    <AttachmentMedia variant="icon" className="mx-auto">
                      <GoFileMedia aria-hidden />
                    </AttachmentMedia>
                  )}
                </Attachment>
              </AttachmentGroup>

              {src && (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="text-muted-foreground hover:text-destructive flex items-center gap-1 text-sm"
                >
                  <FiX aria-hidden />
                  Remove image
                </button>
              )}

              {fieldState.error && (
                <p className="text-destructive text-sm">
                  {fieldState.error.message}
                </p>
              )}
            </Field>
          </div>
        );
      }}
    />
  );
};
