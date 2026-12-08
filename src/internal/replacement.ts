type ApplyReplacementPatterns<
  replacement extends string,
  match extends string,
  before extends string,
  after extends string,
  result extends string = '',
> = replacement extends `${infer head}$${infer tail}`
  ? tail extends `$${infer rest}`
    ? ApplyReplacementPatterns<rest, match, before, after, `${result}${head}$`>
    : tail extends `&${infer rest}`
      ? ApplyReplacementPatterns<
          rest,
          match,
          before,
          after,
          `${result}${head}${match}`
        >
      : tail extends `\`${infer rest}`
        ? ApplyReplacementPatterns<
            rest,
            match,
            before,
            after,
            `${result}${head}${before}`
          >
        : tail extends `'${infer rest}`
          ? ApplyReplacementPatterns<
              rest,
              match,
              before,
              after,
              `${result}${head}${after}`
            >
          : ApplyReplacementPatterns<
              tail,
              match,
              before,
              after,
              `${result}${head}$`
            >
  : `${result}${replacement}`

export type { ApplyReplacementPatterns }
