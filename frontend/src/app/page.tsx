import HomePage from "../components/HomePage";
import { buildPortfolioJsonLd, getSiteUrl, serializeJsonLd } from "../lib/seo";

export default function Page() {
  const jsonLd = buildPortfolioJsonLd(getSiteUrl());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HomePage />
    </>
  );
}
