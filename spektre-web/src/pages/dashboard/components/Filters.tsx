import { useSearchParams } from "react-router-dom";
import { FILTER_VALUES, type FilterValueTypes } from "../Dashboard.types";

interface FilterItem {
  value: FilterValueTypes;
  label: string;
}

const activeClass = "bg-primary text-white rounded-md";

const filterList: FilterItem[] = [
  { value: FILTER_VALUES.All, label: "Sve" },
  { value: FILTER_VALUES.Post, label: "Objava" },
  { value: FILTER_VALUES.Guide, label: "Vodič" },
  { value: FILTER_VALUES.Event, label: "Događaj" },
  { value: FILTER_VALUES.Discussion, label: "Diskusija" },
  { value: FILTER_VALUES.Photo, label: "Fotografija" },
];

export const Filters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategories = searchParams.getAll(
    "category",
  ) as FilterValueTypes[];

  const handleCategoryToggle = (categoryValue: FilterValueTypes) => {
    setSearchParams((prev) => {
      if (categoryValue === FILTER_VALUES.All) {
        prev.delete("category");
        return prev;
      }

      const current = prev.getAll("category") as FilterValueTypes[];
      prev.delete("category");

      if (current.includes(categoryValue)) {
        current
          .filter((item) => item !== categoryValue)
          .forEach((item) => prev.append("category", item));
      } else {
        [...current, categoryValue].forEach((item) =>
          prev.append("category", item),
        );
      }

      return prev;
    });
  };

  return (
    <div className="bg-white text-black py-2 rounded-lg flex justify-around select-none">
      {filterList.map((item) => {
        const isActive =
          item.value === FILTER_VALUES.All
            ? selectedCategories.length === 0
            : selectedCategories.includes(item.value);

        return (
          <div
            key={item.value}
            className={`cursor-pointer px-6 py-1 ${isActive ? activeClass : ""}`}
            onClick={() => handleCategoryToggle(item.value)}
          >
            {item.label}
          </div>
        );
      })}
    </div>
  );
};
