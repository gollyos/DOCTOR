import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Arjun Mehta — MBBS, MD | Best Doctor in Vadodara | Mehta SuperSpeciality Clinic",
  description:
    "Dr. Arjun Mehta – 15+ years experience in General Medicine & Cardiology. Book an appointment at Mehta SuperSpeciality Clinic in Vadodara. 10,000+ patients treated. 4.9★ rating.",
  keywords: [
    "doctor vadodara",
    "best doctor vadodara",
    "general physician vadodara",
    "cardiologist vadodara",
    "Dr Arjun Mehta",
    "Mehta clinic vadodara",
    "book doctor appointment vadodara",
    "alkapuri doctor",
  ],
  authors: [{ name: "Dr. Arjun Mehta" }],
  openGraph: {
    title: "Dr. Arjun Mehta — Expert Medical Care in Vadodara",
    description:
      "Book your appointment with Dr. Arjun Mehta — 15+ Years Experience, 10,000+ Patients, 4.9★ Google Rating. ISO Certified Clinic.",
    type: "website",
    locale: "en_IN",
    siteName: "Mehta SuperSpeciality Clinic",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Arjun Mehta — Best Doctor in Vadodara",
    description:
      "15+ Years experience. Book your appointment online at Mehta SuperSpeciality Clinic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Physician",
              name: "Dr. Arjun Mehta",
              description:
                "General Medicine & Cardiology specialist with 15+ years of experience in Vadodara, Gujarat.",
              medicalSpecialty: ["General Medicine", "Cardiology"],
              url: "https://mehtaclinic.in",
              telephone: "+919426184860",
              email: "clinic@example.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "102, Alkapuri Arcade, Alkapuri",
                addressLocality: "Vadodara",
                addressRegion: "Gujarat",
                postalCode: "390007",
                addressCountry: "IN",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "09:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Sunday"],
                  opens: "10:00",
                  closes: "14:00",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "500",
              },
            }),
          }}
        />
      </head>
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}
