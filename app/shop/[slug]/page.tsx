import { notFound } from "next/navigation"
import { getShop, getMenus, getStaffs } from '@/lib/services/shops';
import ShopHero from "@/components/ShopHero"
import ShopMenuList from "@/components/ShopMenuList";
import ShopStaffList from "@/components/ShopStaffList";

type Props = {
    params: Promise<{ slug: string }>
}

export default async function ShopDetailPage({ params }: Props) {
    const { slug } = await params
    const shop = await getShop(slug)

    if (!shop) notFound()

    // 並列でメニューとスタッフ情報を取得するように変更
    const [menus, staffs] = await Promise.all([
        getMenus(shop.id),
        getStaffs(shop.id),
    ])

    return (
        <div>
            <ShopHero shop={shop} />
            <section className="mt-12 grid gap-12 lg:grid-cols-2">
                <ShopMenuList menus={menus} />
                <ShopStaffList staffs={staffs} />
            </section>
        </div>
    )
}
