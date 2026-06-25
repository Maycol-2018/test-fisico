import qs from "query-string";
import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const SearchInput = () => {
  const [value, setValue] = useState("");
  const debounce = useDebounce(value, 500);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const currentCategoryId = searchParams.get("categoryId");

  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: location.pathname,
        query: {
          categoryId: currentCategoryId,
          title: debounce,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );

    navigate(url);
  }, [debounce, currentCategoryId, navigate, location.pathname]);

  return (
    <div className="relative">
      <Search className="h-4 w-4 absolute top-3 left-3 text-slate-600" />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full md:w-[300px] pl-9 rounded-full bg-white focus-visible:ring-slate-200"
        placeholder="Search for a course"
      />
    </div>
  );
};