'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer?: string;
  answerLayout?: 'synopsis' | 'security';
}

const appealFaqs: FAQItem[] = [
  {
    question: 'What is the Appeal to the United Nations?',
    answer: 'The Appeal to the United Nations is a declaration by ordinary people concerning the conduct of the State of Israel towards the State of Palestine, other states in the Middle East and the Rule of Law. It calls upon the United Nations to take collective and corrective action in response to the absence of the Rule of Law in the illegally occupied territories and the grave consequences for the people of Palestine. The Appeal asks the United Nations to uphold international law, protect human rights and take effective measures to rein in the State of Israel.'
  },
  {
    question: 'Who are the members of the assembly?',
    answer: 'The idea behind the Assembly convened to adopt the Appeal to the United Nations was inspired by the United States Declaration of Independence. The preamble to this 1776 Declaration states that the Representatives were assembled in an Assembly. In the case of the Appeal to the UN, it was considered appropriate for it likewise to be adopted by an Assembly of Ordinary People. The idea was that this Assembly should consist of at least ten people. This was duly achieved: the Assembly consists of five men and five women. For reasons of privacy, their names have not been disclosed. Every member of the Assembly is, of course, free to make his or her direct involvement in the Appeal public on their own initiative.'
  },
  {
    question: 'Why has the Appeal been made now?',
    answer: 'We, ordinary people, witness daily the horrific fate of the people of Palestine and the dramatic and inhumane consequences of the absence of the Rule of Law in the illegally occupied territories. The multitude of expressions of violence by the State of Israel, and conduct which we consider to constitute acts of genocide and war crimes, have made immediate collective and corrective action by the United Nations indispensable. We believe that the prolonged failure of the United Nations and the wider international community to respond effectively has undermined the credibility of the international framework itself.'
  },
  {
    question: 'What does the Appeal ask the United Nations to do?',
    answer: 'The Appeal asks the United Nations to suspend the full membership of the State of Israel, compel Israel to withdraw from the occupied territories, act so that Israel respects the Rule of Law, reinvent the United Nations so its agencies and human rights protections are defended, and systematically involve women in meaningful decision-making processes and agencies.'
  },
  {
    question: 'What is the campaign\'s central concern?',
    answer: 'The campaign\'s central concern is the absence of the Rule of Law in the illegally occupied territories of the State of Palestine, and the dramatic and inhumane consequences of that absence for the Palestinian people. The Appeal concerns the conduct of the State of Israel and the responsibilities of the United Nations; it is not directed against any people, religion or nationality.'
  },
  {
    question: 'What does the campaign mean by the Rule of Law?',
    answer: 'The Rule of Law means that the State must adhere to the law, just as civilians are bound by the law. It must comply with judicial rulings, respect human rights, fulfil obligations arising from treaties and international law, and ensure meaningful supervision and accountability of those acting on its behalf. The Rule of Law is particularly important during armed conflict and occupation because legal limits are essential to protect civilian life, human dignity and the rights of an occupied people.'
  },
  {
    question: 'What is the role of the European coalition?',
    answer: 'The European coalition will bring together civic organisations across Europe that support the Appeal\'s call for respect for the Rule of Law and corrective action by the United Nations. It will provide a platform for sharing verified information, coordinating peaceful public engagement, and strengthening contact with political decision-makers, UN missions and the wider public.'
  },
  {
    question: 'Who can support or join the campaign?',
    answer: 'Individuals may sign in support of the Appeal, including with an organisational affiliation where relevant. Organisations interested in promoting the Appeal or discussing possible collaboration are invited to contact us at contact@ruleoflawappeal.org. Support is open to all who share the Appeal\'s commitment to the Rule of Law, fundamental values and peaceful coexistence.'
  },
  {
    question: 'What can an organisation or individual do to support the Appeal?',
    answer: 'Organisations and individuals can read and share the Appeal, help bring it to the attention of others, and express support for its demand that the United Nations take collective and corrective action. Civic organisations may contact RuleofLawAppeal to discuss endorsement, joining the European coalition, sharing the Appeal with their members, contributing expertise, or taking part in future peaceful public engagement.'
  },
  {
    question: 'Where can journalists, organisations and members of the public find the full Appeal?',
    answer: 'The full Appeal can be found on the RuleofLawAppeal website. Information not available on the website may be requested by email at contact@ruleoflawappeal.org. Depending on the nature of the request and the information available to us, we may not be able to provide all requested material.'
  },
  {
    question: 'Is there an abstract or an extended abstract of the Appeal?',
    answer: 'A brief abstract and an extended abstract, meaning a more detailed summary, are available in the Extended abstract section near the beginning of this website.'
  },
  {
    question: 'Is there a synopsis of the Appeal?',
    answerLayout: 'synopsis',
  },
];

const campaignFaqs: FAQItem[] = [
  {
    question: 'How does the campaign ensure that its advocacy is peaceful and non-discriminatory?',
    answer: 'The campaign is committed to peaceful and lawful civic participation, and to equal human dignity for all people. It rejects antisemitism, anti-Palestinian racism, Islamophobia, racism, threats, harassment, hate speech and collective blame. The Appeal concerns the conduct of the State of Israel and the responsibilities of the United Nations; it is not directed against any people, religion, nationality or ethnic group.'
  },
  {
    question: 'Does supporting the campaign require agreement with every word of the Appeal?',
    answer: 'Support for the campaign does not necessarily mean endorsement of every formulation in the Appeal. It means support for its central demand that the United Nations take effective action to uphold the Rule of Law and respect international law.'
  },
  {
    question: 'What happens after the Appeal is submitted?',
    answer: 'Following submission of the Appeal, RuleofLawAppeal will seek to build support among civic organisations and ordinary people, share information about the Appeal, and engage peacefully with UN missions, political representatives and the wider public. The campaign will monitor responses and communicate significant developments to supporters and participating organisations.'
  },
  {
    question: 'How will the campaign handle donations, personal data and use of logos?',
    answer: 'RuleofLawAppeal will handle donations, personal data, names and logos transparently and only for agreed campaign purposes. Personal data will be processed in accordance with applicable data-protection rules, and the name or logo of an individual or organisation will not be made public without express consent. Information about funding arrangements, privacy practices and permissions for use of logos will be made available on the website.'
  },
];

const principlesFaqs: FAQItem[] = [
  {
    question: 'The Appeal states that Israel behaves as a predatory and terror state. Are you anti-Israel?',
    answer: 'No. We distinguish between the right of the State of Israel to exist and the conduct of the Israeli state. The terms “predatory” and “terror” are both explained in the Appeal. We criticise Israel’s conduct, including its acquisition and continued control of territory through the 1967 war and its subsequent settlement and annexation policies. Acquiring territory through force and refusing to relinquish it is predatory behaviour. The Palestinian population in these territories experiences state-sanctioned terror.'
  },
  {
    question: 'Many Palestinians and their sympathisers shout, “From the River to the Sea, Palestine Will Be Free.” Isn’t that a threat to the State of Israel?',
    answer: 'We do not support that slogan. A slogan should, however, be judged in the context in which it is used and should not automatically be equated with a concrete threat to the existence of a state. We believe the slogan should instead be: “From the River to the Sea, Only Peace Will Set Both Peoples Free.”'
  },
  {
    question: 'Israel has faced threats to its existence from surrounding countries. After the 7 October 2023 massacre, Hezbollah attacked northern Israel, while Iran has supported Israel’s enemies for decades. How do you respond to these threats?',
    answer: 'The best protection is Oz VeShalom: strength and peace. Strength is not demonstrated through ethnic cleansing or genocidal practices, such as obstructing water and food supplies, but through achieving peace treaties and executing on them — as Israel did with Egypt and Jordan and, later, through the Abraham Accords. Israel should also seek peace with the Palestinians.'
  },
  {
    question: 'It takes two to tango. The Palestinians rejected the 1947 UN Partition Plan. Palestinian fedayeen tried to destroy Israel in the 1970s and later, and Hamas officially still calls to undo the State of Israel. With that in mind, how can peace then be achieved?',
    answer: 'In 1947, Palestinians believed that Jews had taken land on which their ancestors had lived for many centuries. Under the plan, Jews constituted approximately 33% of the inhabitants of Mandatory Palestine, yet approximately 56% of the territory was allocated to a Jewish state. It took until September 9, 1993, for PLO chairman Yasser Arafat to write Israeli Prime Minister Yitzhak Rabin “The PLO recognises the right of the State of Israel to exist in peace and security.” The PLO accepted UN resolutions 242 and 338 and renounced terrorism and other acts of violence. On the same day, Israel recognised the PLO as the representative of the Palestinian people. This mutual recognition paved the way for the signing of the Oslo Accords on 13 September 1993. Following the failure of the Camp David summit (2000) and the outbreak of the Second Intifada in 2000, the Oslo peace process effectively collapsed. Since the collapse of the “Oslo peace process”, successive Israeli governments have not acknowledged, through their policies and actions, the Palestinians’ right to statehood.'
  },
  {
    question: 'You speak of “occupied territories”. Other people speak of Judea and Samaria instead of “occupied territories”. These territories were once inhabited by Jews in Biblical times. Can this be reconciled?',
    answer: 'The International Court of Justice (ICJ) concluded in its advisory opinion of 19 July 2024 that Israel’s continued presence in the Occupied Palestinian Territory is unlawful. This supports the use of the internationally recognised term “occupied territories.” If we attempted to restore borders from antiquity, we would create chaos. Furthermore, using ancient names for the occupied territories — such as Judea and Samaria — does not make these territories Jewish property. To be clear, throughout the millennia, extensive migrations took place and borders repeatedly changed. After the Second World War, the international community resolved that such a devastating war should never happen again. That is why states worked so earnestly to develop international law. Historical and religious associations with a territory cannot, by themselves, override the outcome of the application of contemporary international law.'
  },
  {
    question: 'Is the International Court of Justice (ICJ) biased against Israel?',
    answer: 'Governments subject to adverse findings by international courts often make the same claim. That is a common response to unwelcome judicial findings. Those whose conduct has been found unlawful may seek arguments to undermine the authority of the court and its findings, but a once-given ruling will stand no matter what. Within the context of the Rule of Law an unwelcome ruling can be appealed. Furthermore, it is noted that ICJ judges are elected by the United Nations General Assembly and Security Council. Getting elected is no “walk over” achievement for any judge. Once elected, they examine extensive written and oral submissions, often comprising thousands of pages of documentation, before reaching a judgment or issuing an advisory opinion.'
  },
  {
    question: 'Are nominations of judges to the ICJ political nominations?',
    answer: 'Political considerations may play a role, as they do in many international appointments. Candidates are nominated by national groups associated with the Permanent Court of Arbitration, although governments can influence this process. The nominations must also be based on merit: under the Statute of the ICJ, judges must be people of high moral character who possess the qualifications required for appointment to the highest judicial offices in their respective countries or be jurists of recognised competence in international law. The judges are subsequently elected, independently of one another, by the United Nations General Assembly and Security Council.'
  },
  {
    question: 'Did God not promise the land Israel to the Jews?',
    answer: 'The belief that God promised the land Israel to the Jewish people is rooted in interpretations of ancient biblical texts. These interpretations have changed throughout the centuries. As an example may serve the particular Christian restorationist interpretation that these promises should result in the return of the Jews to Palestine while the establishment of Jewish sovereignty developed strongly within sections of Protestant Christianity from the seventeenth century onwards. These views are, however, disputed. Interpretations of biblical texts have changed throughout history and are not shared by all religious groups — or even by all Jews or all Christians. Europe experienced the horrendous Thirty Years’ War in the seventeenth century, a European war in which religion, territory and political power mixed, analogous to the beliefs of religious Jewish settlers who also mix religion, territory and political power. We reject that, in this day, religious convictions and territorial claims can legitimately be advanced through armed force. In the context of the Rule of Law, dispute resolution about land, property and rights must ultimately always take place in court or through similar proceedings, not on the battlefield. Due process is key.'
  },
  {
    question: 'Many countries violate the Rule of Law. Why focus on Israel?',
    answer: 'It is true that many countries violate the Rule of Law, but there are gradations in the nature, duration and severity of such violations. Israel’s prolonged occupation, settlement policies, annexation measures and treatment of the Palestinian population constitute exceptionally grave and sustained violations of international law. They are particularly significant because they have continued for decades despite numerous United Nations resolutions and international judicial findings. In addition, it should be recalled that the State of Israel was very much prepared by the United Nations (based on the 1947 UN Partition Plan), making it beyond belief that this country acts so gravely against the objectives of the United Nations, being the organisation that laid major legal groundwork for its very existence. The history of the State of Israel is unlike most other countries which have a legislative history without initial involvement of the United Nations. Moreover, pointing to violations by other states cannot justify Israel’s conduct. If such an argument were allowed to prevail, we would descend into a world governed only by sheer force.'
  },
  {
    question: 'Can we trust the United Nations? It talks, but we see no improvements on the ground.',
    answer: 'The United Nations can act only within the authority granted to it by its member states. Its capacity to act is also constrained by the structure established after the Second World War, particularly the privileged position and veto powers of the five permanent members of the Security Council. That structure frequently prevents effective action. The structure in question is, according to many, prone to thorough revision. The United Nations therefore needs to reinvent itself. It should become capable of reducing or suspending the rights of member states when they become gross and persistent violators of the Rule of Law. Under the present UN Charter, suspension of a member state’s rights requires a recommendation from the Security Council followed by a decision of the General Assembly. Our appeal calls for the international community to confront both Israel’s violations and the institutional limitations that have prevented the United Nations from responding effectively in taking corrective actions.'
  },
  {
    question: 'Are Muslims opposed to the State of Israel?',
    answer: 'We reject such generalisations. Muslims do not form a single political or religious bloc, and criticism of the conduct of the Israeli state should in no way be automatically interpreted as opposition to Israel’s existence. Several Muslim-majority countries have recognised Israel, concluded peace treaties or established diplomatic relations with it. Muslim religious leaders have made great efforts to refute extremist thought within Muslim communities. They have also repeatedly reached out to non-Muslims. Examples include the 2004 Amman Message, which rejected religious extremism and illegitimate declarations of apostasy; the 2007 initiative A Common Word Between Us and You, through which Muslim scholars called for dialogue and cooperation with Christian leaders; the 2016 Marrakesh Declaration, which defended the rights of religious minorities in Muslim-majority countries; and the 2019 Document on Human Fraternity for World Peace and Living Together, jointly signed by the Grand Imam of Al-Azhar, Ahmad al-Tayyeb, and Pope Francis.'
  },
  {
    question: 'Don’t we need more dialogue preceding the application of the Rule of Law?',
    answer: 'Dialogue and the Rule of Law should reinforce each other. Dialogue can help people understand one another and find workable solutions, but it cannot replace justice or compliance with the law. Ordinary people cannot enforce international law; that responsibility rests primarily with states and international institutions. Citizens can and should, however, call upon their own and other governments to uphold the law. When states fail to do so, they undermine public confidence in the Rule of Law. Dialogue between people with sharply different views remains valuable. But when serious injustice and unequal power are not acknowledged, the weaker party cannot reasonably be expected to participate in dialogues with confidence or enthusiasm. Dialogue that avoids questions of occupation, dispossession, violence and equal rights quickly tends to become hollow and may cause people to turn away from dialogue initiatives.'
  },
  {
    question: 'Why should ordinary citizens call upon states to uphold the Rule of Law? They are not decision makers and if they call for upholding the Rule of Law, they create tensions with other citizens who hold different views.',
    answer: 'If ordinary citizens see massive injustice or see one’s own government turning a blind eye for economic, political or other reasons, it undermines trust in the Rule of Law. Tensions with other people in society are not avoided by not addressing the Rule of Law but by ensuring that it is acted upon.'
  },
  {
    question: 'Isn’t people’s security best guaranteed by a strong arm: a combination of strong and visible security services, police forces and armed forces, or elements of these institutions?',
    answerLayout: 'security',
  },
];

function FAQGroup({ items, startIndex }: { items: FAQItem[]; startIndex: number }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="section-content">
      {items.map((item, index) => (
        <div key={startIndex + index} className="faq-item">
          <div
            className="faq-question"
            onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
          >
            {expandedIndex === index ? '▼ ' : '▶ '} {item.question}
          </div>
          {expandedIndex === index && (
            <div className="faq-answer">
              {item.answerLayout === 'synopsis' ? (
                <>
                  <p>A comprehensive overview of the Appeal has been given in the cover letter to the Secretary-General of the United Nations (dated 28 August 2026). This letter, which is not published on this website, contains the following synopsis of the Appeal.</p>
                  <blockquote>
                    <p>“The core of the […] document is the assertion that Israel is responsible for acts of genocide, war crimes, ethnic cleansing and systematic violations of international law, and that the United Nations bears shared responsibility, having endorsed the State of Israel in 1949 and having failed in its corrective actions.</p>
                    <p className="faq-answer-label">The text describes:</p>
                    <ul>
                      <li>the displacement of Palestinians since 1948;</li>
                      <li>the wars and occupation of Gaza, East Jerusalem, the West Bank and parts of Lebanon and Syria;</li>
                      <li>the humanitarian consequences of the conflict since the Hamas attack on October 7, 2023;</li>
                      <li>Israel’s failure to respect the Rule of Law and international treaties;</li>
                      <li>why acts of genocide and war crimes disqualify a state in several ways and particularly so when such a state has been initiated in part by the United Nations – an organisation which has its goals set to do precisely the opposite;</li>
                      <li>the United Nations’ incapacity to intervene effectively.</li>
                    </ul>
                    <p className="faq-answer-label">On this basis, the United Nations is requested:</p>
                    <ul>
                      <li>to suspend the full membership of the State of Israel at the UN and in all UN agencies, limiting it to observer status<sup className="faq-footnote-marker">1</sup>; </li>
                      <li>to compel Israel to withdraw from the occupied territories in accordance, among others, with UN Security Council Resolution 242, the ruling of the International Court of Justice of 19 July 2024 and UN General Assembly Resolution 194;</li>
                      <li>to act in such a manner that the State of Israel respects the Rule of Law;</li>
                      <li>to reinvent the United Nations itself in such a manner that its agencies are protected, that Human Rights are defended, and that the General Assembly can act promptly and collectively in the case of genocide and war crimes, if necessary circumventing the Security Council;</li>
                      <li>to systematically involve women in a meaningful way in the decision-making processes and agencies.</li>
                    </ul>
                    <p className="faq-footnote"><sup>1</sup> It is proactively understood that the observer-status, as requested under 1, may shift back to full-member status depending on the moment when the State of Israel meets the standard of the Rule of Law, including adherence to international law. The charter mentions suspension (art. 5) and expulsion (art. 6). We believe that the UN should nonetheless act as requested in the light of extreme violations of the Rule of Law and reduce the position of the State of Israel to observer status.</p>
                    <p>In addition, our Appeal offers a broader moral and political reflection on violence, the abuse of power, freedom of expression, the international legal order, and the role of leadership and gender in conflicts. Ultimately, the undersigned advocate for a peaceful society founded on mutual respect and dignity, human rights, and the Rule of Law.</p>
                    <p>It is finally suggested that the UN activates the international community to become a corrective force for Israel to reform itself by isolating Israel and its complicit allies through cessation of trade with parties that have ties with the Israeli government, by applying selectivity in cultural exchange and international travel in view of acts of genocide, crimes of war, violations of human rights and infringement of civic freedoms.”</p>
                  </blockquote>
                </>
              ) : item.answerLayout === 'security' ? (
                <>
                  <p>Calls for greater security often go hand in hand with attempts to justify frustrating, weakening or circumventing the Rule of Law. We advocate an open society in which the strong arm operates within and abides by the Rule of Law. This serves the interests of ordinary citizens. By acting within the law, these institutions protect both people’s security and the freedoms they enjoy in a rules-based society.</p>
                  <p>The principles that constitute the Rule of Law are therefore also essential foundations of an open society. Current pressures in the Middle East and elsewhere to strengthen the coercive power of the state at the expense of the Rule of Law ultimately serve the agendas of state actors or political parties that regard an open society - and the exchange of different ideas inherent in it - as an obstacle.</p>
                  <p>Where the Rule of Law prevails, people are more likely to reach for a pen than for a weapon.</p>
                </>
              ) : item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq">
      <h2>Frequently Asked Questions</h2>
      <h3>The Appeal</h3>
      <FAQGroup items={appealFaqs} startIndex={0} />
      <h3>The Campaign</h3>
      <FAQGroup items={campaignFaqs} startIndex={appealFaqs.length} />
      <h3>Principles and positions</h3>
      <FAQGroup items={principlesFaqs} startIndex={appealFaqs.length + campaignFaqs.length} />
    </section>
  );
}
