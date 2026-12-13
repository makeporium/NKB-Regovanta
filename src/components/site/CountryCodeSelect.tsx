import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Search } from "lucide-react";
import { countryCodes } from "@/lib/countryCodes";

/**
 * Phone country-code picker. Always starts on India (+91) and has a search box that filters by
 * country name, dial code or ISO code.
 */
export function CountryCodeSelect({
  value = "+91",
  onChange,
  name = "countryCode",
}: {
  value?: string;
  onChange?: (val: string) => void;
  name?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [internalValue, setInternalValue] = useState(value);
  const [internalIso, setInternalIso] = useState<string | null>(value === "+91" ? "IN" : null);
  const ref = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) searchRef.current?.focus();
    else setQuery("");
  }, [isOpen]);

  const selectedCountry =
    (internalIso && countryCodes.find((c) => c.name === internalIso && c.code === internalValue)) ||
    countryCodes.find((c) => c.code === internalValue) ||
    countryCodes.find((c) => c.code === "+91");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return countryCodes;
    return countryCodes.filter(
      (c) =>
        c.country.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.code.replace("+", "").startsWith(q),
    );
  }, [query]);

  return (
    <div className="relative h-full shrink-0" ref={ref}>
      <input type="hidden" name={name} value={internalValue} />
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex h-full w-[100px] items-center gap-2 rounded-sm border border-border bg-background px-3 py-2 text-sm transition-colors hover:bg-surface/50 focus:outline-none focus:ring-1 focus:ring-accent"
      >
        {selectedCountry && (
          <img loading="lazy" decoding="async"
            src={`/flags/w20/${selectedCountry.name.toLowerCase()}.png`}
            alt={selectedCountry.name}
            className="h-auto w-5 shrink-0 rounded-[1px] object-cover shadow-sm"
          />
        )}
        <span className="flex-1 text-left font-medium text-navy">{selectedCountry?.code}</span>
        <ChevronDown className="h-3 w-3 shrink-0 text-navy/50" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-md border border-border bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-navy/50" aria-hidden="true" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                // Enter must not submit the enquiry form while searching
                if (e.key === "Enter") e.preventDefault();
                if (e.key === "Escape") setIsOpen(false);
              }}
              placeholder="Search country or code"
              aria-label="Search country or dial code"
              className="w-full bg-transparent text-sm text-navy placeholder:text-navy/40 focus:outline-none"
            />
          </div>
          <div className="max-h-60 overflow-auto" role="listbox">
            {matches.length === 0 ? (
              <p className="px-3 py-3 text-sm text-navy/60">No country found</p>
            ) : (
              matches.map((c) => (
                <button
                  key={`${c.name}-${c.code}`}
                  type="button"
                  role="option"
                  aria-selected={c.name === internalIso && c.code === internalValue}
                  className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors hover:bg-surface"
                  onClick={() => {
                    setInternalValue(c.code);
                    setInternalIso(c.name);
                    onChange?.(c.code);
                    setIsOpen(false);
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={`/flags/w20/${c.name.toLowerCase()}.png`}
                    alt=""
                    className="h-auto w-5 shrink-0 rounded-[1px] object-cover shadow-sm"
                  />
                  <span className="w-[45px] shrink-0 font-semibold text-navy">{c.code}</span>
                  <span className="truncate text-navy/70">{c.country}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
