import { useState } from "react";
import { ROWS_PER_PAGE, type PromptRow } from "./mock-data";

export function usePromptTableState(allPrompts: PromptRow[]) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = search
    ? allPrompts.filter((p) =>
        p.prompt.toLowerCase().includes(search.toLowerCase()) ||
        p.country.toLowerCase().includes(search.toLowerCase()),
      )
    : allPrompts;

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));
  const pageItems = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === pageItems.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(pageItems.map((p) => p.id)));
    }
  };

  return {
    search,
    setSearch,
    page,
    setPage,
    selected,
    setSelected,
    toggleRow,
    toggleAll,
    filtered,
    pageItems,
    totalPages,
  };
}
