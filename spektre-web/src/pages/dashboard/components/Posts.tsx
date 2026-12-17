import { useRequest } from "ahooks";

import { EmptyPostsIconSvg } from "../../../components";
import { AppButton } from "../../../components/ui/Button/AppButton";
import { PostCard } from "./PostCard";
import { postsStore } from "../../../modules/posts";

const NoPostsFoundCard = () => {
  return (
    <div className="bg-white/60 border border-primary/10 select-none text-black p-5 gap-2 rounded-lg w-full flex flex-col justify-center items-center">
      <EmptyPostsIconSvg
        width={64}
        height={64}
        strokeWidth={1.5}
        className="text-gray-400"
      />
      <p>Još nema objava</p>
      <AppButton type="primary">Budi prvi i objavi</AppButton>
    </div>
  );
};

export const Posts = () => {
  const { data, error, loading } = useRequest(() =>
    postsStore.getPublicPosts(),
  );
  return (
    <div className="space-y-3">
      {data ? (
        data.map((post) => <PostCard post={post} />)
      ) : (
        <NoPostsFoundCard />
      )}
    </div>
  );
};
