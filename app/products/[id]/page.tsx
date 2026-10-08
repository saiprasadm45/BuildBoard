import { getfeatureProducts } from "@/lib/products/product-select";
export const generateStaticParams = async () => {
  const products = await getfeatureProducts();
  return products.map((product) => ({
    id: product.id.toString()
  }));
}

export default async function ProductsPage( {params} : { params: Promise<{id : string}>}) {
  const {id} = await params;
  return (
    <div>namste {id}</div>
        )}