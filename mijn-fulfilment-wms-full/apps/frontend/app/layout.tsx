
export const metadata = {
  title: 'Mijn-Fulfilment.nl — Woestegrond WMS',
  description: 'Slim orderbeheer en magazijnsoftware voor Mijn-Fulfilment.nl',
  openGraph: {
    title: 'Mijn-Fulfilment.nl — Woestegrond WMS',
    description: 'Slim orderbeheer en magazijnsoftware voor Mijn-Fulfilment.nl',
    url: 'https://mijn-fulfilment.nl',
    siteName: 'Mijn-Fulfilment.nl',
    locale: 'nl_NL',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
