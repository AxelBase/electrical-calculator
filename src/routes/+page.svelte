<script>
  import { base } from '$app/paths';

  import { calcList, calcConfigs } from '$lib/calcLogic.js';
  import { fade, fly, slide } from 'svelte/transition';

  // Svelte 5 runes maintained
  let selectedId = $state(calcList[0].id);
  let inputValues = $state({});

  const currentConfig = $derived(calcConfigs[selectedId]);
  const resultDisplay = $derived(
    currentConfig ? currentConfig.compute(inputValues) : ''
  );

  $effect(() => {
    selectedId; 
    inputValues = {};
  });
</script>

<svelte:head>
  <title>Electrical Calculator - High Precision Online Tool</title>
  <meta name="description" content="Free, accurate electrical calculator with 10 essential formulas including DC/AC power, Ohm’s Law, capacitor energy, and resonant frequency. Results rounded to 5 decimal places. Works offline." />
  <meta property="og:title" content="Electrical Calculator - High Precision Online Tool" />
  <meta property="og:description" content="Free, accurate electrical calculator with 10 essential formulas including DC/AC power, Ohm’s Law, capacitor energy, and resonant frequency. Results rounded to 5 decimal places. Works offline." />
  <meta property="og:url" content="{base}/" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="robots" content="index, follow" />
</svelte:head>

<div class="container py-5 mt-5">
  <div class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-3 fw-bold text-gradient">Electrical Calculator</h1>
    <p class="lead opacity-75">Stateless. Precise. Private.</p>
  </div>

  <div class="row justify-content-center" in:fly={{ y: 50, duration: 800 }}>
    <div class="col-lg-8 col-xl-6">
      <div class="glass-card p-4 p-md-5">
        <div class="mb-5 glass-select-container" in:fade={{ duration: 400 }}>
          <label for="calcSelect" class="form-label small text-uppercase tracking-widest fw-bold mb-3 opacity-75 d-flex align-items-center">
            <span class="icon-pulse me-2">
              <i class="bi bi-gear-wide-connected text-accent"></i>
            </span>
            Calculation Type
          </label>
          
          <div class="position-relative select-wrapper">
            <select 
              id="calcSelect"
              class="form-select form-select-lg glass-select border-0 shadow-none" 
              bind:value={selectedId}
            >
              {#each calcList as calc}
                <option value={calc.id}>{calc.name}</option>
              {/each}
            </select>
            
            <div class="select-focus-line"></div>
            
            <div class="select-glow"></div>
          </div>
        </div>
        {#if currentConfig}
          <div transition:slide>
            <h5 class="mb-4 fw-bold opacity-75 d-flex align-items-center gap-2">
              <i class="bi bi-pencil-square text-accent"></i> Parameters
            </h5>
            <form>
              {#each currentConfig.inputs as inp}
                <div class="mb-4">
                  <!-- svelte-ignore a11y_label_has_associated_control -->
                  <label class="form-label small fw-bold">
                    {inp.label} <span class="opacity-50">({inp.unit})</span>
                  </label>
                  <input
                    type="number"
                    step="0.00001"
                    class="form-control form-control-lg"
                    placeholder={inp.placeholder}
                    bind:value={inputValues[inp.key]}
                  />
                </div>
              {/each}
            </form>
          </div>
        {/if}

        <div class="result-display mt-5 p-4 rounded-4 text-center" 
             style="background: rgba(65, 34, 39, 0.05); border: 1px dashed var(--glass-border)">
          <span class="text-uppercase small fw-bold opacity-50 tracking-wider">Computed Value (5 Decimals)</span>
          <div class="mt-2">
            {#if resultDisplay.includes('Enter valid numbers')}
              <p class="mb-0 fs-5 opacity-50 italic">Awaiting input values...</p>
            {:else if resultDisplay.includes('Error')}
              <p class="mb-0 fs-4 text-danger fw-bold">{resultDisplay}</p>
            {:else}
              <p class="mb-0 display-4 fw-bold text-accent">{resultDisplay}</p>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="row g-4 pt-5 text-center">

    <section id="about" class="py-5">
      <div class="container">
        <div class="text-center mb-5" in:fly={{ y: 20, duration: 800 }}>
          <h2 class="display-5 fw-bold text-gradient mb-3">About the Utility</h2>
          <div class="mx-auto bg-accent" style="width: 60px; height: 4px; border-radius: 2px;"></div>
        </div>

        <div class="row justify-content-center g-4">
          <div class="col-lg-10" in:fade={{ duration: 1000, delay: 200 }}>
            <div class="glass-card p-4 p-md-5 mb-4 text-center border-accent-subtle">
              <p class="lead fw-semibold mb-0">
                The Electrical Calculator is a fast, accurate, and completely client-side web utility that provides ten essential high-demand electrical calculations with results rounded to exactly five decimal places.
              </p>
            </div>
          </div>

          <div class="col-lg-10">
            <div class="row g-4">
              <div class="col-md-6" in:fly={{ x: -30, duration: 800, delay: 400 }}>
                <div class="glass-card p-4 h-100">
                  <div class="icon-box mb-3">
                    <i class="bi bi-person-workspace fs-3 text-accent"></i>
                  </div>
                  <p class="small line-height-lg">
                    Designed for electricians, electronics engineers, students, hobbyists, and technicians, this tool delivers instant, reliable answers for DC power, AC single-phase and three-phase power, all variations of Ohm’s Law, power dissipation in resistors, capacitor energy storage, and resonant frequency of LC circuits.
                  </p>
                  <hr class="opacity-10">
                  <div class="icon-box mb-3">
                    <i class="bi bi-shield-lock-fill fs-3 text-accent"></i>
                  </div>
                  <p class="small mb-0">
                    Every calculation runs entirely in your browser. There is no server, no tracking, no data collection, and no account required. The application is fully static and works offline once loaded, making it perfect for field work, classroom use, or anywhere internet access is limited or unavailable.
                  </p>
                </div>
              </div>

              <div class="col-md-6" in:fly={{ x: 30, duration: 800, delay: 600 }}>
                <div class="glass-card p-4 h-100">
                  <div class="icon-box mb-3">
                    <i class="bi bi-cpu fs-3 text-accent"></i>
                  </div>
                  <p class="small line-height-lg">
                    Precision is at the core of the design. All results are computed with full floating-point accuracy and then rounded to exactly five decimal places. This level of detail helps eliminate rounding errors when values are used in further calculations, ensuring professional-grade reliability.
                  </p>
                  <hr class="opacity-10">
                  <div class="icon-box mb-3">
                    <i class="bi bi-phone-vibrate fs-3 text-accent"></i>
                  </div>
                  <p class="small mb-0">
                    The clean, responsive interface features a single dropdown to select any of the ten calculations. Input fields adapt automatically, never exceeding five inputs, and results update in real time as you type. The tool uses Bootstrap for a modern, mobile-friendly layout.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-10 mt-4" in:fade={{ duration: 1000, delay: 800 }}>
            <div class="glass-card p-4 border-0" style="background: rgba(65, 34, 39, 0.03);">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <p class="small mb-md-0 opacity-75">
                    Built with SvelteKit and deployed as a static site on GitHub Pages, the Electrical Calculator prioritizes speed, simplicity, and privacy. It contains no external dependencies beyond Bootstrap and requires no installation. Simply open the page and start calculating with confidence.
                  </p>
                </div>
                <div class="col-md-4 text-center text-md-end">
                  <div class="p-2 px-3 rounded-pill d-inline-block fw-bold border border-accent text-accent" style="font-size: 0.8rem;">
                    High precision. Zero data sharing.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="calculations" class="py-5">
      <div class="container">
        <div class="text-center mb-5" in:fly={{ y: 20, duration: 800 }}>
          <h2 class="display-5 fw-bold text-gradient mb-3">Calculations We Cover</h2>
          <p class="lead opacity-75 mx-auto" style="max-width: 700px;">
            Ten practical, frequently used electrical formulas — all computed with extreme accuracy to five decimal places.
          </p>
          <div class="mx-auto bg-accent mt-3" style="width: 50px; height: 3px; border-radius: 2px;"></div>
        </div>

        <div class="row g-4">
          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 100 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-lightning-charge-fill text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">1. DC Power <span class="text-accent small ms-2">P = V × I</span></h5>
              </div>
              <div class="small opacity-75">
                <p>The DC Power formula calculates the electrical power in watts when voltage and current are known. This is one of the most fundamental calculations used in battery systems, solar installations, automotive electronics, and low-voltage circuit design. Our calculator instantly multiplies voltage by current and displays the result with five decimal places for maximum precision.</p>
                <p>Accurate power values help determine wire gauge requirements, fuse ratings, heat dissipation, and overall system efficiency. Small rounding errors in power calculations can lead to significant differences when scaling up to larger systems. The five-decimal precision ensures your results remain reliable for further engineering work.</p>
                <p class="mb-0">Simply enter voltage in volts and current in amperes. The result updates live as you type, allowing quick comparison of different operating conditions. Ideal for students learning basic electrical relationships and professionals verifying load requirements in the field.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 200 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-reception-4 text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">2. AC Single-Phase <span class="text-accent small ms-2">P = V × I × PF</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Single-phase AC power calculation includes the power factor to determine true power delivered to the load. This formula is widely used for household appliances, lighting circuits, and small motors. The calculator multiplies voltage, current, and power factor, then rounds the result to five decimal places.</p>
                <p>Power factor accounts for the phase difference between voltage and current. A lower power factor means more current is required to deliver the same useful power, increasing energy costs and heat in cables. Testing different power factor values helps optimize system efficiency.</p>
                <p class="mb-0">Enter voltage, current, and power factor (between 0 and 1). The tool provides instant feedback, making it easy to see how power factor affects real power consumption. Essential for electricians sizing circuits and engineers designing efficient AC systems.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 300 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-diagram-3-fill text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">3. Three-Phase Power <span class="text-accent small ms-2">P = √3 × V × I × PF</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Three-phase power is the standard for industrial motors, heavy machinery, and large commercial installations. The formula includes the square root of three because power is distributed across three phases. Our calculator handles the complex math internally and delivers the final result with five-decimal precision.</p>
                <p>Accurate three-phase calculations are critical for correct cable sizing, transformer selection, and protective device ratings. Even small errors can lead to overheating or inefficient operation.</p>
                <p class="mb-0">Input line voltage, line current, and power factor. The result updates instantly, allowing rapid comparison between different loads or power factors. Perfect for factory maintenance teams and electrical design engineers.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 400 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-activity text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">4. Ohm’s Law – Voltage <span class="text-accent small ms-2">V = I × R</span></h5>
              </div>
              <div class="small opacity-75">
                <p>This variation of Ohm’s Law calculates voltage when current and resistance are known. It is commonly used when verifying power supply output or checking voltage drop across components.</p>
                <p>Precise voltage calculations help ensure devices receive the correct operating voltage and prevent damage from over or under-voltage conditions. The five-decimal output maintains accuracy when these values are used in further calculations.</p>
                <p class="mb-0">Enter current in amperes and resistance in ohms. The calculator instantly shows the voltage in volts. Real-time updating makes it easy to test different scenarios and understand the direct relationship between current, resistance, and voltage.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 500 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-water text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">5. Ohm’s Law – Current <span class="text-accent small ms-2">I = V / R</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Calculate current flowing through a circuit when voltage and resistance are known. This is essential for determining how much current a device will draw or for sizing fuses and circuit breakers correctly.</p>
                <p>The calculator includes protection against division by zero and clearly displays an error message if resistance is entered as zero. Results are shown with five decimal places for high precision in sensitive electronic circuits.</p>
                <p class="mb-0">Enter voltage and resistance. The result updates live, helping students visualize how resistance affects current flow and assisting technicians during troubleshooting.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 600 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-speedometer2 text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">6. Ohm’s Law – Resistance <span class="text-accent small ms-2">R = V / I</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Determine resistance when voltage and current are measured. This mode is frequently used when verifying component values or diagnosing faulty resistors and loads.</p>
                <p>Accurate resistance calculation helps identify open circuits, short circuits, or degraded components. The tool prevents division by zero when current is zero and provides clear feedback.</p>
                <p class="mb-0">Input voltage and current to receive resistance in ohms with five decimal places. The real-time display makes it simple to compare measured values against expected specifications.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 700 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-thermometer-sun text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">7. Resistance Power (I) <span class="text-accent small ms-2">P = I² × R</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Calculate power dissipated as heat in a resistor when current and resistance are known. This formula is vital for selecting the correct wattage rating of resistors to prevent overheating.</p>
                <p>Because power is proportional to the square of the current, small increases in current cause large increases in heat. The calculator’s five-decimal precision helps you make safe design decisions and properly size heatsinks when needed.</p>
                <p class="mb-0">Enter current and resistance. Results update instantly, allowing quick testing of different operating conditions and ensuring components stay within safe thermal limits.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 800 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-box-arrow-in-down text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">8. Resistance Power (V) <span class="text-accent small ms-2">P = V² / R</span></h5>
              </div>
              <div class="small opacity-75">
                <p>This formula calculates power dissipation when voltage across the resistor and resistance value are known. It is especially useful when current is difficult to measure directly.</p>
                <p>The voltage-squared relationship means power increases dramatically with higher voltages. Accurate calculation prevents using underrated resistors that could fail under load.</p>
                <p class="mb-0">Enter voltage and resistance. The tool displays power in watts with five decimal places and protects against division by zero. Ideal for bench testing and circuit verification.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 900 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-battery-charging text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">9. Capacitor Energy <span class="text-accent small ms-2">E = ½ × C × V²</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Calculate the energy stored in a capacitor using capacitance and voltage. This is important for power supply design, backup systems, camera flashes, and pulsed circuits.</p>
                <p>Because energy depends on the square of voltage, doubling the voltage quadruples the stored energy. The calculator shows results in joules with five decimal places, helping determine discharge times and safe handling procedures.</p>
                <p class="mb-0">Enter capacitance in farads and voltage in volts. Real-time results make it easy to compare different capacitor and voltage combinations for optimal energy storage.</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6" in:fly={{ y: 30, duration: 800, delay: 1000 }}>
            <div class="glass-card p-4 h-100 border-0">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="icon-box shadow-sm"><i class="bi bi-broadcast-pin text-accent fs-4"></i></div>
                <h5 class="fw-bold mb-0">10. Resonant Frequency <span class="text-accent small ms-2">f = 1 / (2π√(L×C))</span></h5>
              </div>
              <div class="small opacity-75">
                <p>Compute the resonant frequency of an inductor-capacitor circuit. This formula is essential for radio frequency design, filters, oscillators, and tuned circuits.</p>
                <p>Precise frequency calculation ensures circuits operate at the intended frequency. Even small deviations can cause poor performance. The calculator delivers the result in hertz with five decimal places for high accuracy.</p>
                <p class="mb-0">Enter inductance in henries and capacitance in farads. The tool checks for positive values and updates the frequency instantly as you adjust component values.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-5 pt-3" in:fade={{ delay: 1200 }}>
          <div class="glass-card d-inline-block px-4 py-3 border-0">
            <p class="mb-0 opacity-75 fw-semibold">
              Need more depth? Explore examples and applications in the 
              <a href="{base}/blog" class="text-accent text-decoration-none border-bottom border-accent ms-1">Blog section</a>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="how-to-use" class="py-5">
      <div class="container">
        <div class="text-center mb-5" in:fly={{ y: 20, duration: 800 }}>
          <h2 class="display-5 fw-bold text-gradient mb-3">How to Use the Electrical Calculator</h2>
          <p class="lead opacity-75 mx-auto" style="max-width: 700px;">
            Using the Electrical Calculator is intentionally simple and fast. The entire process takes just a few seconds and requires no prior setup or technical knowledge.
          </p>
        </div>

        <div class="row justify-content-center position-relative">
          <div class="position-absolute top-50 start-50 translate-middle d-none d-lg-block opacity-10" 
              style="width: 70%; height: 2px; background: var(--color-accent); z-index: 0;"></div>

          <div class="col-lg-11">
            <div class="row g-4 justify-content-center text-center">
              
              <div class="col-md-4" in:fly={{ y: 30, duration: 800, delay: 200 }}>
                <div class="glass-card p-4 h-100 position-relative z-1 border-0">
                  <div class="step-badge mx-auto mb-4">1</div>
                  <h4 class="fw-bold mb-3">Select a Calculation</h4>
                  <p class="small opacity-75 mb-0">
                    Choose from the dropdown menu at the top of the page. Ten essential electrical formulas are available, covering power, Ohm’s Law, resistance-based power, capacitor energy, and resonant frequency.
                  </p>
                </div>
              </div>

              <div class="col-md-4" in:fly={{ y: 30, duration: 800, delay: 400 }}>
                <div class="glass-card p-4 h-100 position-relative z-1 border-0">
                  <div class="step-badge mx-auto mb-4">2</div>
                  <h4 class="fw-bold mb-3">Enter the Required Values</h4>
                  <p class="small opacity-75 mb-0">
                    The input fields will automatically adapt to the selected formula. Enter the numerical values using appropriate units (volts, amperes, ohms, farads, henries, etc.). You will never need more than five inputs.
                  </p>
                </div>
              </div>

              <div class="col-md-4" in:fly={{ y: 30, duration: 800, delay: 600 }}>
                <div class="glass-card p-4 h-100 position-relative z-1 border-0">
                  <div class="step-badge mx-auto mb-4">3</div>
                  <h4 class="fw-bold mb-3">View Instant Results</h4>
                  <p class="small opacity-75 mb-0">
                    The result appears immediately below the inputs and updates in real time as you type. Every answer is displayed with exactly five decimal places for maximum precision and professional reliability.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div class="col-lg-8 mt-5" in:fade={{ delay: 800 }}>
            <div class="p-4 rounded-4 text-center" style="background: rgba(65, 34, 39, 0.05); border: 1px dashed rgba(65, 34, 39, 0.2);">
              <p class="small mb-0 opacity-75 italic">
                The calculator handles edge cases gracefully, such as division by zero, and provides clear feedback when inputs are invalid. All calculations are performed locally in your browser with full floating-point precision before final rounding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" class="py-5">
      <div class="container">
        <div class="text-center mb-5" in:fly={{ y: 20, duration: 800 }}>
          <h2 class="display-5 fw-bold text-gradient mb-3">Frequently Asked Questions</h2>
          <div class="mx-auto bg-accent" style="width: 40px; height: 3px; border-radius: 2px;"></div>
        </div>
        
        <div class="accordion accordion-flush mx-auto custom-glass-accordion" id="faqAccordion" style="max-width: 800px;">
          
          <div class="accordion-item glass-card mb-3 border-0" in:fade={{ delay: 200 }}>
            <h2 class="accordion-header">
              <button class="accordion-button collapsed shadow-none fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                Is my data saved or sent anywhere?
              </button>
            </h2>
            <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body pt-0 opacity-75 small line-height-lg">
                No. The Electrical Calculator is completely stateless and runs entirely in your browser. No data is ever saved, tracked, or transmitted to any server.
              </div>
            </div>
          </div>
          
          <div class="accordion-item glass-card mb-3 border-0" in:fade={{ delay: 300 }}>
            <h2 class="accordion-header">
              <button class="accordion-button collapsed shadow-none fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                Does it require an internet connection?
              </button>
            </h2>
            <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body pt-0 opacity-75 small line-height-lg">
                Only for the initial page load. After that, the calculator works fully offline, making it ideal for field use or areas with limited connectivity.
              </div>
            </div>
          </div>
          
          <div class="accordion-item glass-card mb-3 border-0" in:fade={{ delay: 400 }}>
            <h2 class="accordion-header">
              <button class="accordion-button collapsed shadow-none fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
                Why are results shown to five decimal places?
              </button>
            </h2>
            <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body pt-0 opacity-75 small line-height-lg">
                Five-decimal precision ensures maximum accuracy and reduces cumulative rounding errors when values are used in subsequent calculations. This level of detail is especially important for professional and educational work.
              </div>
            </div>
          </div>
          
          <div class="accordion-item glass-card mb-3 border-0" in:fade={{ delay: 500 }}>
            <h2 class="accordion-header">
              <button class="accordion-button collapsed shadow-none fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
                Can I use the calculator on mobile devices?
              </button>
            </h2>
            <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body pt-0 opacity-75 small line-height-lg">
                Yes. The interface is fully responsive and works smoothly on smartphones, tablets, and desktop browsers.
              </div>
            </div>
          </div>
          
          <div class="accordion-item glass-card border-0" in:fade={{ delay: 600 }}>
            <h2 class="accordion-header">
              <button class="accordion-button collapsed shadow-none fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
                How accurate are the calculations?
              </button>
            </h2>
            <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body pt-0 opacity-75 small line-height-lg">
                All formulas use standard mathematical definitions and JavaScript’s full floating-point precision internally. Final results are rounded to exactly five decimal places as requested.
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>

  </div>
</div>

<style>
  .glass-select-container {
    max-width: 600px;
    margin: 0 auto;
    --glow-opacity: 0.05;
  }

  .tracking-widest {
    letter-spacing: 0.15em;
    font-size: 0.75rem;
  }

  .icon-pulse {
    display: flex;
    animation: rotateGear 10s linear infinite;
  }

  @keyframes rotateGear {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .select-wrapper {
    z-index: 1;
  }

  /* The Select Input */
  .glass-select {
    background: rgba(255, 255, 255, 0.03) !important;
    backdrop-filter: blur(15px) saturate(180%);
    -webkit-backdrop-filter: blur(15px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 16px;
    padding: 1.1rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    color: inherit;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    cursor: pointer;
    appearance: none;
    z-index: 2;
    position: relative;
  }

  /* Dropdown Options Styling */
  .glass-select option {
    font-weight: normal;
  }

  :global([data-bs-theme="dark"]) .glass-select option {
    background-color: #121212;
    color: #e0e0e0;
  }

  :global([data-bs-theme="light"]) .glass-select option {
    background-color: #ffffff;
    color: #212529;
  }

  /* Hover & Interaction */
  .glass-select:hover {
    background: rgba(255, 255, 255, 0.07) !important;
    border-color: rgba(65, 34, 39, 0.4) !important;
    transform: translateY(-3px) scale(1.01);
  }

  .glass-select:active {
    transform: translateY(-1px) scale(0.99);
  }

  /* Focus States */
  .glass-select:focus {
    background: rgba(255, 255, 255, 0.1) !important;
    border-color: var(--color-accent) !important;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2) !important;
  }

  /* Animated Focus Line */
  .select-focus-line {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 3px;
    background: var(--color-accent);
    transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s;
    transform: translateX(-50%);
    border-radius: 10px;
    pointer-events: none;
    z-index: 3;
    opacity: 0;
  }

  .glass-select:focus + .select-focus-line {
    width: 60%;
    opacity: 1;
    box-shadow: 0 0 20px var(--color-accent);
  }

  /* Background Glow Effect */
  .select-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 110%;
    height: 120%;
    background: radial-gradient(circle, var(--color-accent) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    opacity: 0;
    filter: blur(40px);
    transition: opacity 0.8s ease;
    z-index: 0;
    pointer-events: none;
  }

  .glass-select:focus ~ .select-glow {
    opacity: var(--glow-opacity);
  }

  /* Custom Dropdown Chevron Styling */
  .form-select.glass-select {
    background-position: right 1.25rem center;
    background-repeat: no-repeat;
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23412227' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
    padding-right: 3.5rem;
  }

  :global([data-bs-theme="dark"]) .form-select.glass-select {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23ff4d4d' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
    --glow-opacity: 0.15;
  }
</style>