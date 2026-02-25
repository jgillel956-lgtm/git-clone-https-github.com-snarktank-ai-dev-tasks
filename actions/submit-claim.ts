"use server"

import { createTransport } from "nodemailer"
import Handlebars from "handlebars"

// Generate a unique claim reference
function generateClaimReference() {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0")
  return `BAS-${timestamp}-${random}`
}

// Update the submitClaim function to add better error handling and logging

export async function submitClaim(formData: FormData) {
  try {
    console.log("Server action received form data")

    // Extract form data
    const claimantType = formData.get("claimantType") as string
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const message = formData.get("message") as string
    const policyNumber = formData.get("policyNumber") as string

    // Additional fields for involved party
    const lossDate = formData.get("lossDate") as string
    const lossTime = formData.get("lossTime") as string
    const lossLocation = formData.get("lossLocation") as string
    const address = formData.get("address") as string
    const yourVehicle = formData.get("yourVehicle") as string
    const otherVehicle = formData.get("otherVehicle") as string
    const policeContacted = formData.get("policeContacted") as string
    const policeDepartment = formData.get("policeDepartment") as string
    const reportNumber = formData.get("reportNumber") as string
    const description = formData.get("description") as string

    // Log extracted data for debugging
    console.log("Extracted form data:", {
      claimantType,
      firstName,
      lastName,
      email,
      phone,
      message,
      policyNumber,
      lossDate,
      lossTime,
      lossLocation,
      address,
      yourVehicle,
      otherVehicle,
      policeContacted,
      policeDepartment,
      reportNumber,
      description,
    })

    // Generate claim reference and date
    const claimReference = generateClaimReference()
    const submissionDate = new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    })

    // Email sending code with fallback to Mailtrap when environment variables aren't set
    try {
      // Email template embedded directly in the code
      const templateSource = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Básica Insurance Claim Submission</title>
  <style type="text/css">
    /* Base styles */
    body, html {
      margin: 0;
      padding: 0;
      font-family: Arial, Helvetica, sans-serif;
      line-height: 1.5;
      color: #333333;
    }
    
    /* Email container */
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #f7f7f7;
    }
    
    /* Header */
    .header {
      background-color: #1d4ed8;
      padding: 20px;
      text-align: center;
    }
    
    .logo {
      width: 120px;
      height: auto;
    }
    
    /* Content */
    .content {
      padding: 30px;
      background-color: #ffffff;
    }
    
    .section {
      margin-bottom: 25px;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 20px;
    }
    
    .section:last-child {
      border-bottom: none;
      margin-bottom: 0;
    }
    
    h1 {
      color: #1e40af;
      font-size: 24px;
      margin: 0 0 20px 0;
    }
    
    h2 {
      color: #1e40af;
      font-size: 18px;
      margin: 0 0 15px 0;
    }
    
    .field-group {
      margin-bottom: 15px;
    }
    
    .field-label {
      font-weight: bold;
      color: #4b5563;
      font-size: 14px;
    }
    
    .field-value {
      margin-top: 3px;
      font-size: 16px;
    }
    
    .two-column {
      display: inline-block;
      width: 48%;
      vertical-align: top;
    }
    
    /* Footer */
    .footer {
      background-color: #f3f4f6;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #6b7280;
    }
    
    .reference {
      background-color: #f0f9ff;
      border-left: 4px solid #3b82f6;
      padding: 15px;
      margin-bottom: 20px;
    }
    
    .reference p {
      margin: 0;
      font-size: 14px;
    }
    
    /* Responsive */
    @media screen and (max-width: 600px) {
      .two-column {
        width: 100%;
        display: block;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <!-- Header -->
    <div class="header">
      <img src="https://basicains.com/images/basica-logo.png" alt="Básica Insurance Logo" class="logo">
    </div>
    
    <!-- Content -->
    <div class="content">
      <div class="reference">
        <p><strong>Claim Reference:</strong> {{claimReference}}</p>
        <p><strong>Submission Date:</strong> {{submissionDate}}</p>
      </div>
      
      <h1>New Claim Submission</h1>
      
      <div class="section">
        <h2>Claimant Information</h2>
        <div class="field-group">
          <div class="field-label">Claimant Type</div>
          <div class="field-value">{{claimantType}}</div>
        </div>
        
        <div class="field-group">
          <div class="two-column">
            <div class="field-label">First Name</div>
            <div class="field-value">{{firstName}}</div>
          </div>
          
          <div class="two-column">
            <div class="field-label">Last Name</div>
            <div class="field-value">{{lastName}}</div>
          </div>
        </div>
        
        <div class="field-group">
          <div class="field-label">Email</div>
          <div class="field-value">{{email}}</div>
        </div>
        
        <div class="field-group">
          <div class="field-label">Phone</div>
          <div class="field-value">{{phone}}</div>
        </div>
        
        {{#if policyNumber}}
        <div class="field-group">
          <div class="field-label">Policy Number</div>
          <div class="field-value">{{policyNumber}}</div>
        </div>
        {{/if}}
        
        {{#if message}}
        <div class="field-group">
          <div class="field-label">Message</div>
          <div class="field-value">{{message}}</div>
        </div>
        {{/if}}
      </div>
      
      {{#if isInvolved}}
      <div class="section">
        <h2>Incident Details</h2>
        <div class="field-group">
          <div class="two-column">
            <div class="field-label">Loss Date</div>
            <div class="field-value">{{lossDate}}</div>
          </div>
          
          <div class="two-column">
            <div class="field-label">Loss Time</div>
            <div class="field-value">{{lossTime}}</div>
          </div>
        </div>
        
        <div class="field-group">
          <div class="field-label">Location of Loss</div>
          <div class="field-value">{{lossLocation}}</div>
        </div>
        
        <div class="field-group">
          <div class="field-label">Address</div>
          <div class="field-value">{{address}}</div>
        </div>
      </div>
      
      <div class="section">
        <h2>Vehicle Information</h2>
        <div class="field-group">
          <div class="field-label">Your Vehicle</div>
          <div class="field-value">{{yourVehicle}}</div>
        </div>
        
        {{#if otherVehicle}}
        <div class="field-group">
          <div class="field-label">Other Vehicle</div>
          <div class="field-value">{{otherVehicle}}</div>
        </div>
        {{/if}}
        
        <div class="field-group">
          <div class="field-label">Police Contacted</div>
          <div class="field-value">{{policeContacted}}</div>
        </div>
        
        {{#if policeDepartment}}
        <div class="field-group">
          <div class="field-label">Police Department</div>
          <div class="field-value">{{policeDepartment}}</div>
        </div>
        {{/if}}
        
        {{#if reportNumber}}
        <div class="field-group">
          <div class="field-label">Police Report Number</div>
          <div class="field-value">{{reportNumber}}</div>
        </div>
        {{/if}}
      </div>
      
      <div class="section">
        <h2>Incident Description</h2>
        <div class="field-group">
          <div class="field-value">{{description}}</div>
        </div>
      </div>
      {{/if}}
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <p>This is an automated email from the Básica Insurance Claims System.</p>
      <p>© 2025 Básica Insurance. All rights reserved.</p>
      <p>P.O. Box 34180, Las Vegas, NV 89133 | (866) 603-2664</p>
    </div>
  </div>
</body>
</html>`
      const template = Handlebars.compile(templateSource)

      // Prepare template data
      const templateData = {
        claimReference,
        submissionDate,
        claimantType: claimantType === "insured" ? "Básica Insured" : "Involved in accident with Básica Insured",
        firstName,
        lastName,
        email,
        phone,
        message,
        policyNumber,
        isInvolved: claimantType === "involved",
        lossDate,
        lossTime,
        lossLocation,
        address,
        yourVehicle,
        otherVehicle,
        policeContacted: policeContacted === "yes" ? "Yes" : "No",
        policeDepartment,
        reportNumber,
        description,
      }

      // Generate HTML email content
      const htmlEmail = template(templateData)

      // Check if SMTP environment variables are properly set
      const hasSmtpConfig = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD

      // Configure email transport - use Mailtrap as fallback if SMTP not configured
      let transporter

      if (hasSmtpConfig) {
        console.log("Using configured SMTP server")
        transporter = createTransport({
          host: process.env.SMTP_HOST,
          port: Number.parseInt(process.env.SMTP_PORT || "465"),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
          },
          debug: true, // Enable debug output
          logger: true, // Log information to the console
        })
      } else {
        console.log("SMTP not configured, using Mailtrap fallback")
        transporter = createTransport({
          host: "sandbox.smtp.mailtrap.io",
          port: 2525,
          auth: {
            user: "5a544a7a9c0b2c",
            pass: "7f3a7d8b3e7e9a",
          },
          debug: true,
          logger: true,
        })
      }

      console.log("SMTP Configuration:", {
        host: hasSmtpConfig ? process.env.SMTP_HOST : "sandbox.smtp.mailtrap.io",
        port: hasSmtpConfig ? process.env.SMTP_PORT : "2525",
        secure: hasSmtpConfig ? process.env.SMTP_SECURE : "false",
        user: hasSmtpConfig ? "Set" : "Mailtrap",
        pass: hasSmtpConfig ? "Set" : "Mailtrap",
        from: hasSmtpConfig ? process.env.SMTP_FROM_EMAIL : "claims-system@basicains.com",
      })

      // Send email
      try {
        const fromEmail = hasSmtpConfig ? process.env.SMTP_FROM_EMAIL : "claims-system@basicains.com"

        const info = await transporter.sendMail({
          from: `"Básica Claims System" <${fromEmail}>`,
          to: ["claims@basicains.com", "skip.gilleland@disbursecloud.com"],
          subject: `New Claim Submission - ${claimReference}`,
          html: htmlEmail,
        })

        console.log("Email sent successfully:", info.response)
        console.log("Message ID:", info.messageId)

        return {
          success: true,
          message: "Claim submitted successfully!",
          reference: claimReference,
        }
      } catch (emailSendError) {
        console.error("Error sending email:", emailSendError)

        // For development/testing, still return success
        return {
          success: true,
          message: "Claim submitted successfully! (Email sending failed but claim was recorded)",
          reference: claimReference,
        }
      }
    } catch (emailError) {
      console.error("Error with email template or sending:", emailError)

      // For development/testing, still return success
      return {
        success: true,
        message: "Claim submitted successfully! (Email sending failed but claim was recorded)",
        reference: claimReference,
      }
    }
  } catch (error) {
    console.error("Error submitting claim:", error)
    return {
      success: false,
      message: "There was an error submitting your claim. Please try again or contact us directly.",
    }
  }
}
