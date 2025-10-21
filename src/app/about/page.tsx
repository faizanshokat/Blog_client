import PublicLayout from "@/components/layout/PublicLayout";
import { Target, Users, Heart, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About BlogVerse
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Empowering voices, connecting minds, and building a community of passionate storytellers.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              At BlogVerse, we believe everyone has a story worth sharing. Our mission is to provide a platform where writers and readers can connect, learn, and grow together. We&apos;re building more than just a blog platform—we&apos;re creating a community where ideas flourish and creativity thrives.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-xl">
                  <Target className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Quality Content
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We prioritize meaningful, well-crafted content that adds value to our community.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-xl">
                  <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Community First
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our community is at the heart of everything we do. We foster respectful dialogue.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-pink-100 dark:bg-pink-900/20 rounded-xl">
                  <Heart className="h-8 w-8 text-pink-600 dark:text-pink-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Inclusivity
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We welcome diverse voices and perspectives from writers around the world.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-xl">
                  <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Innovation
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We continuously improve our platform with cutting-edge features and tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg dark:prose-invert mx-auto">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              BlogVerse was founded with a simple idea: everyone deserves a platform to share their thoughts and connect with like-minded individuals. What started as a small project has grown into a thriving community of thousands of writers and readers from around the world.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We’ve seen incredible stories emerge from our platform—from personal journeys that inspire, to technical tutorials that educate, to creative fiction that entertains. Each post adds to the rich tapestry of our community.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Today, we&apos;re proud to support a diverse community of voices, and we&apos;re committed to continuing to provide the best possible experience for writers and readers alike. Join us in building the future of online storytelling.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
