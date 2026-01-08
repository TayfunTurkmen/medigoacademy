import { createClient } from "@/lib/server";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Star,
  Clock,
  Search,
  Award,
  CheckCircle,
  Globe,
  User,
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import type { Course } from "@/lib/types";
import { getLanguage } from "@/lib/get-language";
import { getTranslation } from "@/lib/translations";
import { getCourseField } from "@/lib/course-translator";
import { LanguageSwitcher } from "@/components/language-switcher";

export default async function HomePage() {
  const supabase = await createClient();
  const lang = await getLanguage();
  const t = getTranslation(lang);

  // Fetch all published courses
  const { data: courses } = await supabase
    .from("courses")
    .select("*, categories(*)")
    .eq("is_published", true)
    .order("total_students", { ascending: false });

  // Fetch categories
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name_en");

  // Group courses by category
  const coursesByCategory = categories?.map((category) => ({
    ...category,
    courses:
      courses?.filter((course) => course.category_id === category.id) || [],
  }));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">
                M
              </span>
            </div>
            <span className="font-bold text-xl">MedigoAcademy</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/courses"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.allCategories}
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/courses"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.courses}
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher currentLang={lang} />
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">
                {t.nav.signIn}
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                {t.nav.becomeTrainee}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-slate-50 to-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="text-primary">
                  {t.home.startToMove}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                  {t.home.heroTitle1}{" "}
                  <span className="text-primary">{t.home.heroTitle2}</span>{" "}
                  {t.home.heroTitle3}{" "}
                  <span className="text-primary">{t.home.heroTitle4}</span>{" "}
                  {t.home.heroTitle5}
                </h1>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder={t.home.searchPlaceholder}
                    className="pl-10 h-12 bg-white/70"
                  />
                </div>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 h-12"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="rounded-lg shadow-2xl w-full"
              >
                <source
                  src="/medical-professionals-training-in-conference-room.jpg"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Boxes */}
      <section className="py-8 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <BookOpen className="h-10 w-10 flex-shrink-0" />
              <div>
                <div className="font-semibold">{t.home.feature1Title}</div>
                <div className="text-sm opacity-90">
                  {t.home.feature1Subtitle}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="h-10 w-10 flex-shrink-0" />
              <div>
                <div className="font-semibold">{t.home.feature2Title}</div>
                <div className="text-sm opacity-90">
                  {t.home.feature2Subtitle}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-10 w-10 flex-shrink-0" />
              <div>
                <div className="font-semibold">{t.home.feature3Title}</div>
                <div className="text-sm opacity-90">
                  {t.home.feature3Subtitle}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="h-10 w-10 flex-shrink-0" />
              <div>
                <div className="font-semibold">{t.home.feature4Title}</div>
                <div className="text-sm opacity-90">
                  {t.home.feature4Subtitle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Courses Header */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t.home.ourCourses1}{" "}
              <span className="text-primary">{t.home.ourCourses2}</span>
            </h2>
            <Link href="/courses">
              <Button variant="outline">{t.home.viewAllCourses}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Courses by Category */}
      {coursesByCategory?.map((category, idx) =>
        category.courses.length > 0 ? (
          <section
            key={category.id}
            className={idx % 2 === 0 ? "py-12" : "py-12 bg-muted/30"}
          >
            <div className="container space-y-8">
              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-bold">
                  {getCourseField(category, "name", lang).split(" ")[0]}{" "}
                  <span className="text-primary">
                    {getCourseField(category, "name", lang)
                      .split(" ")
                      .slice(1)
                      .join(" ")}
                  </span>
                </h3>
                <p className="text-muted-foreground">
                  {getCourseField(category, "description", lang)}
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.courses.map((course: Course) => (
                  <Link key={course.id} href={`/courses/${course.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1">
                      <div className="aspect-video relative bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden rounded-t-lg">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <BookOpen className="h-16 w-16 text-primary/40" />
                        </div>
                      </div>
                      <CardHeader className="space-y-3">
                        <Badge
                          variant="secondary"
                          className="w-fit text-primary"
                        >
                          {getCourseField(course.categories!, "name", lang)}
                        </Badge>
                        <CardTitle className="line-clamp-2 text-lg">
                          {getCourseField(course, "title", lang)}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-sm">
                          {getCourseField(course, "short_description", lang)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-1 text-sm">
                          <User className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">
                            {course.instructor_name}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {course.duration_hours}h
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            {course.rating}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {course.level}
                          </Badge>
                        </div>
                      </CardContent>
                      <CardFooter className="flex items-center justify-between pt-0">
                        <div className="text-xl font-bold text-primary">
                          {course.currency} {course.price.toFixed(2)}
                        </div>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null,
      )}

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t.home.testimonials1}{" "}
              <span className="text-primary">{t.home.testimonials2}</span>{" "}
              {t.home.testimonials3}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground italic">
                    {String(t.home[`testimonial${i}` as keyof typeof t.home])}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">
                        {String(t.home[`testimonialName${i}` as keyof typeof t.home])}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {String(t.home[`testimonialRole${i}` as keyof typeof t.home])}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">
                    M
                  </span>
                </div>
                <span className="font-bold text-lg">MedigoAcademy</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t.footer.tagline}
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">{t.footer.about}</h4>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link
                  href="/about"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.aboutUs}
                </Link>
                <Link
                  href="/instructors"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.instructors}
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.contact}
                </Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">{t.footer.links}</h4>
              <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link
                  href="/courses"
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.courses}
                </Link>
                <Link
                  href="/categories"
                  className="hover:text-foreground transition-colors"
                >
                  {t.nav.categories}
                </Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">{t.footer.newsletter}</h4>
              <p className="text-sm text-muted-foreground">
                {t.footer.newsletterText}
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder={t.footer.emailPlaceholder}
                  className="h-9"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  {t.footer.subscribe}
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} MedigoAcademy. {t.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
