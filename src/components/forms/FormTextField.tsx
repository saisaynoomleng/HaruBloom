'use client';

import { clsx, cn, twMerge } from 'cn';
import type React from 'react';
import { type ComponentPropsWithoutRef, useId } from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { IoMdInformationCircle } from 'react-icons/io';
import { passwordRules } from '@/lib/helper';

type FormTextFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  type: React.HTMLInputTypeAttribute;
  autoComplete?: React.HTMLInputAutoCompleteAttribute;

  className?: string;
  label: string;
  description?: string;
  whiteBorder?: boolean;
} & Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'name'
  | 'id'
  | 'type'
  | 'autoComplete'
  | 'onChange'
  | 'onBlur'
  | 'ref'
  | 'autoComplete'
  | 'defaultValue'
  | 'value'
  | 'aria-invalid'
>;

export const FormTextField = <T extends FieldValues>({
  name,
  control,
  type,
  autoComplete,
  className,
  label,
  description,
  ...props
}: FormTextFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className={twMerge(clsx(className))}
        >
          <div
            className={cn(
              name === 'password' ||
                (name === 'newPassword' && 'flex justify-between'),
            )}
          >
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Tooltip>
              <TooltipTrigger
                className={cn(
                  name === 'password' || name === 'newPassword'
                    ? 'block'
                    : 'hidden',
                )}
              >
                <IoMdInformationCircle aria-hidden className="text-accent" />
              </TooltipTrigger>

              <TooltipContent
                className={cn(
                  name === 'password' || name === 'newPassword'
                    ? 'flex flex-col gap-y-2'
                    : 'hidden',
                )}
              >
                {passwordRules.map((rule) => (
                  <p key={rule.id} className="text-fs-400">
                    {rule.label}
                  </p>
                ))}
              </TooltipContent>
            </Tooltip>
          </div>
          {description && <FieldDescription>{description}</FieldDescription>}

          <Input
            {...props}
            {...field}
            type={type}
            id={id}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
          />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
