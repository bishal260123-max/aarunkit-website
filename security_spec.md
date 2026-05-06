# Security Specification - Aarunkit Enterprise

## Data Invariants
- Projects must have a valid title, imageUrl, and category.
- Site settings should ideally be a singleton document.
- Only authenticated admins can write data.

## The "Dirty Dozen" Payloads (Denial Tests)
1. **Unauthenticated Write**: Attempting to create a project without being logged in.
2. **Identity Spoofing**: Attempting to write project as a non-admin authenticated user.
3. **Invalid ID**: Document ID too long or containing illegal characters.
4. **Missing Required Fields**: Creating a project without `title` or `imageUrl`.
5. **Type Mismatch**: Sending a number for `title`.
6. **Shadow Fields**: Adding an `isVerified: true` field to a project document.
7. **Size Violation**: Sending a 2MB description string.
8. **Malicious Enum**: Using a category not in the allowed list (e.g., "HackerCategory").
9. **Timestamp Spoofing**: Sending a manual client timestamp for `updatedAt`.
10. **State Shortcut**: Attempting to set an admin role via user profile (if user management existed).
11. **PII Leak**: Unauthorized read of private settings (if any existed).
12. **Recursive Cost Attack**: Large array injection (not applicable here as we avoid large arrays).

## Test Plan
- Verify `allow read: if true` for all public collections.
- Verify `allow write: if isAdmin()` for all collections.
- Verify `isValidProject(incoming())` on creation/update.
