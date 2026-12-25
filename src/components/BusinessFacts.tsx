import { business } from "@/config/business";

const phones = [business.phone, business.secondPhone].filter(
  (p): p is string => Boolean(p),
);

export function BusinessFacts() {
  const facts = [
    ["Business type", "Trader, wholesaler and distributor"],
    ["Stockist of", "SS pipes, pipe fittings and railing fittings"],
    ["Steel grades", "SS 202 and SS 304"],
    ["Authorised dealer", business.authorisedDealer],
    ["Shop", business.address],
    ["Open", business.hours?.label],
    ["GSTIN", business.gstin],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  return (
    <dl className="border-t border-line">
      {facts.map(([term, value]) => (
        <div
          key={term}
          className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3.5"
        >
          <dt className="text-slate">{term}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
      {phones.length > 0 && (
        <div className="grid grid-cols-[8.5rem_1fr] gap-x-4 gap-y-1.5 border-b border-line py-3.5">
          <dt className="text-slate">Phone</dt>
          {phones.map((phone) => (
            <dd key={phone} className="col-start-2 font-medium">
              <a
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                className="hover:text-teal hover:underline"
              >
                {phone}
              </a>
            </dd>
          ))}
        </div>
      )}
    </dl>
  );
}
