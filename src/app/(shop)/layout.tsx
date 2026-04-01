import { CartProvider } from "@/context/cart";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Header />
      <CartDrawer />
      <main className="flex-1">{children}</main>
      <Footer />
    </CartProvider>
  );
}
