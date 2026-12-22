import type { SVGProps } from "react";

const paths = {
  clipboard: "M8 4H6a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-14A1.5 1.5 0 0 0 18 4h-2M9 2.5h6V6H9zM8.5 11h7M8.5 15H13",
  message: "M4 20l1.3-4A8 8 0 1 1 8.3 18.8z",
  bus: "M5 5.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V17H5zM5 11h14M7.5 17v3M16.5 17v3M8 14h.01M16 14h.01",
  tree: "M12 21v-6M12 3l5.5 7H15l4 5H5l4-5H6.5z",
  heart: "M12 20C5.5 15.5 3 12.5 3 9a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 3.5-2.5 6.5-9 11z",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={paths[name]} />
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

function BrandIcon(props: SVGProps<SVGSVGElement>) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...props} />;
}

export function GitHubIcon() {
  return (
    <BrandIcon>
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
    </BrandIcon>
  );
}

export function LinkedInIcon() {
  return (
    <BrandIcon>
      <path d="M21.5 0h-19A2.5 2.5 0 0 0 0 2.5v19A2.5 2.5 0 0 0 2.5 24h19a2.5 2.5 0 0 0 2.5-2.5v-19A2.5 2.5 0 0 0 21.5 0zM7.2 20H3.7V9h3.5zM5.4 7.5a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM20.3 20h-3.5v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H9.4V9h3.4v1.5c.5-.9 1.6-1.8 3.3-1.8 3.6 0 4.2 2.3 4.2 5.4z" />
    </BrandIcon>
  );
}
