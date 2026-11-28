import Link from "next/link";
import Image from "next/image";
import { Camera, Phone, Check } from "lucide-react";
import { PHONE, PHONE_TEL, BUSINESS_NAME } from "@/lib/utils";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: "Paintless Dent Repair Houston | Paintless Dent Removal | Auto Dent Repair",
  description:
    "Paintless dent repair Houston and paintless dent removal Houston. Auto dent repair and auto hail damage repair — mobile, insurance approved support. (281) 994-8889.",
  alternates: { canonical: "/services/paintless-dent-repair" },
};

export default function PaintlessDentRepairPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl border border-gray-800">
        <Image
          src={IMAGES.serviceHero.pdr}
          alt="Paintless dent repair Houston — panel work"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>
      <p className="mb-2 text-sm font-medium uppercase tracking-wide text-cyan-500/80">
        Service
      </p>
      <h1 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
        Paintless Dent Repair Houston
      </h1>
      <p className="mb-8 text-xl text-cyan-400">
        Paintless dent removal Houston · Auto dent repair without paint or filler
      </p>

      <div className="space-y-6 leading-relaxed text-gray-300">
        <p>
          <strong className="text-white">Paintless dent repair Houston</strong>{" "}
          drivers trust uses specialized rods, tips, and glue-pull systems to
          work metal back toward its original contour. When the paint surface is
          unbroken, <strong className="text-white">paintless dent removal Houston</strong>{" "}
          can fix door dings, many creases, and hail damage without sanding or
          repainting.
        </p>
        <p>
          {BUSINESS_NAME} provides mobile{" "}
          <strong className="text-white">auto dent repair</strong> and{" "}
          <strong className="text-white">auto hail damage repair</strong> across
          greater Houston—Katy, Cypress, The Woodlands, Baytown, Spring, Sugar
          Land, and more. We support an{" "}
          <strong className="text-white">insurance approved</strong> process with
          clear photo estimates. Send photos, accept online, and schedule a time
          that fits your day.
        </p>

        <h2 className="pt-2 text-2xl font-semibold text-white">
          Ideal candidates for PDR
        </h2>
        <ul className="space-y-2">
          {[
            "Door dings from parking lots and car doors",
            "Soft hail dents with intact clear coat",
            "Body-line dents where metal has not been severely stretched",
            "Steel and many aluminum exterior panels",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-0.5 shrink-0 text-cyan-400" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="pt-2 text-2xl font-semibold text-white">
          Benefits vs traditional body work
        </h2>
        <ul className="space-y-2">
          {[
            "Original OEM paint preserved",
            "No color-match risk on undamaged panels",
            "Usually faster turnaround for qualifying damage",
            "Often lower cost than full body-shop processes",
            "Lifetime warranty on our paintless repairs",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-0.5 shrink-0 text-cyan-400" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="pt-2 text-2xl font-semibold text-white">
          Our quote-first process
        </h2>
        <p>
          Upload photos → we review damage → you get a written estimate → accept
          and sign authorization → pick an available slot. No surprise shop
          visits just to find out if the dent can be fixed paintless.
        </p>

        <p>
          Also see{" "}
          <Link
            href="/services/hail-damage-repair"
            className="text-cyan-400 hover:underline"
          >
            hail damage repair
          </Link>
          ,{" "}
          <Link
            href="/services/mobile-dent-repair"
            className="text-cyan-400 hover:underline"
          >
            mobile dent repair
          </Link>
          , and{" "}
          <Link
            href="/services/classic-car-pdr"
            className="text-cyan-400 hover:underline"
          >
            classic car PDR
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/book"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400"
        >
          <Camera size={20} />
          Start with Photos
        </Link>
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-500 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
        >
          <Phone size={18} />
          {PHONE}
        </a>
      </div>
    </div>
  );
}
