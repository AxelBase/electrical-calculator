<script lang="ts">
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Mastering DC Power Calculations with Precision', 
      description: 'Learn how to quickly compute DC power using Voltage and Current with our tool’s 5-decimal accuracy.'
    },
    { 
      href: '/blog/posts/post2', 
      title: 'Understanding AC Single-Phase and Three-Phase Power Formulas', 
      description: 'Deep dive into real-world power calculations including Power Factor and √3 handling.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Ohm’s Law Explained: Voltage, Current, and Resistance', 
      description: 'Explore all three variations of Ohm’s Law. Discover why our calculator shows results to 5 decimal places.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Power from Resistance: Using I²R and V²/R Formulas', 
      description: 'Practical guide to calculating power dissipation in resistors for circuit design and safety.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Capacitor Energy Storage: How Much Energy Is Really Stored?', 
      description: 'Understand the formula E = ½CV² and why precise voltage and capacitance inputs matter.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Calculating Resonant Frequency in LC Circuits', 
      description: 'Master the formula f = 1/(2π√(LC)). Learn how to avoid calculation mistakes for tuning circuits.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Tips for Maximum Accuracy When Using the Calculator', 
      description: 'Best practices for inputting values, understanding units, and handling edge cases like division by zero.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase Electrical Insights</title>
  <meta name="description" content="Practical guides and tips for using the Electrical Calculator’s high-precision formulas." />
</svelte:head>

<div class="container py-5 blog-index">
  <header class="blog-header text-center mb-5" in:fly={{ y: -20, duration: 600 }} style="padding-top: 100px;">
    <h1 class="display-4 fw-bold mb-3 text-gradient">⚡ Electrical Insights</h1>
    <p class="lead opacity-75 mx-auto text-main" style="max-width: 700px;">
      Deep dives into electrical engineering formulas, precision computing, and practical circuit guides.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 30, duration: 500, delay: i * 100 }}>
        <a href="{base}{post.href}" class="glass-card post-card h-100 text-decoration-none d-block">
          <div class="card-body d-flex flex-column p-4">
            <div class="category-tag mb-3">Technical Guide</div>
            <h2 class="post-title h5 fw-bold mb-3">{post.title}</h2>
            <p class="post-description flex-grow-1 small">{post.description}</p>
            
            <div class="mt-4 d-flex align-items-center justify-content-between">
              <span class="read-more fw-bold small text-uppercase tracking-wider">Read Guide</span>
              <div class="arrow-circle">
                <i class="bi bi-arrow-right-short"></i>
              </div>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    max-width: 1200px;
    position: relative;
    z-index: 1;
  }

  .text-main {
    color: var(--color-text-main);
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  /* Post Card Overrides for AxelBase theme */
  .post-card {
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    border-radius: 24px;
    color: var(--color-text-main);
    display: flex;
    flex-direction: column;
  }

  .post-card:hover {
    border-color: var(--color-accent) !important;
    background: var(--glass-bg); /* Reinforce the glass look */
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(65, 34, 39, 0.1);
  }

  .category-tag {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--color-accent);
    font-weight: 800;
  }

  .post-title {
    color: var(--color-text-main);
    line-height: 1.4;
    transition: color 0.3s ease;
  }

  .post-card:hover .post-title {
    color: var(--color-accent);
  }

  .post-description {
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .read-more {
    color: var(--color-text-main);
    letter-spacing: 1px;
  }

  .arrow-circle {
    width: 36px;
    height: 36px;
    background: var(--color-accent);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.4s ease;
    font-size: 1.2rem;
  }

  .post-card:hover .arrow-circle {
    transform: translateX(8px);
    background: var(--color-accent-hover);
    box-shadow: 0 0 15px var(--color-accent);
  }

  .tracking-wider {
    letter-spacing: 0.1rem;
  }
</style>