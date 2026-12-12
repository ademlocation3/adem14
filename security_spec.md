# Security Specification — chard-dz Member Accounts

## 1. Data Invariants
1. **Identity Integrity**: A document at `/users/{userId}` or `/users/{userId}/private/info` can only be created or read by `request.auth.uid == userId` (with `email_verified == true` for writes) or a verified admin.
2. **PII Isolation**: Email addresses (`email`) are strictly prohibited in `/users/{userId}` and isolated inside `/users/{userId}/private/info`, readable only by the owner or verified admin.
3. **Immutable Ownership & Timestamps**: `uid` and `createdAt` cannot be altered after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Field Allowlisting**: Ghost fields (e.g., `isAdmin`, `role`, `verified`) are rejected on both `create` (`hasOnly`) and `update` (`affectedKeys().hasOnly`).
5. **No Client-Side Role Escalation**: `/admins/{adminId}` is locked against client writes.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated read/write to `/users/{uid}` -> `PERMISSION_DENIED`.
2. Unverified email user (`email_verified: false`) writing `/users/{uid}` -> `PERMISSION_DENIED`.
3. Cross-user profile creation (`uid` mismatch with `request.auth.uid`) -> `PERMISSION_DENIED`.
4. Shadow field injection (`{ ..., isAdmin: true }`) on `create` -> `PERMISSION_DENIED`.
5. Shadow field injection on `update` (`affectedKeys` includes `uid` or `createdAt`) -> `PERMISSION_DENIED`.
6. Client-forged timestamp (`createdAt` != `request.time`) -> `PERMISSION_DENIED`.
7. Oversized `displayName` (> 80 chars) or `bio` (> 400 chars) -> `PERMISSION_DENIED`.
8. Invalid `specialty` value outside enum -> `PERMISSION_DENIED`.
9. Oversized document ID path (> 128 chars or invalid chars) -> `PERMISSION_DENIED`.
10. Cross-user read of `/users/{otherUid}/private/info` (PII leak) -> `PERMISSION_DENIED`.
11. Email spoofing (`token.email == adminEmail` with `email_verified: false`) -> `PERMISSION_DENIED`.
12. Collection scraping (`list` on `/users` by non-admin) -> `PERMISSION_DENIED`.
