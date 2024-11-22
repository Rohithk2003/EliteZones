import { text } from "stream/consumers";

const userobligations = [
  "The User agrees and expressly states that he/she is solely responsible for the accuracy and completeness of the Registration Data and other information given to the Company in the application for Membership in order to use the Service. The User will ensure that the data shared with RealEstateIndia.com doesn&apos;t contain any fraudulent, false, misleading or manipulated facts.",
  "The User agrees to have / have acquired all the necessary rights and authorizations before posting any information on the Site including but not limited to listing information, property descriptions, photographs, maps, layouts, contact information etc.",
  "In case a User is covered under the RERDA, it shall ensure all necessary compliance necessary, including but not limited to obtaining the necessary registrations etc.",
  "The Site may also require the User to support his/her claims with respect to the status of the property with such documents as may be specified by it from time to time.",
  "The User is responsible for the set-up or configuration of all the necessary equipment required to access the Service.",
  "The User will comply with all notices or instructions given by the Company from time to time in respect of the use of the Service.",
  "The User shall be solely responsible for all information retrieved, stored and transmitted through the Service by him.",
  "The User is solely responsible for the maintenance of confidentiality of the login information.",
  "This would include the User&apos;s password and Username and all activities and transmission performed by the User at RealEstateIndia.com.",
  "The User will immediately notify the Company of any unauthorized use of the User&apos;s account or any other breach of security known to the User.",
  "The User will pay promptly the Subscription Fees as required by the Company from time to time.",
  "The User will take all such measures as may be necessary (including without limitation changing his password from time to time) to protect the secrecy.",
  "In case you chose to discontinue your association with us, you can unsubscribe / remove your account by completing the delisting procedure using the Remove Account link available in your folder.",
];
const prohibitedUse = [
  {
    text: "The User shall not put to use the Services offered by the Site in any manner that impairs the interests and functioning of the Site and which is non-compliant with laws and regulations including RERDA.",
    subcolumns: [],
  },
  {
    text: "The User will not allow any person other than the authorized person(s) named in the application form to use the Service.",
    subcolumns: [],
  },
  {
    text: "The User shall use the Service only for the purpose for which it is subscribed.",
    subcolumns: [],
  },
  {
    text: "The User will comply with all applicable laws and shall not contravene any applicable law of India relating to the Services, including any regulation made pursuant thereto.",
    subcolumns: [],
  },
  {
    text: "The User shall not use the Service for any unlawful purpose including without limitation criminal purposes.",
    subcolumns: [],
  },
  {
    text: "The User shall not use the Service to send or receive any message, which is offensive on moral, religious, racial or political grounds or of an offensive, vulgar, obscene, malicious or menacing nature.",
    subcolumns: [],
  },
  {
    text: "The User shall be prohibited from persistently sending messages or making postings on RealEstateIndia.com to any other User or third party who accesses RealEstateIndia.com without reasonable cause or for causing any peril, harassment, annoyance, irritation, or anxiety to any person.",
    subcolumns: [],
  },
  {
    text: "The User is prohibited from introducing, uploading, posting, distributing, publishing or transmitting any information or software that:",
    subcolumns: [
      "Contains a virus, worm, or other harmful component into the Internet or RealEstateIndia.com network system.",
      "Breaches any intellectual property rights of any person or retains information in any computer system or otherwise with such intention.",
      "Is unlawful, or which may potentially be perceived as being abusive, defamatory, libelous, harmful, threatening, harassing, vulgar, obscene, or racially, ethnically, or otherwise objectionable.",
      "Is meant to mislead or deceive the other Users.",
      "Infringes any trademark, patent, or copyright rights.",
    ],
  },
  {
    text: "RealestateIndia.com doesn&apos;t allow registration/transactions by any member/user that has direct or indirect involvement to any sanctioned countries / territories (Cuba, Iran, Syria, North Korea / Democratic People&apos;s Republic of Korea, Crimea and Sevastopol / Crimean Autonomous Republic) as per sanctions laws imposed by UN, US, UK, EU or any other Government and/or Regulatory authorities.",
    subcolumns: [],
  },
];

const disclosure_of_info = [
  {
    text: "Affiliated Companies: For enhanced efficiency, relevance, innovative business matchmaking, and personalized services.",
    subcolumns: [],
  },
  {
    text: "Any Government, Enforcement, Regulatory, and Judicial Authorities: If disclosure of your Personal Information is necessary to:",
    subcolumns: [
      "Respond to subpoenas, court orders, or legal process, or to establish or exercise our legal rights or defend against legal claims; or",
      "B.Investigate, prevent, or take action regarding illegal activities, suspected fraud, situations involving potential threats to the physical safety of any person, violations of Platform’s Terms & Conditions or as otherwise required by law.",
    ],
  },
  {
    text: "Service Providers: Including but not limited to payment, customer, and cloud computing service providers (&apos;Third party&apos;) engaged to facilitate user service requirements.",
    subcolumns: [],
  },
  {
    text: "Business Partners: For sending their business offers to users, solely owned and offered by them without site involvement. Links to their websites may be available on the site for user convenience, governed by their respective Privacy Policies.",
    subcolumns: [],
  },
];

const disclosure_of_info2 = [
  {
    text: "Limited disclosure of Information to its Directors, officers, employees, agents, or representatives who have a need to know such Information in connection with the business transaction and are only permitted to use your Information for said purpose.",
    subcolumns: [],
  },
  {
    text: "They shall maintain the confidentiality and security of the Information using a reasonable degree of care.",
    subcolumns: [],
  },
  {
    text: "They shall not further disclose any Information received and must adhere to the Privacy Policy of the site.",
    subcolumns: [],
  },
  {
    text: "Whenever a user posts personal & business information online, it becomes accessible to the public, and users may receive messages/emails from site visitors.",
    subcolumns: [],
  },
];

const use_of_data = [
  {
    text: "Use any data and information supplied by the User in connection with this Agreement for the Company&apos;s own purpose, to the company supplying such data and information to any other associated companies or selected third parties including search engines.",
    subcolumns: [],
  },
  {
    text: "Use any data furnished by the User in order to float offers or send mails regarding specific services and such mails may not been proclaimed or deemed to be unsolicited communique.",
    subcolumns: [],
  },
  {
    text: "Allow all data and information supplied by the User in using the Service to remain at RealEstateIndia.com for the use of the Company in accordance with service agreement with the User, notwithstanding the termination or suspension of the Service to the User herein. Unless the User informs the Company to delete all such data and information following the termination or suspension of the Service to the User, such data and information remain in the Company&apos;s property, records and databases.",
    subcolumns: [],
  },
];

const suspension = [
  {
    text: "If there is any breach of the provisions of this Agreement by the User(s).",
    subcolumns: [],
  },
  {
    text: "If the information provided by the User(s) is untrue, inaccurate or is not current or complete, or if the User(s) unlawfully uses another person&apos;s or business entity&apos;s name or impersonates another person or business identity in any manner.",
    subcolumns: [],
  },
  {
    text: "If the User&apos;s actions may cause financial loss or legal liability to other User(s), or RealestateIndia.com or its affiliates.",
    subcolumns: [],
  },
  {
    text: "If the User(s) is engaged in misuse or fraudulent use of the Services or involved in illegal / prohibited / inappropriate communications / activities / transactions",
    subcolumns: [],
  },
  {
    text: "If the User(s) posts any material that is unrelated to the services extended by the Site or uses the Site for spamming",
    subcolumns: [],
  },
  {
    text: "If the User(s) is involved in unauthorized access, use, modification, or control of the Site database, network or related services.",
    subcolumns: [],
  },
  {
    text: "If the User(s) accesses another User(s) account by obtaining another registered User(s) Username and/or Password.",
    subcolumns: [],
  },
  {
    text: "If the User(s) infringes the intellectual property rights of any other person or business entity.",
    subcolumns: [],
  },
  {
    text: "If the User(s) activity that may not be in accordance with the ethics and honest business practices.",
    subcolumns: [],
  },
];

const limitation_of_liability = [
  {
    text: "RealEstateIndia.com only offers a platform to showcase the property / project listings and has no role in any transaction or communications and hence shall not be liable for any loss or damage of any sort arising out of the use and/or temporary or permanent discontinuation of its services. Notwithstanding anything to the contrary contained herein, RealEstateIndia.com, liability to you for any cause whatsoever, and regardless of the form of the action, will at all times be limited to the amount paid, if any, by you to RealEstateIndia.com, for the Service during the term of membership.",
    subcolumns: [],
  },
  {
    text: "RealEstateIndia.com being a public site with free access assumes no liability for the quality and genuineness of responses. RealEstateIndia cannot monitor the responses received by any User in response to the information posted by them and so displayed on the site. User should conduct its own background checks on the bonafide nature of all response(s). RealEstateIndia.com will not be liable for any inaccuracy of information on this website.",
    subcolumns: [],
  },
  {
    text: "RealEstateIndia.com expressly disclaims any liability arising due to presence of any fraudulent information published on the site.",
    subcolumns: [],
  },
  {
    text: "The User is warned against disclosure of any personal / confidential / sensitive information to any previous or current employee of the company. The User would do so solely at his / her own risk and Site / Company shall not be liable for the outcome of any such transaction of information including and not limited to damages for loss of profits or savings, business interruption, loss of information or repute.",
    subcolumns: [],
  },
  {
    text: "What there are certain free and paid features which may not be incorporated in the mobile application version though they are a part of the original website since the mobile apps are designed to be compact and light to ensure a smooth experience. Each User hereby represents, warrants and agrees that the same shall be acceptable as a matter of fact and no requests to incorporate any such feature in the mobile app version would be initiated by the Users.",
    subcolumns: [],
  },
  {
    text: "The User hereby agrees to take full responsibility to research well before making using of any information on the Site. RealEstateIndia.com shall not be liable for any loss or damage of any sort arising out of the use and/or temporary or permanent discontinuation of its services. Notwithstanding anything to the contrary contained herein, RealEstateIndia.com, liability to you for any cause whatsoever, and regardless of the form of the action, will at all times be limited to the amount paid, if any, by you to RealEstateIndia.com, for the Service during the term of membership.",
    subcolumns: [],
  },
  {
    text: "That there are certain free and paid features which may not be incorporated in the mobile application version though they are a part of the original website since the mobile apps are designed to be compact and light to ensure a smooth experience. Each User hereby represents, warrants and agrees that the same shall be acceptable as a matter of fact and no requests to incorporate any such feature in the mobile app version would be initiated by the Users.",
    subcolumns: [],
  },
  {
    text: "RealEstateIndia.Com may offer Complimentary leads to the Users with certain paid packages / some special schemes but the Users shall not in any circumstance hold RealEstateIndia.com liable for the same as this is subject to availability. These are requirements posted by buyers and their receipt is based on the popularity, trends etc. which are not governed by RealEstateIndia.com and hence cannot be guaranteed. RealEstateIndia.com would try to forward the leads that match the Users requirements but is not liable for the accuracy and authenticity of the information.",
    subcolumns: [],
  },
];

const disclaimer = [
  {
    text: "The Company shall not be liable for any loss of information howsoever caused whether as a result of any interruption, suspension, or termination of the Service or otherwise, or for the contents, accuracy or quality of information available, received or transmitted through the Service.",
    subcolumns: [],
  },
  {
    text: "The User shall be solely responsible, and the Company shall not be liable in any manner whatsoever, for ensuring that in using the Service, all applicable laws, rules and regulations for the use of systems, service or equipment shall be at all times complied with.",
    subcolumns: [],
  },
  {
    text: "The Company makes no representations and warranties of any kind, whether expressed or implied, for the Services and in relation to the accuracy or quality of any information transmitted or obtained through the Services of RealEstateIndia.com.",
    subcolumns: [],
  },
  {
    text: "The Company&apos;s liability under this Agreement shall not in any event exceed the total amount of fees and charges paid by the User to the Company for the period immediately preceding two (2) months prior to the incident that has resulted in the relevant claim.",
    subcolumns: [],
  },
  {
    text: "The Company shall not be liable for any loss or damages sustained by reason of any disclosure (inadvertent or otherwise) of any information concerning the User&apos;s account and particulars nor for any error, omission or inaccuracy with respect to any information so disclosed.",
    subcolumns: [],
  },
  {
    text: "The Company neither guarantees nor offers any warranty about the credentials, status or authenticity of the buyer/seller/real estate agent / builder etc. contacting the Users after accessing the information/data posted by the Users.",
    subcolumns: [],
  },
  {
    text: "The Company does not warrant that RealEstateIndia.com or any of the web sites linked to RealEstateIndia.com be free of any operational errors or that it will be free of any virus, worm, or other harmful component.",
    subcolumns: [],
  },
  {
    text: "The User acknowledges that it is not the Company&apos;s policy to exercise editorial control over and to edit or amend any data or contents of any emails or posting or any information that may be inserted or made available or transmitted to a third party in or through RealEstateIndia.com. The Company may refuse, suspend, terminate, delete or amend any artwork, materials, information or content of any data or information or posting so as, in the sole opinion of the Company, to comply with the legal or moral obligations as placed on the Company and to avoid infringing a third party&apos;s rights or any other rules, standards or codes of practices that may be applicable to the posting or RealEstateIndia.com or the internet. It is the sole prerogative and responsibility of the User to check the authenticity of all or any response/ inquiry received or information displayed. RealEstateIndia.Com is a public site with free access and assumes no liability for the quality and genuineness of responses.",
    subcolumns: [],
  },
  {
    text: "RealEstateIndia.Com neither guarantees nor offers any warranty about the credentials of the contacted parties including prospective buyer / seller / builder / real estate agent / User and it is for the users to test, analyse and verify the same at their own end.",
    subcolumns: [],
  },
  {
    text: "The data fed by the User can be updated by the User alone and is solely their liability so RealEstateIndia.com is not responsible for the updated status of the information.",
    subcolumns: [],
  },
  {
    text: "The User shall ensure that while using the Service, all prevailing and applicable laws, rules and regulations, directly or indirectly for the use of systems, service or equipment shall at all times, be strictly complied with by the User and the Company shall not be liable in any manner whatsoever for default of any nature regarding the same, by the User.",
    subcolumns: [],
  },
  {
    text: "The Site is controlled and operated from India and the Site makes no representation that the materials are appropriate or will be available for use in other parts of the World. If you use this Site from outside India, you are entirely responsible for compliance with all applicable local laws as well as international conventions and treats.",
    subcolumns: [],
  },
  {
    text: "Users are strongly advised to independently verify the authenticity of any Pre-Launch offers received by them. The Site does not endorse investment in any projects which have not received official sanction and have not been launched by the Builder/Promoter; Users dealing in such projects shall be doing so entirely at their risk and responsibility.",
    subcolumns: [],
  },
  {
    text: "Users need to make necessary background checks and verification on any information provided by the Users related to the Projects / Properties before making investments. RealEstateIndia.Com assumes no liability for the quality and genuineness of the Projects / Properties displayed.",
    subcolumns: [],
  },
];

export function TermsAndConditionsComponent() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="space-y-6">
          <h1 className="text-4xl  font-bold tracking-tight text-foreground">
            Terms and Conditions
          </h1>
          <p className="text-muted-foreground text-xl">
            Welcome to our website. By accessing or using our website, you agree
            to be bound by these terms and conditions and our privacy policy.
          </p>
          <div className="space-y-4 text-lg">
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1">Use of the Website</h2>
              <div className="flex flex-col gap-5">
                <p className="text-muted-foreground">
                  The website, www.elitezonesproperties.com (&quot;Site&quot;)is
                  an electronic web-based platform acting as a search engine or
                  advertising agency only, for exchanging, exploring, and
                  enhancing business online for real estate, housing, and
                  property in India. It is owned and managed by Weblink .IN Pvt.
                  Ltd. (&quot;Company&quot;)with its registered office at 33 &
                  33A, Rama Road, Industrial Area, Near Kirti Nagar Metro
                  Station, New Delhi, 110015 (India).
                </p>
                <p className="text-muted-foreground">
                  Any and all use of this website is subject to, and constitutes
                  acknowledgment and acceptance of, the following Terms and
                  Conditions (&quot;Terms&quot;). It is mandatory for all Users
                  of the Site to have read carefully, fully understood, and be
                  in total agreement with the below-mentioned Terms before they
                  proceed to use any of the services of the Site
                  (&quot;Services&quot;). The Services are available only to
                  those individuals, firms, or companies who can form legally
                  binding contracts under Indian laws. Weblink .IN Pvt. Ltd. may
                  amend these Terms of Use at any time by posting the amended
                  version on this site. Such an amended version shall
                  automatically be effective upon its posting on this site.
                </p>
              </div>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">Definition Clause</h2>
              <div className="flex flex-col gap-5 ">
                <p className="text-muted-foreground text-lg">
                  <span className="font-bold">User:</span>
                  For purposes of this Agreement, a &quot;User&quot;is any
                  person who accesses the Site for whatever purpose, regardless
                  of whether said User has registered with RealEstateIndia.Com
                  as a registered User or whether said User is a paying User for
                  a specific service provided by RealEstateIndia.Com. A User
                  includes the person using this Site and any legal entity which
                  may be represented by such person under actual or apparent
                  authority.
                </p>
                <p className="text-muted-foreground text-lg">
                  <span className="font-bold">Un-Authorized User:</span>
                  Any person who does not have a legal or a contractual right to
                  access the services, but does so, will fall within the
                  definition of an &apos;unauthorized User&apos; and will be
                  subject to the terms and conditions, and expressly so with
                  respect to respecting the intellectual property rights of the
                  provider, and abiding by licensing terms and conditions.
                </p>
                <p className="text-muted-foreground text-lg">
                  <span className="font-bold">Free Services:</span>
                  Any person/entity that joins the portal
                  www.RealEstateIndia.com just with the intention to enlist his
                  listing and showcasing his business online without availing
                  any specialized services thereto.
                </p>
                <p className="text-muted-foreground text-lg">
                  <span className="font-bold">Paid Services:</span>
                  ccess to the Site and certain features are provided to all
                  Users free of charge. However, the Site reserves the right,
                  without prior notice, to restrict access to certain areas or
                  features of the Site (&quot;Paid Services&quot;)to paying
                  Users or Users who undergo a specific registration process.
                  Access to and use of these Paid Services is governed by
                  additional terms and conditions under separate agreements in
                  addition to this Agreement.
                </p>
                <p className="text-muted-foreground text-lg">
                  The term RERDA shall mean and include the Real Estate
                  (Regulation and Development) Act, 2016 as amended read with
                  any rules or regulations that might be framed thereunder. By
                  using the Site and its Services, the Users represent and
                  warrant that (a) All registration information submitted is
                  truthful and accurate; (b) The User will maintain the accuracy
                  of such information; (c) The User is 18 years of age or older;
                  and (d) The use of the Site does not violate any applicable
                  law or regulation. (e) User&apos;s profile may be deleted and
                  his Membership may be terminated without warning, if we
                  believe that user is in breach of any of the above terms. (f)
                  In no event the Site will be liable for any damages including,
                  without limitation, indirect or consequential damages, or any
                  damages whatsoever arising from use or loss of use, data, or
                  profits, whether in action of contract, negligence or other
                  tortuous action, arising out of or in connection with the use
                  of the site.
                </p>
                <p className="text-muted-foreground text-lg">
                  That the Users agree to use this site only for lawful
                  purposes, and in a manner which does not infringe the rights
                  of, or restrict or inhibit the use and enjoyment of this site
                  by any third party. Such restriction or inhibition includes,
                  without limitation, conduct which is unlawful, or which may
                  harass or cause distress or inconvenience to any person and
                  the transmission of obscene or offensive content or disruption
                  of normal flow of dialogue within this site. If any
                  User/individual; /entity become aware of any inappropriate
                  content by any User of this site, or otherwise please contact
                  us by clicking on the &quot;Feedback&quot; link at the footer
                  of every page.
                </p>
                <p className="text-muted-foreground text-lg">
                  The Site has no expertise in the domain of intellectual
                  property rights of anyone. It is beyond our scope to verify
                  that the User of the Site have posted ONLY products and
                  services on which they have complete authorization / ownership
                  / dealership / selling rights. As an INTERMEDIARY, our role is
                  limited and in case you have any concern related to copyright
                  infringement then we shall appreciate if the same is to be
                  brought to our notice. The Site neither advocates / endorses
                  such products that may be deemed to be infringing by the
                  virtue of their being listed on the Site nor does it endorse
                  the infringement by removing such listings.
                </p>
                <p className="text-muted-foreground text-lg">
                  That the Site shall not be liable for any such information or
                  data which is not within its knowledge / acknowledgment /
                  contraventions / copyright issues committed by its Users and
                  which is beyond the control of verification.
                </p>
                <p className="text-muted-foreground text-lg">
                  That the Site shall have a sole discretion regarding deletion
                  of his User&apos;s classifieds/listing/if the same is found to
                  be in contravention of the various copyright
                  right/intellectual property right rights of third party. That
                  the present clause is in compliance with the INFORMATION
                  TECHNOLOGY ACT 2000 and hence no discussion/argument shall be
                  entertained in any case and in any circumstance.
                </p>
                <p className="text-muted-foreground text-lg">
                  This Agreement applies to each Paid Service (as defined below)
                  in addition to any terms and conditions that may be applicable
                  to such specific Paid Service provided, however, that in the
                  event of any conflict or inconsistency between any provision
                  of the terms and conditions that may be applicable to such
                  Paid Service and any provision of this Agreement, such
                  conflict or inconsistency shall (except as otherwise expressly
                  provided or agreed) be resolved in a manner favorable to
                  RealEstateIndia.Com and/or its affiliates; and only to the
                  extent that such conflict or inconsistency cannot be so
                  resolved, the provisions of the terms and conditions
                  applicable to such specific Paid Service shall prevail.
                </p>
                <p className="text-muted-foreground text-lg">
                  RealEstateIndia.Com may amend this Agreement at any time by
                  posting the amended and restated Agreement on the Site. The
                  amended and restated Agreement shall be effective immediately
                  upon posting. Posting by RealEstateIndia.Com of the amended
                  and restated Agreement and your continued use of the Site
                  shall be deemed to be acceptance of the amended terms. This
                  Agreement may not otherwise be modified, except in writing by
                  an authorized officer of RealEstateIndia.Com.
                </p>
                <p className="text-muted-foreground text-lg">
                  Membership is activated within 2 working days from the receipt
                  of activation charges and is continued for the period for
                  which the activation charges have been submitted, however the
                  Web pages are created as per the information/approval provided
                  by the User and may take some time however no relaxation will
                  be provided/allowed for the said period..
                </p>
                <p className="text-muted-foreground text-lg">
                  Users be aware that the servers belongs to third party and the
                  continuation to access the services are subject to
                  availability as the same is interrupted at times by technical
                  problems /hackers etc. and RealEstateIndia.Com or the parent
                  company is not responsible for the costs/damages/extension of
                  activation period etc. for the same in any manner under any
                  circumstances. The Users are advised to spool the messages
                  etc. offline and save them elsewhere in order to avoid any
                  hacking or technical problem.
                </p>
                <p className="text-muted-foreground text-lg">
                  Membership charges are subject to revision and are at the
                  discretion of the RealEstateIndia.com.
                </p>
                <p className="text-muted-foreground text-lg">
                  The Weblink reserves their right to block or delete the
                  webpage at any time without assigning any reason etc. and the
                  User&apos;s will have no claim or right whatsoever against
                  Weblink under any circumstances.
                </p>
                <p className="text-muted-foreground text-lg">
                  Users agree to accept communications (through Calls/Chat/
                  Mails/SMS/Whatsapp) on the numbers made available during
                  registration or subsequently, via registration forms, posting
                  requirements, feedbacks or any such form that has provision
                  for phone number / mobile number irrespective of being on Do
                  Not Call Registry; which include company / your number / an
                  assigned point of contact; with respect to the subscribed
                  services of RealEstateIndia.com, Weblink .IN Pvt. Ltd.
                </p>
              </div>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">
                User&apos;s Obligations
              </h2>
              <div className="flex flex-col gap-5 p-5 text-lg">
                <ul className="list-disc flex flex-col gap-5 text-xl">
                  {userobligations.map((obligation, index) => (
                    <li key={index} className="text-muted-foreground">
                      {obligation}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">
                PROPRIETARY RIGHTS IN CONTENT ON REALESTATEINDIA.COM
              </h2>
              <p className="text-muted-foreground text-lg">
                RealEstateIndia.com owns and retains other proprietary rights in
                the site as well as the services. The Site contains the
                copyrighted material, trademarks, and other proprietary
                information of RealEstateIndia.com. You may not copy, modify,
                publish, transmit, distribute, perform, display, or sell any
                such proprietary information, except for that information which
                is in the public domain or for which you have been given
                permission.
              </p>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">
                INTELLECTUAL PROPERTY RIGHTS
              </h2>
              <p className="text-muted-foreground text-lg">
                All logos, brands, trademarks, registered marks
                (&quot;Marks&quot;) appearing in RealEstateIndia.Com are the
                properties either owned or used under license by the Company and
                / or its associates. All the rights accruing from the same,
                statutory or otherwise and intellectual property rights wholly
                vest with the Company / its associates. All rights not otherwise
                claimed under this Agreement or by the Company / its associates
                are hereby reserved.
              </p>
              <p className="text-muted-foreground text-lg">
                The access to the Site does not confer upon the User any license
                or right to use these Marks and therefore the use of these Marks
                in any form or manner whatsoever is strictly prohibited. Any
                violation of the above would constitute an offence under the
                prevailing laws of India.
              </p>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">PROHIBITED USE</h2>
              <div className="flex flex-col gap-5 p-5 text-lg px-6">
                <ul className="list-disc flex flex-col gap-4 text-lg">
                  {prohibitedUse.map((prohibiteduser, index) => (
                    <li key={index} className="text-muted-foreground ">
                      {prohibiteduser.text}
                      {prohibiteduser.subcolumns.length > 0 && (
                        <div className="p-5">
                          <ol className="flex flex-col gap-2 list-decimal px-5">
                            {prohibiteduser.subcolumns.map(
                              (subcolumn, index) => (
                                <li
                                  key={index}
                                  className="text-muted-foreground"
                                >
                                  {subcolumn}
                                </li>
                              ),
                            )}
                          </ol>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-lg">
              In the event of a violation of any of the above mentioned
              covenants by the User, and same comes to the Company&apos;s
              knowledge, the Company shall have the right to delete any material
              relating to the violations without prior notice to the User. The
              Company shall issue a warning to the User to discontinue any
              activity, which leads to the said violations, and in the event the
            </p>
            <p className="text-lg">
              User continues with such activity, the Company has the sole
              authority to terminate or suspend the membership at
              RealEstateIndia.com and/or any other related facility. In addition
              to the right to indemnity available to the Company, the Company
              shall have the right to any legal remedy, against the User to
              recover the loss suffered by the Company and the harm caused to
              the goodwill of the Company, due to such violation by the User.
            </p>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">COPYRIGHT POLICY</h2>
              <p>
                You may not post, distribute, or reproduce in any way any
                copyrighted material, trademarks, or other proprietary
                information without obtaining the prior written consent of the
                owner of such proprietary rights. Without limiting the
                foregoing, if you believe that your work has been copied and
                posted on the RealEstateIndia.com service in a way that
                constitutes copyright infringement, please provide our Copyright
                Agent with the following information: an electronic or physical
                signature of the person authorized to act on behalf of the owner
                of the copyright interest; a description of the copyrighted work
                that you claim has been infringed; a description of where the
                material that you claim is infringing is located on the our
                Site; your address, telephone number, and email address; a
                written statement by you that you have a good faith belief that
                the disputed use is not authorized by the copyright owner, its
                agent, or the law; a statement by you, made under penalty of
                perjury, that the above information in your Notice is accurate
                and that you are the copyright owner or authorized to act on the
                copyright owner&apos;s behalf. RealEstateIndia.com&apos;s
                Copyright Agent for Notice of claims of copyright infringement
                can be reached by writing to the address located under the
                Contact Us section on the site.
              </p>
            </div>
            <div className="flex flex-col mt-9">
              <h2 className="text-2xl font-bold mb-1 ">CONFIDENTIALITY</h2>
              <div className="flex flex-col gap-5">
                <p className="text-muted-foreground text-lg">
                  As RealEstateIndia.com is an online platform so it cannot
                  guarantee confidentiality of information provided by Users who
                  use the Site, so any breach in privacy due to technical fault
                  or any other means is not the responsibility of
                  RealEstateIndia.com.
                </p>
                <p className="text-muted-foreground text-lg">
                  The User is entitled access to his own data and information
                  stored in the database at RealEstateIndia.com (subject to
                  prior confirmation of identity) and may edit or amend such
                  data and information at any time.
                </p>
                <p>
                  The Users need to be aware that when they voluntarily reveal
                  identification oriented information (name, e-mail address) to
                  anyone resulting in unsolicited messages from third parties
                  then such interaction is beyond the control and liability of
                  RealEstateIndia.com. RealEstateIndia.com is liable to share
                  all information available with it in response to any legal
                  proceedings including and not restricted to court orders,
                  notices, subpoena, FIR etc.
                </p>
                <p>
                  The copyright, know how or any other related intellectual
                  property to the Service or RealEstateIndia.com shall be the
                  sole and exclusive property of the Company. In the event the
                  User has contributed any content to RealEstateIndia.com in any
                  manner whatsoever, the intellectual property of the same shall
                  stand automatically assigned to the Company and the User shall
                  have no right or claim over the same. In the event the User
                  during the term of his agreement or any time thereafter, uses
                  such intellectual property in any other website or related
                  activity, the same can be construed to be an infringement of
                  the intellectual property belonging to the Company and the
                  Company shall have the right to legal recourse in this regard.
                </p>
              </div>
              <div className="flex flex-col mt-9">
                <h2 className="text-2xl font-bold mb-1 ">PRIVACY POLICY</h2>
                <div className="flex flex-col gap-5">
                  <p>
                    The information provided by the user of RealEstateIndia.com
                    shall be in accordance to the respective laws. The
                    information/data provided by the user may be used by all
                    divisions/sister concerns/ventures of the
                    RealEstateIndia.com to carry out the purpose of the project,
                    whereas in no case it shall be communicated/
                    transformed/spread to any company/third party or whatsoever
                    for any other commercial usage without the consent of the
                    user.
                  </p>
                  <p>
                    Updating/modification/deletion of user&apos;s data/
                    information shall be done on the written request of the user
                    himself or his representative or his authorized person only.
                    By using this Site, the Users understand that all the
                    information provided by you including and not limited to the
                    company&apos;s information, property listing details are
                    being submitted in the Site and by registering on this Site,
                    you agree that the information posted by you is a public
                    document that can be accessed by other Users of the Site.
                    You agree and consent that RealEstateIndia.Com can use all
                    the information provided by you to help you in the pursuit
                    for find a buyer / seller by either forwarding the
                    requirements to registered Users or by showcasing your
                    property listing on the Site&apos;s search displays for the
                    candidates (Visitors / Users) to see and contact.
                  </p>
                  <p>
                    RealEstateIndia.com is committed to respecting the online
                    privacy of its Users and doesn&apos;t intend to sell, rent
                    or share the Personal Information of Users to Third Party.
                    The Site shall not transfer any such information unless it
                    is legally required or to provide services to support your
                    search for candidates. You agree to not hold
                    RealEstateIndia.com liable for any breach in privacy due to
                    technical or any other means.
                  </p>
                  <p>
                    RealEstateIndia.com strives to provide a safe, secure User
                    experience. The Site is committed to protect your Privacy
                    but cannot guarantee / promise the same and you understand
                    and agree that you assume all responsibility and risk for
                    your use of the Site. Being an Intermediary, the role of the
                    Site is limited to providing a platform for the Users to
                    interact and we have no control over the data usage
                    practiced by the Users who use the services of the Site.
                  </p>
                  <p>
                    By using the Services of the Site you consent to collection,
                    storage, and use of the personal information you provide
                    (including any changes thereto as provided by you) for any
                    of the Services offered by the Site and consent that
                    RealEstateIndia.com can contact your for offers, updates,
                    service-related information, send newsletters, for feedback,
                    surveys, promotions, contests
                  </p>
                  <p>
                    The pages on the Site utilize &quot;cookies&quot; and other
                    tracking technologies mainly to improve the User experience
                    on our Site and analysis of traffic is undertaken to reveal
                    the trends and statistics.
                  </p>
                  <p>
                    RealEstateIndia.com advises its User to exercise complete
                    caution while completing online transactions and it is the
                    sole responsibility of the User to verify and validate the
                    information present on the site as well as the people whom
                    they choose to interact with. RealEstateIndia.com shall not
                    be responsible for any loss / damage due to negligence of
                    the User. You have sole authority to access and update all
                    the information posted by you on the Site and it is your
                    responsibility to keep the same updated. It is strictly
                    advised that Users respect the Privacy of other Users as
                    well as keep their profiles updated. Access to services of
                    the Site including updation / deletion of profile may be
                    restricted / denied if it comes to the notice of
                    RealEstateIndia.com that this would violate anybody
                    else&apos;s rights or if so requested by a legal entity.
                  </p>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1">
                    DISCLOSURE OF INFORMATION
                  </h2>
                  <div className="flex flex-col gap-5">
                    <p>
                      We collect information from you which may be disclosed and
                      transferred to external service providers essential for
                      providing services to us or directly to you. For instance,
                      information may be shared with:
                    </p>
                    <div className="flex flex-col gap-5 p-5 text-lg">
                      <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                        {disclosure_of_info.map((disclosure_info, index) => (
                          <li key={index} className="text-muted-foreground ">
                            {disclosure_info.text}
                            {disclosure_info.subcolumns.length > 0 && (
                              <div className="p-5">
                                <ol className="flex flex-col gap-2 list-decimal px-5">
                                  {disclosure_info.subcolumns.map(
                                    (subcolumn, index) => (
                                      <li
                                        key={index}
                                        className="text-muted-foreground"
                                      >
                                        {subcolumn}
                                      </li>
                                    ),
                                  )}
                                </ol>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p>
                      Users of such websites are advised to read their privacy
                      policies as our Privacy Policy does not apply. Contact us
                      at the provided email address if you wish to object to any
                      data processing purposes. However, kindly note that
                      objecting or withdrawing consent may result in
                      discontinuation of services through our site.
                    </p>
                    <p>
                      In relation to such disclosures, receiving parties have
                      consented and confirmed:
                    </p>
                    <div className="flex flex-col gap-5 p-5 text-lg">
                      <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                        {disclosure_of_info2.map((disclosure_info2, index) => (
                          <li key={index} className="text-muted-foreground ">
                            {disclosure_info2.text}
                            {disclosure_info2.subcolumns.length > 0 && (
                              <div className="p-5">
                                <ol className="flex flex-col gap-2 list-decimal px-5">
                                  {disclosure_info2.subcolumns.map(
                                    (subcolumn, index) => (
                                      <li
                                        key={index}
                                        className="text-muted-foreground"
                                      >
                                        {subcolumn}
                                      </li>
                                    ),
                                  )}
                                </ol>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p>
                      We use strong security measures, like technical and
                      organizational controls, to keep your personal information
                      safe from unauthorized access, disclosure, changes, or
                      deletion to the best of our efforts.
                    </p>
                    <p>
                      By further using and accessing our site, you have with
                      your free, explicit, informed, and verifiable
                      consent provided that you have agreed and accepted the
                      clauses as mentioned above.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1">
                    LIMITATION OF LIABILITY
                  </h2>
                  <div className="flex flex-col gap-5 p-5 text-lg">
                    <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                      {limitation_of_liability.map((limitation, index) => (
                        <li key={index} className="text-muted-foreground ">
                          {limitation.text}
                          {limitation.subcolumns.length > 0 && (
                            <div className="p-5">
                              <ol className="flex flex-col gap-2 list-decimal px-5">
                                {limitation.subcolumns.map(
                                  (subcolumn, index) => (
                                    <li
                                      key={index}
                                      className="text-muted-foreground"
                                    >
                                      {subcolumn}
                                    </li>
                                  ),
                                )}
                              </ol>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1">
                    REFUND PROPERTY LEADS
                  </h2>
                  <div className="flex flex-col gap-5">
                    <p>
                      Request for refund of Property leads on account of
                      non-contactable contact details need to be brought in
                      notice within 5 days of purchase, failing which the
                      request would not be entertained.
                    </p>
                    <p>
                      No refund requests owing to cancelled or fulfilled leads
                      would be entertained as these are beyond the scope of the
                      Site since we have no role in monitoring the deal
                      finalization, transactions or preferences of the Users.
                    </p>
                    <p>
                      The refund request cannot exceed 25% of the assigned
                      Property leads quota and the request can be processed
                      directly via the member folder in which the refund option
                      would be inaccessible once the limit is exceeded
                      irrespective of the reason cited for refund.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1">
                    WEBSITE DESIGNING SERVICES
                  </h2>
                  <div className="flex flex-col gap-5">
                    <p>
                      Website designing service is one of the deliverables with
                      some of the Paid Services and the Site reserves the sole
                      rights on its technical maintenance. Each User hereby
                      agrees to indemnify and save the Site/Company, its
                      affiliates, directors, officers and employees harmless,
                      from any and all losses, claims, liabilities (including
                      legal costs on a full indemnity basis) which may arise due
                      to interruptions because of Third Party Services,
                      technical errors while uploading or after hosting of
                      website.
                    </p>
                    <p>
                      As Website designing service is a free service with some
                      of the Paid Services, hence the Site retains the sole
                      rights of all the technical details including FTP details.
                      No claim(s) shall be entertained regarding the same. Since
                      the data of the template based website is driven through
                      the centralized database of the Site, hence it is
                      non-transferable on any other server and any such attempt
                      would render the website non-functional.
                    </p>
                    <p>
                      The Users hereby agree to extend full cooperation in
                      assimilation of the information required for site
                      development and approve of correspondence by phone/mail.
                      Reminder mails would be sent if the Users do not respond
                      to calls/mails and/or do not provide the details/material
                      requested and/or do not provide necessary
                      approvals/feedbacks on progress of website/incomplete
                      material/ incomplete images/layout/ hosting of website
                      etc. The website designing service would be terminated /
                      lead as per the company policy if no revert is received
                      from the User after the 2nd reminder mail. Re activation
                      of website designing services / request for modification
                      would be only on paid basis.
                    </p>
                    <p>
                      On completion of the website development, the temporary
                      link would be sent to the Users and modifications would be
                      entertained only if the same are sent within the next 5
                      days. On lapse of the 5 days, if no feedback is received,
                      it would be deemed as consent for hosting the site on the
                      domain.
                    </p>
                    <p>
                      All changes, after website hosting would be undertaken on
                      paid basis.
                    </p>
                    <p>
                      Any exception / flexibility in the above circumstances
                      would be at the sole discretion of the Site and would
                      require a written request from the User.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold ">DISCLAIMER</h2>
                  <div className="flex flex-col gap-5 p-5 text-lg">
                    <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                      {disclaimer.map((dis, index) => (
                        <li key={index} className="text-muted-foreground ">
                          {dis.text}
                          {dis.subcolumns.length > 0 && (
                            <div className="p-5">
                              <ol className="flex flex-col gap-2 list-decimal px-5">
                                {dis.subcolumns.map((subcolumn, index) => (
                                  <li
                                    key={index}
                                    className="text-muted-foreground"
                                  >
                                    {subcolumn}
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1">USE OF DATA</h2>
                  <p className="text-muted-foreground text-lg">
                    The User hereby agrees and irrevocably authorizes the
                    Company to:
                  </p>
                  <div className="flex flex-col gap-5 p-5 text-lg">
                    <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                      {use_of_data.map((dis, index) => (
                        <li key={index} className="text-muted-foreground ">
                          {dis.text}
                          {dis.subcolumns.length > 0 && (
                            <div className="p-5">
                              <ol className="flex flex-col gap-2 list-decimal px-5">
                                {dis.subcolumns.map((subcolumn, index) => (
                                  <li
                                    key={index}
                                    className="text-muted-foreground"
                                  >
                                    {subcolumn}
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">
                    GRIEVANCE REDRESSAL
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    For any Grievance and/or escalation of complaint you may
                    contact our designated <br /> Grievance Officer : Mrs.
                    Shilpa Anand at email : grievance.officer@weblink.in.
                    <br />
                    <b>Please note :</b> All complaints to the Grievance Officer
                    shall be made in writing with providing a detailed complaint
                    including all the details and documents as or if you wanted
                    to provide.
                  </p>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">RERA DISCLAIMER</h2>
                  <div className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-lg">
                      The Users who are sellers such as Project Developers /
                      Builders / Real Estate Agents shall obtain necessary
                      registration under the said Act and ensure all necessary
                      compliance with the rules, regulations and guidelines of
                      RERA Act 2016. It is mandatory that these Users disclose
                      all the requisite information and relevant details as
                      prescribed in the RERA Act 2016. RealEstateIndia.Com
                      neither guarantees nor offers any warranty about the
                      information including RERA credentials posted by the
                      Project Developers / Builders / Real Estate Agents as well
                      as their compliance.
                    </p>
                    <p>
                      The Site recommends that the Users refer the respective
                      RERA websites, as may be applicable, of the respective
                      State where the Project / Property is registered for
                      complete procedures as well as accurate information
                      related Project / Property posted on the Site by Project
                      Developers / Builders / Real Estate Agents and advises the
                      Users to take all efforts to make necessary verifications
                      before proceeding for finalization / transactions. In no
                      event the Site will be liable for any damages including,
                      without limitation, indirect or consequential damages, any
                      claims arising due to inaccurate / discrepant information
                      posted on the Site.
                    </p>
                    <p>
                      The Company makes no representations and warranties of any
                      kind, whether expressed or implied, for the Services and
                      in relation to the accuracy or quality of any information
                      transmitted or obtained at RealEstateIndia.com.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">INDEMNITY</h2>
                  <p className="text-muted-foreground text-lg">
                    You agree to indemnify and hold RealEstateIndia.com, its
                    subsidiaries, affiliates, officers, agents, and other
                    partners and employees, harmless from any loss, liability,
                    claim, or demand, including reasonable attorney&apos;s fees,
                    made by any third party due to or arising out of your use of
                    the Service in violation of this Agreement and/or arising
                    from a breach of these Terms of Use and/or any breach of
                    your representations and warranties set forth above.
                  </p>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">VARIATION</h2>
                  <div className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-lg">
                      The Company reserves the right to amend the terms and
                      conditions contained herein and in the Services Guide at
                      any time upon notice (in such form as may be determined by
                      the Company) to the User.
                    </p>
                    <p>
                      The Terms and Conditions of this agreement will be updated
                      from time to time and posted at RealEstateIndia.com. The
                      User should visit the site periodically to review the
                      Terms and Conditions. For the avoidance of doubt, the
                      User&apos;s continued use of the Service constitutes an
                      affirmation and acknowledgement of the amended terms and
                      conditions.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">
                    PAYMENT AND REFUND POLICY
                  </h2>
                  <div className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-lg">
                      <b>Payment for memberships:</b>
                      <br />
                      All payments for services at RealEstateIndia.Com have to
                      be made in favour of &quot;Weblink .IN Pvt. Ltd.&quot;
                      only. All payments need to be made on 100% advance basis
                      to continue to use uninterrupted Paid Services.
                    </p>
                    <p>
                      We have not authorized any individual or organization to
                      collect payments in any other name (i.e. any other
                      individual or organization name) or via personal Western
                      Union or personal Paypal Accounts for any services
                      rendered by RealEstateIndia.Com. You are informed that
                      under no circumstances will RealEstateIndia.Com be liable
                      for any damage caused due to your transactions / payments
                      made to / in favour of such fraudulent individuals or
                      organizations. To protect your interests, please contact
                      us immediately if any such fraudulent individual or
                      organization tries to mislead you.
                    </p>
                    <p>
                      The User, who is liable to pay Subscription Fees, shall
                      pay it on demand even if the User disputes the same for
                      any reason. In the event that the Company deciding the
                      dispute to be in the User&apos;s favor, the Company shall
                      refund to the User any excess amount paid by the Member
                      free of interest. In the event of late payment by the User
                      of any sums due under this Agreement, the Membership and
                      the services would stand terminated.
                    </p>
                    <p>
                      <b>Refund / Money Back Policy:</b>
                      <br />
                      Once subscribed, the payment made by the User for Paid
                      service is not refundable and no claim for refund would be
                      entertained. RealEstateIndia.Com neither offers any
                      guarantees for the accuracy, timeliness, authenticity nor
                      advocates any of the content posted by the other Users.
                      All the services are on a best effort basis.
                    </p>
                    <p>
                      <b>Refund on the basis of fraudulent transactions:</b>
                      <br />
                      The User is solely responsible for maintaining
                      confidentiality, as well as all the activities and
                      transmission performed through his My Folder. He/she shall
                      be solely responsible for carrying out any online or
                      off-line transaction involving credit cards / debit cards
                      or such other forms of instruments or documents for making
                      such transactions. RealEstateIndia.Com assumes no
                      responsibility or liability for their improper use of
                      information relating to such usage of credit cards / debit
                      cards used by the subscriber online / off-line.
                    </p>
                    <p>
                      <b>
                        Refund on the basis of change in preference / delay in
                        process:
                      </b>
                      <br />
                      As we at RealEstateIndia.Com keep up high interactions
                      with our clients and carry out the entire process with
                      their approval thus there is no provision for any kind of
                      full or partial refund.
                      <br />
                      Once an order is placed it cannot be cancelled as it is
                      sent for processing immediately. Your personal preferences
                      changed in the course of time, cannot serve a reason for
                      refund or charge back.
                    </p>
                  </div>
                </div>
                <div className="mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">
                    SUSPENSION / TERMINATION OF SERVICES
                  </h2>
                  <div className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-lg">
                      RealestateIndia.com reserves the right to partially
                      suspend the User&apos;s access to certain features,
                      panels, access points or fully terminate a User&apos;s
                      Account at any time without assigning any reason or notice
                      to the User (Free and Paid Members) in order to protect
                      the interests of other Users of RealestateIndia.com and /
                      or the interests of RealestateIndia.com.
                    </p>
                    <p>
                      Termination or suspension either fully or partially as
                      deemed fit by RealestateIndia.com may be on reasonable
                      grounds to suspect / on receipt of complaint / a belief /
                      an investigation / a notification from law-making bodies
                      or governing authorities and can be done for the following
                      reasons:
                    </p>
                    <div className="flex flex-col gap-1 p-5 text-lg">
                      <ul className="list-disc flex flex-col gap-4 text-lg px-6">
                        {suspension.map((dis, index) => (
                          <li key={index} className="text-muted-foreground ">
                            {dis.text}
                            {dis.subcolumns.length > 0 && (
                              <div className="p-5">
                                <ol className="flex flex-col gap-2 list-decimal px-5">
                                  {dis.subcolumns.map((subcolumn, index) => (
                                    <li
                                      key={index}
                                      className="text-muted-foreground"
                                    >
                                      {subcolumn}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p>
                      With such termination, the User(s) would lose the
                      authority to use the Free and Paid Services of the Site
                      and would not be entitled to register again with new User
                      information unless permitted by RealestateIndia.com in
                      writing. No membership charges / subscription fee paid by
                      the User(s) will be refunded in case of termination. The
                      User(s) acknowledge and agree that any direct or indirect
                      damage caused due to such termination are not a liability
                      of RealestateIndia.com.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">USER DISPUTES</h2>
                  <div className="flex flex-col gap-5">
                    <p className="text-muted-foreground text-lg">
                      The Users are solely responsible for your interactions at
                      RealEstateIndia.com and RealEstateIndia.com reserves the
                      right, but has no obligation, to monitor disputes between
                      Members.
                    </p>
                    <p>
                      RealEstateIndia.com will not be party to any legal
                      proceedings between User and any other registered or free
                      User for any transactions through the Site.
                      RealEstateIndia.com will always abide by governing / legal
                      authorities order and cooperate fully through the process,
                      but the costs of the same shall be recovered from the
                      party that has implicated RealEstateIndia.com in such
                      case.
                    </p>
                  </div>
                </div>
                <div className="mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">
                    MATTER OF DISPUTES AND JURISDICTIONAL ASPECTS
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    For any kind of legal dispute related to RealEstateIndia.com
                    would be dealt in only territory of Delhi. All the legal
                    issues are subjected only to pertinent contemporary&apos;s
                    laws in force at New Delhi to the jurisdiction of courts
                    located in New Delhi only.
                  </p>
                </div>
                <div className="mt-9">
                  <h2 className="text-2xl font-bold mb-1 ">
                    GOVERNING LAW AND JURISDICTION
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    This Agreement and any dispute or matter arising from
                    incidental use RealEstateIndia.com is governed by the laws
                    of India and the User and the Company hereby submit to the
                    exclusive jurisdiction of the courts at Delhi, India. This
                    Agreement, accepted upon use of the Site and further
                    affirmed by becoming a User of the RealEstateIndia.com,
                    contains the entire agreement between you and
                    RealEstateIndia.com regarding the use of the Site and/or the
                    Service. If any provision of this Agreement is held invalid,
                    the remainder of this Agreement shall continue in full force
                    and effect.
                    <br />
                  </p>
                  <p className="text-sm ">
                    Note: Being an Intermediary, the role of RealEstateIndia.Com
                    is limited to provide an online platform that is acting in
                    the capacity of a search engine or advertising agency only,
                    for the Users to showcase their property related information
                    and interact for sale and buying purposes. The Users
                    displaying their properties / projects for sale are solely
                    responsible for the posted contents including the RERA
                    compliance. The Users would be responsible for all necessary
                    verifications prior to any transaction(s). We do not
                    guarantee, control, be party in manner to any of the Users
                    and shall neither be responsible nor liable for any disputes
                    / damages / disagreements arising from any transactions
                  </p>
                  <div className="text-sm flex flex-rox gap-1 text-blue-500 underline mt-1">
                    <a href="https://www.realestateindia.com/">Home</a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/aboutus.htm">
                      About us
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/contactus.htm">
                      Contact us
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/feedback.htm">
                      Feedback
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/complaint.htm">
                      Complaints
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/terms-conditions.htm">
                      Terms and conditions
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/testimonials.htm">
                      Testimonials
                    </a>
                    <p>|</p>
                    <a href="https://www.realestateindia.com/sitemap.htm">
                      Sitemap
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
