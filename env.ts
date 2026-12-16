/**
 * The environment variables this module uses, shown on the `/environment` page.
 * Set `secret: true` for a value that must never be shown.
 */
const env = [
  {
    key: 'REACTORY_TELEMETRY_ENABLED',
    description: 'Set to false to turn telemetry off.',
    defaultValue: 'true',
  },
  {
    key: 'REACTORY_SERVICE_NAME',
    description: 'Service name reported with telemetry.',
    defaultValue: 'reactory-server',
  },
  {
    key: 'REACTORY_SERVICE_VERSION',
    description: 'Service version reported with telemetry.',
    defaultValue: '1.0.0',
  },
  {
    key: 'REACTORY_DEPLOYMENT_ENVIRONMENT',
    description: 'Deployment environment reported with telemetry.',
    defaultValue: 'development',
  },
  {
    key: 'REACTORY_METRICS_PREFIX',
    description: 'Prefix added to metric names.',
    defaultValue: 'reactory',
  },
  {
    key: 'REACTORY_JAEGER_TRACE_EXPORTER_URL',
    description: 'URL that traces are sent to.',
    defaultValue: 'http://localhost:4318/v1/traces',
  },
  {
    key: 'REACTORY_JAEGER_METRIC_READER_URL',
    description: 'URL that metrics are sent to.',
    defaultValue: 'http://localhost:4318/v1/metrics',
  },
  {
    key: 'REACTORY_PROMETHEUS_EXPORTER_HOST',
    description: 'Address the Prometheus exporter listens on.',
    defaultValue: '0.0.0.0',
  },
  {
    key: 'REACTORY_PROMETHEUS_EXPORTER_PORT',
    description: 'Port the Prometheus exporter listens on.',
    defaultValue: '9464',
  },
  {
    key: 'REACTORY_PROMETHEUS_EXPORTER_PREFIX',
    description: 'Prefix added to exported Prometheus metrics.',
  },
  {
    key: 'REACTORY_PROMETHEUS_HOST',
    description: 'Prometheus host name.',
    defaultValue: 'localhost',
  },
  {
    key: 'REACTORY_PROMETHEUS_PORT',
    description: 'Prometheus port.',
    defaultValue: '9090',
  },
  {
    key: 'REACTORY_PROMETHEUS_PROTOCOL',
    description: 'Protocol used to reach Prometheus.',
    defaultValue: 'http',
  },
  {
    key: 'REACTORY_PROMETHEUS_USERNAME',
    description: 'Prometheus user name.',
  },
  {
    key: 'REACTORY_PROMETHEUS_PASSWORD',
    description: 'Prometheus password.',
    secret: true,
  },
  {
    key: 'PROMETHEUS_HOST',
    description: 'Fallback for REACTORY_PROMETHEUS_HOST.',
  },
  {
    key: 'PROMETHEUS_PORT',
    description: 'Fallback for REACTORY_PROMETHEUS_PORT.',
  },
  {
    key: 'PROMETHEUS_PROTOCOL',
    description: 'Fallback for REACTORY_PROMETHEUS_PROTOCOL.',
  },
  {
    key: 'PROMETHEUS_USERNAME',
    description: 'Fallback for REACTORY_PROMETHEUS_USERNAME.',
  },
  {
    key: 'PROMETHEUS_PASSWORD',
    description: 'Fallback for REACTORY_PROMETHEUS_PASSWORD.',
    secret: true,
  },
  {
    key: 'REACTORY_LOKI_HOST',
    description: 'Loki host name.',
    defaultValue: 'localhost',
  },
  {
    key: 'REACTORY_LOKI_PORT',
    description: 'Loki port.',
    defaultValue: '3100',
  },
  {
    key: 'REACTORY_LOKI_PROTOCOL',
    description: 'Protocol used to reach Loki.',
    defaultValue: 'http',
  },
  {
    key: 'REACTORY_LOKI_USERNAME',
    description: 'Loki user name.',
  },
  {
    key: 'REACTORY_LOKI_PASSWORD',
    description: 'Loki password.',
    secret: true,
  },
  {
    key: 'LOKI_HOST',
    description: 'Fallback for REACTORY_LOKI_HOST.',
  },
  {
    key: 'LOKI_PORT',
    description: 'Fallback for REACTORY_LOKI_PORT.',
  },
  {
    key: 'LOKI_PROTOCOL',
    description: 'Fallback for REACTORY_LOKI_PROTOCOL.',
  },
  {
    key: 'LOKI_USERNAME',
    description: 'Fallback for REACTORY_LOKI_USERNAME.',
  },
  {
    key: 'LOKI_PASSWORD',
    description: 'Fallback for REACTORY_LOKI_PASSWORD.',
    secret: true,
  },
  {
    key: 'REACTORY_JAEGER_HOST',
    description: 'Jaeger host name.',
    defaultValue: 'localhost',
  },
  {
    key: 'REACTORY_JAEGER_PORT',
    description: 'Jaeger port.',
  },
  {
    key: 'REACTORY_JAEGER_PROTOCOL',
    description: 'Protocol used to reach Jaeger.',
    defaultValue: 'http',
  },
  {
    key: 'REACTORY_JAEGER_QUERY_PORT',
    description: 'Port of the Jaeger query API and user interface.',
    defaultValue: '16686',
  },
  {
    key: 'JAEGER_HOST',
    description: 'Fallback for REACTORY_JAEGER_HOST.',
  },
  {
    key: 'JAEGER_PORT',
    description: 'Fallback for REACTORY_JAEGER_PORT.',
  },
  {
    key: 'JAEGER_PROTOCOL',
    description: 'Fallback for REACTORY_JAEGER_PROTOCOL.',
  },
  {
    key: 'REACTORY_GRAFANA_HOST',
    description: 'Grafana host name.',
    defaultValue: 'localhost',
  },
  {
    key: 'REACTORY_GRAFANA_PORT',
    description: 'Grafana port.',
    defaultValue: '3000',
  },
  {
    key: 'REACTORY_GRAFANA_PROTOCOL',
    description: 'Protocol used to reach Grafana.',
    defaultValue: 'http',
  },
  {
    key: 'REACTORY_GRAFANA_TOKEN',
    description: 'Grafana service account token.',
    secret: true,
  },
  {
    key: 'DO_STORE_STATISTICS',
    description: 'Set to true to store recorded statistics in the database.',
  },
  {
    key: 'SSE_URI_ROOT',
    description: 'Public root URL used for server-sent event streams. Falls back to API_URI_ROOT.',
  },
  {
    key: 'API_URI_ROOT',
    description: 'Public root URL of this API server.',
    defaultValue: 'http://localhost:4000',
  },
  {
    key: 'SERVER_ID',
    description: 'Identifier of this server. Used in the session cookie name and in logs and status output.',
  },
  {
    key: 'NODE_ENV',
    description: 'Node environment the process runs in, for example development or production.',
    defaultValue: 'development',
  },
  {
    key: 'HOSTNAME',
    description: 'Host name of the machine or container. Set by the operating system.',
  },
  {
    key: 'npm_package_version',
    description: 'Version from package.json, reported with telemetry. Set by the package manager.',
  },
];

export default env;
