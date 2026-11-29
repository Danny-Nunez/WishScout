import { config } from "dotenv";
config({ path: ".env" });
config({ path: ".env.local", override: true });

import { getRepositories } from "../src/lib/repositories";
import { pingProductLivePrice } from "../src/lib/services/ping-product-price";
import { publishPrimaryWishlist } from "../src/lib/services/publish";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("Pass a product id");

  const product = await getRepositories().products.getById(id);
  if (!product) throw new Error("Product not found");

  console.log("Pinging", product.name);
  const result = await pingProductLivePrice(product, { allowAiFallback: true });
  console.log(JSON.stringify(result, null, 2));

  await publishPrimaryWishlist();
  const offers = (await getRepositories().productOffers.list()).filter(
    (o) => o.productId === id,
  );
  const updated = await getRepositories().products.getById(id);
  console.log(
    JSON.stringify({ originalPrice: updated?.originalPrice, offers }, null, 2),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
