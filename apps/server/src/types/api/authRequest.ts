import type { AccountRole } from '@base-monorepo/db/prisma';
import type { Request } from 'express';

export type AuthRequest = Request & {
  user: {
    id: string;
    role: AccountRole;
  };
};
