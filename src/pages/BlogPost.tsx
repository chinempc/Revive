import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import weightLossImage from "@/assets/blog-weight-loss.png";
import healthPhysicalImage from "@/assets/blog-health-physical.jpg";
import ivTherapyImage from "@/assets/blog-iv-therapy.png";
import nutritionImage from "@/assets/blog-nutrition.jpg";
import stdTestingImage from "@/assets/blog-std-testing.jpg";
import medicationImage from "@/assets/blog-medication.jpg";

const blogPostsData: Record<string, any> = {
  "1": {
    title: "Understanding Medical Weight Loss: A Comprehensive Guide",
    author: "Dr. Sarah Mitchell",
    date: "October 15, 2025",
    readTime: "8 min read",
    category: "Weight Loss",
    image: weightLossImage,
    content: `
      <h2>What is Medical Weight Loss?</h2>
      <p>Medical weight loss programs represent a scientifically-backed approach to achieving and maintaining a healthy weight. Unlike fad diets or quick-fix solutions, medical weight loss involves comprehensive evaluation by healthcare professionals who create personalized treatment plans based on your unique health profile, metabolism, and goals.</p>

      <h2>The Science Behind Medical Weight Loss</h2>
      <p>At Spring Life Health & Wellness, we understand that sustainable weight loss is about more than just counting calories. Our medical weight loss programs are built on evidence-based principles that address the complex interplay between metabolism, hormones, nutrition, and lifestyle factors.</p>
      
      <p>Research shows that medically supervised weight loss programs have significantly higher success rates compared to self-directed diets. This is because our approach addresses the root causes of weight gain, including metabolic dysfunction, hormonal imbalances, and underlying health conditions that may be hindering your progress.</p>

      <h2>Key Components of Our Program</h2>
      <p><strong>Comprehensive Medical Evaluation:</strong> Every patient begins with a thorough health assessment, including laboratory tests to evaluate thyroid function, metabolic markers, and other factors that influence weight management.</p>

      <p><strong>Personalized Treatment Plans:</strong> Based on your evaluation, we develop a customized plan that may include prescription medications, nutritional guidance, exercise recommendations, and behavioral counseling.</p>

      <p><strong>Ongoing Medical Supervision:</strong> Regular check-ins with our healthcare team ensure your plan is working effectively and can be adjusted as needed to optimize results.</p>

      <h2>Who Can Benefit?</h2>
      <p>Medical weight loss programs are ideal for individuals who have struggled with traditional diet and exercise programs, those with BMI over 27 with weight-related health conditions, or anyone seeking a science-based approach to sustainable weight management.</p>

      <h2>Getting Started</h2>
      <p>If you are ready to take control of your health with a program that is backed by medical expertise and personalized to your needs, contact Spring Life Health & Wellness today to schedule your initial consultation. Together, we will create a path to lasting weight loss success.</p>
    `,
  },
  "2": {
    title: "The Importance of Regular Health Physicals",
    author: "Dr. James Rodriguez",
    date: "October 10, 2025",
    readTime: "6 min read",
    category: "Preventive Care",
    image: healthPhysicalImage,
    content: `
      <h2>Why Annual Health Physicals Matter</h2>
      <p>Regular health examinations are one of the most important investments you can make in your wellbeing. Annual physicals provide a comprehensive overview of your health status and serve as a critical tool for preventing serious health issues before they develop.</p>

      <h2>What to Expect During Your Physical</h2>
      <p>A comprehensive health physical at Spring Life Health & Wellness includes a thorough review of your medical history, vital signs assessment, physical examination, and relevant laboratory tests. We take the time to discuss your health concerns, lifestyle factors, and preventive care strategies.</p>

      <p><strong>Vital Signs and Measurements:</strong> We check blood pressure, heart rate, temperature, height, weight, and BMI to establish baseline health metrics.</p>

      <p><strong>Physical Examination:</strong> Our providers conduct a complete head-to-toe examination, checking your heart, lungs, abdomen, skin, and other systems for any abnormalities.</p>

      <p><strong>Laboratory Testing:</strong> Based on your age, risk factors, and health history, we may recommend blood work to assess cholesterol levels, blood sugar, kidney function, liver enzymes, and other important markers.</p>

      <h2>Early Detection Saves Lives</h2>
      <p>Many serious health conditions, including diabetes, high blood pressure, and certain cancers, often have no symptoms in their early stages. Regular health physicals enable us to detect these conditions early when they are most treatable. Studies show that preventive care significantly reduces the risk of serious health complications and improves long-term outcomes.</p>

      <h2>Age-Specific Recommendations</h2>
      <p>The frequency and components of health physicals may vary based on your age and risk factors. Young adults may benefit from physicals every 2-3 years, while those over 50 or with chronic conditions should schedule annual examinations. Our team will help you determine the appropriate schedule for your individual needs.</p>

      <h2>Schedule Your Physical Today</h2>
      <p>Do not wait for symptoms to appear. Take a proactive approach to your health by scheduling your comprehensive physical examination with Spring Life Health & Wellness. Our caring team is here to help you achieve and maintain optimal health throughout your life.</p>
    `,
  },
  "3": {
    title: "IV Hydration Therapy: Benefits and What to Expect",
    author: "Lisa Thompson, NP",
    date: "October 5, 2025",
    readTime: "7 min read",
    category: "Wellness",
    image: ivTherapyImage,
    content: `
      <h2>What is IV Hydration Therapy?</h2>
      <p>IV hydration therapy delivers fluids, vitamins, minerals, and other nutrients directly into your bloodstream through an intravenous drip. This method bypasses the digestive system, allowing for 100% absorption and immediate availability to your cells.</p>

      <h2>The Science of IV Therapy</h2>
      <p>When you consume fluids and nutrients orally, they must pass through your digestive system where absorption rates can vary significantly. IV therapy eliminates this variable, ensuring that your body receives the full benefit of every nutrient administered. This direct delivery method produces faster, more noticeable results compared to oral supplementation.</p>

      <h2>Key Benefits of IV Hydration</h2>
      <p><strong>Rapid Rehydration:</strong> IV fluids can quickly restore your body's fluid balance, which is particularly beneficial after intense physical activity, illness, or travel.</p>

      <p><strong>Enhanced Energy Levels:</strong> B-vitamin complexes and other energy-supporting nutrients delivered via IV can provide an immediate boost to combat fatigue and improve mental clarity.</p>

      <p><strong>Immune System Support:</strong> High-dose vitamin C and other immune-boosting nutrients can help strengthen your body's natural defenses.</p>

      <p><strong>Faster Recovery:</strong> Athletes and active individuals use IV therapy to reduce recovery time after intense workouts or competitions.</p>

      <p><strong>Improved Skin Health:</strong> Specialized formulations can provide antioxidants and nutrients that support healthy, glowing skin from the inside out.</p>

      <h2>Customized Formulations</h2>
      <p>At Spring Life Health & Wellness, we offer several IV therapy formulations tailored to specific health goals. Whether you are seeking energy enhancement, immune support, athletic recovery, or beauty benefits, we can create a treatment plan that addresses your unique needs.</p>

      <h2>What to Expect During Treatment</h2>
      <p>IV therapy sessions typically last 30-45 minutes. You will relax comfortably while the nutrient-rich solution is administered. Most patients report feeling relaxed during treatment and notice improvements in energy and wellbeing within hours of their session.</p>

      <h2>Is IV Therapy Right for You?</h2>
      <p>IV hydration therapy is safe for most healthy adults and can be particularly beneficial for those experiencing fatigue, recovering from illness, preparing for or recovering from events, or seeking to optimize their health and wellness. Schedule a consultation with our team to learn more about how IV therapy can support your health goals.</p>
    `,
  },
  "4": {
    title: "Nutrition Counseling: Creating Sustainable Eating Habits",
    author: "Dr. Sarah Mitchell",
    date: "September 28, 2025",
    readTime: "9 min read",
    category: "Nutrition",
    image: nutritionImage,
    content: `
      <h2>The Foundation of Health</h2>
      <p>Nutrition is the cornerstone of good health, yet many people struggle to develop eating habits that support their wellness goals. At Spring Life Health & Wellness, our nutrition counseling services help you build a sustainable, enjoyable approach to eating that nourishes your body and supports your health objectives.</p>

      <h2>Beyond Dieting: A Lifestyle Approach</h2>
      <p>Traditional diets often fail because they are restrictive, difficult to maintain, and do not address the underlying factors that influence eating behaviors. Our nutrition counseling takes a different approach, focusing on creating lasting lifestyle changes rather than temporary dietary restrictions.</p>

      <p>We work with you to understand your relationship with food, identify barriers to healthy eating, and develop strategies that fit seamlessly into your daily life. This personalized approach increases the likelihood of long-term success and helps you develop a positive, sustainable relationship with food.</p>

      <h2>What to Expect from Nutrition Counseling</h2>
      <p><strong>Comprehensive Assessment:</strong> We begin by evaluating your current eating patterns, health status, lifestyle factors, and nutritional goals.</p>

      <p><strong>Personalized Meal Planning:</strong> Based on your assessment, we create customized meal plans that align with your preferences, schedule, and health objectives.</p>

      <p><strong>Education and Empowerment:</strong> We teach you about nutrition principles, help you understand food labels, and provide strategies for making healthy choices in various situations.</p>

      <p><strong>Ongoing Support:</strong> Regular follow-up sessions help you stay on track, address challenges, and refine your nutrition plan as your needs evolve.</p>

      <h2>Key Principles of Sustainable Nutrition</h2>
      <p>Our approach emphasizes whole, minimally processed foods; adequate protein intake to support metabolism and satiety; plenty of fiber-rich fruits and vegetables; healthy fats for hormone production and brain health; and proper hydration throughout the day.</p>

      <h2>Special Dietary Considerations</h2>
      <p>We provide specialized nutrition counseling for various health conditions and goals, including weight management, diabetes, cardiovascular health, digestive disorders, sports nutrition, and pregnancy nutrition. Our team has the expertise to address complex nutritional needs and create plans that support your specific health situation.</p>

      <h2>Start Your Nutrition Journey</h2>
      <p>Whether you want to lose weight, manage a health condition, improve athletic performance, or simply feel better, nutrition counseling at Spring Life Health & Wellness can help you achieve your goals. Contact us today to schedule your initial consultation and take the first step toward a healthier relationship with food.</p>
    `,
  },
  "5": {
    title: "STD Testing: Breaking Down the Stigma",
    author: "Dr. James Rodriguez",
    date: "September 20, 2025",
    readTime: "5 min read",
    category: "Sexual Health",
    image: stdTestingImage,
    content: `
      <h2>The Importance of Regular STD Testing</h2>
      <p>Sexual health is an essential component of overall wellness, yet many people avoid STD testing due to stigma, embarrassment, or misconceptions. At Spring Life Health & Wellness, we provide confidential, judgment-free STD testing and treatment in a professional, compassionate environment.</p>

      <h2>Why Regular Testing Matters</h2>
      <p>Many sexually transmitted infections have no visible symptoms, especially in the early stages. Regular testing is the only way to know your status and protect both your health and that of your partners. Early detection and treatment of STDs can prevent serious health complications and reduce transmission risk.</p>

      <p>The Centers for Disease Control and Prevention recommends annual STD screening for sexually active individuals, with more frequent testing for those with multiple partners or other risk factors.</p>

      <h2>What We Test For</h2>
      <p>Our comprehensive STD testing panel screens for the most common infections, including chlamydia, gonorrhea, syphilis, HIV, hepatitis B and C, and herpes simplex virus. We can customize testing based on your individual risk factors and concerns.</p>

      <h2>The Testing Process</h2>
      <p>STD testing at our clinic is quick, discreet, and professional. Depending on the tests ordered, we may collect blood samples, urine samples, or swabs. Most tests provide results within a few days, and we will contact you privately with your results and any necessary follow-up care.</p>

      <h2>Confidential and Compassionate Care</h2>
      <p>We understand that discussing sexual health can feel uncomfortable. Our team creates a safe, non-judgmental environment where you can openly discuss your concerns and receive the care you need. All testing and treatment is completely confidential and conducted with the utmost respect for your privacy.</p>

      <h2>Treatment Options</h2>
      <p>If you test positive for an STD, we provide prompt, effective treatment. Many bacterial STDs can be cured with antibiotics, while viral infections can be managed with antiviral medications. We also offer counseling on prevention strategies and partner notification services.</p>

      <h2>Take Control of Your Sexual Health</h2>
      <p>Regular STD testing is a responsible choice that demonstrates care for yourself and your partners. There is no shame in prioritizing your sexual health. Contact Spring Life Health & Wellness today to schedule confidential STD testing. We are here to support you with professional, compassionate care every step of the way.</p>
    `,
  },
  "6": {
    title: "Managing Your Medications: A Guide to Successful Treatment",
    author: "Lisa Thompson, NP",
    date: "September 15, 2025",
    readTime: "6 min read",
    category: "Medication",
    image: medicationImage,
    content: `
      <h2>The Importance of Medication Adherence</h2>
      <p>Taking medications as prescribed is crucial for managing chronic conditions and achieving optimal health outcomes. However, many people struggle with medication adherence due to complex regimens, side effects, cost concerns, or simply forgetting doses. At Spring Life Health & Wellness, we provide comprehensive medication management services to help you stay on track with your treatment plan.</p>

      <h2>Common Barriers to Medication Adherence</h2>
      <p>Understanding why people struggle with their medications is the first step in finding solutions. Common challenges include complex dosing schedules, multiple medications, unclear instructions, side effects, cost concerns, and difficulty remembering to take medications.</p>

      <h2>Strategies for Better Medication Management</h2>
      <p><strong>Set Up a Routine:</strong> Take your medications at the same time each day and link them to existing habits like brushing your teeth or eating meals.</p>

      <p><strong>Use Pill Organizers:</strong> Weekly pill organizers help you prepare medications in advance and easily track whether you have taken your daily doses.</p>

      <p><strong>Set Reminders:</strong> Use smartphone alarms or medication reminder apps to prompt you when it is time to take your medications.</p>

      <p><strong>Keep Medications Visible:</strong> Store your medications in a place where you will see them, rather than hidden away in a cabinet.</p>

      <p><strong>Understand Your Medications:</strong> Ask your healthcare provider about each medication - what it treats, how it works, and what side effects to watch for. Understanding the purpose of your medications increases adherence.</p>

      <h2>Our Medication Refill Services</h2>
      <p>Spring Life Health & Wellness makes it easy to stay current with your prescriptions. Our convenient refill service ensures you never run out of essential medications. We can coordinate with your pharmacy to streamline the refill process and help you maintain consistency in your treatment.</p>

      <h2>Managing Side Effects</h2>
      <p>If you experience side effects from your medications, do not stop taking them without consulting your healthcare provider. Many side effects are temporary or can be managed with dosage adjustments or alternative medications. Open communication with your provider is key to finding the right treatment approach.</p>

      <h2>Regular Medication Reviews</h2>
      <p>During your regular check-ups, we review all your medications to ensure they are still necessary and working effectively. We look for potential drug interactions, opportunities to simplify your regimen, and ways to reduce costs while maintaining treatment efficacy.</p>

      <h2>Partner With Us for Better Health</h2>
      <p>Successful medication management is a partnership between you and your healthcare team. At Spring Life Health & Wellness, we are committed to helping you understand your medications, overcome adherence challenges, and achieve your health goals. Contact us today to discuss your medication management needs or to set up convenient refill services.</p>
    `,
  },
};

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPostsData[id || "1"];

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
            <Link to="/blog">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <article className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/blog">
              <Button variant="ghost" className="mb-8">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>

            <div className="mb-8">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {post.image && (
              <div className="mb-12 rounded-xl overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            <div
              className="prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-p:mb-6 prose-p:text-foreground/90 prose-strong:text-foreground prose-strong:font-semibold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-12 pt-8 border-t">
              <Link to="/book-appointment">
                <Button size="lg" className="w-full md:w-auto">
                  Book an Appointment
                </Button>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
