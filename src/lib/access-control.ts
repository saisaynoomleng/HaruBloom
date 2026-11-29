import { createAccessControl } from 'better-auth/plugins/access';

const STATEMENT = {
  user: [
    'create',
    'list',
    'set-role',
    'ban',
    'impersonate',
    'impersonate-admins',
    'delete',
    'set-password',
    'set-email',
    'set-phone',
    'get',
    'update',
  ],
  session: ['list', 'revoke', 'delete'],
} as const;

export const accessControl = createAccessControl(STATEMENT);

export const user = accessControl.newRole({
  user: ['create', 'update', 'delete'],
  session: [],
});

export const admin = accessControl.newRole({
  user: [
    'create',
    'update',
    'delete',
    'list',
    'set-role',
    'ban',
    'impersonate',
    'set-password',
    'set-email',
    'set-phone',
    'get',
  ],
  session: ['list', 'revoke', 'delete'],
});

export const superadmin = accessControl.newRole({
  user: [...STATEMENT.user],
  session: [...STATEMENT.session],
});
