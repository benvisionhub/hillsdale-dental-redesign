export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  icon: "implant" | "crown" | "perio" | "whitening" | "laser" | "rootcanal" | "exam";
};

export const services: Service[] = [
  {
    slug: "dental-implant-crown",
    name: "Dental Implant Crown",
    summary:
      "Permanent, natural-looking replacements for missing teeth that restore your bite and your confidence.",
    description:
      "A dental implant crown pairs a titanium post anchored to your jawbone with a custom-crafted ceramic crown. The result looks, feels, and functions like your own tooth — and is designed to last for decades.",
    icon: "implant",
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns and Bridges",
    summary:
      "Restore strength, shape, and appearance to teeth that are broken, weakened, or missing.",
    description:
      "Porcelain crowns and bridges are shaped and shaded to blend seamlessly with your smile. We take the time to match color and contour so restorations look like a natural part of you.",
    icon: "crown",
  },
  {
    slug: "periodontal-treatments",
    name: "Periodontal Treatments",
    summary:
      "Keep your gums healthy with deep cleanings and ongoing periodontal care that protects your smile.",
    description:
      "Healthy gums are the foundation of a healthy mouth. Our periodontal treatments range from deep scaling and root planing to maintenance cleanings that halt disease progression and preserve your teeth.",
    icon: "perio",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    summary:
      "Brighten your smile safely, with professional whitening tailored to your teeth and lifestyle.",
    description:
      "In-office or take-home whitening treatments from Hillsdale Dental Care use professional-strength formulas and custom trays for even, lasting results — without the sensitivity or streaking of over-the-counter kits.",
    icon: "whitening",
  },
  {
    slug: "laser-gum-therapy",
    name: "Laser Gum Therapy",
    summary:
      "A gentle, precise alternative to traditional gum surgery that reduces recovery time.",
    description:
      "Laser gum therapy targets infected tissue while preserving healthy gum — meaning less discomfort, minimal bleeding, and faster healing than conventional procedures.",
    icon: "laser",
  },
  {
    slug: "root-canal",
    name: "Root Canal",
    summary:
      "Save a severely damaged tooth with a comfortable, modern root-canal procedure.",
    description:
      "Today's root canal is nothing like its reputation. Using modern anesthesia and precision instruments, we remove infection, relieve pain, and restore the tooth — often in a single visit.",
    icon: "rootcanal",
  },
  {
    slug: "dental-exams",
    name: "Dental Exams",
    summary:
      "Comprehensive cleanings and check-ups that catch problems early and keep smiles healthy.",
    description:
      "A thorough dental exam includes digital X-rays, a gum-health evaluation, oral-cancer screening, and a professional cleaning. We recommend visiting every six months to stay ahead of issues.",
    icon: "exam",
  },
];
