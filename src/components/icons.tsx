const linePaths = {
  link: "M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2",
  clipboard: "M8 4H6a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-14A1.5 1.5 0 0 0 18 4h-2M9 2.5h6V6H9zM8.5 11h7M8.5 15H13",
  message: "M4 20l1.3-4A8 8 0 1 1 8.3 18.8z",
  bus: "M5 5.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V17H5zM5 11h14M7.5 17v3M16.5 17v3M8 14h.01M16 14h.01",
  tree: "M12 21v-6M12 3l5.5 7H15l4 5H5l4-5H6.5z",
  heart: "M12 20C5.5 15.5 3 12.5 3 9a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 3.5-2.5 6.5-9 11z",
};

const brandPaths = {
  instagram:
    "M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6zm0 2.2A3.8 3.8 0 0 0 3.2 7v10A3.8 3.8 0 0 0 7 20.8h10a3.8 3.8 0 0 0 3.8-3.8V7A3.8 3.8 0 0 0 17 3.2zM12 6.4a5.6 5.6 0 1 1 0 11.2 5.6 5.6 0 0 1 0-11.2zm0 2.2a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zM18 4.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z",
  x: "M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9.1L1 2h7l4.8 6.4zM17 20h1.9L7 3.9H5z",
  linkedin:
    "M21.5 0h-19A2.5 2.5 0 0 0 0 2.5v19A2.5 2.5 0 0 0 2.5 24h19a2.5 2.5 0 0 0 2.5-2.5v-19A2.5 2.5 0 0 0 21.5 0zM7.2 20H3.7V9h3.5zM5.4 7.5a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM20.3 20h-3.5v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H9.4V9h3.4v1.5c.5-.9 1.6-1.8 3.3-1.8 3.6 0 4.2 2.3 4.2 5.4z",
  youtube:
    "M23.5 6.5a3 3 0 0 0-2.1-2.1C19.5 3.9 12 3.9 12 3.9s-7.5 0-9.4.5A3 3 0 0 0 .5 6.5 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.5 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.5zM9.6 15.6V8.4l6.2 3.6z",
};

export type LineIconName = keyof typeof linePaths;
export type BrandIconName = keyof typeof brandPaths;

export function Icon({ name }: { name: LineIconName }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={linePaths[name]} />
    </svg>
  );
}

export function ExternalArrow() {
  return (
    <svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.1" className="ml-[7px] inline shrink-0">
      <path d="M1 7 7 1M2.4 1H7v4.6" />
    </svg>
  );
}

export function RightArrow() {
  return (
    <svg aria-hidden="true" width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.2" className="shrink-0">
      <path d="M0 5h15M11 1l4 4-4 4" />
    </svg>
  );
}

export function BrandIcon({ name }: { name: BrandIconName }) {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd">
      <path d={brandPaths[name]} />
    </svg>
  );
}
