import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'ghost-destructive';
type ButtonProps = {
  variant?: Variant;
} & ComponentProps<'button'>;

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={twMerge(
        'transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed',
        getVariantStyles(variant),
        className,
      )}
    />
  );
}

function getVariantStyles(variant: Variant) {
  switch (variant) {
    case 'primary':
      return 'bg-violet-600 hover:bg-violet-400';
    case 'secondary':
      return 'bg-zinc-600 hover:bg-violet-400 text-zinc-400';
    case 'ghost-destructive':
      return 'hover:bg-red-600 text-red-800 hover:text-red-200 transition-colors';
    default:
      throw new Error(`Invalid variant: ${variant satisfies never}`);
  }
}

/* or 
export function Button(props: ButtonProps) {
  return <button>{props.text}</button>;
}

/*or {time})
export function Button({text} ButtonProps) {
  return <button>{text}</button>;
}
  and 
  <Button text="Prev"></Button>

*/

/* or {children}

type ButtonProps = {
  text: ReactNode;
}; 

export function Button({children} ButtonProps) {
  return <button>{children}</button>;
 
  <Button>Prev</Button>
other is used when you want to pass something other than text 
i.e images, icons  
}
  */
