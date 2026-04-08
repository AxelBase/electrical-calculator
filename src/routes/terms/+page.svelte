<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Electrical Calculator</title>
  <meta name="description" content="Terms of use for the Electrical Calculator - a free, accurate, client-side electrical calculation tool." />
  <meta property="og:title" content="Terms and Conditions | Electrical Calculator" />
  <meta property="og:description" content="Terms of use for the Electrical Calculator - a free, accurate, client-side electrical calculation tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: April 08, 2026</p>

    <h2>1. Introduction</h2>
    <p>These Terms and Conditions govern your use of the <strong>Electrical Calculator</strong>, a free, open web utility that provides high-precision electrical calculations. By accessing or using this tool, you agree to be bound by these terms.</p>

    <h2>2. Description of Service</h2>
    <p>The Electrical Calculator is a <strong>stateless, client-side application</strong> that performs ten common electrical formulas with results rounded to five decimal places. All computations occur locally in your browser. No data is sent to any server.</p>

    <h2>3. Acceptable Use</h2>
    <p>You may use the Electrical Calculator for personal, educational, and professional purposes. You agree not to:</p>
    <ul>
      <li>Use the tool for any unlawful or harmful purpose.</li>
      <li>Attempt to reverse-engineer, modify, or distribute the source code without proper attribution.</li>
      <li>Hold us liable for any decisions made based on the calculator’s output.</li>
    </ul>

    <h2>4. Accuracy and Limitations</h2>
    <p>While we strive for the highest accuracy using standard mathematical formulas and five-decimal precision, <strong>the tool is provided “as is”</strong>. Electrical calculations should always be verified by qualified professionals where safety or critical systems are involved. We do not guarantee that the results are free from all possible rounding or floating-point limitations inherent to web browsers.</p>

    <h2>5. No Warranty</h2>
    <p>The Electrical Calculator is offered without any warranties, express or implied. We do not warrant that the tool will be error-free, uninterrupted, or suitable for every possible use case. *Use of the calculator is at your own risk.*</p>

    <h2>6. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Electrical Calculator, even if advised of the possibility of such damages.</p>

    <h2>7. Intellectual Property</h2>
    <p>The design, layout, and user interface are protected. The underlying formulas are based on standard electrical engineering principles and are not proprietary. You are welcome to link to or share the tool, provided proper credit is given to the Electrical Calculator project.</p>

    <h2>8. Modifications</h2>
    <p>We reserve the right to modify or discontinue the tool at any time without notice. Continued use after changes constitutes acceptance of the new terms.</p>

    <h2>9. Governing Law</h2>
    <p>These terms are governed by the laws of the jurisdiction in which the project maintainer resides. Any disputes shall be resolved in the appropriate courts of that jurisdiction.</p>

    <h2>10. Contact</h2>
    <p>If you have questions about these Terms and Conditions, please refer to the project’s GitHub repository for the latest information and contact methods.</p>

    <p class="italic-note">Thank you for using the Electrical Calculator. We hope it serves as a reliable, accurate, and privacy-respecting tool for all your electrical calculation needs.</p>
  </article>
</div>

<style>
  /* Same style as Privacy Policy - copy exactly */
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>