import { metadataFor } from "../../data/site";
import { Head } from "../../components/ui";
import Catalog from "../../components/catalog";
export const metadata = metadataFor(1);
export default function Page() {
  return (
    <>
      <Head id={1} />
      <section className="wrap">
        <Catalog />
      </section>
    </>
  );
}
