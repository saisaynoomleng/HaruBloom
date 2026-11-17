'use client';

import type React from 'react';
import { useId, type ComponentPropsWithoutRef } from 'react';
import type { Path, FieldValues, Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '../ui/field';
import { Checkbox } from '../ui/checkbox';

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
          className="w-fit"
        >
          <Checkbox
            name={field.name}
            id={id}
            checked={field.value}
            onCheckedChange={field.onChange}
            aria-invalid={fieldState.invalid}
          />
          <FieldLabel htmlFor={id} />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
