<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="SAMA CSF Assessment">
  </picture>
</p>
<!-- /logo -->

# SAMA CSF Assessment

58 questions, in Arabic and English, for measuring the cybersecurity maturity of a financial institution against the Cyber Security Framework of the Saudi Central Bank (SAMA). Each answer is a level from 0 to 5. The result shows the average of each domain, every answer at a glance, and what falls below level 3, the minimum the framework requires.

أداة بالعربية والإنجليزية فيها 58 سؤالا عن إطار الأمن السيبراني الصادر عن البنك المركزي السعودي، ولكل إجابة مستوى من صفر إلى خمسة، ثم تبين النتيجة متوسط كل مجال وما يقل عن المستوى الثالث وهو الحد الأدنى المطلوب.

Open it at **https://siteq8.github.io/sama-csf-assessment/**

![The result of a sample assessment in Arabic](docs/about/shot-ar.webp)

## Use it

Visit the site, or clone the repository and open `docs/index.html`. There is nothing to install.

1. Choose the full assessment, the quick one, or a single domain.
2. Give each question a level, with a note or the evidence if you like.
3. Read the result, press any square to go back to its question, and print the report or save it as PDF.

Answers are kept in the browser's own storage, so you can close the page and go on later. Nothing is sent to a server.

## What it asks

| Domain | Questions | Topics |
| --- | --- | --- |
| Cybersecurity leadership and governance | 15 | Strategy, policy, governance structure, awareness |
| Cybersecurity risk management and compliance | 15 | Risk assessment and treatment, compliance with standards, metrics and reporting |
| Cybersecurity operations and technology | 20 | Access, assets, change, infrastructure, event and incident management |
| Third party cybersecurity | 8 | Supplier assessment, contracts, monitoring, cloud |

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

Every question points to references in other standards: 49 of them to ISO/IEC 27001, 30 to NIST CSF, 23 to the CIS Controls, and one each to PCI DSS, SWIFT CSP and the Essential Cybersecurity Controls of the Saudi National Cybersecurity Authority. They are a guide. Some of the numbers come from earlier editions of these standards, so check them against the edition you work with.

## Limits

- It is for learning. It is not affiliated with or endorsed by the Saudi Central Bank, its result does not prove compliance, and it does not replace a professional audit.
- The questions are the author's own reading of the framework and do not cover every requirement in it. The reference is the [text the bank publishes](https://rulebook.sama.gov.sa/en/entiresection/4498).

## Work on it

It is plain HTML, CSS and JavaScript with no build step and no outside scripts.

| File | What it holds |
| --- | --- |
| `docs/questions.js` | The scale, the domains, and the questions in both languages with their references |
| `docs/app.js` | The assessment, the result and the mapping |
| `docs/index.html`, `docs/style.css` | The page and its look |

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md).

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

SAMA CSF Assessment is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When the Saudi Central Bank changes its framework the questions are revised first, and the book’s Saudi examples follow. It adds:

- A scale from 0 to 5, with the minimum the bank requires marked on it (chapter 4, Laws, Regulations, and Standards)
- Eight questions about suppliers and cloud services (chapter 8, Network and Cloud Security, Residency and Sovereignty)
- Questions on the Saudi Central Bank’s requirements that readers answer for their own institution (chapter 17, Financial Services Security)
- Four questions on the incident response plan and how it is tested (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/sama-csf-assessment/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

58 سؤالا بالعربية والإنجليزية تقيس بها المؤسسة المالية نضج أمنها السيبراني وفق إطار البنك المركزي السعودي، وترى أين تقل عن الحد الأدنى.

أعدها [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

إذا عدل البنك المركزي السعودي إطاره تراجع الأسئلة أولا، ثم تحدث أمثلة الكتاب عن السعودية.

- أسئلة بالعربية عن متطلبات البنك المركزي السعودي يجيب عنها القارئ عن مؤسسته (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- مقياس من صفر إلى خمسة، وعلامة الحد الأدنى الذي يطلبه البنك (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- ثمانية أسئلة عن الموردين والخدمات السحابية (الفصل 10، أمن الحوسبة السحابية)
- أربعة أسئلة عن خطة الاستجابة للحوادث واختبارها (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)

في [صفحة عن الأداة](https://siteq8.github.io/sama-csf-assessment/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).
