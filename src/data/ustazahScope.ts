import {
  getTeacherStarterPrompts,
  getTeacherPartMeta,
  TEACHER_PARTS,
} from "./teacherScope";

export * from "./teacherScope";

import { COMIC_TEACHER_SITI } from "./comicAssets";

// Backwards compatibility image assets and helper
export const USTAZAH_AVATAR_URL = COMIC_TEACHER_SITI;
export const USTAZAH_BG_URL = COMIC_TEACHER_SITI;
export const USTAZAH_CUTOUT_URL = COMIC_TEACHER_SITI;

export { getTeacherStarterPrompts as getUstazahStarterPrompts };
export { getTeacherPartMeta as getUstazahPartMeta };
export { TEACHER_PARTS as USTAZAH_PARTS };
