import {
  cloudLessonsBlocks,
  type ArticleBlock,
} from "@/content/insights/cloud-lessons";

function Paragraph({ children }: { children: string }) {
  return (
    <p className="text-pretty text-lg leading-relaxed text-[color:var(--insight-ink)]/80">
      {children}
    </p>
  );
}

function Block({ block, index }: { block: ArticleBlock; index: number }) {
  switch (block.type) {
    case "p":
      return <Paragraph>{block.text}</Paragraph>;
    case "h2":
      return (
        <h2
          id={`section-${index}`}
          className="pt-6 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[color:var(--insight-ink)] md:text-3xl"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="pt-2 text-xl font-semibold tracking-tight text-[color:var(--insight-ink)]">
          {block.text}
        </h3>
      );
    case "quote":
      return (
        <figure className="my-10 border-y border-[color:var(--insight-line)] py-8">
          <blockquote className="text-balance font-[family-name:var(--font-display)] text-xl font-medium leading-snug tracking-tight text-[color:var(--insight-ink)] md:text-2xl">
            “{block.text}”
          </blockquote>
        </figure>
      );
    case "ul":
      return (
        <ul className="space-y-3 border-l-2 border-[color:var(--insight-accent)]/30 pl-6">
          {block.items.map((item) => (
            <li
              key={item.slice(0, 48)}
              className="flex gap-3 leading-relaxed text-[color:var(--insight-ink)]/80"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--insight-accent)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <figure className="my-4 overflow-x-auto">
          <figcaption className="mb-4 text-pretty text-base leading-relaxed text-[color:var(--insight-muted)]">
            {block.caption}
          </figcaption>
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b border-[color:var(--insight-line)]">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="insight-kicker py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[color:var(--insight-accent)]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row[0]}
                  className="border-b border-[color:var(--insight-line)] align-top last:border-b-0"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={
                        cellIndex === 0
                          ? "py-3.5 pr-4 font-medium text-[color:var(--insight-ink)]"
                          : "py-3.5 pr-4 text-[color:var(--insight-ink)]/75"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
  }
}

export function CloudLessonsArticle() {
  return (
    <div className="space-y-7">
      {cloudLessonsBlocks.map((block, index) => (
        <Block key={`${block.type}-${index}`} block={block} index={index} />
      ))}
    </div>
  );
}
