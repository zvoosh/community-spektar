import { Avatar } from "../../../components";

interface IPostCardProps {
  post: IPost;
}

export const PostCard = ({ post }: { post: IPostCardProps }) => {
  return (
    <div className="bg-white text-black p-5 space-y-2 rounded-lg">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Avatar />
          <p>{post.authorName}</p>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xl font-semibold">{post.title}</p>
        <p className="text-xs font-semibold">{post.createdAt}</p>
      </div>
      <div className="flex gap-5">
        <div className="text-sm w-2/3 pt-2 wrap-break-word">{post.content}</div>
        <div className="w-2/3">
          <img src={post.contentImg} className="h-60" />
        </div>
      </div>
    </div>
  );
};
