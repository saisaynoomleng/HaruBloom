'use client';

import { twMerge } from 'cn';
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

type FormColorFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  className?: string;
  description?: string;
} & Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'type'
  | 'ref'
  | 'onChange'
  | 'onBlur'
  | 'id'
  | 'name'
  | 'autoComplete'
  | 'placeholder'
  | 'value'
  | 'defaultValue'
  | 'aria-invalid'
>;

export const FormColorField = <T extends FieldValues>({
  name,
  control,
  className,
  description,
  ...props
}: FormColorFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={twMerge(className)}>
          <FieldLabel htmlFor={id}>Select Color</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <Input
            {...props}
            {...field}
            type="color"
            id={id}
            aria-invalid={fieldState.invalid}
            className="max-w-10 rounded-lg p-1"
          />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
