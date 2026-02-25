import { NextResponse } from "next/server"
import { generateClaimReference } from "@/utils/claim-helpers"

// This is a simple API route to test claim submission without email sending
export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    // Log the form data
    console.log("Received form data:", Object.fromEntries(formData.entries()))

    // Generate a claim reference
    const claimReference = generateClaimReference()

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Claim submitted successfully!",
      reference: claimReference,
    })
  } catch (error) {
    console.error("Error in test claim API:", error)
    return NextResponse.json(
      {
        success: false,
        message: "There was an error processing your claim.",
      },
      { status: 500 },
    )
  }
}
