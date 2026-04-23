export default function WhatsAppButton() {
  const phone = "91XXXXXXXXXX";

  const message = encodeURIComponent(
    `Hi, I want to book taxi from ${window.location.pathname}`
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      className="fixed bottom-5 right-5 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg"
    >
      💬 Book Taxi
    </a>
  );
}