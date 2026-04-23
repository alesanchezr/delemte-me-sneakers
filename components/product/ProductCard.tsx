import Image from "next/image";
import { Link } from "@/src/i18n/navigation";
import type { Product } from "@/lib/data/types";
import type { Locale } from "@/src/i18n/routing";
import { formatPrice } from "@/lib/format";

type Props = {
  product: Product;
  locale: Locale;
  priority?: boolean;
};

export function ProductCard({ product, locale, priority }: Props) {
  const image = product.images[0];
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block rounded-lg border border-border bg-card/60 transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-lg bg-muted">
        <Image
          src={image.src}
          alt={image.alt[locale]}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          priority={priority}
        />
        {product.newArrival && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
            New
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4 p-4">
        <div>
          <p className="text-xs text-muted-foreground">{product.brand}</p>
          <h3 className="mt-0.5 text-sm font-semibold text-foreground">
            {product.name[locale]}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {product.colorway[locale]}
          </p>
        </div>
        <p className="whitespace-nowrap text-sm font-semibold text-foreground">
          {formatPrice(product.price, product.currency, locale)}
        </p>
      </div>
    </Link>
  );
}
