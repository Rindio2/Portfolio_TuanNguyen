import thumbUnitedKinder from "../../../assets/thumbnails/united-kinder.png";
import thumbWebIntroProduct from "../../../assets/thumbnails/web-intro-product.jpg";
import thumbGingerSpark from "../../../assets/thumbnails/ginger-spark.jpg";
import thumbLuyenThiBedu from "../../../assets/thumbnails/luyen-thi-bedu.png";
import thumbRindiShopApp from "../../../assets/thumbnails/rindi-shop-app.jpg";
import thumbRindiShopVn from "../../../assets/thumbnails/rindi-shop-vn.webp";
import thumbNepNhaHomestay from "../../../assets/thumbnails/nep-nha-homestay.png";
import thumbCafeShopify from "../../../assets/thumbnails/cafe-shopify.jpg";
import thumbFashionShopify from "../../../assets/thumbnails/fashion-shopify.jpg";
import thumbSnacksShopify from "../../../assets/thumbnails/snacks-shopify.jpg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "United Kinder",
    slug: "united-kinder",
    thumbnail: thumbUnitedKinder,
    description: "Nền tảng quản lý mầm non & kết nối phụ huynh (App & Staff CMS)",
    link: "https://app.rinditech.vn/",
  },
  {
    title: "web-intro-product",
    slug: "web-intro-product",
    thumbnail: thumbWebIntroProduct,
    description: "3D Interactive Product Showcase (Vercel)",
    link: "https://web-intro-product.vercel.app",
  },
  {
    title: "GINGER SPARK by Rindi Healthy",
    slug: "ginger-spark",
    thumbnail: thumbGingerSpark,
    description: "Ginger shot pha theo gu",
    link: "https://healthy.rindishop.com.vn/",
  },
  {
    title: "Luyện Thi Bedu",
    slug: "luyen-thi-bedu",
    thumbnail: thumbLuyenThiBedu,
    description: "Luyện thi TSA, HSA và THPT môn Toán",
    link: "https://www.luyenthibedu.com.vn/",
  },
  {
    title: "Rindi Shop",
    slug: "rindi-shop",
    thumbnail: thumbRindiShopApp,
    description: "Mô hình sưu tầm & quà tặng (Vercel App)",
    link: "https://rindi-shop-7szx.vercel.app/",
  },
  {
    title: "Mô hình & Quà tặng chọn lọc",
    slug: "rindi-shop-vn",
    thumbnail: thumbRindiShopVn,
    description: "Mô hình & quà tặng chọn lọc | Rindi Shop Official",
    link: "https://rindishop.com.vn/",
  },
  {
    title: "Nếp Nhà Homestay",
    slug: "nep-nha-homestay",
    thumbnail: thumbNepNhaHomestay,
    description: "Website đặt phòng homestay tuyển chọn tại Sa Pa, Đà Lạt & Hội An",
  },
  {
    title: "AURA ROASTERY (Shopify)",
    slug: "cafe-shopify",
    thumbnail: thumbCafeShopify,
    description: "Quán Cafe & Cà Phê Rang Xay — Shopify Storefront",
    link: "https://rinditech.vn/demos/cafe-shopify.html",
  },
  {
    title: "VELOURA STUDIO (Shopify)",
    slug: "fashion-shopify",
    thumbnail: thumbFashionShopify,
    description: "Shop Quần Áo Thời Trang — Shopify Storefront",
    link: "https://rinditech.vn/demos/fashion-shopify.html",
  },
  {
    title: "CRUNCHY HOUSE (Shopify)",
    slug: "snacks-shopify",
    thumbnail: thumbSnacksShopify,
    description: "Cửa Hàng Đồ Ăn Vặt D2C — Shopify Storefront",
    link: "https://rinditech.vn/demos/snacks-shopify.html",
  },
] as const satisfies ProjectPreview[];
