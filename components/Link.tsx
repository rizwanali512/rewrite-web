import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link without prefetching. Pages are small static files, and prefetching preloads the other pages'
 * CSS, which browsers then warn about as unused.
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
