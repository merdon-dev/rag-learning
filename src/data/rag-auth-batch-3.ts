export const ragAuthBatch3 = [
  {
    id: "auth-05",
    content:
      "Argon2id is a memory-hard password hashing algorithm designed to make password cracking expensive for attackers. It is recommended for new password storage systems because it increases the memory and computational resources required for offline guessing attacks.",
  },
  {
    id: "auth-06",
    content:
      "A password salt is a unique randomly generated value added to a password before hashing. Salts ensure that identical passwords produce different stored hashes and prevent attackers from efficiently using precomputed rainbow tables.",
  },
  {
    id: "auth-07",
    content:
      "A password pepper is a secret value shared across password hashing operations and stored separately from the password database. Unlike a salt, a pepper must remain confidential and can provide additional protection if an attacker obtains only the password database.",
  },
  {
    id: "auth-08",
    content:
      "JWT validation requires verifying the token signature using an explicitly permitted algorithm and trusted key. Applications should validate expiration, issuer, audience, and other required claims rather than trusting decoded token payloads alone.",
  },
  {
    id: "auth-09",
    content:
      "An access token is a credential presented by a client to access protected API resources. Access tokens should have limited lifetimes and appropriate scopes or permissions so that a leaked token has restricted usefulness.",
  },
  {
    id: "auth-10",
    content:
      "Refresh token rotation replaces a refresh token with a new token whenever it is used to obtain a new access token. Reuse detection can identify stolen refresh tokens, allowing an authorization server to revoke the affected token family or session.",
  },
  {
    id: "auth-11",
    content:
      "OAuth 2.0 Authorization Code Flow allows an application to obtain authorization through an authorization server without directly handling the user's password. The client exchanges an authorization code for tokens through the token endpoint.",
  },
  {
    id: "auth-12",
    content:
      "OpenID Connect is an identity layer built on top of OAuth 2.0. It allows clients to authenticate users and obtain identity information through an ID token containing claims about the authenticated user.",
  },
  {
    id: "auth-13",
    content:
      "Cross-Site Request Forgery, or CSRF, tricks an authenticated browser into sending an unwanted request to a website where the user is already logged in. Applications using cookie-based authentication can defend against CSRF using anti-CSRF tokens, SameSite cookies, and origin validation.",
  },
  {
    id: "auth-14",
    content:
      "Cross-Site Scripting, or XSS, occurs when an application executes attacker-controlled script in a user's browser. Output encoding, safe DOM APIs, input sanitization where appropriate, and Content Security Policy help reduce XSS risks.",
  },
  {
    id: "auth-15",
    content:
      "Cross-Origin Resource Sharing, or CORS, is a browser security mechanism that controls which origins can access resources through cross-origin HTTP requests. CORS is not an authentication or authorization mechanism, and sensitive APIs must enforce access control independently.",
  },
  {
    id: "auth-16",
    content:
      "Secure authentication cookies should use the HttpOnly, Secure, and appropriate SameSite attributes. HttpOnly prevents JavaScript from reading the cookie, Secure restricts transmission to HTTPS, and SameSite helps control cross-site cookie sending.",
  },
  {
    id: "auth-17",
    content:
      "Role-Based Access Control, or RBAC, assigns permissions to roles and associates users with those roles. Applications check the permissions granted by a user's roles before allowing access to protected resources or operations.",
  },
  {
    id: "auth-18",
    content:
      "The principle of least privilege requires users, services, and applications to receive only the minimum permissions needed to perform their tasks. Restricting permissions reduces the potential damage caused by compromised accounts or application vulnerabilities.",
  },
  {
    id: "auth-19",
    content:
      "Multi-Factor Authentication, or MFA, requires users to verify their identity using multiple independent authentication factors, such as something they know, something they have, or something they are. MFA makes account compromise harder when passwords are stolen.",
  },
  {
    id: "auth-20",
    content:
      "Session fixation occurs when an attacker causes a user to authenticate using a session identifier already known to the attacker. Applications should generate a new session identifier after successful authentication and invalidate old session identifiers.",
  },
];
