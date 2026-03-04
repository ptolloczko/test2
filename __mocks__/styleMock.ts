const styleMock = new Proxy(
  {},
  { get: (_target, prop) => (typeof prop === "string" ? prop : undefined) }
);

export default styleMock;
