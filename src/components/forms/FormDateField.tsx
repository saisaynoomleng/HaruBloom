'use client';

import type React from 'react';
import { useId, useState } from 'react';
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { formatDateUS } from '@/lib/formatter';
import { Button } from '../ui/button';
import { Calendar } from '../ui/calendar';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

type FormDateFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  label: string;
  description?: string;
};

export const FormDateField = <T extends FieldValues>({
  name,
  control,
  label,
  description,
}: FormDateFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <Popover>
            <PopoverTrigger asChild>
              <Button type="button" variant="filter">
                {field.value ? formatDateUS(field.value) : 'Pick a date'}
              </Button>
            </PopoverTrigger>

            <PopoverContent>
              <Calendar
                mode="single"
                selected={field.value}
                defaultMonth={field.value}
                onSelect={field.onChange}
              />
            </PopoverContent>
          </Popover>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
