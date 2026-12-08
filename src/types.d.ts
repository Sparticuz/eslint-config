declare module "eslint-plugin-array-func" {
  const plugin: {
    configs: {
      all: import("eslint/config").Config;
      recommended: import("eslint/config").Config;
    };
  };
  export = plugin;
}
declare module "eslint-plugin-no-unsanitized" {
  const configs: {
    recommended: import("eslint/config").Config;
  };
}
declare module "eslint-plugin-promise" {
  const configs: {
    "flat/recommended": import("eslint/config").Config;
  };
}
