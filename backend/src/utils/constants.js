/**
 * @module utils/constants
 * @description Application-wide constants including pagination defaults, role definitions, and API response messages.
 */
const ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};

const VULN_STATUSES = [
  'Received',
  'Awaiting Analysis',
  'Analyzed',
  'Modified',
  'Rejected'
];

// API Version: v1 — increment on breaking changes
// ── Exported Constants ─────────────────────────────────────────
module.exports = {
  ROLES,
  VULN_STATUSES
};
