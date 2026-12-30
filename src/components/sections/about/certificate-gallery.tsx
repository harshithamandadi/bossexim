import Image from "next/image";
import { getPayloadClient } from "@/lib/content/payload-client";

const certificates = [
  { filename: "01-fieo-registration-cum-membership-certificate.jpg", title: "FIEO Registration-cum-Membership Certificate" },
  { filename: "02-spice-board-registration-cum-membership-certificate.jpg", title: "Spices Board Registration-cum-Membership Certificate" },
  { filename: "03-boss-exim-gst.jpg", title: "GST Registration Certificate" },
  { filename: "04-apeda-registration-cum-membership-certificate.jpg", title: "APEDA Registration-cum-Membership Certificate" },
  { filename: "05-ad-code-boss-exim.jpg", title: "Authorised Dealer Bank Letter (AD Code)" },
  { filename: "06-inc-20a-ac8178054-for-upload.jpg", title: "INC-20A — Declaration for Commencement of Business" },
  { filename: "07-iec-aapcb2652r.jpg", title: "Importer Exporter Code (IEC)" },
  { filename: "08-boss-exim-pan.jpg", title: "PAN Card" },
  { filename: "09-iso-9001-20015-certificate.jpg", title: "ISO 9001 Certificate" },
  { filename: "10-fssai-13626999000928.jpg", title: "FSSAI Licence" },
] as const;

export async function CertificateGallery() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "media", depth: 0, pagination: false });
  const images = certificates.flatMap((certificate) => {
    const media = docs.find((doc) => doc.filename === certificate.filename);
    return media?.url ? [{ ...certificate, url: media.url }] : [];
  });

  if (images.length === 0) return null;

  return (
    <section aria-label="Registration and certification documents" className="mt-12">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Our documents</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Registrations &amp; Certificates</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-mute">
          View the first page of our company registrations, memberships, licences and certifications.
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((certificate) => (
          <li key={certificate.filename} className="overflow-hidden rounded-card border border-border bg-surface">
            <a href={certificate.url} target="_blank" rel="noreferrer" aria-label={`Open ${certificate.title}`}>
              <div className="relative flex aspect-[4/3] items-center justify-center bg-white p-3">
                <Image
                  src={certificate.url}
                  alt={certificate.title}
                  fill
                  sizes="(min-width: 1280px) 28vw, (min-width: 640px) 45vw, 90vw"
                  className="object-contain p-3"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-4">
                <h4 className="text-sm font-semibold leading-snug">{certificate.title}</h4>
                <span aria-hidden="true" className="shrink-0 text-brand">↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
