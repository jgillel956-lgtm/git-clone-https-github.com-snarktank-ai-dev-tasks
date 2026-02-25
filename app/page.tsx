"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Car,
  CheckCircle,
  Facebook,
  Instagram,
  Twitter,
  ArrowRight,
  Shield,
  FileText,
  Calendar,
  Mail,
} from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ClaimFormModal from "@/components/claim-form-modal"
import LanguageToggle from "@/components/language-toggle"
import { useLanguage } from "@/contexts/language-context"

export default function Home() {
  return <ClientPage />
}

// Animation variants
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
}

const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const slideRight = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

const slideLeft = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function ClientPage() {
  const { t } = useLanguage()
  // Create a single shared modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  // Add state for mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Parallax effect for hero
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 500], [0, 100])

  return (
    <div className="flex flex-col min-h-screen antialiased">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-lg bg-white/80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image src="/images/basica-logo.png" alt="Básica Logo" width={40} height={40} className="h-10 w-auto" />
            <span className="font-bold text-xl tracking-tight">básica</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#home" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              {t("nav.home")}
            </Link>
            <Link
              href="#what-we-offer"
              className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
            >
              {t("nav.whatWeOffer")}
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              {t("nav.about")}
            </Link>
            <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              {t("nav.contact")}
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Button
              variant="outline"
              size="sm"
              className="hidden md:flex rounded-full text-sm font-medium bg-transparent"
              onClick={() => setIsModalOpen(true)}
            >
              {t("button.fileAClaim")}
            </Button>
            <a
              href="https://isi.basicains.com/is/PolicyholderPortal/index.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center justify-center rounded-full text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2"
            >
              {t("button.login")}
            </a>
            <button
              className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-white">
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col items-center gap-6 p-8">
            <Link
              href="#home"
              className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.home")}
            </Link>
            <Link
              href="#what-we-offer"
              className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.whatWeOffer")}
            </Link>
            <Link
              href="#about"
              className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.about")}
            </Link>
            <Link
              href="#contact"
              className="text-xl font-medium text-gray-800 hover:text-blue-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("nav.contact")}
            </Link>
            <div className="mt-4 flex flex-col gap-4 w-full">
              <a
                href="https://isi.basicains.com/is/PolicyholderPortal/index.cfm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("button.login")}
              </a>
              <Button
                className="w-full rounded-full text-base font-medium"
                onClick={() => {
                  setMobileMenuOpen(false)
                  window.open("https://isi.basicains.com/is/PolicyholderPortal/index.cfm", "_blank")
                }}
              >
                {t("button.login")}
              </Button>
            </div>
          </nav>
        </div>
      )}

      {/* Hero Section with Parallax */}
      <section id="home" className="relative overflow-hidden min-h-[90vh] flex items-center bg-blue-900">
        {/* Car image as a background element with overlay and parallax effect */}
        <div className="absolute inset-0 z-0">
          {/* Car image positioned on the right side with parallax */}
          <motion.div className="absolute inset-0 md:left-1/3 right-0" style={{ y: parallaxY }}>
            <Image
              src="/images/car-image.jpeg"
              alt="Modern Cars"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Overlay gradient that extends from the blue background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/90 via-blue-900/80 via-blue-900/70 via-blue-900/60 via-blue-900/50 via-blue-900/40 via-blue-900/30 via-blue-900/20 via-blue-900/10 to-blue-900/5"></div>
          </motion.div>
        </div>

        {/* Decorative elements with floating animation */}
        <div className="absolute inset-0 bg-grid-white/[0.03] bg-[length:24px_24px] z-10"></div>
        <motion.div
          className="absolute h-96 w-96 -top-20 -left-20 bg-blue-500 rounded-full filter blur-3xl opacity-20 z-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        ></motion.div>
        <motion.div
          className="absolute h-96 w-96 -bottom-20 -right-20 bg-blue-400 rounded-full filter blur-3xl opacity-20 z-10"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        ></motion.div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideRight}
            >
              <div className="space-y-6">
                <div className="inline-flex items-center px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-blue-50 text-sm font-medium">
                  <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2"></span>
                  {t("hero.tagline")}
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                  {t("hero.title")}
                </h1>
                <p className="text-blue-100 text-xl md:text-2xl max-w-xl leading-relaxed">{t("hero.subtitle")}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-5">
                <Button
                  size="lg"
                  className="rounded-full bg-white text-blue-700 hover:bg-blue-50 shadow-lg shadow-blue-900/30 font-medium text-base px-8 py-6 h-auto"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {t("hero.cta.spanish")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm font-medium text-base px-8 py-6 h-auto"
                  onClick={() => window.open("https://isi.basicains.com/is/PolicyholderPortal/index.cfm", "_blank")}
                >
                  {t("hero.cta.pay")}
                </Button>
              </div>

              <div className="text-blue-100 text-sm flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-300" />
                <p>{t("hero.note")}</p>
              </div>
            </motion.div>

            <motion.div
              className="relative hidden md:block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideLeft}
            >
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl opacity-30"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              ></motion.div>
              <div className="relative bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl shadow-blue-900/20 border border-white/20">
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/images/basica-logo.png"
                      alt="Básica Logo"
                      width={60}
                      height={60}
                      className="h-14 w-auto bg-white p-2 rounded-xl"
                    />
                    <div>
                      <h3 className="text-white text-xl font-semibold">{t("card.title")}</h3>
                      <p className="text-blue-200">{t("card.subtitle")}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-white text-lg font-medium leading-relaxed">{t("card.description1")}</p>
                    <p className="text-blue-100 text-lg">{t("card.description2")}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section id="what-we-offer" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            <Badge className="mb-4">{t("offer.badge")}</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{t("offer.title")}</h2>
            <p className="text-gray-600 text-lg">{t("offer.description")}</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {/* Básica Liability Coverage */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-900/5 border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
              variants={staggerItem}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t("liability.title")}</h3>
                <p className="text-gray-500 mb-4">{t("liability.description")}</p>
              </div>

              <div className="mt-auto">
                <p className="text-gray-600 mb-4">{t("liability.note")}</p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Property Damage</strong> - {t("liability.property")}
                    </span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Bodily Injury</strong> - {t("liability.bodily")}
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Básica Full Coverage */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-900/5 border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col relative"
              variants={staggerItem}
            >
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl">
                {t("full.popular")}
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                  <Car className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t("full.title")}</h3>
                <p className="text-gray-500 mb-4">{t("full.description")}</p>
              </div>

              <div className="mt-auto">
                <p className="text-gray-600 mb-4">{t("full.note")}</p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Comprehensive Coverage</strong> - {t("full.comprehensive")}
                    </span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Collision Coverage</strong> - {t("full.collision")}
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Other Coverages */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-900/5 border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
              variants={staggerItem}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                  <Plus className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t("other.title")}</h3>
                <p className="text-gray-500 mb-4">{t("other.description")}</p>
              </div>

              <div className="mt-auto">
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Uninsured/Underinsured Motorist Coverage</strong> - {t("other.uninsured")}
                    </span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Medical Payment</strong> - {t("other.medical")}
                    </span>
                  </li>
                  <li className="flex items-center text-gray-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" />
                    <span>
                      <strong>Accidental Death Benefit</strong> - {t("other.death")}
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* File a Claim Section */}
      <section id="file-claim" className="py-20 bg-gray-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideRight}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-gray-600 rounded-2xl overflow-hidden shadow-2xl border border-gray-500/50">
                <Image
                  src="/images/car-crash.jpeg"
                  alt="Car Accident"
                  width={500}
                  height={375}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            <motion.div
              className="space-y-8 text-white"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideLeft}
            >
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">{t("claim.title")}</h2>
              <p className="text-gray-300 text-lg">{t("claim.description")}</p>

              <motion.div
                className="space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
              >
                <motion.div className="flex gap-4" variants={staggerItem}>
                  <div className="bg-blue-500 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 text-white font-bold">
                    1
                  </div>
                  <p className="text-gray-200">{t("claim.step1")}</p>
                </motion.div>

                <motion.div className="flex gap-4" variants={staggerItem}>
                  <div className="bg-yellow-500 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 text-white font-bold">
                    2
                  </div>
                  <p className="text-gray-200">{t("claim.step2")}</p>
                </motion.div>

                <motion.div className="flex gap-4" variants={staggerItem}>
                  <div className="bg-red-500 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 text-white font-bold">
                    3
                  </div>
                  <p className="text-gray-200">{t("claim.step3")}</p>
                </motion.div>

                <motion.div className="flex gap-4" variants={staggerItem}>
                  <div className="bg-green-500 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 text-white font-bold">
                    4
                  </div>
                  <p className="text-gray-200">{t("claim.step4")}</p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manage Your Policy */}
      <section id="manage-policy" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">{t("manage.title")}</h2>
            <p className="text-gray-600 text-lg">{t("manage.subtitle")}</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-8 text-center">{t("manage.whatCanYouDo")}</h3>

            <motion.div
              className="grid md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.div className="flex flex-col items-center text-center" variants={staggerItem}>
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  <Calendar className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{t("pay.title")}</h4>
                <p className="text-gray-600 mb-4">{t("pay.description")}</p>
                <Button
                  className="rounded-full bg-blue-600 hover:bg-blue-700 w-full"
                  onClick={() => window.open("https://isi.basicains.com/is/PolicyholderPortal/index.cfm", "_blank")}
                >
                  {t("pay.button")}
                </Button>
              </motion.div>

              <motion.div className="flex flex-col items-center text-center" variants={staggerItem}>
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{t("documents.title")}</h4>
                <p className="text-gray-600 mb-4">{t("documents.description")}</p>
                <Button
                  className="rounded-full bg-blue-600 hover:bg-blue-700 w-full"
                  onClick={() => window.open("https://isi.basicains.com/is/PolicyholderPortal/index.cfm", "_blank")}
                >
                  {t("documents.button")}
                </Button>
              </motion.div>

              <motion.div className="flex flex-col items-center text-center" variants={staggerItem}>
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  <Car className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{t("fileClaim.title")}</h4>
                <p className="text-gray-600 mb-4">{t("fileClaim.description")}</p>
                <Button
                  className="rounded-full bg-blue-600 hover:bg-blue-700 w-full"
                  onClick={() => setIsModalOpen(true)}
                >
                  {t("fileClaim.button")}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideRight}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t("about.title")}</h2>
              <p className="text-blue-100 text-lg">{t("about.description1")}</p>
              <p className="text-blue-100 text-lg">{t("about.description2")}</p>
            </motion.div>

            <motion.div
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideLeft}
            >
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl opacity-30"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              ></motion.div>
              <div className="relative bg-white/10 backdrop-blur-lg p-2 rounded-2xl shadow-2xl shadow-blue-900/20 border border-white/20">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  >
                    <Image
                      src="/images/basica-logo.png"
                      alt="Básica Logo"
                      width={200}
                      height={200}
                      className="w-40 h-auto"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideRight}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{t("contact.title")}</h2>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800">{t("contact.subtitle")}</h3>
                <div className="space-y-2">
                  <p className="text-gray-600 flex items-center gap-2">
                    <Mail className="h-5 w-5 text-blue-600" />
                    cs@basicains.com
                  </p>
                  <p className="text-gray-600 flex items-center gap-2">
                    <Mail className="h-5 w-5 text-blue-600" />
                    claims@basicains.com
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-600 flex items-center gap-2">
                    <PhoneIcon className="h-5 w-5 text-blue-600" />
                    (866) 603-2664
                  </p>
                  <p className="text-gray-600 text-sm ml-7 italic">{t("contact.spanish")}</p>
                </div>
                <p className="text-gray-600 flex items-center gap-2">
                  <MapPinIcon className="h-5 w-5 text-blue-600" />
                  P.O. Box 34180
                  <br />
                  Las Vegas, NV 89133
                </p>
              </div>

              <div className="pt-6">
                <Button
                  size="lg"
                  className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 px-8"
                >
                  {t("contact.button")}
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-900/5 border border-gray-100"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideLeft}
            >
              <h3 className="text-2xl font-bold mb-6 text-center">{t("form.title")}</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t("form.firstName")}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t("form.lastName")}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{t("form.email")}</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{t("form.phone")}</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{t("form.message")}</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                    required
                  ></textarea>
                </div>
                <Button className="w-full rounded-lg">{t("form.submit")}</Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Image
                  src="/images/basica-logo.png"
                  alt="Básica Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto bg-white p-1 rounded"
                />
                <span className="font-bold text-xl text-white tracking-tight">básica</span>
              </div>
              <p className="mb-6 text-gray-400 max-w-md">{t("footer.description")}</p>
              <div className="flex gap-4">
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link
                  href="#"
                  className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">{t("footer.quickLinks")}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="#home" className="hover:text-white transition-colors">
                    {t("nav.home")}
                  </Link>
                </li>
                <li>
                  <Link href="#what-we-offer" className="hover:text-white transition-colors">
                    {t("nav.whatWeOffer")}
                  </Link>
                </li>
                <li>
                  <Link href="#file-claim" className="hover:text-white transition-colors">
                    {t("fileClaim.title")}
                  </Link>
                </li>
                <li>
                  <Link href="#manage-policy" className="hover:text-white transition-colors">
                    {t("manage.title")}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">{t("footer.contact")}</h3>
              <ul className="space-y-3">
                <li>P.O. Box 34180</li>
                <li>Las Vegas, NV 89133</li>
                <li>(866) 603-2664</li>
                <li>cs@basicains.com</li>
                <li>claims@basicains.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">{t("footer.copyright")}</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="text-sm hover:text-white transition-colors">
                {t("footer.privacy")}
              </Link>
              <Link href="#" className="text-sm hover:text-white transition-colors">
                {t("footer.terms")}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Single shared modal */}
      {isModalOpen && <ClaimFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}

function Plus(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function PhoneIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function MapPinIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
