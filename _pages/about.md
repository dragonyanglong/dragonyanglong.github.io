---
layout: default
title: "Home"
permalink: /
description: "The Yang Group at Tongji University studies how local atomic structure shapes materials properties."
header:
  image: research/ssrf.jpg
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<main class="group-home" id="main">
  <section class="group-hero" aria-labelledby="home-heading">
    <div class="group-hero__copy">
      <h1 id="home-heading">Materials at the<br>atomic scale</h1>
      <p>We study how local atomic structure shapes materials properties using diffraction, electron microscopy, and computation.</p>
      <div class="group-hero__actions">
        <a class="group-button" href="{{ '/research/' | relative_url }}">Explore our research <span aria-hidden="true">&rarr;</span></a>
        <a class="group-link" href="{{ '/people/' | relative_url }}">Meet the group <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
    <figure class="group-hero__figure">
      <img src="{{ '/images/research/ssrf.jpg' | relative_url }}" width="2710" height="1544" fetchpriority="high" alt="Aerial view of the Shanghai Synchrotron Radiation Facility">
      <figcaption>Shanghai Synchrotron Radiation Facility</figcaption>
    </figure>
  </section>

  <section class="site-container home-section" aria-labelledby="research-heading">
    <div class="home-section__heading">
      <h2 id="research-heading">Research</h2>
      <a class="group-link" href="{{ '/research/' | relative_url }}">All research directions <span aria-hidden="true">&rarr;</span></a>
    </div>
    <div class="research-topics">
      <article>
        <h3><a href="{{ '/research/#experiment' | relative_url }}">Local structure characterization</a></h3>
        <p>We develop atomic pair distribution function (PDF) and atomic electron tomography (AET) methods to probe structure at the sub-nanometer scale.</p>
      </article>
      <article>
        <h3><a href="{{ '/research/#materials' | relative_url }}">Functional materials</a></h3>
        <p>We investigate how local atomic arrangements influence thermoelectric, energy-storage, and nanoscale materials.</p>
      </article>
      <article>
        <h3><a href="{{ '/research/#computation' | relative_url }}">Data-driven modeling</a></h3>
        <p>We use machine learning and data mining to improve how we model and interpret atomic structures.</p>
      </article>
    </div>
  </section>

  <section class="home-updates" aria-labelledby="news-heading">
    <div class="site-container home-section home-updates__inner">
      <div>
        <h2 id="news-heading">Latest news</h2>
        <a class="group-link" href="{{ '/news/' | relative_url }}">View all news <span aria-hidden="true">&rarr;</span></a>
      </div>
      <ul class="news-list">
        {% for post in site.posts limit:3 %}
          {% include group-news-item.html %}
        {% endfor %}
      </ul>
    </div>
  </section>

  <section class="site-container home-section home-team" aria-labelledby="team-heading">
    <img src="{{ '/images/people/total.jpg' | relative_url }}" width="1933" height="1278" loading="lazy" alt="Members of the Yang Group">
    <div>
      <h2 id="team-heading">The Yang Group</h2>
      <p>Led by Prof. Long Yang at Tongji University, our group studies crystalline, non-crystalline, and nanocrystalline materials. We combine synchrotron X-ray, neutron, and electron experiments with computation.</p>
      <div class="home-team__links">
        <a class="group-link" href="{{ '/people/' | relative_url }}">Group members <span aria-hidden="true">&rarr;</span></a>
        <a class="group-link" href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>

  <section class="home-join" id="join" aria-labelledby="join-heading">
    <div class="site-container home-section home-join__inner">
      <div>
        <h2 id="join-heading">Join the group</h2>
        <p>To apply, email Prof. Long Yang with your CV.</p>
        <a class="group-button" href="mailto:{{ site.author.email }}">Email Prof. Yang <span aria-hidden="true">&rarr;</span></a>
      </div>
      <ul>
        <li>We welcome master’s and doctoral applicants interested in physics, materials science, and data science from any academic background.</li>
        <li>We offer competitive compensation for postdocs, assistant researchers, and research assistants with backgrounds in physics, materials science, or chemistry.</li>
        <li>Undergraduates are welcome and are encouraged to publish their research. Group members regularly visit national research facilities around the world to conduct experiments.</li>
      </ul>
    </div>
  </section>
</main>
