<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Electrical Calculator</title>
  <meta name="description" content="Our Electrical Calculator is 100% client-side and privacy-first. We collect no personal data, store nothing, and keep all calculations in your browser." />
  <meta property="og:title" content="Privacy Policy | Electrical Calculator" />
  <meta property="og:description" content="Our Electrical Calculator is 100% client-side and privacy-first. We collect no personal data, store nothing, and keep all calculations in your browser." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: April 08, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Electrical Calculator</strong>, a completely client-side web utility. We are strongly committed to protecting your privacy. This Privacy Policy explains our practices in clear terms.</p>

    <p>Because the Electrical Calculator runs entirely in your browser using modern web technologies, <strong>we do not collect, store, or process any personal information</strong>. All calculations happen locally on your device. This privacy-first design ensures your data never leaves your computer or mobile device.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any of the following:</p>
    <ul>
      <li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, or any contact details.</li>
      <li><strong>Usage or Technical Data</strong> — IP addresses, browser fingerprints, device information, or location data.</li>
      <li><strong>Calculation Inputs</strong> — voltage, current, resistance, capacitance, or any values you enter are processed only in your browser and are never transmitted to us.</li>
      <li><strong>Analytics or Tracking Data</strong> — we use no cookies, no Google Analytics, no tracking pixels, and no third-party scripts that monitor behavior.</li>
    </ul>

    <p>All mathematical operations are performed using JavaScript running locally. Your inputs and results exist only while you are using the page and are cleared when you close or refresh the browser.</p>

    <h2>3. How the Tool Works</h2>
    <p>When you select a calculation and enter values, the tool instantly computes the result using standard electrical formulas. <strong>Everything happens client-side</strong>. No data is sent over the internet. The application is fully static and stateless, meaning no server-side processing or storage occurs.</p>

    <p>This design makes the Electrical Calculator ideal for sensitive professional work, classroom environments, and field use where privacy and offline functionality are important.</p>

    <h2>4. Third-Party Services and CDNs</h2>
    <p>We only use Bootstrap via a public CDN for styling. This CDN does not track individual users or collect personal data. No advertising networks, analytics platforms, or external APIs are integrated into the tool.</p>

    <h2>5. Cookies and Tracking Technologies</h2>
    <p>The Electrical Calculator <strong>does not use cookies</strong> or any form of tracking technology. Your session remains completely private and stateless.</p>

    <h2>6. Data Security</h2>
    <p>While we do not collect any data, we recommend you follow standard security practices:</p>
    <ul>
      <li>Use up-to-date browsers and operating systems.</li>
      <li>Avoid entering sensitive proprietary values if your device is shared.</li>
      <li>Clear your browser cache regularly if desired.</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>This tool is intended for students, hobbyists, and professionals. We do not knowingly target or collect information from children under 13 years of age.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may update this Privacy Policy occasionally. Any changes will be posted on this page with a new effective date. Continued use of the calculator after changes constitutes acceptance of the updated policy.</p>

    <h2>9. Contact Us</h2>
    <p>If you have any questions about this Privacy Policy, please feel free to reach out via the GitHub repository associated with this project.</p>

    <p class="italic-note">By using the Electrical Calculator, you acknowledge and agree to this Privacy Policy. Your privacy and data security remain our highest priority.</p>
  </article>
</div>

<style>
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