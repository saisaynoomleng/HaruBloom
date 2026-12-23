'use client';

import {
  type Control,
  Controller,
  type FieldArrayPath,
  type FieldValues,
  type Path,
  useFieldArray,
} from 'react-hook-form';
import { Field, FieldLabel } from '../ui/field';

type FormObjectArrayFieldProps<T extends FieldValues> = {
  name: FieldArrayPath<T>;
  control: Control<T>;

  label: string;
  description?: string;
};

export const FormObjectArrayFieldProps = <T extends FieldValues>({
  name,
  control,
  label,
  description,
}: FormObjectArrayFieldProps<T>) => {
  const { fields, append, remove } = useFieldArray({ control, name });

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {fields.map((field, i) => (
            <FieldLabel htmlFor={`${name}.i`}></FieldLabel>
          ))}
        </Field>
      )}
    />
  );
};
