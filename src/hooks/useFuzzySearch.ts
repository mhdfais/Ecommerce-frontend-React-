import Fuse from "fuse.js";
import { useMemo } from "react";
import type { Product } from "../types/Types";

const useFuzzySearch = (items: Product[], searchTerm: string) => {
  return useMemo(() => {
    if (!searchTerm) return [];

    const fuse = new Fuse(items, {
      keys: ["title"],
      threshold: 0.4,
    });

    return fuse.search(searchTerm).map((res) => res.item);
  }, [items, searchTerm]);
};

export default useFuzzySearch;
