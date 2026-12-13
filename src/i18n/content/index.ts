import type { Lang } from '../ui';
import * as de from './de';
import * as en from './en';

export const content = { de, en } satisfies Record<
  Lang,
  { home: de.HomeContent; vita: de.VitaContent }
>;
