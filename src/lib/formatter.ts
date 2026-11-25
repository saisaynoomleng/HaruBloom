/**
 * Capitalize every word in a sentence
 * @param input string
 * @returns string
 * @example toTitleCase('foo bar'); // Foo Bar
 */
export const toTitleCase = (input: string): string => {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Replace every dash in a sentence with replcement(default to whitespace ' ')
 * @param input string
 * @param replacement string
 * @returns replaceDash('foo-bar'); // 'foo bar'
 */
export const replaceDash = (input: string, replacement = ' '): string => {
  return input.replace(/-/g, replacement);
};

/**
 * Replace every whitespace in a sentence with replacement(default to dash '-')
 * @param input string
 * @param replacement string
 * @returns replaceDash('foo bar'); // 'foo-bar'
 */
export const replaceWhitespace = (input: string, replacement = '-'): string => {
  return input.replace(/\s+/g, replacement);
};

/**
 * Replace every underscore '_' in a sentence with replcement(default to whitespace ' ')
 * @param input string
 * @param replacement string
 * @returns replaceDash('foo_bar'); // 'foo bar'
 */
export const replaceUnderscore = (input: string, replacement = ' '): string => {
  return input.replace(/_/g, replacement);
};

/**
 * Convert any sentence into URL friendly slug
 * @param input string
 * @returns string
 */
export const slugify = (input: string): string => {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 200);
};

/**
 * Convert a Date into US Date string format
 * @param input Date | string
 * @returns string
 */
export const formatDateUS = (input: Date | string): string => {
  const parsedDate = new Date(input);

  if (!parsedDate.getTime()) {
    return 'Not a valid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate);
};

/**
 * Extract year from any date
 * @param input string | Date
 * @returns string
 */
export const getFormattedYear = (input: Date | string): string => {
  const parsedDate = new Date(input);

  if (!parsedDate.getTime()) {
    return 'Not a valid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
  }).format(parsedDate);
};

/**
 * Check whether the input image's size is larger than the specifized size, default to 1MB
 * @param size number
 * @param maxSize number
 * @returns boolean
 */
export const isImageTooLarge = (size: number, maxSize = 1): boolean => {
  if (size > maxSize * 1024 * 1024) return true;

  return false;
};

/**
 * Extract image extension from the image file
 * @param type string
 * @returns string
 */
export const getImageExtension = (type: string): string => {
  const [_, ext] = type.split('/');

  return ext?.toUpperCase() ?? '';
};

/**
 * Format input image size to a readable data string
 * @param size number
 * @returns string
 */
export const formatImageSize = (size: number): string => {
  if (size >= 1024 * 1024 * 1024) {
    return `${(size / (1024 * 1024 * 1024)).toFixed(2)}GB`;
  }

  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(2)}MB`;
  }

  if (size >= 1024) {
    return `${(size / 1024).toFixed(2)}KB`;
  }

  return `${size}B`;
};

/**
 * Convert a number into USD currency
 * @param input number
 * @returns string
 */
export const formatPriceInUSD = (input: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'usd',
  }).format(input);
};

/**
 * Convert a number in cents into USD currency in cents
 * @param input number
 * @returns string
 */
export const formatPriceInUSDInCent = (input: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'usd',
  }).format(input / 100);
};
