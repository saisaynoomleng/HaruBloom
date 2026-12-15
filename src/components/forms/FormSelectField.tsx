'use client';

import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useId } from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

type FormSelectFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  label: string;
  description?: string;
  className?: string;
  selectList: {
    label: string;
    value: string;
  }[];
  placeholder?: string;
};

export const FormSelectField = <T extends FieldValues>({
  className,
  name,
  control,
  label,
  description,
  selectList,
  placeholder = 'Select a topic',
}: FormSelectFieldProps<T>): React.JSX.Element => {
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
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <Select
            name={field.name}
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger id={id} aria-invalid={fieldState.invalid}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
              {selectList.map((l) => (
                <SelectItem key={l.value} value={l.value}>
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
