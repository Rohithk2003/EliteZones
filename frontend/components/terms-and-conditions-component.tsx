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
            <div>
              <h2 className="text-2xl font-bold mb-5">1. Use of the Website</h2>
              <div className="flex flex-col gap-5">
                <p className="text-muted-foreground">
                  The website, www.elitezonesproperties.com
                  (&aquot;Site&quot;)is an electronic web-based platform acting
                  as a search engine or advertising agency only, for exchanging,
                  exploring, and enhancing business online for real estate,
                  housing, and property in India. It is owned and managed by
                  Weblink .IN Pvt. Ltd. (&aquot;Company&quot;)with its
                  registered office at 33 & 33A, Rama Road, Industrial Area,
                  Near Kirti Nagar Metro Station, New Delhi, 110015 (India).
                </p>
                <p className="text-muted-foreground">
                  Any and all use of this website is subject to, and constitutes
                  acknowledgment and acceptance of, the following Terms and
                  Conditions (&aquot;Terms&quot;). It is mandatory for all Users
                  of the Site to have read carefully, fully understood, and be
                  in total agreement with the below-mentioned Terms before they
                  proceed to use any of the services of the Site
                  (&aquot;Services&quot;). The Services are available only to
                  those individuals, firms, or companies who can form legally
                  binding contracts under Indian laws. Weblink .IN Pvt. Ltd. may
                  amend these Terms of Use at any time by posting the amended
                  version on this site. Such an amended version shall
                  automatically be effective upon its posting on this site.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-5 ">2. Definition Clause</h2>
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
                  features of the Site (&aquot;Paid Services&quot;)to paying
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
                  us by clicking on the &quot;Feedback&quot;link at the footer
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
            <div>
              <h2 className="text-2xl font-bold mb-5 ">
                2. User&apos;s Obligations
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
            <div>
              <h2 className="text-2xl font-bold mb-5 ">
                2. User&apos;s Obligations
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
            <div>
              <h2 className="text-2xl font-bold mb-5 ">
                2. INTELLECTUAL PROPERTY RIGHTS
              </h2>
              <p className="text-muted-foreground text-lg">
                All logos, brands, trademarks, registered marks
                (&aquot;Marks&quot;) appearing in RealEstateIndia.Com are the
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
            <div>
              <h2 className="text-2xl font-bold mb-5 ">2. PROHIBITED USE</h2>
              <div className="flex flex-col gap-5 p-5 text-lg">
                <ul className="list-disc flex flex-col gap-4 text-xl">
                  {prohibitedUse.map((prohibiteduser, index) => (
                    <li key={index} className="text-muted-foreground ">
                      {prohibiteduser.text}
                      {prohibiteduser.subcolumns.length > 0 && (
                        <div className="p-5">
                          <ol className="flex flex-col gap-2 list-decimal ">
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
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold mb-5 ">COPYRIGHT POLICY</h2>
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
          </div>
        </div>
      </div>
    </div>
  );
}
