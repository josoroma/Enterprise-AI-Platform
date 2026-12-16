import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import type { ComponentProps } from 'react'

type TextFieldProps = Pick<
  ComponentProps<typeof Input>,
  'autoCapitalize' | 'autoComplete' | 'lang' | 'maxLength' | 'spellCheck'
> & {
  label: string
  description?: string
  value: string
  onValueChange: (value: string) => void
}

export const TextField = ({
  label,
  description,
  onValueChange,
  ...props
}: TextFieldProps) => (
  <Field className='grid gap-2'>
    <FieldLabel className='text-sm font-medium'>{label}</FieldLabel>
    <Input
      className='h-11 w-full rounded-full border border-foreground/60 bg-background px-4 text-base text-foreground'
      onValueChange={(value) => onValueChange(value)}
      {...props}
    />
    {description ? (
      <FieldDescription className='text-sm leading-relaxed text-pretty text-muted-foreground'>
        {description}
      </FieldDescription>
    ) : null}
  </Field>
)
