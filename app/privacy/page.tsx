import Link from 'next/link'

export const metadata = { title: 'Privacy Policy | Shibjani Graphics' }

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-20">
      <Link href="/" className="text-sm text-accent hover:underline">← Back to home</Link>
      <h1 className="mt-8 text-4xl font-bold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 24 December 2026</p>
      <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>Shibjani Graphics respects your privacy. This website is currently an informational portfolio and service website. It does not provide user accounts or an on-site payment facility.</p>
        <h2 className="text-xl font-semibold text-foreground">Information you share</h2>
        <p>If you contact us by email or WhatsApp, we receive the information you choose to send, such as your name, contact details and project requirements. We use it only to respond to your enquiry and discuss the requested work.</p>
        <h2 className="text-xl font-semibold text-foreground">Cookies and analytics</h2>
        <p>The deployed site may use hosting analytics to understand basic website usage. Update this section if you add advertising pixels, analytics tools, forms, cookies or other tracking services.</p>
        <h2 className="text-xl font-semibold text-foreground">Third-party services</h2>
        <p>Links to social networks, email and WhatsApp open services operated by third parties. Their own privacy policies apply when you use those services.</p>
        <h2 className="text-xl font-semibold text-foreground">Contact</h2>
        <p>For privacy questions, contact Shibjani Graphics using the current contact details shown on the home page.</p>
        <p className="text-sm">This is a starter policy, not legal advice. Review and update it to match your actual data practices before launch.</p>
      </div>
    </main>
  )
}
