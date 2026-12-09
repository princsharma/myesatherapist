import { applySheetSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { TopBanner } from "@/components/layout/TopBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/home/CtaBanner";
import { VideoTestimonialStory } from "@/components/video-testimonials/VideoTestimonialStory";
import {
  getAllVideoTestimonialSlugs,
  getVideoTestimonialBySlug,
} from "@/data/videoTestimonials";
import { videoTestimonialPageSchema } from "@/data/schemas/videoTestimonialsSchema";
import { socialImage, withFeatureImage } from "@/data/socialImages";
import { serializeLd } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllVideoTestimonialSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getVideoTestimonialBySlug(slug);
  if (!story) {
    return applySheetSeo({ title: "Video Testimonial Not Found | My ESA Therapist" });
  }

  const title = `${story.name}'s ESA Letter Story | My ESA Therapist`;
  const description = story.youtubeSummary;
  const canonical = `https://myesatherapist.com/video-testimonials/${story.slug}/`;
  const images = socialImage("video-testimonials", `${story.name}'s ESA letter story`);

  return applySheetSeo({
    title,
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "My ESA Therapist",
      type: "website",
      locale: "en_US",
      images: images.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      site: "@MyESATherapist",
      creator: "@MyESATherapist",
      title,
      description,
      images: images.twitter,
    },
  });
}

export default async function VideoTestimonialPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getVideoTestimonialBySlug(slug);
  if (!story) permanentRedirect("/video-testimonials/");

  const schema = withFeatureImage(
    videoTestimonialPageSchema(story),
    "video-testimonials",
    `${story.name}'s ESA letter story`,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-body-text selection:bg-accent/30 selection:text-current">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeLd(schema) }} />
      <TopBanner />
      <Header />
      <main className="flex-1">
        <VideoTestimonialStory story={story} />
        <CtaBanner
          title="Ready to Start Your ESA Evaluation With a Licensed Professional?"
          description="If you believe an emotional support animal may be appropriate for your situation, you can begin a professional evaluation today."
          buttonText="Start Your Evaluation"
          buttonHref="/pricing/"
          flushBottom
        />
      </main>
      <Footer />
    </div>
  );
}
