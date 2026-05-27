"use client";

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { 
  Sparkles,
  Wrench,
  FlaskConical,
  Warehouse,
  Palette,
  Sparkle,
  Building,
  ZapOff,
  ShieldCheck,
  CircuitBoard,
  Car,
  Droplets,
  Broom,
  CalendarClock,
  CheckCircle,
  Users
} from "lucide-react";

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="medium"
      background="floatingGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Epoksi Zeminler"
          navItems={[
            { name: "Anasayfa", id: "#home" },
            { name: "Hizmetler", id: "#hizmetler" },
            { name: "Projeler", id: "#projeler" },
            { name: "Hakkımızda", id: "#hakkimizda" },
            { name: "İletişim", id: "#iletisim" }
          ]}
          logoSrc="http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13547.jpg"
          logoAlt="Epoksi Zeminler Logo"
          button={{
            text: "Teklif Al",            href: "#iletisim"
          }}
          animateOnLoad={true}
        />
      </div>
      <div id="home" data-section="home">
        <HeroCentered
          title="Profesyonel Epoksi Zemin Çözümleri"
          description="Estetik, dayanıklı ve hijyenik zeminler için uzman ekibimizle tanışın. Mekanlarınıza değer katın."
          background={{ variant: "floatingGradient" }}
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/smiling-african-american-girl-sitting-cafe_1262-3083.jpg", alt: "Müşteri 1" },
            { src: "http://img.b2bpic.net/free-photo/confident-successful-middle-aged-business-leader_1262-4872.jpg", alt: "Müşteri 2" },
            { src: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg", alt: "Müşteri 3" },
            { src: "http://img.b2bpic.net/free-photo/portrait-beautiful-business-office-business-center_1303-20365.jpg", alt: "Müşteri 4" },
            { src: "http://img.b2bpic.net/free-photo/handsome-business-man-wearing-suit-looking-camera-smiling-broadly-with-happy-face-standing-white-background_141793-54115.jpg", alt: "Müşteri 5" }
          ]}
          avatarText="250+ memnun müşteri"
          buttons={[
            { text: "Teklif Al", href: "#iletisim" },
            { text: "Hizmetlerimiz", href: "#hizmetler" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="hakkimizda" data-section="hakkimizda">
        <TestimonialAboutCard
          tag="Hakkımızda"
          title="Epoksi Zemin Kaplamada Güvenilir Çözümler"
          description="Yüksek kaliteli epoksi zemin kaplama hizmetleriyle mekanlarınıza değer katıyoruz. Uzman ekibimiz ve yenilikçi çözümlerimizle sektörde öncüyüz."
          subdescription="Müşteri memnuniyetini esas alarak, her projede beklentilerin ötesine geçmeyi hedefliyoruz. Dayanıklı, estetik ve uzun ömürlü zeminler için doğru adres."
          icon={Sparkles}
          imageSrc="http://img.b2bpic.net/free-photo/hands-mixing-paing-with-drill_23-2149328128.jpg"
          imageAlt="Epoksi zemin uygulama süreci"
          mediaAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>
      <div id="hizmetler" data-section="hizmetler">
        <FeatureCardTen
          tag="Hizmetlerimiz"
          title="Epoksi Zemin Çözümlerimiz"
          description="Çeşitli sektörler ve ihtiyaçlar için özel olarak tasarlanmış epoksi zemin kaplama hizmetleri sunuyoruz."
          features={[
            {
              title: "Endüstriyel Epoksi Zeminler",              description: "Fabrikalar, depolar ve üretim tesisleri için aşınmaya, kimyasallara ve darbelere dayanıklı çözümler.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/spaces-parking-lot_1127-35.jpg",                imageAlt: "Endüstriyel epoksi zemin"
              },
              items: [
                { icon: Wrench, text: "Yüksek Dayanıklılık" },
                { icon: FlaskConical, text: "Kimyasal Direnç" },
                { icon: Warehouse, text: "Yoğun Trafiğe Uygun" }
              ],
              reverse: false
            },
            {
              title: "Dekoratif Epoksi Zeminler",              description: "Evler, ofisler, mağazalar ve oteller için estetik ve modern görünümlü, geniş renk ve desen seçenekleri.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349172.jpg",                imageAlt: "Dekoratif epoksi zemin"
              },
              items: [
                { icon: Palette, text: "Estetik Görünüm" },
                { icon: Sparkle, text: "Parlak Yüzey" },
                { icon: Building, text: "Çok Yönlü Kullanım" }
              ],
              reverse: true
            },
            {
              title: "Antistatik Epoksi Zeminler",              description: "Elektronik üretim alanları, laboratuvarlar ve veri merkezleri için statik elektriği dağıtan özel zeminler.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/bathroom-sign-door-inside_23-2149936878.jpg",                imageAlt: "Antistatik epoksi zemin"
              },
              items: [
                { icon: ZapOff, text: "ESD Koruması" },
                { icon: ShieldCheck, text: "Cihaz Güvenliği" },
                { icon: CircuitBoard, text: "Hassas Alanlar İçin" }
              ],
              reverse: false
            },
            {
              title: "Garaj Epoksi Zeminler",              description: "Konut ve ticari garajlar için yağ, kimyasal ve aşınmaya dayanıklı, kolay temizlenebilir zemin çözümleri.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/building-parking-lot_1127-25.jpg",                imageAlt: "Garaj epoksi zemin"
              },
              items: [
                { icon: Car, text: "Araç Trafiği İçin" },
                { icon: Droplets, text: "Leke Direnci" },
                { icon: Broom, text: "Kolay Temizlik" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="projeler" data-section="projeler">
        <ProductCardThree
          tag="Projelerimiz"
          title="Tamamladığımız Epoksi Projeleri"
          description="Çeşitli mekanlara uyguladığımız epoksi zemin kaplama projelerimizden örnekler."
          products={[
            { id: "p1", name: "Endüstriyel Depo Zemin", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/b1-parking-lot_1127-29.jpg", imageAlt: "Endüstriyel depo epoksi zemin" },
            { id: "p2", name: "Modern Ofis Zemin", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/detailed-structure-marble-natural-pattern-background-design_1258-77601.jpg", imageAlt: "Modern ofis epoksi zemin" },
            { id: "p3", name: "Kaymaz Üretim Alanı", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/people-driving-cars-city-street_23-2149091992.jpg", imageAlt: "Kaymaz üretim alanı epoksi" },
            { id: "p4", name: "Konut Garaj Zemin", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/light-blue-liquid-mixing-with-ornamental-stars-bright-bits_23-2147934579.jpg", imageAlt: "Konut garaj epoksi zemin" },
            { id: "p5", name: "Dış Mekan Teras Zemin", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/swimming-pool_1385-2261.jpg", imageAlt: "Dış mekan teras epoksi zemin" },
            { id: "p6", name: "Self-Leveling Showroom", price: "Fiyat Teklifi", imageSrc: "http://img.b2bpic.net/free-photo/skateboarding-practice-freestyle-extreme-sports-concept_53876-49180.jpg", imageAlt: "Self-leveling showroom epoksi" }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="metrikler" data-section="metrikler">
        <MetricCardOne
          tag="Başarılarımız"
          title="Rakamlarla Başarımız"
          description="Yılların deneyimi ve yüzlerce memnun müşteri ile sektörde fark yaratıyoruz."
          metrics={[
            { id: "m1", value: "15+", title: "Yıllık Deneyim", description: "Sektörde 15 yılı aşkın süredir hizmet veriyoruz.", icon: CalendarClock },
            { id: "m2", value: "500+", title: "Tamamlanan Proje", description: "500'den fazla başarılı projeyi hayata geçirdik.", icon: CheckCircle },
            { id: "m3", value: "98%", title: "Müşteri Memnuniyeti", description: "Müşterilerimizin %98'i hizmetlerimizden memnun kaldı.", icon: Users }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="yorumlar" data-section="yorumlar">
        <TestimonialCardFive
          tag="Müşteri Yorumları"
          title="Müşterilerimiz Ne Diyor?"
          description="Hizmet kalitemizden memnun kalan müşterilerimizin geri bildirimleri."
          testimonials={[
            { id: "t1", name: "Ayşe Yılmaz", date: "23.01.2024", title: "Mükemmel Garaj Zemin", quote: "Garaj zeminimiz harika oldu! Hem çok estetik hem de inanılmaz dayanıklı. Ekip çok profesyoneldi.", tag: "Garaj Epoksi", avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-work_23-2149304143.jpg", avatarAlt: "Ayşe Yılmaz", imageSrc: "http://img.b2bpic.net/free-photo/empty-hallway-background_23-2149408814.jpg", imageAlt: "Garaj epoksi zemin" },
            { id: "t2", name: "Can Demir", date: "15.02.2024", title: "Ofisimiz Yenilendi", quote: "Ofis zeminimiz için dekoratif epoksi kaplama yaptırdık. Sonuç beklediğimizden daha iyi, çok modern bir hava kattı.", tag: "Ofis Epoksi", avatarSrc: "http://img.b2bpic.net/free-photo/happy-business-woman-white-shirt_23-2148095748.jpg", avatarAlt: "Can Demir", imageSrc: "http://img.b2bpic.net/free-photo/glazed-breadcrumbs-wooden-plate-marble-table_114579-90036.jpg", imageAlt: "Ofis epoksi zemin" },
            { id: "t3", name: "Zeynep Kara", date: "05.03.2024", title: "Fabrikamızın Vazgeçilmezi", quote: "Fabrikamızın üretim alanları için endüstriyel epoksi zemin kaplama yaptırdık. Dayanıklılığı ve temizliği mükemmel.", tag: "Endüstriyel", avatarSrc: "http://img.b2bpic.net/free-photo/front-view-young-female-dark-jacket-pink-background_179666-14218.jpg", avatarAlt: "Zeynep Kara", imageSrc: "http://img.b2bpic.net/free-photo/lot-night-large-dirty-transportation_1127-2356.jpg", imageAlt: "Endüstriyel fabrika zemini" },
            { id: "t4", name: "Emre Akın", date: "10.04.2024", title: "Statik Elektrik Sorunu Bitti", quote: "Laboratuvarımızdaki antistatik epoksi zemin kaplamasıyla artık statik elektrik sorunumuz kalmadı. Güvenli ve kaliteli hizmet.", tag: "Laboratuvar", avatarSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg", avatarAlt: "Emre Akın", imageSrc: "http://img.b2bpic.net/free-photo/factory-workers-white-lab-suits-black-latex-gloves-working-with-some-modern-equipment-very-clean-room_645730-754.jpg", imageAlt: "Antistatik laboratuvar zemini" },
            { id: "t5", name: "Defne Sarı", date: "29.05.2024", title: "Showroom'a Yakışır Kalite", quote: "Showroom zeminimiz için tercih ettiğimiz epoksi kaplama, ürünlerimizi çok daha şık gösterdi. Gelen müşterilerden sürekli övgü alıyoruz.", tag: "Showroom", avatarSrc: "http://img.b2bpic.net/free-photo/smiling-lady-black-jacket-posing-isolated-background-happy-cheerful-woman-dark-suit-laughing-looking-into-camera_197531-18513.jpg", avatarAlt: "Defne Sarı", imageSrc: "http://img.b2bpic.net/free-photo/futuristic-gallery-space-with-illuminated-platform_23-2151986965.jpg", imageAlt: "Showroom epoksi zemin" }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="faq" data-section="faq">
        <FaqDouble
          tag="Sıkça Sorulan Sorular"
          title="Merak Ettikleriniz"
          description="Epoksi zemin kaplama hakkında en çok sorulan sorular ve cevapları."
          faqs={[
            { id: "q1", title: "Epoksi zemin kaplama ne kadar dayanıklıdır?", content: "Epoksi zemin kaplamaları, doğru uygulama ile yıllarca dayanıklılık gösterir. Aşınmaya, kimyasallara, suya ve darbelere karşı oldukça dirençlidir." },
            { id: "q2", title: "Epoksi zemin kaplama nerelerde kullanılır?", content: "Epoksi zemin kaplama, endüstriyel tesisler, depolar, fabrikalar, hastaneler, otoparklar, ofisler, konutlar ve mağazalar gibi birçok alanda tercih edilmektedir." },
            { id: "q3", title: "Uygulama süreci ne kadar sürer?", content: "Uygulama süresi zeminin büyüklüğüne, mevcut durumuna ve seçilen epoksi türüne göre değişiklik gösterir. Genellikle 2 ila 7 gün arasında tamamlanır." },
            { id: "q4", title: "Epoksi zemin kaplamanın bakımı nasıl yapılır?", content: "Epoksi zeminler kolay temizlenir ve bakım gerektirmez. Düzenli süpürme ve nemli paspas ile temizliği kolayca yapılabilir." },
            { id: "q5", title: "Fiyat teklifi nasıl alabilirim?", content: "Web sitemizdeki iletişim formunu doldurarak veya telefon numaramızdan bize ulaşarak ücretsiz keşif ve fiyat teklifi alabilirsiniz." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="iletisim" data-section="iletisim">
        <ContactSplitForm
          title="Bizimle İletişime Geçin"
          description="Epoksi zemin kaplama ihtiyaçlarınız için bize ulaşın, ücretsiz keşif ve teklif alın."
          inputs={[
            { name: "name", type: "text", placeholder: "Adınız Soyadınız", required: true },
            { name: "email", type: "email", placeholder: "E-posta Adresiniz", required: true },
            { name: "phone", type: "tel", placeholder: "Telefon Numaranız", required: false }
          ]}
          textarea={{ name: "message", placeholder: "Mesajınız", rows: 4, required: true }}
          imageSrc="http://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012376.jpg"
          imageAlt="Epoksi zeminli modern ofis alanı"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Gönder"
          useInvertedBackground={true}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Hizmetlerimiz",              items: [
                { label: "Endüstriyel Epoksi", href: "#hizmetler" },
                { label: "Dekoratif Epoksi", href: "#hizmetler" },
                { label: "Antistatik Epoksi", href: "#hizmetler" },
                { label: "Garaj Epoksi", href: "#hizmetler" }
              ]
            },
            {
              title: "Şirket",              items: [
                { label: "Hakkımızda", href: "#hakkimizda" },
                { label: "Projelerimiz", href: "#projeler" },
                { label: "Referanslar", href: "#yorumlar" }
              ]
            },
            {
              title: "İletişim",              items: [
                { label: "Bize Ulaşın", href: "#iletisim" },
                { label: "Sıkça Sorulanlar", href: "#faq" }
              ]
            }
          ]}
          bottomLeftText="© 2024 Epoksi Zeminler. Tüm hakları saklıdır."
          bottomRightText="Gizlilik Politikası | Kullanım Koşulları"
          useInvertedBackground={false}
        />
      </div>
    </ThemeProvider>
  );
}
