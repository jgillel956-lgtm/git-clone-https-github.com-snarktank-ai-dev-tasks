"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, CheckCircle } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { submitClaim } from "@/actions/submit-claim"

type FormData = {
  claimantType: string
  firstName: string
  lastName: string
  email: string
  phone: string
  message: string
  policyNumber: string
  lossDate: string
  lossTime: string
  lossLocation: string
  address: string
  yourVehicle: string
  otherVehicle: string
  policeContacted: string
  policeDepartment: string
  reportNumber: string
  description: string
}

const initialFormData: FormData = {
  claimantType: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  policyNumber: "",
  lossDate: "",
  lossTime: "",
  lossLocation: "",
  address: "",
  yourVehicle: "",
  otherVehicle: "",
  policeContacted: "",
  policeDepartment: "",
  reportNumber: "",
  description: "",
}

export default function ClaimFormModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [currentStep, setCurrentStep] = useState(0)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [totalSteps, setTotalSteps] = useState(3)

  // Calculate total steps based on claimant type
  useEffect(() => {
    if (formData.claimantType === "insured") {
      setTotalSteps(3)
    } else if (formData.claimantType === "involved") {
      setTotalSteps(6)
    }
  }, [formData.claimantType])

  // Add a fallback submission method using fetch API if the server action fails
  const fallbackSubmit = async (formData: FormData) => {
    try {
      const response = await fetch("/api/test-claim", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()
      return result
    } catch (error) {
      console.error("Fallback submission error:", error)
      return {
        success: false,
        message: "Error submitting claim via fallback method.",
      }
    }
  }

  if (!isOpen) return null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Only proceed with submission if we're on the final review step
    if (currentStep !== filteredSteps.length - 1) {
      // If not on the review step, just go to the next step
      nextStep()
      return
    }

    try {
      // Create FormData from the form
      const formElement = e.target as HTMLFormElement
      const formDataObj = new FormData(formElement)

      console.log("Submitting form data:", Object.fromEntries(formDataObj.entries()))

      // Try the server action first
      try {
        const result = await submitClaim(formDataObj)
        console.log("Form submission result:", result)

        if (result.success) {
          setShowConfirmation(true)
          return
        }
      } catch (serverActionError) {
        console.error("Server action failed, trying fallback:", serverActionError)

        // If server action fails, try the fallback API route
        const fallbackResult = await fallbackSubmit(formDataObj)
        console.log("Fallback submission result:", fallbackResult)

        if (fallbackResult.success) {
          setShowConfirmation(true)
        } else {
          alert(fallbackResult.message || "There was an error submitting your claim. Please try again.")
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting your claim. Please try again.")
    }
  }

  const closeConfirmation = () => {
    // Reset form and close modal
    setFormData(initialFormData)
    setCurrentStep(0)
    setShowConfirmation(false)
    onClose()
  }

  const nextStep = () => {
    setCurrentStep((prev) => prev + 1)
  }

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1)
  }

  // If showing confirmation, render confirmation modal
  if (showConfirmation) {
    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
      >
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t("claimForm.successTitle")}</h2>
          <p className="text-gray-600 mb-4">{t("claimForm.successMessage")}</p>
          <p className="text-gray-600 mb-8">{t("claimForm.successReference")}</p>
          <Button onClick={closeConfirmation} className="w-full bg-blue-600 hover:bg-blue-700">
            <span className="text-white">{t("claimForm.successClose")}</span>
          </Button>
        </div>
      </div>
    )
  }

  // Define all steps
  const steps = [
    // Step 1: Claimant Type
    <div key="step1" className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.whoAreYou")}</h3>
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-700">{t("claimForm.selectOne")}</p>
        <div className="space-y-2">
          <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="radio"
              name="claimantType"
              value="insured"
              checked={formData.claimantType === "insured"}
              onChange={handleChange}
              className="text-blue-600"
            />
            <span className="text-gray-800">{t("claimForm.insured")}</span>
          </label>
          <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="radio"
              name="claimantType"
              value="involved"
              checked={formData.claimantType === "involved"}
              onChange={handleChange}
              className="text-blue-600"
            />
            <span className="text-gray-800">{t("claimForm.involved")}</span>
          </label>
        </div>
      </div>
    </div>,

    // Step 2: Personal Information
    <div key="step2" className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.personalInfo")}</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">{t("form.firstName")}</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">{t("form.lastName")}</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
            required
          />
        </div>
      </div>

      {formData.claimantType === "insured" ? (
        <>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("form.email")}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("form.phone")}</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("form.message")}</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              required
            ></textarea>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("form.email")}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("form.phone")}</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">{t("claimForm.policyNumber")}</label>
            <input
              type="text"
              name="policyNumber"
              value={formData.policyNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
            />
          </div>
        </>
      )}
    </div>,

    // Step 3: Incident Details (only for "involved" type)
    ...(formData.claimantType === "involved"
      ? [
          <div key="step3" className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.incidentDetails")}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">{t("claimForm.lossDate")}</label>
                <input
                  type="date"
                  name="lossDate"
                  value={formData.lossDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">{t("claimForm.lossTime")}</label>
                <input
                  type="time"
                  name="lossTime"
                  value={formData.lossTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.lossLocation")}</label>
              <input
                type="text"
                name="lossLocation"
                value={formData.lossLocation}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.address")}</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>
          </div>,
        ]
      : []),

    // Step 4: Vehicle Information (only for "involved" type)
    ...(formData.claimantType === "involved"
      ? [
          <div key="step4" className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.vehicleInfo")}</h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.yourVehicle")}</label>
              <input
                type="text"
                name="yourVehicle"
                value={formData.yourVehicle}
                onChange={handleChange}
                placeholder="e.g., 2019 Honda Civic"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.otherVehicle")}</label>
              <input
                type="text"
                name="otherVehicle"
                value={formData.otherVehicle}
                onChange={handleChange}
                placeholder="e.g., 2020 Toyota Camry"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">{t("claimForm.policeContacted")}</label>
                <select
                  name="policeContacted"
                  value={formData.policeContacted}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                  required
                >
                  <option value="">{t("claimForm.select")}</option>
                  <option value="yes">{t("claimForm.yes")}</option>
                  <option value="no">{t("claimForm.no")}</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">{t("claimForm.policeDepartment")}</label>
                <input
                  type="text"
                  name="policeDepartment"
                  value={formData.policeDepartment}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.reportNumber")}</label>
              <input
                type="text"
                name="reportNumber"
                value={formData.reportNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
              />
            </div>
          </div>,
        ]
      : []),

    // Step 5: Description (only for "involved" type)
    ...(formData.claimantType === "involved"
      ? [
          <div key="step5" className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.description")}</h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{t("claimForm.briefDescription")}</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              ></textarea>
            </div>
          </div>,
        ]
      : []),

    // Final Step: Review
    <div key="review" className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">{t("claimForm.review")}</h3>
      <div className="bg-gray-50 p-6 rounded-lg space-y-5">
        <div className="border-b pb-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-medium text-gray-800 text-lg">{t("claimForm.claimantType")}</h4>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setCurrentStep(0)}
              className="text-blue-600 hover:text-blue-800"
            >
              {t("claimForm.edit")}
            </Button>
          </div>
          <p className="text-gray-600">
            {formData.claimantType === "insured" ? t("claimForm.insured") : t("claimForm.involved")}
          </p>
        </div>

        <div className="border-b pb-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-medium text-gray-800 text-lg">{t("claimForm.personalInfo")}</h4>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setCurrentStep(1)}
              className="text-blue-600 hover:text-blue-800"
            >
              {t("claimForm.edit")}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <h5 className="font-medium text-gray-700">{t("form.firstName")}</h5>
              <p className="text-gray-600">{formData.firstName}</p>
            </div>
            <div>
              <h5 className="font-medium text-gray-700">{t("form.lastName")}</h5>
              <p className="text-gray-600">{formData.lastName}</p>
            </div>
          </div>
          <div className="mb-3">
            <h5 className="font-medium text-gray-700">{t("form.email")}</h5>
            <p className="text-gray-600">{formData.email}</p>
          </div>
          <div className="mb-3">
            <h5 className="font-medium text-gray-700">{t("form.phone")}</h5>
            <p className="text-gray-600">{formData.phone}</p>
          </div>
          {formData.claimantType === "insured" ? (
            <div>
              <h5 className="font-medium text-gray-700">{t("form.message")}</h5>
              <p className="text-gray-600 whitespace-pre-line">{formData.message}</p>
            </div>
          ) : (
            <div>
              <h5 className="font-medium text-gray-700">{t("claimForm.policyNumber")}</h5>
              <p className="text-gray-600">{formData.policyNumber || t("claimForm.notProvided")}</p>
            </div>
          )}
        </div>

        {formData.claimantType === "involved" && (
          <>
            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-gray-800 text-lg">{t("claimForm.incidentDetails")}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentStep(2)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {t("claimForm.edit")}
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h5 className="font-medium text-gray-700">{t("claimForm.lossDate")}</h5>
                  <p className="text-gray-600">{formData.lossDate}</p>
                </div>
                <div>
                  <h5 className="font-medium text-gray-700">{t("claimForm.lossTime")}</h5>
                  <p className="text-gray-600">{formData.lossTime}</p>
                </div>
              </div>
              <div className="mb-3">
                <h5 className="font-medium text-gray-700">{t("claimForm.lossLocation")}</h5>
                <p className="text-gray-600">{formData.lossLocation}</p>
              </div>
              <div>
                <h5 className="font-medium text-gray-700">{t("claimForm.address")}</h5>
                <p className="text-gray-600">{formData.address}</p>
              </div>
            </div>

            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-gray-800 text-lg">{t("claimForm.vehicleInfo")}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentStep(3)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {t("claimForm.edit")}
                </Button>
              </div>
              <div className="mb-3">
                <h5 className="font-medium text-gray-700">{t("claimForm.yourVehicle")}</h5>
                <p className="text-gray-600">{formData.yourVehicle}</p>
              </div>
              <div className="mb-3">
                <h5 className="font-medium text-gray-700">{t("claimForm.otherVehicle")}</h5>
                <p className="text-gray-600">{formData.otherVehicle || t("claimForm.notProvided")}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <h5 className="font-medium text-gray-700">{t("claimForm.policeContacted")}</h5>
                  <p className="text-gray-600">
                    {formData.policeContacted === "yes" ? t("claimForm.yes") : t("claimForm.no")}
                  </p>
                </div>
                {formData.policeContacted === "yes" && (
                  <div>
                    <h5 className="font-medium text-gray-700">{t("claimForm.policeDepartment")}</h5>
                    <p className="text-gray-600">{formData.policeDepartment || t("claimForm.notProvided")}</p>
                  </div>
                )}
              </div>
              {formData.policeContacted === "yes" && (
                <div>
                  <h5 className="font-medium text-gray-700">{t("claimForm.reportNumber")}</h5>
                  <p className="text-gray-600">{formData.reportNumber || t("claimForm.notProvided")}</p>
                </div>
              )}
            </div>

            <div className="border-b pb-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-gray-800 text-lg">{t("claimForm.description")}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentStep(4)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {t("claimForm.edit")}
                </Button>
              </div>
              <div>
                <p className="text-gray-600 whitespace-pre-line">{formData.description}</p>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
        <p className="text-sm text-blue-700">{t("claimForm.reviewNote")}</p>
        <p className="text-sm text-blue-700 mt-2">
          Note: In development mode, emails may not be sent due to SMTP configuration, but your claim will still be
          processed.
        </p>
      </div>
    </div>,
  ]

  // Filter out undefined steps
  const filteredSteps = steps.filter(Boolean)

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ margin: "auto" }}
      >
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-900">{t("modal.title")}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100" aria-label="Close">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6">
            {/* Progress indicator */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {t("modal.step")} {currentStep + 1} {t("modal.of")} {totalSteps}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(((currentStep + 1) / totalSteps) * 100)}% {t("modal.complete")}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                  style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Current step content */}
            {filteredSteps[currentStep]}
          </div>

          {/* Navigation buttons */}
          <div className="p-4 border-t bg-gray-50 flex justify-between">
            {currentStep === 0 ? (
              <Button type="button" variant="outline" onClick={onClose} className="px-6 text-gray-700">
                {t("modal.cancel")}
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={prevStep} className="px-6 text-gray-700">
                {t("modal.back")}
              </Button>
            )}

            {currentStep < filteredSteps.length - 1 ? (
              <Button
                type="button"
                onClick={nextStep}
                disabled={(currentStep === 0 && !formData.claimantType) || (currentStep === 1 && !formData.firstName)}
                className="px-6 bg-blue-600 hover:bg-blue-700"
              >
                <span className="text-white">{t("modal.next")}</span>
              </Button>
            ) : (
              <Button type="button" onClick={handleSubmit} className="px-6 bg-blue-600 hover:bg-blue-700">
                <span className="text-white">{t("modal.submit")}</span>
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
