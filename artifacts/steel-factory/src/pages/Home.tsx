import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { 
  Building2, 
  HardHat, 
  Settings, 
  ShieldCheck, 
  ArrowLeft,
  ChevronLeft,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Factory,
  Globe2
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-0 lg:min-h-screen flex items-center">
        {/* Background Gradients & Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-l from-background/90 via-background/60 to-transparent z-10" />
          <div className="absolute inset-0 bg-background/40 z-10" />
          <img 
            src="/images/hero-steel.jpg" 
            alt="Steel factory interior" 
            className="w-full h-full object-cover object-center grayscale-[0.2]"
          />
        </div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-0 right-0 w-[50vw] h-full bg-primary/10 -skew-x-12 transform origin-top-right z-0" />

        <div className="container mx-auto px-4 relative z-20 py-20 lg:py-0">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                نصنع عصب البناء الحديث
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-foreground leading-[1.1] mb-6 tracking-tight">
                قوة لا تساوم,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
                  صلابة تبني المستقبل.
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground font-medium mb-10 max-w-2xl leading-relaxed">
                مصنع حديد رائد في تقديم أقوى منتجات الصلب للمشاريع الإنشائية العملاقة. جودة تعتمد عليها كبرى شركات المقاولات والهندسة.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-lg font-bold group">
                  اطلب تسعيرة الآن
                  <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold bg-background/50 backdrop-blur-sm border-border/50">
                  تصفح المنتجات
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-x-reverse divide-border/50"
          >
            {[
              { value: "+50", label: "عام من الخبرة", suffix: "" },
              { value: "2M", label: "طن إنتاج سنوي", suffix: " طن" },
              { value: "100%", label: "جودة معتمدة", suffix: "" },
              { value: "+500", label: "مشروع قومي", suffix: "" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="text-center px-4">
                <div className="text-4xl lg:text-5xl font-black text-primary mb-2" dir="ltr">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About / Features */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView">
              <h2 className="text-3xl lg:text-5xl font-black mb-6">لماذا نعتبر الخيار الأول للمشاريع العملاقة؟</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                نحن لا نصنع الحديد فقط، بل نصنع الثقة. تتجاوز منتجاتنا أصعب الاختبارات والمعايير العالمية لتكون الأساس المتين لأضخم الأبراج والجسور والبنية التحتية.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "صلابة مضمونة", desc: "حديد تسليح مطابق لأعلى المواصفات القياسية ASTM و ISO." },
                  { icon: Factory, title: "تكنولوجيا حديثة", desc: "أفران صهر متطورة تضمن نقاء الفولاذ وخلوه من الشوائب." },
                  { icon: Globe2, title: "تغطية شاملة", desc: "أسطول نقل ضخم يضمن وصول الطلبيات في الموعد المحدد." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden relative">
                <img 
                  src="/images/steel-workers.jpg" 
                  alt="Engineers inspecting steel" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 right-8 left-8 bg-card/90 backdrop-blur border border-border p-6 rounded-xl">
                  <div className="font-black text-2xl text-primary mb-2">رؤية هندسية دقيقة</div>
                  <p className="text-sm font-medium">فريق هندسي متخصص يراقب جودة الإنتاج على مدار الساعة.</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-card/50 relative border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl lg:text-5xl font-black mb-6">منتجاتنا</h2>
              <p className="text-lg text-muted-foreground">
                تشكيلة متكاملة من المنتجات الحديدية التي تلبي كافة احتياجات قطاع التشييد والبناء والصناعة.
              </p>
            </motion.div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { title: "حديد التسليح", desc: "حديد عالي المقاومة بجميع الأقطار للمباني الخرسانية.", img: "/images/steel-products.jpg" },
              { title: "الكمرات الحديدية", desc: "قطاعات حديدية ثقيلة للجسور والمخازن والهياكل المعدنية.", img: "/images/steel-project.jpg" },
              { title: "اللفائف والأسلاك", desc: "أسلاك تربط ولفائف صلب للصناعات التحويلية المختلفة.", img: "/images/hero-steel.jpg" }
            ].map((product, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-colors"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={product.img} 
                    alt={product.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">{product.desc}</p>
                  <Button variant="link" className="p-0 h-auto font-bold text-primary hover:text-primary/80 group/btn">
                    التفاصيل التقنية
                    <ChevronLeft className="ml-1 w-4 h-4 transition-transform group-hover/btn:-translate-x-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-background relative overflow-hidden border-t border-border">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm mb-6">
              <HardHat className="w-4 h-4" />
              أعمالنا تتحدث عنا
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">مشاريع أثبتت الجدارة</h2>
            <p className="text-lg text-muted-foreground">
              من الأبراج الشاهقة إلى الجسور العملاقة — حديدنا في قلب أضخم المشاريع الإنشائية.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {[
              {
                title: "برج التحدي",
                location: "الرياض، المملكة العربية السعودية",
                category: "أبراج سكنية",
                tonnage: "12,000",
                year: "2023",
                img: "/images/hero-steel.jpg",
                color: "from-orange-600/80"
              },
              {
                title: "جسر الملك خالد",
                location: "جدة، المملكة العربية السعودية",
                category: "بنية تحتية",
                tonnage: "28,500",
                year: "2022",
                img: "/images/steel-project.jpg",
                color: "from-red-700/80"
              },
              {
                title: "مجمع المطار الجديد",
                location: "القاهرة، مصر",
                category: "مطارات وموانئ",
                tonnage: "45,000",
                year: "2024",
                img: "/images/steel-workers.jpg",
                color: "from-slate-700/80"
              },
              {
                title: "منشأة الطاقة الشمسية",
                location: "أبوظبي، الإمارات",
                category: "طاقة ومرافق",
                tonnage: "8,200",
                year: "2023",
                img: "/images/steel-products.jpg",
                color: "from-orange-700/80"
              },
              {
                title: "ميناء الملك عبدالله",
                location: "رابغ، المملكة العربية السعودية",
                category: "موانئ وملاحة",
                tonnage: "62,000",
                year: "2021",
                img: "/images/hero-steel.jpg",
                color: "from-zinc-800/80"
              },
              {
                title: "مدينة نيوم الصناعية",
                location: "تبوك، المملكة العربية السعودية",
                category: "مدن مستقبلية",
                tonnage: "120,000",
                year: "2024",
                img: "/images/steel-project.jpg",
                color: "from-primary/80"
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                data-testid={`card-project-${i}`}
                className="group relative rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-500 cursor-pointer"
              >
                <div className="aspect-[4/3] relative">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} via-black/40 to-transparent`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-0 right-0 left-0 p-6">
                    <h3 className="text-xl font-black text-white mb-1">{project.title}</h3>
                    <div className="flex items-center gap-1 text-white/70 text-sm mb-3">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-white/90">
                        <span className="text-primary font-black text-lg" dir="ltr">{project.tonnage}</span>
                        <span className="text-xs font-medium mr-1">طن حديد</span>
                      </div>
                      <div className="text-white/60 text-sm font-bold">{project.year}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            className="flex flex-col sm:flex-row items-center justify-center gap-8 bg-card border border-border rounded-2xl p-8"
          >
            {[
              { value: "+300", label: "مشروع منجز" },
              { value: "15", label: "دولة تثق بنا" },
              { value: "500K", label: "طن إجمالي التوريد" }
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-black text-primary mb-1" dir="ltr">{s.value}</div>
                <div className="text-muted-foreground font-bold text-sm">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight text-background">
                هل لديك مشروع ضخم؟<br />
                دعنا نزودك بالصلابة المطلوبة.
              </h2>
              <p className="text-xl text-background/80 mb-10">
                فريق المبيعات جاهز لتقديم أفضل عروض الأسعار والدعم الفني لمشروعك.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" variant="default" className="h-14 px-10 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 border-none">
                  تواصل مع المبيعات
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold border-background/20 text-background hover:bg-background/10">
                  حمل الكتالوج
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl font-black mb-6">ابقى على تواصل</h2>
              <p className="text-lg text-muted-foreground mb-10">
                مكاتبنا مفتوحة وممثلي خدمة العملاء متواجدون للرد على كافة استفساراتكم.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary border border-border">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">المقر الرئيسي والمصنع</div>
                    <div className="text-muted-foreground">المنطقة الصناعية الكبرى، القطاع أ، شارع الفولاذ</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary border border-border">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">رقم المبيعات الموحد</div>
                    <div className="text-muted-foreground" dir="ltr">+966 9200 00000</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary border border-border">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">البريد الإلكتروني</div>
                    <div className="text-muted-foreground">sales@steelfuture.com</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp} 
              initial="initial" 
              whileInView="whileInView"
              className="bg-card p-8 rounded-2xl border border-border"
            >
              <h3 className="text-2xl font-bold mb-6">أرسل استفسارك</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">الاسم</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg bg-background border border-input focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="الاسم الكامل" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">الشركة</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg bg-background border border-input focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="اسم الشركة" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">البريد الإلكتروني</label>
                  <input type="email" className="w-full h-12 px-4 rounded-lg bg-background border border-input focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="name@company.com" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">رسالتك</label>
                  <textarea className="w-full h-32 p-4 rounded-lg bg-background border border-input focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none" placeholder="كيف يمكننا مساعدتك؟" />
                </div>
                <Button className="w-full h-12 text-lg font-bold mt-2">إرسال الرسالة</Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
                <span className="text-primary-foreground font-black text-sm tracking-tighter">F</span>
              </div>
              <span className="font-black text-xl tracking-tight">فولاذ المستقبل</span>
            </div>
            
            <div className="text-sm font-medium text-muted-foreground text-center">
              جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مصنع فولاذ المستقبل للحديد والصلب.
            </div>
            
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-full bg-background hover:bg-primary hover:text-primary-foreground">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-background hover:bg-primary hover:text-primary-foreground">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
