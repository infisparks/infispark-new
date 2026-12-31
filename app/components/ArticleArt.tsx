import {
  Blocks,
  ShoppingBag,
  BrainCircuit,
  Smartphone,
  Users,
} from "lucide-react";
export default function ArticleArt({ id }: { id: number }) {
  const Icon =
    [Blocks, ShoppingBag, BrainCircuit, Smartphone, Users][id - 1] ?? Blocks;
  return (
    <div
      className="article-art"
      style={{
        backgroundColor: [
          "#125ee5",
          "#03688e",
          "#5941bf",
          "#116b78",
          "#162e61",
        ][id - 1],
      }}
      aria-hidden="true"
    >
      <Icon size={80} strokeWidth={1.3} />
    </div>
  );
}
