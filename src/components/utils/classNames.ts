// Utility functions for class name manipulation

/**
 * Combines multiple class names into a single string
 * @param classes - Array of class names or conditional class objects
 * @returns Combined class string
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Creates variant-based class names
 * @param base - Base classes
 * @param variants - Variant object with conditions
 * @returns Combined class string
 */
export function createVariantClasses(
  base: string,
  variants: Record<string, boolean | undefined>
): string {
  const variantClasses = Object.entries(variants)
    .filter(([, condition]) => condition)
    .map(([className]) => className);
  
  return cn(base, ...variantClasses);
}

export default cn;