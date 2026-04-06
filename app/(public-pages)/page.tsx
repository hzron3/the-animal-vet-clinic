import {
  HeroSection,
  FeaturedServicesSection,
  AboutPreviewSection,
  WhyChooseUsSection,
  StatsSection,
  SpecialServicesSection,
  TestimonialsSection,
  TeamSection,
  AppointmentSection,
  RecentNewsSection,
  BottomCTASection,
} from "../components/home-sections";

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeaturedServicesSection />
      <AboutPreviewSection />
      <WhyChooseUsSection />
      <StatsSection />
      <SpecialServicesSection />
      <TestimonialsSection />
      {/* <TeamSection /> */}
      <AppointmentSection />
      <RecentNewsSection />
      {/* <BottomCTASection /> */}
    </>
  );
};

export default Home;
