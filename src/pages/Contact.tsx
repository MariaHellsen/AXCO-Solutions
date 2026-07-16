import { Layout } from "@/components/layout/Layout";
import katerinaRyanImg from "@/assets/katerina-ryan.jpeg.asset.json";

const ContactPage = () => {
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-2xl sm:text-3xl lg:text-4xl text-foreground leading-relaxed">
                Looking forward to hearing from you
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <img
                src={katerinaRyanImg.url}
                alt="Katerina Ryan, Sales Director at AXCO Solutions"
                className="w-full max-w-[90px] rounded-xl object-cover shadow-lg"
              />
              <div className="text-foreground/80 space-y-1">
                <p className="font-medium text-foreground">Katerina Ryan, Sales Director</p>
                <p>AXCO Solutions d.o.o.</p>
                <a
                  href="mailto:katerina@axcosolutions.eu"
                  className="text-foreground hover:text-highlight transition-colors underline underline-offset-4"
                >
                  katerina@axcosolutions.eu
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
