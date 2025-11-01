import welcomingSpace from "@/assets/welcoming-space.jpg";

const WelcomeSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative animate-fade-in order-2 md:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={welcomingSpace} 
                alt="Welcoming and comfortable healthcare facility with modern, calming interior design"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="animate-fade-in-up order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              A <span className="text-primary">Welcoming</span> Environment
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Step into a space designed with your comfort in mind. Our modern, calming facility creates the perfect atmosphere for your wellness journey.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              From the moment you walk through our doors, you'll experience a warm, patient-centered approach that puts your needs first. Our inviting environment helps you feel relaxed and confident about your care.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Comfortable Setting</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Modern Facilities</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-foreground">Caring Staff</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
