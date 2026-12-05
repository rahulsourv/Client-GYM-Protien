import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { store } from "@/data/catalog";

/** Help pages — short answers built only from how the store actually works. */
const pages = {
  shipping: {
    title: "Shipping",
    body: [
      "We deliver Pan India.",
      "Email us your order with your delivery city and PIN code, and we’ll reply with the delivery charge and when it will ship.",
    ],
  },
  returns: {
    title: "Returns",
    body: [
      "Problem with an order? Email us with your order details and a photo of the product, or call our customer complaint line — we’ll help sort it out.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    body: [
      "We use the details you send us — such as your name, phone number, email and delivery address — to reply to you and handle your order.",
      "To ask about the information we hold for you, or to have it removed, email us.",
    ],
  },
  terms: {
    title: "Terms",
    body: [
      "Prices on this website are in Indian rupees (INR).",
      "There is no online payment. Orders are placed by email, and our team replies to confirm your order, price and delivery.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return pages[slug] ? { title: pages[slug].title, robots: { index: false } } : {};
}

export default async function InfoPage({ params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <>
      <PageHeader eyebrow="Help" lines={[page.title]} crumbs={[{ label: page.title }]} />
      <section className="shell max-w-3xl pb-28">
        <div className="flex flex-col gap-4 text-[1.05rem] leading-relaxed text-soft/85">
          {page.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-8 text-sm text-mute">
          <p>
            Email:{" "}
            <a href={`mailto:${store.email}`} className="break-all text-warm underline decoration-lime underline-offset-4">{store.email}</a>
          </p>
          <p>
            {store.phoneLabel}:{" "}
            <a href={store.phoneHref} className="text-warm underline decoration-lime underline-offset-4">{store.phone}</a>
          </p>
        </div>
      </section>
    </>
  );
}
