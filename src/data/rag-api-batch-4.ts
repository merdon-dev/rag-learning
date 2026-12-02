export const ragApiBatch4 = [
  {
    id: "api-05",
    content:
      "HTTP methods define the intended operation performed on a resource. GET retrieves data, POST submits data for processing or resource creation, PUT replaces a resource representation, PATCH applies partial modifications, and DELETE removes a resource. Correct method semantics help clients understand API behavior.",
  },
  {
    id: "api-06",
    content:
      "HTTP status codes communicate the result of an API request. Common codes include 200 OK for successful requests, 201 Created for resource creation, 204 No Content for successful operations without a response body, 400 Bad Request for invalid input, 401 Unauthorized for missing or invalid authentication, 403 Forbidden for insufficient permissions, 404 Not Found for missing resources, and 500 Internal Server Error for unexpected server failures.",
  },
  {
    id: "api-07",
    content:
      "API idempotency means that repeating the same request produces the same intended server-side effect as performing it once. GET, PUT, and DELETE are defined as idempotent HTTP methods. POST is not inherently idempotent, but applications can support safe retries using idempotency keys to prevent duplicate operations.",
  },
  {
    id: "api-08",
    content:
      "API versioning allows developers to evolve an API while maintaining compatibility with existing clients. Common approaches include URL versioning such as /api/v1/users, header-based versioning, and media type versioning. Breaking changes should be communicated with a migration strategy and deprecation period.",
  },
  {
    id: "api-09",
    content:
      "Cursor-based pagination retrieves large API collections using an opaque cursor that identifies where the next page should begin. Unlike offset pagination, cursor pagination can provide more stable results and avoid increasingly expensive offsets when records are frequently inserted into large datasets.",
  },
  {
    id: "api-10",
    content:
      "API rate limiting restricts how frequently clients can make requests within a defined time period. Common algorithms include fixed window counters, sliding window counters, token buckets, and leaky buckets. Rate limiting protects application resources and helps prevent excessive traffic from individual clients.",
  },
  {
    id: "api-11",
    content:
      "API request validation checks incoming data against expected schemas, data types, required fields, length restrictions, and business rules. Validation should occur before business operations execute, and applications should reject malformed or unauthorized input without exposing sensitive internal details.",
  },
  {
    id: "api-12",
    content:
      "Centralized API error handling provides consistent error responses across application endpoints. In Express applications, centralized error middleware can catch errors passed through the request pipeline, map them to appropriate HTTP status codes, and log diagnostic information without exposing stack traces or secrets to clients.",
  },
  {
    id: "api-13",
    content:
      "HTTP caching reduces repeated network requests by allowing browsers, proxies, and other clients to reuse previously retrieved API responses. Cache-Control directives such as max-age, no-cache, and no-store define caching behavior and freshness requirements for HTTP resources.",
  },
  {
    id: "api-14",
    content:
      "An HTTP ETag is an identifier for a specific version of a resource representation. Clients can send the ETag using If-None-Match to check whether a cached resource has changed. If the representation is unchanged, the server can return 304 Not Modified without sending the response body again.",
  },
  {
    id: "api-15",
    content:
      "API retry strategies allow clients or services to repeat requests after transient failures such as temporary network errors or service unavailability. Exponential backoff increases the delay between attempts, while jitter adds randomness to reduce synchronized retry traffic. Retries should be bounded and limited to operations that are safe to repeat.",
  },
  {
    id: "api-16",
    content:
      "API timeouts limit how long a client waits for a server or downstream dependency to respond. Applications should configure appropriate connection, request, and dependency timeouts to prevent requests from consuming resources indefinitely. Timeout budgets should account for retries and downstream processing.",
  },
  {
    id: "api-17",
    content:
      "Webhooks allow an application to notify another system when an event occurs by sending an HTTP request to a registered callback URL. Reliable webhook implementations should authenticate event payloads using signatures, include event identifiers, support retries, and help consumers process duplicate deliveries safely.",
  },
  {
    id: "api-18",
    content:
      "Express middleware functions execute during the HTTP request-response lifecycle. Middleware can inspect requests, authenticate users, validate data, log activity, modify request or response objects, and pass control to subsequent middleware using next(). Middleware ordering affects how requests are processed.",
  },
  {
    id: "api-19",
    content:
      "Asynchronous APIs handle operations that take longer than a normal HTTP request. A client can submit work and receive HTTP 202 Accepted with an operation identifier and status URL. The server processes the work in a background worker and exposes an endpoint for clients to retrieve progress and results.",
  },
  {
    id: "api-20",
    content:
      "OpenAPI is a specification for describing HTTP APIs in a machine-readable format. It documents endpoints, HTTP methods, request parameters, request bodies, response schemas, authentication requirements, and status codes. OpenAPI descriptions can support interactive documentation, client generation, and contract validation.",
  },
];
