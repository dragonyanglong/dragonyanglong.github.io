---
layout: archive
title: "People"
permalink: /people/
author_profile: false
students:
  - name: Changyuan Li (李昌源)
    photo: lichangyuan.png
    education:
      - 2023–present · Ph.D., Tongji University
      - 2020–2023 · M.S., NUAA
      - 2016–2020 · B.S., Hunan University
  - name: Yueyue Cheng (程悦悦)
    photo: chengyueyue.jpeg
    education:
      - 2024–present · Ph.D., Tongji University
      - 2020–2024 · B.S., Soochow University
  - name: Hai Qiao (乔海)
    photo: qiaohai.png
    education:
      - 2021–present · B.S., Tongji University
  - name: Jie Zhou (周杰)
    photo: zhoujie.png
    education:
      - 2021–present · B.S., Tongji University
  - name: Haoyu Pan (潘昊宇)
    photo: panhaoyu.jpeg
    education:
      - 2025–present · M.S., Tongji University
      - 2021–2025 · B.S., Fuzhou University
  - name: Xuyang Li (李旭阳)
    photo: lixuyang.jpeg
    education:
      - 2025–present · M.S., Tongji University
      - 2021–2025 · B.S., Fuzhou University
  - name: Yibo Li (李怡博)
    photo: liyibo.jpg
    education:
      - 2026–present · M.S., Tongji University
      - 2022–2026 · B.S., Luoyang Institute of Science and Technology
  - name: Jingying Hu (胡静莹)
    photo: hujingying.jpg
    education:
      - 2026–present · M.S., Tongji University
      - 2022–2026 · B.S., China University of Mining and Technology
---

<figure class="group-photo">
  <img src="{{ '/images/people/total.jpg' | relative_url }}" width="1933" height="1278" alt="Members of the Yang Group">
</figure>

<section class="people-section" aria-labelledby="pi-heading">
  <h2 id="pi-heading">Principal Investigator</h2>
  <div class="group-pi">
    <img src="{{ '/images/people/yanglong.jpeg' | relative_url }}" loading="lazy" alt="Long Yang">
    <div>
      <h3>Long Yang (杨龙)</h3>
      <p>Assistant Professor<br>{{ site.author.bio }}</p>
      <p>Prof. Yang received his B.S. in Optics from Fudan University in 2015 and his M.S. and Ph.D. in Materials Science and Engineering from Columbia University in 2016 and 2021 under the supervision of Prof. Simon Billinge. He was a postdoctoral researcher in Prof. Jianwei Miao’s group at UCLA before joining Tongji University as a tenure-track Assistant Professor in 2022.</p>
      <p>Prof. Yang has published papers in materials science and physics and contributed book chapters to Elsevier. He is an inaugural member of the Chinese Crystallographic Society’s committee on local structure and total scattering and a lead developer of <a href="https://pdfitc.org">PDFitc</a>, <a href="https://addie.ornl.gov">ADDIE</a>, and the new version of <a href="https://www.diffpy.org/products/pdfgui.html">PDFgui</a>.</p>
      <div class="profile-links">
        <a href="mailto:{{ site.author.email }}">Email</a>
        <a href="https://mif.tongji.edu.cn/info/1378/1038.htm">Tongji profile</a>
        <!-- <a href="{{ '/cv/' | relative_url }}">CV</a> -->
      </div>
    </div>
  </div>
</section>

<section class="people-section" aria-labelledby="students-heading">
  <h2 id="students-heading">Students</h2>
  <ul class="people-grid">
    {% for student in page.students %}
      <li>
        <img src="{{ '/images/people/' | append: student.photo | relative_url }}" loading="lazy" alt="">
        <h3>{{ student.name }}</h3>
        <ul>
          {% for entry in student.education %}
            <li>{{ entry }}</li>
          {% endfor %}
        </ul>
      </li>
    {% endfor %}
  </ul>
</section>

<section class="people-section" aria-labelledby="alumni-heading">
  <h2 id="alumni-heading">Alumni</h2>
  <ul class="group-alumni">
    <li>Te Kang (康特, 2023 B.S., 2026 M.S.) · Engineer in industry</li>
    <li>Shiqi Li (李施奇, 2025 B.S.) · M.S. candidate at Tsinghua University</li>
    <li>Ping Sun (孙萍, 2025 B.S.) · M.S. candidate at the University of Science and Technology of China</li>
    <li>Zuke Xiao (肖祖柯, 2025 B.S.) · M.S. candidate at Tongji University</li>
    <li>Jie Dong (董杰, 2024 B.S.) · Ph.D. candidate at Zhejiang University</li>
    <li>Guanqing Chen (陈关清, 2023 B.S.) · M.S. candidate at Xiamen University</li>
  </ul>
  <a class="group-link" href="{{ '/#join' | relative_url }}">Join the group <span aria-hidden="true">&rarr;</span></a>
</section>
