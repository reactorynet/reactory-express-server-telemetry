import Express from 'express';

/**
 * The `route` label of the HTTP metrics.
 *
 * A matched request is labelled with its Express route pattern as written in its router (`/users/:id`). A
 * request that matched no route, such as a static file, a response sent by middleware, or a 404, is labelled
 * `unmatched`.
 *
 * Neither the raw request path nor the router's mount path is used. Both hold resolved values: a router
 * mounted at `/tenants/:tenantId` has `req.baseUrl` `/tenants/123`, `/tenants/456` and so on. Either would
 * make every distinct URL, tenant or id its own set of time series in the metrics backend. Express does not
 * keep the pattern a router was mounted with, so the label is bounded by the route patterns in the code
 * instead. Routers that define the same relative pattern (`/health` in two routers) share a label; the
 * `method` label and the pattern usually tell them apart.
 *
 * Call it once the response is being sent: Express sets `req.route` only when a route matches.
 */
export const routeLabel = (req: Express.Request): string => {
  const pattern = req.route?.path;
  if (pattern === undefined || pattern === null) return 'unmatched';
  return String(pattern) || '/';
};

export default routeLabel;
