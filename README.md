# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> SAMA CSF Assessment

<!-- film -->
![Ten seconds of the assessment: an invented bank answers the last question it had left, then sees its result and what is below the minimum](docs/about/flow-en.gif)

Measure your maturity against the Saudi Central Bank’s framework and see where you fall short.

**[Open it](https://siteq8.github.io/sama-csf-assessment/)** | [How it works](https://siteq8.github.io/sama-csf-assessment/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

58 questions, in Arabic and English, for measuring the cybersecurity maturity of a financial institution against the Cyber Security Framework of the Saudi Central Bank (SAMA). Each answer is a level from 0 to 5. The result shows the average of each domain, every answer at a glance, and what falls below level 3, the minimum the framework requires.

## Use it

Visit the site, or clone the repository and open `docs/index.html`. There is nothing to install.

1. Choose the full assessment, the quick one, or a single domain.
2. Give each question a level, with a note or the evidence if you like.
3. Read the result, press any square to go back to its question, and print the report or save it as PDF.

Answers are kept in the browser's own storage, so you can close the page and go on later. Nothing is sent to a server.

## What it asks

| Domain | Questions | Topics |
| --- | --- | --- |
| Cybersecurity leadership and governance | 19 | Strategy, policy, governance, awareness, training, roles with their indicators and reports |
| Cybersecurity risk management and compliance | 11 | Risk management from identification to review, compliance with regulation and standards |
| Cybersecurity operations and technology | 20 | Access, assets, change, infrastructure, event and incident management |
| Third party cybersecurity | 8 | Contracts and vendors, cloud |

The quick assessment takes the first four questions of each domain, 16 in all.

| Level | Name | الاسم |
| --- | --- | --- |
| 0 | Non-existent | غير موجود |
| 1 | Ad hoc | غير منتظم |
| 2 | Repeatable but informal | متكرر وغير رسمي |
| **3** | **Structured and formalized, the required minimum** | **منظم ورسمي، وهو الحد الأدنى المطلوب** |
| 4 | Managed and measurable | مدار وقابل للقياس |
| 5 | Adaptive | متكيف |

A domain is the average of its answers, and the overall figure is the average of the domains that have any.

## The mapping

Every question carries the number of its subdomain in the framework, and points to references in one named edition of each standard: all 58 to ISO/IEC 27001:2022, 54 to NIST CSF 2.0, 32 to the CIS Controls v8.1, 2 to PCI DSS v4.0.1, and one each to SWIFT CSCF v2026 and to ECC-2:2024, the Essential Cybersecurity Controls of the Saudi National Cybersecurity Authority. The matches are the author's own reading, for guidance.

The framework has 32 subdomains and the questions touch 17 of them. There are none on project management, cybersecurity reviews and audits, human resources, physical security, architecture, application security, cryptography, bring your own device, secure disposal, payment systems, electronic banking, threat management, vulnerability management and outsourcing.

## Limits

- It is for learning. It is not affiliated with or endorsed by the Saudi Central Bank, its result does not prove compliance, and it does not replace a professional audit.
- The questions are the author's own reading of the framework and do not cover every requirement in it. Some figures in them are the tool's own: a review of access every quarter, one year of logs, a yearly test of the incident plan and notice from suppliers within 24 hours. There the framework says periodically, or gives no figure. The reference is the [text the bank publishes](https://rulebook.sama.gov.sa/node/3837), issued in May 2017.

## Work on it

It is plain HTML, CSS and JavaScript with no build step and no outside scripts.

| File | What it holds |
| --- | --- |
| `docs/questions.js` | The scale, the domains, and the questions in both languages with their references |
| `docs/app.js` | The assessment, the result and the mapping |
| `docs/index.html`, `docs/style.css` | The page and its look |

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md).

## بالعربية

<div dir="rtl">

<!-- film-ar -->
![عشر ثوان من التقييم، مصرف مختلق يجيب عن آخر سؤال بقي عليه ثم تظهر نتيجته وما هو دون الحد الأدنى](docs/about/flow.gif)

قس نضج مؤسستك على إطار البنك المركزي السعودي واعرف أين تقل عن الحد الأدنى.

**[افتحها](https://siteq8.github.io/sama-csf-assessment/)** | [شرحها](https://siteq8.github.io/sama-csf-assessment/about/)
<!-- /film-ar -->

في الأداة 58 سؤالا بالعربية والإنجليزية عن إطار الأمن السيبراني الصادر عن البنك المركزي السعودي، ولكل إجابة مستوى من صفر إلى خمسة، ثم تبين النتيجة متوسط كل مجال وما يقل عن المستوى الثالث وهو الحد الأدنى المطلوب، وتبقى إجاباتك في متصفحك ولا ترسل إلى أي خادم.

</div>

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

In my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), readers answer these questions for their own institution in the chapter on financial services, and the chapter on laws and standards explains the scale from 0 to 5. The supplier questions return in the chapter on cloud security, and the incident questions in the one on security operations.

SAMA CSF Assessment is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل الحوكمة من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) يجيب القارئ عن هذه الأسئلة في مؤسسته ويقيسها بالمقياس نفسه من صفر إلى خمسة، ثم تعود أسئلة الموردين في فصل السحابة وأسئلة الحوادث في فصل الاستجابة.

&rlm;SAMA CSF Assessment من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT. See [LICENSE](LICENSE).
