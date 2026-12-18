/** The blog is served at hamzasein.com/tomorrow (the main site forwards /tomorrow/* here). */
export default {
  basePath: "/tomorrow",
  trailingSlash: false,
  poweredByHeader: false,
  outputFileTracingIncludes: { "/**": ["./content/**/*.md", "./templates/**"] },
};
