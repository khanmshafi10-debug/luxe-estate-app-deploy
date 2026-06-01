import Script from 'next/script';

export default function PageScripts({ extra = [] }) {
  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />
      <Script src="/transitions.js" strategy="afterInteractive" />
      <Script src="/typewriter.js" strategy="afterInteractive" />
      <Script src="/social-links.js" strategy="afterInteractive" />
      <Script src="/robot-chat.js" strategy="afterInteractive" />
      {extra.map((src) => (
        <Script key={src} src={src} strategy="afterInteractive" />
      ))}
    </>
  );
}
