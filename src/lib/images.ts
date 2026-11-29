/**
 * Local optimized WebP assets (high visual quality, small files).
 * Source: haillions.com media → public/images via ImageMagick WebP.
 */
export const IMAGES = {
  /** Hero full-bleed */
  hero: "/images/hero.avif",
  /** Bottom CTA band */
  band: "/images/band.avif",
  gallery: [
    {
      src: "/images/gallery-1.avif",
      alt: "Hail damage on vehicle panel before paintless repair",
      label: "Hail damage",
    },
    {
      src: "/images/gallery-2.avif",
      alt: "Door dent removal paintless process",
      label: "Door dents",
    },
    {
      src: "/images/gallery-3.avif",
      alt: "Paintless dent removal detail work",
      label: "Precision PDR",
    },
    {
      src: "/images/gallery-4.avif",
      alt: "Paintless dent removal on body panel",
      label: "Factory-looking finish",
    },
  ],
  services: [
    {
      href: "/services/hail-damage-repair",
      title: "Hail Damage",
      desc: "Storm dents fixed on-site without a full body shop rebuild.",
      img: "/images/service-hail.avif",
    },
    {
      href: "/services/paintless-dent-repair",
      title: "Paintless Dent Repair",
      desc: "Precision PDR that keeps your original paint and value.",
      img: "/images/service-pdr.avif",
    },
    {
      href: "/services/mobile-dent-repair",
      title: "Mobile Service",
      desc: "We come to your driveway, office, or dealership in Houston.",
      img: "/images/service-mobile.avif",
    },
    {
      href: "/services/classic-car-pdr",
      title: "Classic Car PDR",
      desc: "Careful paintless repair that protects original paint and collector value.",
      img: "/images/service-classic.avif",
    },
  ],
  /** Detail page heroes */
  serviceHero: {
    pdr: "/images/service-pdr.avif",
    hail: "/images/service-hail.avif",
    mobile: "/images/service-mobile.avif",
    classic: "/images/service-classic.avif",
  },
  extra: {
    houston: "/images/gallery-houston.avif",
    hailService: "/images/gallery-hail-svc.avif",
    door: "/images/gallery-door.avif",
    dent: "/images/gallery-dent.avif",
    road: "/images/area-road.avif",
    storm: "/images/area-storm.avif",
    car: "/images/area-car.avif",
  },
} as const;
