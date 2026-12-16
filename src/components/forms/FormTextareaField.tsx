'use client';

import type React from 'react';
import { type ComponentPropsWithoutRef, useId } from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from '../ui/input-group';

type FormTextareaFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  minLength?: number;
  maxLength?: number;
  withMaxLength?: boolean;

  className?: string;
  label: string;
  description?: string;
} & Omit<
  ComponentPropsWithoutRef<'textarea'>,
  | 'name'
  | 'minLength'
  | 'maxLength'
  | 'id'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onBlur'
  | 'ref'
  | 'aria-invalid'
>;

export const FormTextareaField = <T extends FieldValues>({
  className,
  label,
  description,
  minLength,
  maxLength,
  name,
  control,
  withMaxLength = true,
  ...props
}: FormTextareaFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <InputGroup>
            <InputGroupTextarea
              {...props}
              {...field}
              minLength={minLength}
              id={id}
              maxLength={maxLength}
              aria-invalid={fieldState.invalid}
            />

            {withMaxLength && (
              <InputGroupAddon align="block-end">
                <p className="tabular-nums">
                  {String(field.value ?? '').length} / {maxLength}
                </p>
              </InputGroupAddon>
            )}
          </InputGroup>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
