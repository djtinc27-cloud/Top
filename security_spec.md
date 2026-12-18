# Security Specification & Threat Model: Topex Texnikum

## 1. Data Invariants
1. Public `/news/{newsId}` and `/teachers/{teacherId}` documents are readable by anyone, with `list` queries strictly bounded to `request.query.limit != null && request.query.limit <= 50`.
2. Root Super Admin (`djtinc27@gmail.com`, verified email) has full permissions across news, teachers/diplomas, applications, and admin management.
3. Delegated administrators in `/admin_roles/{roleEmail}` are strictly governed by boolean flags (`canManageNews`, `canManageTeachers`, `canManageApplications`, `canManageAdmins`), checked server-side in Firestore Rules on every operation. (`canManageTeachers()` is also satisfied if `canManageNews == true` for backward compatibility).
4. No delegated admin can overwrite, downgrade, or delete the root admin record (`djtinc27@gmail.com`).
5. `email_verified == true` is mandatory on every admin, delegated role, and access-request operation.
6. `/applications/{applicationId}` enforces PII isolation: anyone can `create` a valid application with `status == 'new'` and `consent == true`, while `get`, `list`, `update`, and `delete` require `canManageApplications()`.
7. `/access_requests/{requestUid}` allows verified users to register only their own `uid`/`email` request; only `canManageAdmins()` can list or dismiss requests.
8. `/teacher_drafts/{teacherId}` and `/news_drafts/{newsId}` are never readable by anonymous or non-privileged users.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated `create` on `/news/n1` or `/teachers/t1` -> `PERMISSION_DENIED`
2. Delegated admin with `canManageApplications: true, canManageTeachers: false, canManageNews: false` attempting `create` on `/teachers/t1` -> `PERMISSION_DENIED`
3. Delegated admin with `canManageNews: true, canManageApplications: false` attempting `list` on `/applications` -> `PERMISSION_DENIED`
4. Delegated admin with `canManageNews: true, canManageAdmins: false` attempting `create` on `/admin_roles/friend@topex.uz` -> `PERMISSION_DENIED`
5. Delegated `canManageAdmins` attempting to create/delete `/admin_roles/djtinc27@gmail.com` -> `PERMISSION_DENIED`
6. Unverified `djtinc27@gmail.com` (`email_verified: false`) attempting write on `/teachers/t1` -> `PERMISSION_DENIED`
7. Admin `create` on `/teachers/t1` with shadow field `isFeatured: true` -> `PERMISSION_DENIED`
8. Admin `create` on `/teachers/t1` with `diplomaUrl: "javascript:alert(1)"` -> `PERMISSION_DENIED`
9. Signed-in user creating `/access_requests/otherUid` != `request.auth.uid` -> `PERMISSION_DENIED`
10. Public `list` on `/admin_roles`, `/access_requests`, or `/teacher_drafts` -> `PERMISSION_DENIED`
11. Public `list` on `/applications` (PII scrape) -> `PERMISSION_DENIED`
12. Public `create` on `/applications/a1` with `status: 'enrolled'` or invalid phone -> `PERMISSION_DENIED`
