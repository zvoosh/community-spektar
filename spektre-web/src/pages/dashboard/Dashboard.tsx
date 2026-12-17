import { Filters } from "./components/Filters";
import { Hero } from "./components/Hero";
import { Posts } from "./components/Posts";

export default function Dashboard() {
  return (
    <div className="space-y-3">
      <Hero />
      <Filters />
      <Posts />
    </div>
  );
}
