'use client';

import type React from 'react';
import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { IoCloseCircle } from 'react-icons/io5';

export type FormTextArrayFieldProps<T extends FieldValues> = {
  name: FieldPathByValue<T, string[]>;
  control: Control<T>;

  label: string;
  description?: string;
  addLabel?: string;
};

export const FormTextArrayField = <T extends FieldValues>({
  name,
  control,
  label,
  description,
  addLabel = 'Add',
}: FormTextArrayFieldProps<T>): React.JSX.Element => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const items: string[] = field.value ?? [];

        const update = (index: number, value: string) => {
          field.onChange(items.map((item, i) => (i === index ? value : item)));
        };

        const remove = (index: number) => {
          field.onChange(items.filter((_, i) => i !== index));
        };

        const add = () => {
          field.onChange([...items, '']);
        };

        return (
          <Field data-invalie={fieldState.invalid}>
            <FieldLabel className="capitalize">{label}</FieldLabel>
            {description && <FieldDescription>{description}</FieldDescription>}

            <div className="flex flex-col gap-y-2">
              {items.map((item, i) => (
                <div key={i} className="flex gap-x-2">
                  <Input
                    value={item}
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => update(i, e.target.value)}
                    onBlur={field.onBlur}
                  />

                  <Button
                    type="button"
                    variant={'destructive'}
                    onClick={() => remove(i)}
                    size={'sm'}
                  >
                    <span>Remove</span>
                    <span>
                      <IoCloseCircle aria-invalid />
                    </span>
                  </Button>
                </div>
              ))}
            </div>

            <Button type="button" onClick={add} size={'sm'}>
              {addLabel}
            </Button>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        );
      }}
    />
  );
};
