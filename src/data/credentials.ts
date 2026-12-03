import type { Credential } from './types';

/**
 * Add new credentials here. Keep `type` accurate: course completion badges must not be
 * presented as formal professional certifications.
 */
export const credentials: Credential[] = [
  {
    id: 'claude-code-101',
    name: 'Claude Code 101',
    issuer: 'Claude Academy',
    type: 'course-completion-badge',
    issued: '2026-12-03',
    verificationUrl: 'https://academy.claude.com/verify/9202ed2c199ddfd084495df524e491a9',
  },
  {
    id: 'claude-101',
    name: 'Claude 101',
    issuer: 'Claude Academy',
    type: 'course-completion-badge',
    issued: '2026-12-02',
    verificationUrl: 'https://academy.claude.com/verify/3cbb70b295ee760b2cb42ced58aeb2cb',
  },
];
