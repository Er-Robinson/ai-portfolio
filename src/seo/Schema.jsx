export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "Banjar Taxi Service",
    "areaServed": "Himachal Pradesh",
    "telephone": "+91XXXXXXXXXX",
    "url": "https://yourdomain.com"
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(data)}
    </script>
  );
}