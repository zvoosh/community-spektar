import { SearchIconSvg } from "../../SVG";

import "./SearchInput.scss";

export default function SearchInput() {
  return (
    <div className="relative">
      <SearchIconSvg className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-800" />
      <input
        className="border border-gray-400 rounded-2xl py-1 pl-11 pr-2 text-sm"
        type="search"
        placeholder="Search..."
      />
    </div>
  );
}
