enum Colors {
  green = '\x1b[32m',
  red = '\x1b[31m',
  blue = '\x1b[36m',
  yellow = '\x1b[33m',
  reset = '\x1b[0m',
}

export const colorize = (
  color: Exclude<keyof typeof Colors, 'reset'>,
  textWithNoColor: string,
) => {
  return `${Colors[color]}${textWithNoColor}${Colors['reset']}`;
};

export const decolorize = (textWithColor: string) => {
  return textWithColor.replace(/\x1B\[[0-9;]*m/g, '');
};
