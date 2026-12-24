import Link from 'next/link'

export const metadata = { title: 'Terms & Conditions | Shibjani Graphics' }

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-20">
      <Link href="/" className="text-sm text-accent hover:underline">← Back to home</Link>
      <h1 className="mt-8 text-4xl font-bold">Terms &amp; Conditions</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 24 December 2026</p>
      <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>This website provides general information about the creative and digital services offered by Shibjani Graphics. Sending an enquiry does not create a client agreement.</p>
        <h2 className="text-xl font-semibold text-foreground">Project scope and pricing</h2>
        <p>Any prices shown are indicative and may change. The final scope, deliverables, schedule, fees, payment milestones and revision limits must be confirmed in a written project proposal or agreement before work begins.</p>
        <h2 className="text-xl font-semibold text-foreground">Portfolio and intellectual property</h2>
        <p>Website concept samples are illustrative unless explicitly identified as completed client work. Ownership, licences and permitted use of final deliverables should be agreed in writing for each project.</p>
        <h2 className="text-xl font-semibold text-foreground">Website content</h2>
        <p>We aim to keep website information accurate, but service descriptions and availability may change. You should confirm project-specific details with us before making a decision.</p>
        <h2 className="text-xl font-semibold text-foreground">External links</h2>
        <p>This website may link to third-party services. Shibjani Graphics is not responsible for the content or policies of external websites.</p>
        <p className="text-sm">This is a starter terms page, not legal advice. Have it reviewed and adapt it to your actual business, payment, cancellation and delivery policies before launch.</p>
      </div>
    </main>
  )
}
