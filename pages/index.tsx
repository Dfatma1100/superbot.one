import Head from "next/head";
import Banner from "@/component/Banner";
import Banner1 from "@/component/Banner1";
import Banner2 from "@/component/Banner2";
import Clientle from "@/component/Clientle";
import Platform from "@/component/Platform";
import Automation from "@/component/Automation";
import Values from "@/component/Values";
import Industries1 from "@/component/Industries1";
import Different from "@/component/Different";
import Testimonials from "@/component/Testimonials";
import Integration from "@/component/Integration";
import RequestDemo from "@/component/RequestDemo";
import VoiceAISection from "@/component/VoiceAISection";
import HomeProduct from "@/component/HomeProduct";
import Banner5 from "@/component/Banner5";
import Industries from "@/component/Industries";
import LandingHome from "@/component/LandingHome";

export default function Home() {
  return (
    <>
      {/* HOME PAGE KA PURA SEO YAHAN */}
      <Head>
        {/* Title */}
        <title>Best AI Voice Bot Platform for CX Automation | Superbot</title>

        {/* Description */}
        <meta
          name="description"
          content="SuperBot is a SaaS-Based, Conversational AI Platform helping clients with contact centre automation to elevate the customer experience by providing complete CX Automation with the help of a Conversational AI Voice Bot that can engage in intelligent, human-like converasations"
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="Voice Bot,voicebot ,ai voice bot"
        />

        {/* Canonical URL */}
        <link rel="canonical" href="https://superbot.one" />

        {/* Open Graph - Social media preview */}
        <meta property="og:title" content="SuperBot - AI Automation Platform" />
        <meta
          property="og:description"
          content="Transform your business with AI automation"
        />
        <meta
          property="og:image"
          content="https://superbot.one/og-home.jpg"
        />
        <meta property="og:url" content="https://superbot.one" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SuperBot - AI Automation" />
        <meta
          name="twitter:description"
          content="Transform your business with AI"
        />
        <meta
          name="twitter:image"
          content="https://superbot.one/og-home.jpg"
        />
      </Head>

      {/* HOME PAGE CONTENT */}
      <main>
        {/* <Banner5 /> */}
        <LandingHome />
        
        {/* <Banner2 /> */}
        {/* <Banner /> */}
        {/* <Banner /> */}
        {/* <Banner1 /> */}
        {/* <Clientle /> */}
        {/* <Platform /> */}
        {/* <Automation /> */}
        {/* <Values /> */}
        {/* <HomeProduct /> */}
        {/* <HomeProduct */}
         {/* <VoiceAISection /> */}
         {/* <Industries/> */}
        {/* <Industries1 /> */}
        {/* <Different /> */}
        <Testimonials />
        
        {/* <Integration /> */}
        {/* <RequestDemo /> */}
      </main>
    </>
  );
}
