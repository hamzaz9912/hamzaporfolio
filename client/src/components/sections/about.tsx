export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Professional headshot placeholder */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
                alt="Professional headshot of Muhammad Hamza"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl card-hover"
                data-testid="img-profile"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Passionate Full-Stack Developer</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With over 3 years of experience in MERN stack development, I specialize in creating 
                robust, scalable web applications. My journey began with a passion for problem-solving 
                and has evolved into expertise in modern web technologies.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I thrive on turning complex problems into simple, beautiful, and intuitive solutions. 
                When I'm not coding, you'll find me exploring new technologies and contributing to 
                open-source projects.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-secondary rounded-lg" data-testid="stat-experience">
                  <div className="text-3xl font-bold text-primary mb-2">3+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-secondary rounded-lg" data-testid="stat-projects">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
