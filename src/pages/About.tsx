import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, Heart, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
          <div className="container px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">About MobileHub</h1>
              <p className="text-lg text-muted-foreground">
                Your trusted partner for premium mobile accessories since 2024
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Our Mission</h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                At MobileHub, we're dedicated to providing high-quality mobile accessories
                that enhance your digital lifestyle. We believe that the right accessories
                can transform your mobile experience, making it more convenient, stylish,
                and secure.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-primary/10">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Quality First</h3>
                  <p className="text-muted-foreground">
                    Every product is carefully selected and tested to ensure it meets our
                    high standards
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-accent/10">
                    <Heart className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Customer Focused</h3>
                  <p className="text-muted-foreground">
                    Your satisfaction is our priority. We're here to help you find the
                    perfect accessories
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-primary/10">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Innovation</h3>
                  <p className="text-muted-foreground">
                    We stay ahead of trends to bring you the latest and greatest in mobile
                    technology
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-muted/50">
          <div className="container px-4">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
              <p className="text-muted-foreground">
                MobileHub was founded with a simple vision: to make premium mobile
                accessories accessible to everyone. We noticed a gap in the market for
                high-quality, affordable accessories that combine style with functionality.
              </p>
              <p className="text-muted-foreground">
                Today, we serve thousands of satisfied customers worldwide, offering a
                carefully curated selection of mobile accessories from trusted brands and
                innovative newcomers. Our team is passionate about mobile technology and
                committed to helping you find the perfect products for your needs.
              </p>
              <p className="text-muted-foreground">
                Whether you're looking for protection, convenience, or style, MobileHub has
                something for everyone. Thank you for choosing us as your mobile accessories
                destination.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
