import { site } from "@/lib/site";
import T from "@/components/T";
import { Divider } from "@/components/Ornaments";
import SocialLinks from "@/components/SocialLinks";

export const metadata = {
  title: "परिचय — देवभूमि कथा कौन लिखता है और कैसे",
  description: "देवभूमि कथा गढ़वाल, हिमाचल और उत्तराखंड के देवी-देवताओं, धामों और लोक कथाओं का संग्रह है। जानिए हम कथाएँ कैसे लिखते और तथ्य कैसे जाँचते हैं।",
  alternates: { canonical: "/parichay" },
};

const HI = `<p>उत्तराखंड को यूँ ही <strong>देवभूमि</strong> नहीं कहा जाता। यहाँ हर गाँव का अपना देवता है, हर पहाड़ की अपनी कथा और हर नदी की अपनी मान्यता।</p><p><strong>देवभूमि कथा</strong> इन्हीं कथाओं को एक जगह सहेजने की कोशिश है — गोलू देवता से नंदा देवी तक, जागर से राजजात तक। साथ ही हम उन सवालों पर भी बात करते हैं जो अक्सर मन में आते हैं: <em>ऐसा क्यों होता है?</em></p><p>हम हर कथा को मान्यता, इतिहास और विज्ञान — तीनों नज़रिए से रखने की कोशिश करते हैं, ताकि आस्था का सम्मान भी हो और जानकारी भी सही रहे।</p><p>अगर आपके गाँव की कोई कथा या परंपरा है जो दुनिया तक पहुँचनी चाहिए, तो हमें ज़रूर बताइए।</p><h2>हम कैसे लिखते हैं</h2><ul><li>हर कथा में <strong>मान्यता</strong> (लोक विश्वास) और <strong>इतिहास/तथ्य</strong> को अलग-अलग साफ़ लिखा जाता है।</li><li>तारीख़, ऊँचाई, घटनाएँ जैसे तथ्य भरोसेमंद स्रोतों (समाचार पत्र, सरकारी/मंदिर समिति की जानकारी, विकिपीडिया) से जाँचे जाते हैं, और समाचार वाली पोस्ट के नीचे स्रोत दिए जाते हैं।</li><li>कोई गलती दिखे तो YouTube या Facebook पर बताइए — हम उसे जल्दी ठीक करते हैं।</li></ul><h2>हमसे जुड़े लोग</h2><p><strong>कुलबीर सिंह रावत</strong> पहाड़ की संस्कृति और गाँव की परंपराओं पर लिखते हैं और YouTube चैनल <em>Charakot village</em> चलाते हैं। उनके लेख उनके अपने नाम से छपते हैं।</p>`;
const HG = `<p>Uttarakhand ko yun hi <strong>Devbhoomi</strong> nahi kaha jaata. Yahan har gaon ka apna devta hai, har pahad ki apni katha aur har nadi ki apni manyata.</p><p><strong>Devbhoomi Katha</strong> inhi kathaon ko ek jagah sahejne ki koshish hai — Golu Devta se Nanda Devi tak, Jagar se Raj Jat tak. Saath hi hum un sawalon par bhi baat karte hain jo aksar mann mein aate hain: <em>aisa kyon hota hai?</em></p><p>Hum har katha ko manyata, itihaas aur vigyan — teeno nazariye se rakhne ki koshish karte hain, taaki aastha ka samman bhi ho aur jaankari bhi sahi rahe.</p><p>Agar aapke gaon ki koi katha ya parampara hai jo duniya tak pahunchni chahiye, to humein zaroor bataiye.</p><h2>Hum kaise likhte hain</h2><ul><li>Har katha me <strong>manyata</strong> (lok vishwas) aur <strong>itihaas/tathya</strong> ko alag-alag saaf likha jaata hai.</li><li>Tareekh, oonchai, ghatnayein jaise tathya bharosemand sroton (akhbaar, sarkari/mandir samiti ki jaankari, Wikipedia) se jaanche jaate hain, aur samachar wali post ke neeche srot diye jaate hain.</li><li>Koi galti dikhe to YouTube ya Facebook par bataiye — hum use jaldi theek karte hain.</li></ul><h2>Humse jude log</h2><p><strong>Kulbir Singh Rawat</strong> pahad ki sanskriti aur gaon ki paramparaon par likhte hain aur YouTube channel <em>Charakot village</em> chalate hain. Unke lekh unke apne naam se chhapte hain.</p>`;

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `परिचय — ${site.name}`,
    url: `${site.url}/parichay`,
    inLanguage: "hi",
    about: { "@type": "Organization", name: site.name, url: site.url },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head">
        <div className="wrap">
          <div className="ph-ic">🙏</div>
          <h1><T hi="परिचय" hg="Parichay" /></h1>
          <p><T hi="देवभूमि कथा के बारे में" hg="Devbhoomi Katha ke baare mein" /></p>
        </div>
      </section>
      <div className="wrap-narrow sec">
        <div className="prose">
          <T as="div" html hi={HI} hg={HG} />
        </div>
        <Divider />
        <div className="join">
          <h2><T hi="संपर्क करें" hg="Sampark karein" /></h2>
          <p><T hi="अपनी कथा, सुझाव या सवाल भेजने के लिए हमसे यहाँ जुड़ें:" hg="Apni katha, sujhav ya sawaal bhejne ke liye humse yahan judein:" /></p>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
