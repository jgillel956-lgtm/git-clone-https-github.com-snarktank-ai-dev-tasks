"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function EmailTemplatePreview() {
  const [activeTab, setActiveTab] = useState("insured")

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6 text-center">Email Template Preview</h1>

      <Tabs defaultValue="insured" onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="insured">Básica Insured</TabsTrigger>
          <TabsTrigger value="involved">Involved Party</TabsTrigger>
        </TabsList>

        <TabsContent value="insured" className="mt-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-2">
              This preview shows how the email will look when submitted by a Básica insured customer.
            </p>
            <Button size="sm" className="mb-4">
              Send Test Email
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="involved" className="mt-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-2">
              This preview shows how the email will look when submitted by someone involved in an accident with a Básica
              insured.
            </p>
            <Button size="sm" className="mb-4">
              Send Test Email
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      <div className="border rounded-lg overflow-hidden shadow-lg">
        {/* Email Preview */}
        <div className="bg-white max-w-[600px] mx-auto">
          {/* Header */}
          <div className="bg-blue-700 p-5 text-center">
            <div className="bg-white inline-block rounded-lg p-2">
              <div className="text-xl font-bold text-blue-700">básica</div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="font-bold">Claim Reference: BAS-123456-7890</p>
              <p>Submission Date: March 24, 2025, 10:45 PM</p>
            </div>

            <h1 className="text-xl font-bold text-blue-800 mb-6">New Claim Submission</h1>

            <div className="mb-6 pb-6 border-b">
              <h2 className="text-lg font-bold text-blue-700 mb-4">Claimant Information</h2>

              <div className="mb-4">
                <div className="text-sm text-gray-600 font-medium">Claimant Type</div>
                <div className="text-base">
                  {activeTab === "insured" ? "Básica Insured" : "Involved in accident with Básica Insured"}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600 font-medium">First Name</div>
                  <div className="text-base">John</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 font-medium">Last Name</div>
                  <div className="text-base">Smith</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-600 font-medium">Email</div>
                <div className="text-base">john.smith@example.com</div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-600 font-medium">Phone</div>
                <div className="text-base">(555) 123-4567</div>
              </div>

              {activeTab === "insured" ? (
                <div className="mb-4">
                  <div className="text-sm text-gray-600 font-medium">Message</div>
                  <div className="text-base">
                    I was involved in a minor accident on Main Street. My car has damage to the front bumper and I need
                    to file a claim.
                  </div>
                </div>
              ) : (
                <div className="mb-4">
                  <div className="text-sm text-gray-600 font-medium">Policy Number</div>
                  <div className="text-base">POL-987654321</div>
                </div>
              )}
            </div>

            {activeTab === "involved" && (
              <>
                <div className="mb-6 pb-6 border-b">
                  <h2 className="text-lg font-bold text-blue-700 mb-4">Incident Details</h2>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-600 font-medium">Loss Date</div>
                      <div className="text-base">2025-03-20</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 font-medium">Loss Time</div>
                      <div className="text-base">14:30</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Location of Loss</div>
                    <div className="text-base">Intersection of Main St and 5th Ave</div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Address</div>
                    <div className="text-base">123 Main Street, Las Vegas, NV 89123</div>
                  </div>
                </div>

                <div className="mb-6 pb-6 border-b">
                  <h2 className="text-lg font-bold text-blue-700 mb-4">Vehicle Information</h2>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Your Vehicle</div>
                    <div className="text-base">2020 Honda Accord</div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Other Vehicle</div>
                    <div className="text-base">2019 Toyota Camry</div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Police Contacted</div>
                    <div className="text-base">Yes</div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Police Department</div>
                    <div className="text-base">Las Vegas Metropolitan Police Department</div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 font-medium">Police Report Number</div>
                    <div className="text-base">LV-2025-12345</div>
                  </div>
                </div>

                <div className="mb-6 pb-6 border-b">
                  <h2 className="text-lg font-bold text-blue-700 mb-4">Incident Description</h2>

                  <div className="text-base">
                    I was stopped at a red light when the Básica insured vehicle rear-ended my car. The impact caused
                    damage to my rear bumper and trunk. I exchanged information with the other driver who provided me
                    with their Básica insurance information.
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-100 p-4 text-center text-sm text-gray-600">
            <p>This is an automated email from the Básica Insurance Claims System.</p>
            <p>© 2025 Básica Insurance. All rights reserved.</p>
            <p>P.O. Box 34180, Las Vegas, NV 89133 | (866) 603-2664</p>
          </div>
        </div>
      </div>
    </div>
  )
}
