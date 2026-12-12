// Match the D1 subset used by the Pages API in local play and unit tests.
export function localBinding(raw) {
  return {
    prepare(sql) {
      const statement = raw.query(sql);
      return {
        bind(...args) {
          return {
            first: () => statement.get(...args),
            run: () => statement.run(...args),
            all: () => ({ results: statement.all(...args) }),
          };
        },
      };
    },
    batch: (ops) => raw.transaction(() => ops.map((op) => op.all()))(),
  };
}
