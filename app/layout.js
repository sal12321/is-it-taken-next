export const metadata = {
  metadataBase: new URL("https://is-it-taken-next.vercel.app"),
  title: "isittaken? — Redis Bloom Filter Username Checker",
  description:
    "High-speed username availability checker powered by a Redis Bloom Filter, Spring Boot, and Next.js.",
  openGraph: {
    title: "isittaken? — Redis Bloom Filter Username Checker",
    description:
      "Probabilistic username availability checks that skip unnecessary database reads using RedisBloom and Spring Boot.",
    url: "https://is-it-taken-next.vercel.app",
    siteName: "isittaken?",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 627,
        alt: "isittaken? Username Availability Checker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "isittaken? — Redis Bloom Filter Username Checker",
    description:
      "High-speed username availability checker powered by a Redis Bloom Filter, Spring Boot, and Next.js.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}