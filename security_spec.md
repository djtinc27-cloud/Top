# Security Specification & Threat Model: Topex Texnikum

## 1. Data Invariants
1. Public `/news/{newsId}` documents are readable by anyone, but `list` queries are strictly bounded to `request.query.limit != null && request.query.limit <= 50`.
2. Write operations (`create`, `update`, `delete`) on `/news/{newsId}` and all operations on `/news_drafts/{newsId}` are strictly restricted to authenticated, email-verified users whose email is in `['admin@topex.uz', 'doriush@topex.uz']`.
3. `createdAt`, `authorUid`, and `authorEmail` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. `imageUrl` (when present) must be empty or start with `https://` to prevent `javascript:` or `data:` XSS URL injection.
5. `/applications/{applicationId}` enforces PII isolation: anyone can `create` a valid application with `status == 'new'` and `consent == true`, while `get`, `list`, `update`, and `delete` are strictly restricted to verified admins.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated `create` on `/news/n1` -> `PERMISSION_DENIED`
2. Authenticated non-admin (`student@gmail.com`) `create` on `/news/n1` -> `PERMISSION_DENIED`
3. Unverified admin email (`admin@topex.uz`, `email_verified: false`) `create` on `/news/n1` -> `PERMISSION_DENIED`
4. Admin `create` on `/news/n1` with spoofed `authorUid` -> `PERMISSION_DENIED`
5. Admin `create` on `/news/n1` with shadow field `isFeatured: true` -> `PERMISSION_DENIED`
6. Admin `create` on `/news/n1` with `imageUrl: "javascript:alert(1)"` -> `PERMISSION_DENIED`
7. Admin `create` on `/news/n1` with client-forged `createdAt` timestamp != `request.time` -> `PERMISSION_DENIED`
8. Admin `update` on `/news/n1` modifying immutable `createdAt` or `authorUid` -> `PERMISSION_DENIED`
9. Public `list` on `/news` with no `limit()` or `limit(51)` -> `PERMISSION_DENIED`
10. Public `get` or `list` on `/news_drafts` -> `PERMISSION_DENIED`
11. Public `get` or `list` on `/applications` (PII scrape) -> `PERMISSION_DENIED`
12. Public `create` on `/applications/a1` with `status: 'enrolled'` or invalid phone -> `PERMISSION_DENIED`
