<div align="center">

<h1>OGSAR</h1>

<h3>Obligation-Guided Set-Aware Retrieval for Auditing Decision-Material Evidence in Public Filings</h3>

<p>Yixi Zhou<sup>*</sup>, Jiayi Yin<sup>*</sup>, Xiangyi He, Zhiqiao Guo, Yi Song, and Haipeng Zhang<sup>†</sup></p>

<p><sup>*</sup> Equal contribution &nbsp; · &nbsp; <sup>†</sup> Corresponding author</p>

<p>
  <img src="assets/badges/venue.svg" alt="AAAI 2027 FrontierIR Workshop">
  <a href="https://xanderzhou2022.site/AAAI2027_OGSAR/assets/paper.pdf"><img src="assets/badges/paper.svg" alt="PDF Paper"></a>
  <a href="https://xanderzhou2022.site/AAAI2027_OGSAR/"><img src="assets/badges/project.svg" alt="Project Page"></a>
</p>

<p><strong>OGSAR checks which disclosures a financial question requires, then trades redundant passages for missing evidence within the same budget.</strong></p>

<a href="https://xanderzhou2022.site/AAAI2027_OGSAR/"><img src="assets/overview.png" width="800" alt="OGSAR turns a question about a 10-K or 10-Q filing into an evidence checklist, retrieves and labels candidate passages, selects a set, then checks for omissions and revises the selection."></a>

</div>

## Overview

Did a company meet its loan covenant? An assistant can cite the reported ratio accurately and still miss the threshold needed to answer. Decision-Material Evidence Retrieval (D-MER) turns each question into a checklist of evidence requirements, called obligations. Reviewers identified 971 obligations across 160 questions about U.S. SEC filings and marked the groups of passages that satisfy them. Of those groups, 67.6% require two or three passages together.

The earlier title was *Grounded but Incomplete: Decision-Material Evidence Retrieval for AI Assistants for Public Filings*.

## One repair pass raised full coverage from 82 to 93 questions

At a budget of 20 passages, OGSAR with repair retrieved every required disclosure for 58.13% of questions, up from 51.25% in a single pass. At 10 passages, repair led all methods using predicted obligations, reaching 20.00% compared with 12.50% for Completion-Aware selection.

## Citation

```bibtex
@inproceedings{zhou-etal-2027-ogsar,
  title = {{OGSAR}: Obligation-Guided Set-Aware Retrieval for Auditing Decision-Material Evidence in Public Filings},
  author = {Zhou, Yixi and Yin, Jiayi and He, Xiangyi and Guo, Zhiqiao and Song, Yi and Zhang, Haipeng},
  booktitle = {Second Workshop on New Frontiers in Information Retrieval (FrontierIR) at AAAI 2027},
  year = {2027},
  month = feb,
  address = {Montreal, Canada},
  url = {https://xanderzhou2022.site/AAAI2027_OGSAR/}
}
```
