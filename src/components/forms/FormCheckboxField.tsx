'use client';

import { clsx, twMerge } from 'cn';
import type React from 'react';
import { type ComponentPropsWithoutRef, useId } from 'react';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Checkbox } from '../ui/checkbox';
import { Field, FieldError, FieldLabel } from '../ui/field';

type FormCheckboxFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  className?: string;
  label: string;
} & Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'name'
  | 'id'
  | 'onChange'
  | 'value'
  | 'defaultValue'
  | 'onBlur'
  | 'ref'
  | 'aria-invalid'
>;

export const FormCheckboxField = <T extends FieldValues>({
  className,
  label,
  name,
  control,
}: FormCheckboxFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={fieldState.invalid}
          className={twMerge(clsx('max-w-fit', className))}
        >
          <Checkbox
            name={field.name}
            id={id}
            checked={field.value}
            onCheckedChange={field.onChange}
            aria-invalid={fieldState.invalid}
          />
          <FieldLabel htmlFor={id}>{label}</FieldLabel>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
