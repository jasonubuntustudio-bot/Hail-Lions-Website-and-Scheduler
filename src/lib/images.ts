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
      alt: "Close-up of storm dents across a painted body panel",
      label: "Hail damage",
    },
    {
      src: "/images/gallery-2.avif",
      alt: "Technician tools working a door ding from the panel edge",
      label: "Door dents",
    },
    {
      src: "/images/gallery-3.avif",
      alt: "Metal being massaged smooth during paintless repair",
      label: "Precision PDR",
    },
    {
      src: "/images/gallery-4.avif",
      alt: "Finished panel reflecting light after paintless repair",
      label: "Factory-looking finish",
    },
  ],
  services: [
    {
      href: "/services/hail-damage-repair",
      title: "Hail Damage",
      desc: "Storm dents fixed on-site without a full body shop rebuild.",
      img: "/images/service-hail.avif",
      imgAlt: "Vehicle roof with widespread hail dents before mobile repair",
    },
    {
      href: "/services/paintless-dent-repair",
      title: "Paintless Dent Repair",
      desc: "Precision PDR that keeps your original paint and value.",
      img: "/images/service-pdr.avif",
      imgAlt: "Side panel being restored with paintless dent tools",
    },
    {
      href: "/services/mobile-dent-repair",
      title: "Mobile Dent Repair Service",
      desc: "We come to your driveway, office, or dealership in Houston.",
      img: "/images/service-mobile.avif",
      imgAlt: "Mobile paintless dent repair setup at a customer location",
    },
    {
      href: "/services/classic-car-pdr",
      title: "Classic Car PDR",
      desc: "Careful paintless repair that protects original paint and collector value.",
      img: "/images/service-classic.avif",
      imgAlt: "Classic vehicle panel during careful paintless dent work",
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
