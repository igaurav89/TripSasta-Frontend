import "./globals.css";

export const metadata = {
  title: "TripSasta",
  description: "Travel smarter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}