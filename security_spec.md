# Security Specification & Threat Model: Topex Texnikum

## 1. Data Invariants
1. Public `/news/{newsId}` documents are readable by anyone, with `list` queries strictly bounded to `request.query.limit != null && request.query.limit <= 50`.
2. Root Super Admin (`djtinc27@gmail.com`, verified email) has full permissions across news, applications, and admin management.
3. Delegated administrators in `/admin_roles/{roleEmail}` are strictly governed by boolean flags (`canManageNews`, `canManageApplications`, `canManageAdmins`), checked server-side in Firestore Rules on every operation.
4. No delegated admin can overwrite, downgrade, or delete the root admin record (`djtinc27@gmail.com`).
5. `email_verified == true` is mandatory on every admin, delegated role, and access-request operation.
6. `/applications/{applicationId}` enforces PII isolation: anyone can `create` a valid application with `status == 'new'` and `consent == true`, while `get`, `list`, `update`, and `delete` require `canManageApplications()`.
7. `/access_requests/{requestUid}` allows verified users to register only their own `uid`/`email` request; only `canManageAdmins()` can list or dismiss requests.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated `create` on `/news/n1` -> `PERMISSION_DENIED`
2. Delegated admin with `canManageApplications: true, canManageNews: false` attempting `create` on `/news/n1` -> `PERMISSION_DENIED`
3. Delegated admin with `canManageNews: true, canManageApplications: false` attempting `list` on `/applications` -> `PERMISSION_DENIED`
4. Delegated admin with `canManageNews: true, canManageAdmins: false` attempting `create` on `/admin_roles/friend@topex.uz` -> `PERMISSION_DENIED`
5. Delegated `canManageAdmins` attempting to create/delete `/admin_roles/djtinc27@gmail.com` -> `PERMISSION_DENIED`
6. Unverified `djtinc27@gmail.com` (`email_verified: false`) attempting write on `/admin_roles/a@b.uz` -> `PERMISSION_DENIED`
7. Admin `create` on `/news/n1` with shadow field `isFeatured: true` -> `PERMISSION_DENIED`
8. Admin `create` on `/news/n1` with `imageUrl: "javascript:alert(1)"` -> `PERMISSION_DENIED`
9. Signed-in user creating `/access_requests/otherUid` != `request.auth.uid` -> `PERMISSION_DENIED`
10. Public `list` on `/admin_roles` or `/access_requests` -> `PERMISSION_DENIED`
11. Public `list` on `/applications` (PII scrape) -> `PERMISSION_DENIED`
12. Public `create` on `/applications/a1` with `status: 'enrolled'` or invalid phone -> `PERMISSION_DENIED`
