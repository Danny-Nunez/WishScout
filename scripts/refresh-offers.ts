import { config } from "dotenv";
config({ path: ".env" });
config({ path: ".env.local", override: true });

import { getRepositories } from "../src/lib/repositories";
import { refreshCompareOffers } from "../src/lib/services/refresh-compare-offers";
import { publishPrimaryWishlist } from "../src/lib/services/publish";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("Pass a product id");

  const product = await getRepositories().products.getById(id);
  if (!product) throw new Error("Product not found");

  console.log("Refreshing compare offers for", product.name);
  const result = await refreshCompareOffers(product);
  console.log(JSON.stringify(result, null, 2));
  await publishPrimaryWishlist();
  console.log("published");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
