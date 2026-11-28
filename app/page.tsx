import SectionHeading from "@/components/SectionHeading";
import ShopCard from "@/components/ShopCard"
import { getShops } from "@/lib/services/shops";

export default async function Home() {
  const shops = await getShops()

  return (
    <div>
      <SectionHeading
        eyebrow="Featured Shops"
        title="今日の気分から選べるサロン"
        description="エリアやメニューから、あなたにぴったりのサロンを見つけましょう。"
      />
      <div className="mt-8 gap-3 grid md:grid-cols-2 lg:grid-cols-3">
        {shops.map((shop) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>
    </div>
  );
}
