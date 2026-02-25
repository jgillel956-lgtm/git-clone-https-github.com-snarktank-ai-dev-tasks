"use server"

import { createTransport } from "nodemailer"
import fs from "fs"
import path from "path"
import Handlebars from "handlebars"

export async function sendTestEmail(type: "insured" | "involved", email: string) {
  try {
    // Generate a unique claim reference
    const timestamp = Date.now().toString().slice(-6)
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0")
    const claimReference = `BAS-${timestamp}-${random}`

    // Get current date formatted
    const submissionDate = new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    })

    // Read email template
    const templatePath = path.join(process.cwd(), "email-template.html")
    const templateSource = fs.readFileSync(templatePath, "utf8")
    const template = Handlebars.compile(templateSource)

    // Sample data based on type
    const templateData =
      type === "insured"
        ? {
            claimReference,
            submissionDate,
            claimantType: "Básica Insured",
            firstName: "John",
            lastName: "Smith",
            email: "john.smith@example.com",
            phone: "(555) 123-4567",
            message:
              "I was involved in a minor accident on Main Street. My car has damage to the front bumper and I need to file a claim.",
            isInvolved: false,
          }
        : {
            claimReference,
            submissionDate,
            claimantType: "Involved in accident with Básica Insured",
            firstName: "Jane",
            lastName: "Doe",
            email: "jane.doe@example.com",
            phone: "(555) 987-6543",
            policyNumber: "POL-987654321",
            isInvolved: true,
            lossDate: "2025-03-20",
            lossTime: "14:30",
            lossLocation: "Intersection of Main St and 5th Ave",
            address: "123 Main Street, Las Vegas, NV 89123",
            yourVehicle: "2020 Honda Accord",
            otherVehicle: "2019 Toyota Camry",
            policeContacted: "Yes",
            policeDepartment: "Las Vegas Metropolitan Police Department",
            reportNumber: "LV-2025-12345",
            description:
              "I was stopped at a red light when the Básica insured vehicle rear-ended my car. The impact caused damage to my rear bumper and trunk. I exchanged information with the other driver who provided me with their Básica insurance information.",
          }

    // Generate HTML email content
    const htmlEmail = template(templateData)

    // Configure email transport
    const transporter = createTransport({
      host: process.env.SMTP_HOST,
      port: Number.parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Send email
    await transporter.sendMail({
      from: `"Básica Claims System" <${process.env.SMTP_FROM_EMAIL}>`,
      to: email,
      subject: `Test Email - ${claimReference}`,
      html: htmlEmail,
    })

    return {
      success: true,
      message: `Test email sent to ${email}`,
    }
  } catch (error) {
    console.error("Error sending test email:", error)
    return {
      success: false,
      message: "Failed to send test email. Check server logs for details.",
    }
  }
}
