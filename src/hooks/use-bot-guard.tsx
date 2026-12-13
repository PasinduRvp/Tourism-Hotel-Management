import { useCallback, useRef } from "react";

const MIN_FILL_MS = 3000;

/**
 * Cheap spam filter for client-side forms: a field people never see (bots
 * fill it) and a minimum time between opening the form and sending it.
 * Callers should fake success when it trips, so bots learn nothing.
 */
export function useBotGuard() {
  const openedAt = useRef(Date.now());
  const trapRef = useRef<HTMLInputElement>(null);

  const isBot = useCallback(
    () => Boolean(trapRef.current?.value) || Date.now() - openedAt.current < MIN_FILL_MS,
    [],
  );

  const trap = (
    <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={trapRef} type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );

  return { isBot, trap };
}
