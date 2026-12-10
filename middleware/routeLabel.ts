import Express from 'express';

/**
 * The `route` label of the HTTP metrics.
 *
 * A matched request is labelled with its Express route pattern, prefixed with the mount path of the router
 * that matched it (`/api/users/:id`). A request that matched no route, such as a static file, a response
 * sent by middleware, or a 404, is labelled `unmatched`.
 *
 * The raw request path is never used: every distinct URL (each file, each id, each probe for a missing
 * page) would become its own set of time series in the metrics backend.
 *
 * Call it once the response is being sent: Express sets `req.route` only when a route matches.
 */
export const routeLabel = (req: Express.Request): string => {
  const pattern = req.route?.path;
  if (pattern === undefined || pattern === null) return 'unmatched';
  return `${req.baseUrl || ''}${String(pattern)}` || '/';
};

export default routeLabel;
