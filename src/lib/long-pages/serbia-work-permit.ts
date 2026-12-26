// Serbia work permit (long service page, 2,500+ words). Written 26 Dec 2026 from official pages opened that day:
//   Portal for Foreigners (welcometoserbia.gov.rs), Government of Serbia:
//     "Information about the Single Permit" (decision within 15 days of a properly completed request, 36 months, foreigner or
//       employer applies, biometric document, extension until the expiry date);
//     "Residence and work permit" (visa D for employment for visa-regime passports, at most 180 days, single permit only
//       electronically, grounds of employment, labour market test started by the employer, work without a permit up to 90 days
//       in 180 for listed cases);
//     "D visa, purpose of stay: Employment", last updated 26.12.2026 (document list for the employment contract ground);
//     "Detailed information on the visa D documentation", last updated 25.12.2026 (verified invitation letter, photo, power of
//       attorney, landlord statement and the 24-hour report, no proof of funds or health insurance for employment);
//     "Help" pages of the portal and of eForeigner (visa D fee EUR 50 paid in dinars, single permit RSD 430 + RSD 22,770,
//       payment only on the portal, eID and eGovernment accounts, "Working with Foreign Citizens" role, eDatabox, visa sticker,
//       visa D for employment also allows work for up to 180 days, change of employer, three years, 18 or older);
//     "Temporary residence", last updated 26.12.2026 (same basis as the visa, passport three months longer, biometrics in
//       person at the police, certificate of the started procedure, reasons for rejection, extension window);
//     "Approval and extension of temporary residence", "Change of residence basis", "Registration upon arrival",
//       "Obligations of employers", "How to attract foreign citizens to work in Serbia", "Answers to frequent and complex
//       questions", "Permanent residence: explanation of the required documentation and fees" (last updated 25.12.2026).
//   Ministry of Interior of Serbia (mup.gov.rs): "Temporary residence" and "Information" (electronic only as of 1 February
//     2024, documents for the employment ground, 90-day redundancy certificate, labour market test ID, apply during the visa's
//     validity or from abroad when no visa D is needed, three years, long-stay visa 90 to 180 days).
//   National Employment Service (nsz.gov.rs): "Employment of Foreigners in the Republic of Serbia" (assessment, vacancy
//     registration form at most 60 days before the request, change of employer decided within 10 days, RSD 430, new contract
//     within 30 days, the employment ends when the permit expires).
//   Ministry of Foreign Affairs of Serbia (mfa.gov.rs): "Visa requirements" (visa C and D, apply at a mission or online, general
//     documents, entry with a valid Schengen, UK, EU or US visa: UAE residence permits are not in that rule), "Visa regime" (list
//     by state) and the page for the United Arab Emirates (UAE citizens: no visa for up to 90 days in six months).
//   Embassy of Serbia in Abu Dhabi (abudhabi.mfa.gov.rs): "Contact" (consular hours, appointment through eConsulate), "Consulates"
//     and "Honorary consulates" (both empty), "Price list of consular services" (opened, but no amounts were shown).
//   eConsulate (euprava.gov.rs/ekonzulat): appointment booking for consular services at Serbian missions.
//   Tax Administration of Serbia (purs.gov.rs), notice of 1 July 2026: the request fee is 430 dinars from 1 July 2026.
//   European Commission (enlargement.ec.europa.eu), Serbia: "Membership status: candidate country".
//   Serbian Business Registers Agency (apr.gov.rs), "Searches": register data is public; the companies search is in Serbian.
// Not stated because no official page opened today gives it: a decision time for the visa D, the visa D fee in dirhams, how
//   the embassy takes payment, the appeal deadline after a refusal, a minimum wage figure, fines for working without a permit.
// The step-by-step country guide is the blog post /2026/12/19/serbia-work-permit-from-dubai/ ; this page is the service page.
//   The guide was corrected on 26 Dec 2026 where the portal contradicts it (a visa D for employment also allows work for up to
//   180 days; no health insurance proof for the employment visa). Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-26',
  lead: `A Serbia work permit is today the single permit: one biometric card that covers both temporary residence and work in Serbia, for up to three years. The application is made only online, on Serbia's Portal for Foreigners, by you or by your Serbian employer. If your passport needs a visa for Serbia, you first get a long-stay visa D for employment, which costs EUR 50 as of December 2026. Efficient Group of Companies checks your offer against the published rules and prepares your side of the file in Dubai.`,
  sections: [
    {
      h: `Serbia work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `One permit: Serbia's Ministry of Interior says that since 1 February 2024 the single permit for temporary residence and work is requested only electronically, on the Portal for Foreigners (welcometoserbia.gov.rs).`,
        `Who applies: you, or the employer on your behalf. An employer can file for a group of workers through an authorised person.`,
        `Visa first, for most UAE residents: if your passport is under Serbia's visa regime, you need a visa D on the basis of employment. A UAE residence permit does not replace it.`,
        `Visa fee: EUR 50, paid in Serbian dinars at the middle exchange rate of the National Bank of Serbia, according to the portal's help page.`,
        `Permit fee: RSD 430 for the request and RSD 22,770 for the approval of the single permit, paid on the portal at the last step.`,
        `Decision time: the portal says a single permit request is resolved within 15 days of a properly completed request. It gives no time for the visa D.`,
        `Validity: up to three years, and it can be extended for the same period.`,
        `Working on the visa: the portal's help page says a visa D issued for employment allows entry, stay and work for up to 180 days. To stay longer in the same job you need the single permit.`,
        `Not the EU: the European Commission lists Serbia as a candidate country, not a member. A Serbian permit is for work in Serbia only.`,
      ],
    },
    {
      h: `Who is our Serbia work permit service for?`,
      list: [
        `UAE residents who already hold a job offer from an employer in Serbia and want it checked before they resign or pay anything.`,
        `Applicants whose employer is ready to file and who need their own documents prepared, translated and scanned correctly.`,
        `People who must apply for the visa D from the UAE and want the file built for the online portal or for the Embassy of Serbia in Abu Dhabi.`,
        `Workers who are unsure whether the offer is employment, a posting by a foreign company or self-employment, because each has its own document list.`,
        `Applicants who need their UAE paperwork closed properly before they travel.`,
      ],
      note: `We work for the applicant, from Dubai. We are a private consultancy: not an employer or sponsor in Serbia, not a recruiter for jobs overseas and not a government office. We do not sell job offers. For the country's rules explained stage by stage, read our <a href="/2026/12/19/serbia-work-permit-from-dubai/">Serbia work permit guide</a>.`,
    },
    {
      h: `What exactly is the Serbian single permit?`,
      p: `"Work permit" is everyday language. The Portal for Foreigners and the Ministry of Interior describe one document, the single permit for temporary residence and work, and several grounds on which it is issued:`,
      list: [
        `Employment in the narrow sense: an employment contract, or another contract under Serbia's Labour Law, with a Serbian employer. This is the route for most job offers.`,
        `Self-employment: for a person who registers their own business in Serbia.`,
        `Referred (posted) person: a worker sent by a foreign employer under a business and technical cooperation agreement.`,
        `Movement within a company: a transfer to the Serbian part of the same group.`,
        `Independent professional, and training and development such as an internship or professional practice.`,
      ],
      note: `Only one ground can be chosen, and the visa D and the single permit must be on the same ground. The permit is issued as a biometric card, and the Ministry of Interior says the card shows the holder's right to work. If your offer says only "Serbia work visa", ask the employer which ground it is using.`,
    },
    {
      h: `Do UAE residents need a visa D before the single permit?`,
      p: `It depends on your passport, not on where you live. From the Ministry of Foreign Affairs of Serbia and the Portal for Foreigners:`,
      list: [
        `Passports under the visa regime: a foreigner who is coming to work needs a visa D on the basis of employment. The single permit is then requested during the validity of that visa.`,
        `Passports that enter Serbia without a visa: no visa D is needed. The Ministry of Interior says the single permit application can be filed electronically, even from abroad.`,
        `UAE citizens: the ministry's page for the United Arab Emirates shows no visa for visits of up to 90 days within six months. Work still needs the single permit.`,
        `Holders of a valid Schengen, UK, EU or US visa may enter Serbia for up to 90 days in six months. The ministry's page does not list a UAE residence permit in this rule, and the portal still asks visa-regime workers for the visa D.`,
        `How to check: open "Visa regime" on the ministry's website and choose your country in the list by state.`,
      ],
      note: `The visa D is a long-stay visa for 90 to 180 days. A short-stay visa C covers visits of up to 90 days in any 180, and the portal names the visa D for employment as the visa for people who come to work.`,
    },
    {
      h: `Which documents does the visa D for employment need?`,
      p: `The portal's page "D visa, purpose of stay: Employment", last updated on 26 December 2026, lists these for a job under an employment contract:`,
      list: [
        `The visa application form, completed online, or printed if you apply at the embassy.`,
        `A passport valid for at least 90 days after the day you plan to leave Serbia, issued within the last ten years, with at least two blank pages next to each other.`,
        `A colour photo taken within the last six months, on a light background.`,
        `Proof that the visa fee was paid, if you apply at the embassy. Online, you pay at the last step.`,
        `An invitation letter from the employer. The portal says it must be verified by the competent authority and that the inviter accepts the costs of the stay.`,
        `The employer's registration certificate.`,
        `The proposed employment contract, signed by the employer and by you.`,
        `An extract from the employer's job classification rules for your post. An employer with fewer than ten employees gives a statement that describes the job and the qualifications it needs.`,
        `Your diploma or certificate, with a certified translation.`,
        `A power of attorney, if the employer applies for you. It is signed by both sides and does not need to be certified.`,
        `A statement from the landlord in Serbia who agrees to your registered address, or a copy of your lease.`,
      ],
      note: `The same portal says proof of means of subsistence and proof of health insurance are not required from a foreigner who applies on the basis of employment. The embassy keeps the right to ask for more documents. Other grounds, such as a posting or self-employment, have their own lists.`,
    },
    {
      h: `Where do UAE residents apply for the Serbia visa D?`,
      p: `The Ministry of Foreign Affairs says a visa application is submitted in person at an embassy or consulate of Serbia, or online through the Portal for Foreigners. For UAE residents, as of December 2026:`,
      list: [
        `Online: the application is made on the portal's visa service (evisa.welcometoserbia.gov.rs). You first register an account on Serbia's electronic identification portal, eID.`,
        `Files: documents are attached as scans, and the portal's instructions give a limit of 5 MB for each file.`,
        `After approval: the help page says you contact the mission through which you applied to arrange the visa sticker in your passport, and that in certain cases you must come in person.`,
        `In person: the Embassy of Serbia in the UAE is in the Mushrif area of Abu Dhabi. Its consular department receives the public on Monday, Tuesday and Thursday from 9:00 am to 2:00 pm.`,
        `Appointment: the embassy says an appointment is mandatory and is booked on the eConsulate platform. Appointments for the next month open on the morning of the last working day of the current month.`,
        `Dubai: the embassy's website lists no Serbian consulate or honorary consulate in Dubai. Plan a trip to Abu Dhabi if you are asked to attend.`,
      ],
      note: `You can follow the status of a visa request online, and the portal sends visa notices by email.`,
    },
    {
      h: `What must the employer in Serbia do?`,
      p: `A real job offer shows in what the employer does, not in what an agent says. The National Employment Service, the Ministry of Interior and the portal describe the employer's part:`,
      list: [
        `Labour market test: the employer who signs the contract registers the vacancy with the National Employment Service, which checks whether suitable candidates are in its register. This is done at most 60 days before the single permit request, or on the same day at the latest.`,
        `Test number: the system gives an ID number for the test, and that number is entered in the single permit application.`,
        `No recent redundancies: the file includes a certificate that the employer did not dismiss staff in the same workplaces for redundancy or reorganisation in the 90 days before.`,
        `Company papers: an extract from the business register, the job description and the draft contract.`,
        `Portal access: an employer that files for you needs an eGovernment account, and its legal representative gives the person who files the role "Working with Foreign Citizens".`,
        `Records: the employer must keep the evidence that the conditions for employing a foreigner were met.`,
        `Equal treatment: the portal's page on employers' obligations says a foreigner employed under the law has the same rights and obligations as Serbian citizens at work, and enters compulsory social insurance in Serbia.`,
      ],
      note: `The employment service then gives its assessment of whether the conditions for the job are met, as part of the single permit procedure. A negative assessment is one of the published reasons for rejection, so the employer's papers matter as much as yours.`,
    },
    {
      h: `How do we check a Serbia job offer before you pay anyone?`,
      list: [
        `Which ground is it? We ask the employer's side to name it: employment contract, posting, transfer within a company or another ground.`,
        `Is the company registered? The Serbian Business Registers Agency makes its register data public online. The company search works in Serbian, so we look up the employer with you.`,
        `Is there a draft contract signed by the employer? The visa D and the single permit both need it.`,
        `Has the vacancy been registered for the labour market test? Ask for the ID number. An employer that has done it can give it.`,
        `Who will file, and where? A real application exists only on the Portal for Foreigners. Ask to see the submitted request.`,
        `What were you asked to pay? The published government amounts are EUR 50 for the visa D and RSD 23,200 in total for the single permit, and they are paid on the portal. Payments made outside the portal are not counted.`,
      ],
      note: `We read these points from the papers you show us. We cannot confirm an offer with the Serbian authorities, and we tell you plainly when an offer does not match the published rules.`,
    },
    {
      h: `How does the single permit application work, step by step?`,
      p: `The steps below follow the portal's own instructions for the eForeigner service and the Ministry of Interior's page on temporary residence:`,
      list: [
        `The employer runs the labour market test and receives its ID number.`,
        `If your passport needs it, you obtain the visa D for employment and travel to Serbia.`,
        `You or the employer log in to eForeigner and start the application. You enter your personal data, passport details, the planned address in Serbia and the ground of employment.`,
        `The documents are attached as scans, consent is given and the fees are paid at the last step. The portal calculates the total from the data entered.`,
        `The employment service gives its assessment and the Ministry of Interior decides. A certificate that the procedure has started, with a registration number, is issued.`,
        `If something is missing, a request to supplement the file arrives in the electronic mailbox (eDatabox). Corrections are possible only while the request has that status.`,
        `The decision is delivered to the eDatabox. When the employer filed the request, it goes to the company's mailbox.`,
        `You attend the police department in person at the scheduled time to give biometric data, and the single permit is issued as a card.`,
      ],
      note: `A visa-regime applicant must file while the visa D is still valid, and only on the same ground as the visa. A request on the portal cannot simply be cancelled once it is sent, so check every field before you pay.`,
    },
    {
      h: `Which documents does the single permit file need?`,
      p: `For the employment contract ground, the Ministry of Interior lists:`,
      list: [
        `The draft employment contract.`,
        `The landlord's statement, or a tenancy agreement, for your address in Serbia.`,
        `The job description, or the employer's statement if it has fewer than ten employees.`,
        `Your diploma.`,
        `The extract that shows the employer's registration.`,
        `The certificate that the employer made no redundancies in the same workplaces in the previous 90 days.`,
        `The labour market test ID number, entered in the form.`,
        `Your passport. The portal says it must be valid for at least three months longer than the period you request.`,
      ],
      note: `That passport rule matters in practice. A request for three years with a passport that expires in two years does not meet it, and a passport that is too short is one of the published reasons for rejection. Renew a short passport before you apply. The portal's own service is for applicants aged 18 or older.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: free first conversation. You show us the offer and tell us about your qualifications, your passport and your UAE status.`,
        `Step 2: we tell you which ground the offer fits, whether your passport needs the visa D, and which published conditions you and the employer must meet.`,
        `Step 3: you receive a written document list and a quotation that separates official fees from our service fee.`,
        `Step 4: we arrange the certified translation of your diploma and certificates, and attestation where it is asked for.`,
        `Step 5: we check the employer's papers you receive (invitation letter, registration, draft contract, job description, landlord statement) against the portal's list and tell you what is missing.`,
        `Step 6: we help you create your eID account and complete the visa D application, or prepare the file for the embassy and guide you through booking your own appointment.`,
        `Step 7: when the visa is approved, we help you arrange the sticker with the embassy and plan your travel date inside the visa's validity.`,
        `Step 8: we explain the single permit steps so that you and the employer file in time, and we help with your UAE paperwork before you leave, if you ask us.`,
      ],
      note: `We do not promise an approval or a date. The visa is decided by the Serbian authorities and the single permit by the Ministry of Interior, and no consultant has a say in either.`,
    },
    {
      h: `How much does a Serbia work permit cost?`,
      p: `As of December 2026, from the help pages of the Portal for Foreigners:`,
      list: [
        `Visa D: EUR 50. It is charged in dinars (RSD) at the middle exchange rate of the National Bank of Serbia on the day. For comparison, the same page gives EUR 90 for a short-stay visa C.`,
        `Single permit, request: RSD 430. A notice of Serbia's Tax Administration confirms that the request fee has been 430 dinars since 1 July 2026.`,
        `Single permit, approval: RSD 22,770.`,
        `Together: RSD 23,200 for the single permit (our arithmetic, not an official total).`,
        `How to pay: by card or payment order at the last step on the portal. The portal says payments made outside it are not counted.`,
        `Change of employer later: RSD 430 for the request to the National Employment Service.`,
        `At the embassy: the embassy's price list page showed no amounts when we opened it, so we found no official figure in dirhams. Ask the consular department how it takes payment before your appointment.`,
        `Translation and attestation: charged per document. We confirm the amounts before we start.`,
        `Our service fee: quoted in writing and shown separately from every official fee.`,
      ],
      note: `The portal's help page lists a few passports that do not pay the visa fee and a few that pay only the request fee for the permit, so check it for your own country. Who pays the fees, you or the employer, is a matter for your contract. A demand for thousands of dirhams "for the permit" is not a government fee.`,
    },
    {
      h: `How long does a Serbia work permit take?`,
      list: [
        `Labour market test: the vacancy must be registered at most 60 days before the single permit request. The employment service's page gives no number of days for the test itself.`,
        `Visa D: the official pages we opened give no decision time. Apply as soon as the employer's documents are complete.`,
        `Single permit: the portal says the request is resolved within 15 days from the day a properly completed request is submitted.`,
        `Visa validity: the visa D allows a stay of 90 to 180 days, and the single permit must be requested inside that time.`,
        `Biometrics and the card: the police schedule the appointment. No time for the card is published on the pages we opened.`,
      ],
      note: `The 15 days count from a properly completed request, so a file that has to be supplemented takes longer. The quickest cases are the ones filed correctly the first time. These are published figures, not promises.`,
    },
    {
      h: `Can I change employer, or stay if the job ends?`,
      p: `The single permit is linked to your employer and to the ground of your stay. The National Employment Service and the portal set out what is possible:`,
      list: [
        `Change of employer: allowed while the permit is valid, with the prior approval of the National Employment Service. The request is made by you or the new employer through the portal.`,
        `Decision on the change: the employment service says it decides within 10 days of receiving a properly submitted request. The request fee is RSD 430.`,
        `Other changes: the same route is used to change the ground of employment or to work for two or more employers.`,
        `If the job ends: the employment service's page says a new contract must be concluded within 30 days. After that, the rules on a foreigner's stay apply.`,
        `End of the permit: the employment relationship ends when the single permit expires, so the extension has to be filed in time.`,
        `A different ground altogether: moving from, for example, a family ground to employment needs a new visa D application at a Serbian mission.`,
      ],
      note: `Do not start with a new employer before the approval arrives. Keep the decision with your contract.`,
    },
    {
      h: `What are the rules after you arrive in Serbia?`,
      list: [
        `Address: the person or business that gives you accommodation registers your stay within 24 hours of your arrival. Hotels do it electronically. Ask your landlord or employer for proof that it was done.`,
        `Same purpose: you must use the stay for the purpose it was approved for. The portal warns that an extension can be rejected if the earlier stay was not used for that purpose.`,
        `Extension: file no earlier than three months before the permit expires and no later than the expiry date. If you file in time, you may stay until the procedure ends.`,
        `Lost card: tell the authority without delay. The card is declared invalid and you then request a new one.`,
        `Permanent residence: the portal gives three continuous years of temporary residence as the general condition, with the application filed at the earliest 60 days before the temporary residence expires.`,
        `Short work without a permit: the portal lists a few cases, such as business meetings without income or installing equipment under a supply contract, where work of up to 90 days in 180 needs no single permit. An ordinary job is not among them.`,
      ],
      note: `Serbia is a candidate for European Union membership, not a member. The single permit gives no right to live or work in an EU country, and anyone who tells you otherwise is not describing the law.`,
    },
    {
      h: `What can I do if the application is rejected?`,
      p: `The portal's page on temporary residence names the usual reasons for rejection: a passport that is not valid for three months beyond the period requested, general conditions of the law on foreigners that are not met, a negative assessment by the employment service, or a doubt that the permit will be used for its stated purpose. The decision arrives in the electronic mailbox. The pages we opened do not give the time limit for an appeal, so read the instructions in the decision itself on the day it arrives and ask the Ministry of Interior unit that issued it. Send us the decision as well. We read it with you, and if a paper was missing or out of date we say honestly whether a new, complete request is the better route.`,
    },
    {
      h: `Which UAE paperwork should I prepare before I leave?`,
      list: [
        `Keep your UAE residence and your job until the visa D is in your passport. An approval on a screen is not yet a visa.`,
        `Certificates: your diploma goes into both files with a certified translation. Our <a href="/documents-clearing-services/">documents clearing</a> team arranges translation and attestation.`,
        `Experience letters: ask your UAE employer for them while you are still employed. They are harder to obtain from abroad.`,
        `Passport: renew it early if it will not cover the permit period plus three months, or if it has fewer than two blank pages side by side.`,
        `Leaving your UAE job: when you are ready to travel, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes with Serbia work permit applications`,
      list: [
        `Paying an agent "for the permit" in cash. The official fees are paid only on the portal.`,
        `Assuming that a UAE residence visa allows entry to Serbia for work.`,
        `Travelling on a short-stay visa or a visa-free visit and hoping to change status later.`,
        `Choosing one ground for the visa D and another for the single permit.`,
        `An invitation letter that was not verified, or a contract signed by only one side.`,
        `A diploma without a certified translation.`,
        `Letting the visa D run out before the single permit request is filed.`,
        `A passport that expires too soon for the period requested.`,
        `An employer that skipped the labour market test or registered the vacancy more than 60 days earlier.`,
        `Changing employer before the employment service has approved it.`,
        `Resigning in the UAE before the visa is issued.`,
      ],
    },
    {
      h: `Checklist before you apply`,
      list: [
        `Ground of employment named in writing by the employer`,
        `Employer checked in the Serbian business register`,
        `Draft contract signed by both sides`,
        `Verified invitation letter and the employer's registration certificate`,
        `Job description, or the employer's statement if it has fewer than ten staff`,
        `Diploma or certificate with certified translation`,
        `Landlord's statement or lease for the address in Serbia`,
        `Passport with enough validity and two blank pages together`,
        `Recent colour photo on a light background`,
        `eID account created, scans under 5 MB each`,
        `Labour market test ID number from the employer`,
        `Emirates ID and UAE residence visa copies for your own records and for the embassy, if it asks`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For Serbia we tell you which ground your offer fits, check the papers against the published rules, arrange translation and attestation, help you complete the visa D application and guide you through booking your own embassy appointment. We are not an employer or a sponsor in Serbia and we do not sell job offers. Every application is decided by the Serbian authorities, so we do not promise a result or a date. We also assist with the <a href="/bulgaria-work-permit/">Bulgaria work permit</a>, the <a href="/romania-work-permit/">Romania work permit</a>, the <a href="/crotia-work-permit/">Croatia work permit</a> and the <a href="/hungary-work-permit/">Hungary work permit</a>.`,
    },
    {
      h: `Serbia work permit: frequently asked questions`,
      html: faq([
        [`What is the Serbia work permit called?`, `It is the single permit for temporary residence and work: one biometric card that covers both your stay and your job. Since 1 February 2024 it is requested only online, on Serbia's Portal for Foreigners. It is issued for up to three years and can be extended.`],
        [`Can I apply for a Serbia work permit myself from Dubai?`, `Yes, in part. You or your employer can file the single permit on the portal. If your passport needs a visa for Serbia, you first apply for a visa D for employment, online or at the Embassy of Serbia in Abu Dhabi, with the employer's documents.`],
        [`How much does a Serbia work permit cost?`, `The visa D costs EUR 50, paid in dinars. The single permit costs RSD 430 for the request and RSD 22,770 for the approval, as of December 2026. Both are paid on the portal. Translation, attestation and our service fee are separate and quoted in writing.`],
        [`How long does the Serbia single permit take?`, `The portal says a single permit request is resolved within 15 days of a properly completed request. The official pages give no decision time for the visa D, and the employer's labour market test comes before both. These are published figures, not promises.`],
        [`Does my UAE residence visa let me enter Serbia to work?`, `No. The Serbian foreign ministry's entry rule covers holders of valid Schengen, UK, EU and US visas for short visits, and a UAE residence permit is not listed. A worker whose passport is under the visa regime needs a visa D for employment.`],
        [`Can I work in Serbia on the visa D alone?`, `Yes, for a limited time. The portal's help page says a visa D issued for employment allows entry, stay and work for up to 180 days. To continue in the same job after that, you need the single permit, requested while the visa is valid.`],
        [`Can I use a Serbian permit to work in the EU?`, `No. The European Commission lists Serbia as a candidate country, not a member of the European Union. The single permit allows residence and work in Serbia only, for the employer and the ground it was issued for.`],
        [`Do you provide jobs in Serbia?`, `No. We do not provide jobs or act as an employer or sponsor in Serbia. We check the offer you already have, tell you which ground it fits and prepare your documents and visa application. Never pay anyone for a job offer itself.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://welcometoserbia.gov.rs/information-about-the-single-permit`, `Portal for Foreigners (Government of Serbia): Information about the single permit`],
        [`https://welcometoserbia.gov.rs/d-visa-purpose-of-stay-employment`, `Portal for Foreigners: D visa, purpose of stay: employment`],
        [`https://welcometoserbia.gov.rs/help`, `Portal for Foreigners: Help, with the visa and single permit fees`],
        [`https://welcometoserbia.gov.rs/temporary-residence`, `Portal for Foreigners: Temporary residence`],
        [`https://www.mup.gov.rs/wps/portal/en/information/Temporary+residence`, `Ministry of Interior of Serbia: Temporary residence and the single permit`],
        [`https://nsz.gov.rs/nsz/employment-of-foreigners-in-the-republic-of-serbia/11181`, `National Employment Service of Serbia: Employment of foreigners`],
        [`https://mfa.gov.rs/en/citizens/travel-serbia/visa-requirements`, `Ministry of Foreign Affairs of Serbia: Visa requirements`],
        [`https://abudhabi.mfa.gov.rs/en/embassy/contact`, `Embassy of Serbia in the United Arab Emirates: Contact and consular hours`],
        [`https://enlargement.ec.europa.eu/countries/serbia_en`, `European Commission: Serbia, candidate country`],
      ]),
    },
  ],
};

export default page;
