import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  value: string;
  onChange: (val: string) => void;
  onSearch: () => void;
};

export const SearchBar = ({ value, onChange, onSearch }: Props) => (
  <div className="flex items-stretch gap-2 flex-col md:flex-row md:items-center md:gap-4 md:max-w-sm w-full">
    <Input
      type="text"
      value={value}
      placeholder="Enter username"
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && onSearch()}
    />
    <Button className="bg-blue-600 hover:bg-blue-700 hover:text-white cursor-pointer text-white transition" type="submit" variant="outline" onClick={onSearch}>
      Search
    </Button>
  </div>

  // <div>
  //   <input
  //     type="text"
  //     value={value}
  //     placeholder="Enter username"
  //     onChange={(e) => onChange(e.target.value)}
  //     onKeyDown={(e) => e.key === "Enter" && onSearch()}
  //   />
  //   <button onClick={onSearch}>Search</button>
  // </div>
);
