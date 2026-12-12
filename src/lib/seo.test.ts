import assert from "node:assert/strict";
import test from "node:test";
// @ts-expect-error Node's type-stripping runtime requires the explicit extension.
import { formatTitleWithBrand, BUSINESS_IDENTITY_TEXT, SITE_CONFIG, generateLocalBusinessSchema, generateOrganizationSchema, generateServiceSchema } from "./seo.ts";

test("adds the brand to an unbranded SEO title", () => {
  assert.equal(
    formatTitleWithBrand("Кварц или мрамор для столешницы кухни — сравнение"),
    "Кварц или мрамор для столешницы кухни — сравнение | Kuhnitver",
  );
});

test("does not duplicate an existing brand suffix", () => {
  assert.equal(
    formatTitleWithBrand(
      "Кварц или мрамор для столешницы кухни — сравнение | Kuhnitver",
    ),
    "Кварц или мрамор для столешницы кухни — сравнение | Kuhnitver",
  );
});

test("the showroom and publisher point to the active Yandex profile", () => {
  const company = generateOrganizationSchema();
  const showroom = generateLocalBusinessSchema();
  for (const entity of [showroom, company]) {
    assert.equal(entity.alternateName, "Мебельщик");
    assert.ok(entity.sameAs.includes("https://yandex.ru/maps/org/129971217174/"));
  }
  assert.equal(company.location["@id"], showroom["@id"]);
  assert.match(BUSINESS_IDENTITY_TEXT, /Корыткова, 3к1/);
  assert.doesNotMatch(BUSINESS_IDENTITY_TEXT, /до переезда/);
});

test("catalogue schema uses actual categories and a reference to the single showroom", () => {
  const service = generateServiceSchema([{ slug: "pryamye", name: "Прямые", heading: "Прямые кухни" }]);
  assert.deepEqual(service.provider, { "@id": generateLocalBusinessSchema()["@id"] });
  assert.deepEqual(service.hasOfferCatalog.itemListElement, [
    { "@type": "ListItem", position: 1, name: "Прямые кухни", url: SITE_CONFIG.url + "/catalog/pryamye" },
  ]);
});
