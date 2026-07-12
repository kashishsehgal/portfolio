const colorMap = {
  pink: "bg-pink-soft",
  leaf: "bg-leaf-soft",
  mustard: "bg-mustard-soft",
  sky: "bg-sky-soft"
};

export default function Sticker({ children, color = "pink" }) {
  return <span className={`sticker ${colorMap[color] || colorMap.pink}`}>{children}</span>;
}
