export default function ExpandableList({ items }) {
  return (
    <div className="divide-y divide-light-outline-variant rounded-md border border-light-outline-variant bg-light-surface">
      {items.map((item, idx) => (
        <details key={idx} className="group" open={item.open || undefined}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              {item.title}
            </span>
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
              aria-hidden="true"
            >
              expand_more
            </span>
          </summary>
          <div dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
        </details>
      ))}
    </div>
  );
}
