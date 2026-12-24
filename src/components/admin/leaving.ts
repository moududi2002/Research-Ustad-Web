/** True when an action ended with the server leading to another page, which arrives here as an error. */
export const isLeaving = (problem: unknown) => String((problem as { digest?: string })?.digest ?? "").startsWith("NEXT_REDIRECT");
