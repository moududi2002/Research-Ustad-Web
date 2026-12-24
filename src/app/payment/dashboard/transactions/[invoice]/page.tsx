import BackLink from "@/components/admin/BackLink";
import { LoadError, PageTitle, Panel } from "@/components/admin/ui";
import CheckNow from "@/components/payment/CheckNow";
import PaymentTag from "@/components/payment/PaymentTag";
import ShareLink from "@/components/payment/ShareLink";
import { formatDate, formatTime } from "@/lib/format";
import { getPayment } from "@/lib/payment/data";
import { taka, type Payment } from "@/lib/payment/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Payment" };

const moment = (value: string) => (value ? `${formatDate(value)}, ${formatTime(value)}` : "");

const about = (item: Payment) =>
  item.status === "success"
    ? `PayStation confirmed this payment${item.verifiedAt ? ` on ${moment(item.verifiedAt)}` : ""}.`
    : item.status === "refunded"
      ? "PayStation gave the money back to the customer."
      : item.status === "initiation_failed"
        ? "PayStation did not make a link for this payment, so it cannot be paid. Make a new link."
        : item.status === "failed"
          ? "PayStation reports that this payment failed."
          : "The money has not been confirmed yet. If the customer says it is paid, check it here.";

const Facts = ({ items }: { items: [string, string][] }) => (
  <dl className="-my-3">
    {items
      .filter(([, value]) => value)
      .map(([label, value]) => (
        <div key={label} className="grid gap-x-6 border-b border-ru-line py-3 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <dt className="text-[0.9375rem] text-ru-muted">{label}</dt>
          <dd className="whitespace-pre-line break-words font-semibold text-ru-navy [overflow-wrap:anywhere]">{value}</dd>
        </div>
      ))}
  </dl>
);

export default async function Page({ params }: { params: Promise<{ invoice: string }> }) {
  const { invoice } = await params;
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(invoice)) notFound();
  const { data: item, error } = await getPayment(invoice);
  if (!item && !error) notFound();
  return (
    <>
      <BackLink href="/payment/dashboard/transactions">All payments</BackLink>
      {!item ? (
        <LoadError title="This payment could not be loaded." message={error} />
      ) : (
        <>
          <PageTitle
            title={`${taka(item.amount)} from ${item.name || item.email}`}
            text={
              <>
                <PaymentTag status={item.status} className="mr-3" />
                {item.purpose}
              </>
            }
          />
          <CheckNow invoice={item.invoice} text={about(item)} />
          {item.link && ["pending", "processing", "failed"].includes(item.status) && (
            <Panel title="Payment link" className="mb-5">
              <ShareLink link={{ ...item, url: item.link }} />
            </Panel>
          )}
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-2">
            <Panel title="Payment">
              <Facts
                items={[
                  ["Amount", taka(item.amount)],
                  ["Charge paid by", item.customerPaysCharge ? "Customer" : "Research Ustad"],
                  ["Paid with", item.method],
                  ["Transaction ID", item.trxId],
                  ["Invoice number", item.invoice],
                  ["Link made", moment(item.createdAt)],
                  ["Confirmed", moment(item.verifiedAt)],
                  ["PayStation says", item.message],
                  ["Items", item.items],
                ]}
              />
            </Panel>
            <Panel title="Customer">
              <Facts
                items={[
                  ["Name", item.name],
                  ["Phone", item.phone],
                  ["Email", item.email],
                  ["Address", item.address],
                ]}
              />
            </Panel>
          </div>
        </>
      )}
    </>
  );
}
