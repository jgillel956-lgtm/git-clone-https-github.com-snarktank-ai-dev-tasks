"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "es"

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Header
    "nav.home": "Home",
    "nav.whatWeOffer": "What We Offer",
    "nav.about": "About",
    "nav.contact": "Contact",
    "button.fileAClaim": "File a Claim",
    "button.login": "Login to Your Policy",
    "button.pay": "Pay your Policy",

    // Hero
    "hero.tagline": "Simple. Affordable. Reliable.",
    "hero.title": "It's time to get back to the Basics",
    "hero.subtitle": "You have better things to spend your time and money on than auto insurance.",
    "hero.cta.spanish": "¡Hablamos Español, Llamenos!",
    "hero.cta.pay": "Pay your Policy",
    "hero.note": "We understand. We pay for auto insurance too.",

    // Card
    "card.title": "Básica Insurance",
    "card.subtitle": "by USA Underwriters Insurance Company",
    "card.description1": "Simple, Affordable and Easy to Understand coverage backed by Friendly, Knowledgeable staff.",
    "card.description2": "Allow us the privilege of serving You and Your Family",

    // What We Offer
    "offer.badge": "Our Products",
    "offer.title": "What We Offer",
    "offer.description":
      "In choosing your auto insurance, it is a balance between enough protection - to meet your needs - without paying for more than you need. Everyone is different, and everyone's needs are also different. What Básica offers is basic coverage, which may meet your needs. You decide. We are here for you.",

    // Liability Coverage
    "liability.title": "Básica Liability Coverage",
    "liability.description":
      "Liability is the heart of your insurance coverage - it covers damage that You're responsible for in the event of an accident.",
    "liability.note":
      "Keep in mind that if You're at fault in an accident, the other party can come after Your assets and future income - so you want to make sure that You, and those who depend on You, have at least the minimum level of protection.",
    "liability.property": "Property Damage - this can pay for damage done to someone else's property in an accident",
    "liability.bodily": "Bodily Injury - this could pay for the other person's injuries caused by the accident",

    // Full Coverage
    "full.popular": "Popular",
    "full.title": "Básica Full Coverage",
    "full.description":
      "While Liability Coverage covers damage You are responsible for, in an accident, to another person, damage to Your vehicle is not covered.",
    "full.note": "Básica Full Coverage, is actually two coverages: Comprehensive Coverage and Collision Coverage.",
    "full.comprehensive":
      "Comprehensive Coverage may pay out if Your car is stolen or damaged by something other than a collision",
    "full.collision":
      "Collision Coverage may payoff damage to your car when you are involved in an accident with another vehicle or object",

    // Other Coverages
    "other.title": "Other Coverages",
    "other.description": "Additional coverage options to enhance your protection.",
    "other.uninsured":
      "Uninsured/Underinsured Motorist Coverage - If You or a passenger is injured or Your vehicle is damaged by someone driving without enough or any liability coverage",
    "other.medical": "Medical Payment - If You or Your passengers are injured as the result of an accident",
    "other.death": "Accidental Death Benefit - In the event of Your death due to an accident involving Your vehicle",

    // File a Claim
    "claim.title": "Need to File a Claim?",
    "claim.description": 'If you have been involved in an accident, you may be asking yourself, "What do I do next?"',
    "claim.step1":
      "Submit a claim either by clicking on the link below or by calling (866) 603-2664. Whichever you prefer, you'll be connected to a Claims Specialist.",
    "claim.step2":
      "We'll review your claim quickly, and if there is any additional information needed, we will let you know and keep you informed. We'll determine if the incident is covered under your policy and assess the loss or damage.",
    "claim.step3":
      "If the incident is covered, we'll provide you with an estimate. If your vehicle has Comprehensive and Collision Coverage, you'll receive repair options to help you decide how to proceed. We will work with you and address any questions.",
    "claim.step4":
      "Depending on the incident and your policy's coverage, we may pay your vehicle's repairer directly or send payment to you. If there is a lien on your vehicle, we will involve the lienholder in the repair process.",

    // Manage Policy
    "manage.title": "Manage Your Policy",
    "manage.subtitle": "Affording you 24/7 control",
    "manage.whatCanYouDo": "What Can You Do?",

    // Pay Premium
    "pay.title": "Pay Your Premium",
    "pay.description": 'Click "Pay Your Premium" below to pay your Premium.',
    "pay.button": "Pay Your Premium",

    // Documents
    "documents.title": "Documents",
    "documents.description":
      'Click "Documents" below to view, print or save your policy documents, including your ID cards, proof of insurance and other documents.',
    "documents.button": "Documents",

    // File Claim
    "fileClaim.title": "File a Claim",
    "fileClaim.description": 'Click "Claims" below to file a claim.',
    "fileClaim.button": "File a Claim",

    // About
    "about.title": "Who We Are",
    "about.description1":
      "Básica was launched by USA Underwriters to serve the auto insurance needs of customers, initially in the states of Arizona and Nevada. USA Underwriters is a Michigan-based property and casualty insurance company with over 100 years of experience.",
    "about.description2":
      "Básica offers affordable, basic, no-frills auto insurance coverage, supported by a friendly, knowledgable, caring staff. We are focused upon the needs of the Hispanic community. We offer coverage for good drivers with US and foreign licenses or IDs.",

    // Contact
    "contact.title": "How Can We Help?",
    "contact.subtitle": "Contact Us",
    "contact.spanish": "*Para Español, Presione 8",
    "contact.button": "Contact Us",

    // Contact Form
    "form.title": "Contact Us",
    "form.firstName": "First Name",
    "form.lastName": "Last Name",
    "form.email": "Email",
    "form.phone": "Phone",
    "form.message": "Message",
    "form.submit": "Submit",

    // Footer
    "footer.description":
      "Affordable, basic, no-frills auto insurance coverage, supported by a friendly, knowledgable, caring staff. We are focused upon the needs of the Hispanic community.",
    "footer.quickLinks": "Quick Links",
    "footer.contact": "Contact",
    "footer.copyright": "© 2025 Básica Insurance. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",

    // Modal
    "modal.title": "File a Claim",
    "modal.step": "Step",
    "modal.of": "of",
    "modal.complete": "Complete",
    "modal.cancel": "Cancel",
    "modal.back": "Back",
    "modal.next": "Next",
    "modal.submit": "Submit Claim",

    // Claim Form
    "claimForm.whoAreYou": "Who are you?",
    "claimForm.selectOne": "Please select one:",
    "claimForm.insured": "I am a Básica Insured",
    "claimForm.involved": "I was involved in an accident with a Básica Insured",
    "claimForm.personalInfo": "Personal Information",
    "claimForm.policyNumber": "Básica Policy Number (if known)",
    "claimForm.incidentDetails": "Incident Details",
    "claimForm.lossDate": "Loss Date",
    "claimForm.lossTime": "Loss Time",
    "claimForm.lossLocation": "Location of Loss",
    "claimForm.address": "Your Address",
    "claimForm.vehicleInfo": "Vehicle Information",
    "claimForm.yourVehicle": "Your Vehicle: Year Make Model",
    "claimForm.otherVehicle": "Other Vehicle: Year Make Model",
    "claimForm.policeContacted": "Were Police Contacted?",
    "claimForm.select": "Select",
    "claimForm.yes": "Yes",
    "claimForm.no": "No",
    "claimForm.policeDepartment": "Police Department",
    "claimForm.reportNumber": "Police Report Number",
    "claimForm.description": "Incident Description",
    "claimForm.briefDescription": "Brief Description of Incident",
    "claimForm.review": "Review Your Information",
    "claimForm.claimantType": "Claimant Type",
    "claimForm.notProvided": "Not provided",
    "claimForm.reviewNote":
      "Please review the information above. If everything is correct, click Submit to file your claim.",
    "claimForm.success": "Claim submitted successfully!",
    "claimForm.editInstructions": "To edit any section, click the corresponding button below:",
    "claimForm.editClaimantType": "Edit Claimant Type",
    "claimForm.editPersonalInfo": "Edit Personal Info",
    "claimForm.editIncidentDetails": "Edit Incident Details",
    "claimForm.editVehicleInfo": "Edit Vehicle Info",
    "claimForm.editDescription": "Edit Description",
    "claimForm.edit": "Edit",
    "claimForm.successTitle": "Claim Submitted Successfully!",
    "claimForm.successMessage":
      "Thank you for submitting your claim. Our team will review your information and contact you within 24-48 hours.",
    "claimForm.successReference": "Your claim has been received and is being processed.",
    "claimForm.successClose": "Close",
  },
  es: {
    // Header
    "nav.home": "Inicio",
    "nav.whatWeOffer": "Qué Ofrecemos",
    "nav.about": "Acerca de",
    "nav.contact": "Contacto",
    "button.fileAClaim": "Presentar un Reclamo",
    "button.login": "Iniciar Sesión",
    "button.pay": "Pagar su Póliza",

    // Hero
    "hero.tagline": "Simple. Económico. Confiable.",
    "hero.title": "Es hora de volver a lo Básico",
    "hero.subtitle": "Tiene mejores cosas en qué gastar su tiempo y dinero que en un seguro de auto.",
    "hero.cta.spanish": "¡Hablamos Español, Llámenos!",
    "hero.cta.pay": "Pagar su Póliza",
    "hero.note": "Entendemos. Nosotros también pagamos por seguro de auto.",

    // Card
    "card.title": "Seguro Básica",
    "card.subtitle": "por USA Underwriters Insurance Company",
    "card.description1":
      "Cobertura Simple, Económica y Fácil de Entender respaldada por un Personal Amable y Conocedor.",
    "card.description2": "Permítanos el privilegio de servirle a Usted y a Su Familia",

    // What We Offer
    "offer.badge": "Nuestros Productos",
    "offer.title": "Qué Ofrecemos",
    "offer.description":
      "Al elegir su seguro de auto, es un equilibrio entre suficiente protección - para satisfacer sus necesidades - sin pagar más de lo que necesita. Todos son diferentes, y las necesidades de todos también son diferentes. Lo que Básica ofrece es una cobertura básica, que puede satisfacer sus necesidades. Usted decide. Estamos aquí para usted.",

    // Liability Coverage
    "liability.title": "Cobertura de Responsabilidad Básica",
    "liability.description":
      "La responsabilidad es el corazón de su cobertura de seguro - cubre los daños de los que Usted es responsable en caso de un accidente.",
    "liability.note":
      "Tenga en cuenta que si Usted tiene la culpa en un accidente, la otra parte puede ir tras Sus activos e ingresos futuros - así que quiere asegurarse de que Usted, y aquellos que dependen de Usted, tengan al menos el nivel mínimo de protección.",
    "liability.property":
      "Daños a la Propiedad - esto puede pagar por daños hechos a la propiedad de otra persona en un accidente",
    "liability.bodily":
      "Lesiones Corporales - esto podría pagar por las lesiones de la otra persona causadas por el accidente",

    // Full Coverage
    "full.popular": "Popular",
    "full.title": "Cobertura Completa Básica",
    "full.description":
      "Mientras que la Cobertura de Responsabilidad cubre los daños de los que Usted es responsable, en un accidente, a otra persona, los daños a Su vehículo no están cubiertos.",
    "full.note":
      "La Cobertura Completa Básica, son en realidad dos coberturas: Cobertura Integral y Cobertura de Colisión.",
    "full.comprehensive":
      "La Cobertura Integral puede pagar si Su auto es robado o dañado por algo que no sea una colisión",
    "full.collision":
      "La Cobertura de Colisión puede pagar los daños a su auto cuando está involucrado en un accidente con otro vehículo u objeto",

    // Other Coverages
    "other.title": "Otras Coberturas",
    "other.description": "Opciones de cobertura adicionales para mejorar su protección.",
    "other.uninsured":
      "Cobertura de Motorista Sin Seguro/Con Seguro Insuficiente - Si Usted o un pasajero resulta herido o Su vehículo es dañado por alguien que conduce sin suficiente o ninguna cobertura de responsabilidad",
    "other.medical": "Pago Médico - Si Usted o Sus pasajeros resultan heridos como resultado de un accidente",
    "other.death":
      "Beneficio por Muerte Accidental - En caso de Su muerte debido a un accidente que involucre Su vehículo",

    // File a Claim
    "claim.title": "¿Necesita Presentar un Reclamo?",
    "claim.description": 'Si ha estado involucrado en un accidente, puede estar preguntándose, "¿Qué hago ahora?"',
    "claim.step1":
      "Presente un reclamo haciendo clic en el enlace de abajo o llamando al (866) 603-2664. Cualquiera que prefiera, será conectado con un Especialista en Reclamos.",
    "claim.step2":
      "Revisaremos su reclamo rápidamente, y si se necesita información adicional, se lo haremos saber y lo mantendremos informado. Determinaremos si el incidente está cubierto por su póliza y evaluaremos la pérdida o daño.",
    "claim.step3":
      "Si el incidente está cubierto, le proporcionaremos un presupuesto. Si su vehículo tiene Cobertura Integral y de Colisión, recibirá opciones de reparación para ayudarlo a decidir cómo proceder. Trabajaremos con usted y abordaremos cualquier pregunta.",
    "claim.step4":
      "Dependiendo del incidente y la cobertura de su póliza, podemos pagar directamente al reparador de su vehículo o enviarle el pago a usted. Si hay un gravamen en su vehículo, involucraremos al acreedor prendario en el proceso de reparación.",

    // Manage Policy
    "manage.title": "Administre Su Póliza",
    "manage.subtitle": "Brindándole control las 24/7",
    "manage.whatCanYouDo": "¿Qué Puede Hacer?",

    // Pay Premium
    "pay.title": "Pague Su Prima",
    "pay.description": 'Haga clic en "Pagar Su Prima" a continuación para pagar su Prima.',
    "pay.button": "Pagar Su Prima",

    // Documents
    "documents.title": "Documentos",
    "documents.description":
      'Haga clic en "Documentos" a continuación para ver, imprimir o guardar los documentos de su póliza, incluidas sus tarjetas de identificación, comprobante de seguro y otros documentos.',
    "documents.button": "Documentos",

    // File Claim
    "fileClaim.title": "Presentar un Reclamo",
    "fileClaim.description": 'Haga clic en "Reclamos" a continuación para presentar un reclamo.',
    "fileClaim.button": "Presentar un Reclamo",

    // About
    "about.title": "Quiénes Somos",
    "about.description1":
      "Básica fue lanzada por USA Underwriters para atender las necesidades de seguro de auto de los clientes, inicialmente en los estados de Arizona y Nevada. USA Underwriters es una compañía de seguros de propiedad y accidentes con sede en Michigan con más de 100 años de experiencia.",
    "about.description2":
      "Básica ofrece cobertura de seguro de auto económica, básica y sin adornos, respaldada por un personal amable, conocedor y atento. Estamos enfocados en las necesidades de la comunidad hispana. Ofrecemos cobertura para buenos conductores con licencias o identificaciones de EE. UU. y extranjeras.",

    // Contact
    "contact.title": "¿Cómo Podemos Ayudar?",
    "contact.subtitle": "Contáctenos",
    "contact.spanish": "*Para Español, Presione 8",
    "contact.button": "Contáctenos",

    // Contact Form
    "form.title": "Contáctenos",
    "form.firstName": "Nombre",
    "form.lastName": "Apellido",
    "form.email": "Correo Electrónico",
    "form.phone": "Teléfono",
    "form.message": "Mensaje",
    "form.submit": "Enviar",

    // Footer
    "footer.description":
      "Cobertura de seguro de auto económica, básica y sin adornos, respaldada por un personal amable, conocedor y atento. Estamos enfocados en las necesidades de la comunidad hispana.",
    "footer.quickLinks": "Enlaces Rápidos",
    "footer.contact": "Contacto",
    "footer.copyright": "© 2025 Seguro Básica. Todos los derechos reservados.",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos de Servicio",

    // Modal
    "modal.title": "Presentar un Reclamo",
    "modal.step": "Paso",
    "modal.of": "de",
    "modal.complete": "Completo",
    "modal.cancel": "Cancelar",
    "modal.back": "Atrás",
    "modal.next": "Siguiente",
    "modal.submit": "Enviar Reclamo",

    // Claim Form
    "claimForm.whoAreYou": "¿Quién es usted?",
    "claimForm.selectOne": "Por favor seleccione uno:",
    "claimForm.insured": "Soy un Asegurado de Básica",
    "claimForm.involved": "Estuve involucrado en un accidente con un Asegurado de Básica",
    "claimForm.personalInfo": "Información Personal",
    "claimForm.policyNumber": "Número de Póliza de Básica (si se conoce)",
    "claimForm.incidentDetails": "Detalles del Incidente",
    "claimForm.lossDate": "Fecha de Pérdida",
    "claimForm.lossTime": "Hora de Pérdida",
    "claimForm.lossLocation": "Ubicación de la Pérdida",
    "claimForm.address": "Su Dirección",
    "claimForm.vehicleInfo": "Información del Vehículo",
    "claimForm.yourVehicle": "Su Vehículo: Año Marca Modelo",
    "claimForm.otherVehicle": "Otro Vehículo: Año Marca Modelo",
    "claimForm.policeContacted": "¿Se Contactó a la Policía?",
    "claimForm.select": "Seleccionar",
    "claimForm.yes": "Sí",
    "claimForm.no": "No",
    "claimForm.policeDepartment": "Departamento de Policía",
    "claimForm.reportNumber": "Número de Informe Policial",
    "claimForm.description": "Descripción del Incidente",
    "claimForm.briefDescription": "Breve Descripción del Incidente",
    "claimForm.review": "Revise Su Información",
    "claimForm.claimantType": "Tipo de Reclamante",
    "claimForm.notProvided": "No proporcionado",
    "claimForm.reviewNote":
      "Por favor revise la información anterior. Si todo es correcto, haga clic en Enviar para presentar su reclamo.",
    "claimForm.success": "¡Reclamo enviado con éxito!",
    "claimForm.editInstructions":
      "Para editar cualquier sección, haga clic en el botón correspondiente a continuación:",
    "claimForm.editClaimantType": "Editar Tipo de Reclamante",
    "claimForm.editPersonalInfo": "Editar Información Personal",
    "claimForm.editIncidentDetails": "Editar Detalles del Incidente",
    "claimForm.editVehicleInfo": "Editar Información del Vehículo",
    "claimForm.editDescription": "Editar Descripción",
    "claimForm.edit": "Editar",
    "claimForm.successTitle": "¡Reclamo Enviado con Éxito!",
    "claimForm.successMessage":
      "Gracias por enviar su reclamo. Nuestro equipo revisará su información y se pondrá en contacto con usted dentro de 24-48 horas.",
    "claimForm.successReference": "Su reclamo ha sido recibido y está siendo procesado.",
    "claimForm.successClose": "Cerrar",
  },
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
})

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en")

  // Load language preference from localStorage on client side
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "es")) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem("language", language)
  }, [language])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
