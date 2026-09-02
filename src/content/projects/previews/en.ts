import thumbWebIntroProduct from "../../../assets/thumbnails/web-intro-product.jpg";
import thumbGingerSpark from "../../../assets/thumbnails/ginger-spark.jpg";
import thumbLuyenThiBedu from "../../../assets/thumbnails/luyen-thi-bedu.png";
import thumbRindiShopApp from "../../../assets/thumbnails/rindi-shop-app.jpg";
import thumbRindiShopVn from "../../../assets/thumbnails/rindi-shop-vn.webp";

import type { ProjectPreview } from "../../types";

export default [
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
] as const satisfies ProjectPreview[];
