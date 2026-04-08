export type TemplateField = {
  id: string;
  label: string;
  value: string;
  type: "text" | "textarea" | "date";
};

export type Template = {
  id: number;
  title: string;
  category: string;
  premium: boolean;
  rating: number;
  downloads: number;
  color: string;
  fields: TemplateField[];
  content: string; // HTML template with {{field_id}} placeholders
};

export const templates: Template[] = [
  {
    id: 1,
    title: "Professional CV — Modern",
    category: "Job Applications",
    premium: false,
    rating: 4.8,
    downloads: 1240,
    color: "from-primary/20 to-primary/5",
    fields: [
      { id: "name", label: "Full Name", value: "Ahmed Khan", type: "text" },
      { id: "email", label: "Email", value: "ahmed.khan@email.com", type: "text" },
      { id: "phone", label: "Phone", value: "+92 300 1234567", type: "text" },
      { id: "address", label: "Address", value: "Lahore, Pakistan", type: "text" },
      { id: "objective", label: "Career Objective", value: "Motivated software engineer with 5+ years of experience seeking a challenging role in a fast-paced tech company.", type: "textarea" },
      { id: "experience", label: "Work Experience", value: "Senior Developer — TechCorp Lahore (2020–Present)\n• Led a team of 5 developers\n• Built scalable web applications\n\nJunior Developer — SoftSolutions (2018–2020)\n• Developed REST APIs\n• Maintained client dashboards", type: "textarea" },
      { id: "education", label: "Education", value: "BS Computer Science — LUMS (2014–2018)\nIntermediate — Govt College Lahore (2012–2014)", type: "textarea" },
      { id: "skills", label: "Skills", value: "JavaScript, TypeScript, React, Node.js, PostgreSQL, Python, Git", type: "textarea" },
    ],
    content: `<div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 40px;">
      <div style="border-bottom: 3px solid #0d6b4e; padding-bottom: 20px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 28px; color: #0d6b4e;">{{name}}</h1>
        <p style="margin: 5px 0 0; color: #555;">{{email}} | {{phone}} | {{address}}</p>
      </div>
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; color: #0d6b4e; border-bottom: 1px solid #ddd; padding-bottom: 5px;">CAREER OBJECTIVE</h2>
        <p style="color: #333; line-height: 1.6;">{{objective}}</p>
      </div>
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; color: #0d6b4e; border-bottom: 1px solid #ddd; padding-bottom: 5px;">WORK EXPERIENCE</h2>
        <p style="color: #333; line-height: 1.6; white-space: pre-line;">{{experience}}</p>
      </div>
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; color: #0d6b4e; border-bottom: 1px solid #ddd; padding-bottom: 5px;">EDUCATION</h2>
        <p style="color: #333; line-height: 1.6; white-space: pre-line;">{{education}}</p>
      </div>
      <div>
        <h2 style="font-size: 16px; color: #0d6b4e; border-bottom: 1px solid #ddd; padding-bottom: 5px;">SKILLS</h2>
        <p style="color: #333; line-height: 1.6;">{{skills}}</p>
      </div>
    </div>`,
  },
  {
    id: 2,
    title: "Business Invoice Template",
    category: "Business Documents",
    premium: false,
    rating: 4.6,
    downloads: 890,
    color: "from-secondary/30 to-secondary/10",
    fields: [
      { id: "company", label: "Company Name", value: "Al-Noor Enterprises", type: "text" },
      { id: "company_address", label: "Company Address", value: "Office 12, Mall Road, Lahore", type: "text" },
      { id: "company_phone", label: "Company Phone", value: "+92 42 35761234", type: "text" },
      { id: "client_name", label: "Client Name", value: "Bilal Ahmad", type: "text" },
      { id: "client_address", label: "Client Address", value: "House 45, F-8, Islamabad", type: "text" },
      { id: "invoice_no", label: "Invoice Number", value: "INV-2024-0042", type: "text" },
      { id: "invoice_date", label: "Invoice Date", value: "2024-12-15", type: "date" },
      { id: "items", label: "Items & Amounts", value: "Website Development — Rs. 150,000\nLogo Design — Rs. 25,000\nSEO Setup — Rs. 30,000\n\nSubtotal: Rs. 205,000\nTax (5%): Rs. 10,250\nTotal: Rs. 215,250", type: "textarea" },
    ],
    content: `<div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 40px;">
      <div style="display: flex; justify-content: space-between; align-items: start; border-bottom: 3px solid #d4a017; padding-bottom: 20px;">
        <div>
          <h1 style="margin: 0; font-size: 24px; color: #333;">{{company}}</h1>
          <p style="margin: 5px 0 0; color: #666; font-size: 13px;">{{company_address}}<br/>{{company_phone}}</p>
        </div>
        <div style="text-align: right;">
          <h2 style="margin: 0; font-size: 28px; color: #d4a017;">INVOICE</h2>
          <p style="margin: 5px 0 0; color: #666; font-size: 13px;">{{invoice_no}}<br/>Date: {{invoice_date}}</p>
        </div>
      </div>
      <div style="margin: 25px 0; padding: 15px; background: #f9f9f9; border-radius: 8px;">
        <p style="margin: 0; font-size: 12px; color: #888; text-transform: uppercase;">Bill To:</p>
        <p style="margin: 5px 0 0; font-weight: bold; color: #333;">{{client_name}}</p>
        <p style="margin: 3px 0 0; color: #666; font-size: 13px;">{{client_address}}</p>
      </div>
      <div style="margin-top: 20px;">
        <h3 style="font-size: 14px; color: #333; margin-bottom: 10px;">Items</h3>
        <div style="white-space: pre-line; color: #333; line-height: 1.8; font-size: 14px; border-top: 1px solid #ddd; padding-top: 10px;">{{items}}</div>
      </div>
      <div style="margin-top: 30px; padding-top: 15px; border-top: 2px solid #d4a017; text-align: center; color: #888; font-size: 12px;">
        Thank you for your business!
      </div>
    </div>`,
  },
  {
    id: 3,
    title: "نوکری کا اشتہار",
    category: "Ishtahaar",
    premium: true,
    rating: 4.9,
    downloads: 2100,
    color: "from-primary/15 to-accent/10",
    fields: [
      { id: "company", label: "Company / ادارے کا نام", value: "پاکستان ٹیکنالوجی سروسز", type: "text" },
      { id: "position", label: "Position / عہدہ", value: "سافٹ ویئر انجینئر", type: "text" },
      { id: "location", label: "Location / جگہ", value: "اسلام آباد", type: "text" },
      { id: "salary", label: "Salary / تنخواہ", value: "Rs. 80,000 — Rs. 120,000", type: "text" },
      { id: "description", label: "Job Description", value: "We are looking for an experienced software engineer to join our growing team.\n\nResponsibilities:\n• Develop and maintain web applications\n• Collaborate with cross-functional teams\n• Write clean, scalable code\n\nRequirements:\n• BS in Computer Science\n• 2+ years experience\n• Strong JavaScript/TypeScript skills", type: "textarea" },
      { id: "contact", label: "Contact / رابطہ", value: "hr@paktech.pk | +92 51 2345678", type: "text" },
      { id: "deadline", label: "Last Date / آخری تاریخ", value: "2025-01-31", type: "date" },
    ],
    content: `<div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 40px;">
      <div style="text-align: center; background: linear-gradient(135deg, #0d6b4e, #1a8a6a); padding: 30px; border-radius: 12px; color: white; margin-bottom: 25px;">
        <h1 style="margin: 0; font-size: 26px;">نوکری کا اشتہار</h1>
        <h2 style="margin: 8px 0 0; font-size: 20px; font-weight: normal; opacity: 0.9;">{{company}}</h2>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
        <div style="background: #f0faf6; padding: 12px 16px; border-radius: 8px;">
          <p style="margin: 0; font-size: 11px; color: #888; text-transform: uppercase;">Position / عہدہ</p>
          <p style="margin: 4px 0 0; font-weight: bold; color: #333;">{{position}}</p>
        </div>
        <div style="background: #f0faf6; padding: 12px 16px; border-radius: 8px;">
          <p style="margin: 0; font-size: 11px; color: #888; text-transform: uppercase;">Location / جگہ</p>
          <p style="margin: 4px 0 0; font-weight: bold; color: #333;">{{location}}</p>
        </div>
        <div style="background: #f0faf6; padding: 12px 16px; border-radius: 8px;">
          <p style="margin: 0; font-size: 11px; color: #888; text-transform: uppercase;">Salary / تنخواہ</p>
          <p style="margin: 4px 0 0; font-weight: bold; color: #333;">{{salary}}</p>
        </div>
        <div style="background: #f0faf6; padding: 12px 16px; border-radius: 8px;">
          <p style="margin: 0; font-size: 11px; color: #888; text-transform: uppercase;">Last Date / آخری تاریخ</p>
          <p style="margin: 4px 0 0; font-weight: bold; color: #333;">{{deadline}}</p>
        </div>
      </div>
      <div style="margin-bottom: 20px;">
        <h3 style="font-size: 15px; color: #0d6b4e;">Job Description</h3>
        <p style="white-space: pre-line; color: #444; line-height: 1.7;">{{description}}</p>
      </div>
      <div style="text-align: center; padding: 15px; background: #f9f9f9; border-radius: 8px; color: #555; font-size: 14px;">
        <strong>Contact:</strong> {{contact}}
      </div>
    </div>`,
  },
  {
    id: 4,
    title: "Instagram Post Banner",
    category: "Social Media",
    premium: false,
    rating: 4.5,
    downloads: 760,
    color: "from-accent/20 to-primary/5",
    fields: [
      { id: "headline", label: "Headline", value: "MEGA SALE", type: "text" },
      { id: "subheadline", label: "Sub-headline", value: "Up to 50% OFF on everything!", type: "text" },
      { id: "brand", label: "Brand Name", value: "StyleZone PK", type: "text" },
      { id: "offer_details", label: "Offer Details", value: "Valid till Jan 31, 2025\nAll branches nationwide\nOnline & in-store", type: "textarea" },
      { id: "contact", label: "Contact / Website", value: "www.stylezone.pk | @stylezonepk", type: "text" },
    ],
    content: `<div style="font-family: Arial, sans-serif; width: 500px; margin: 0 auto; aspect-ratio: 1; background: linear-gradient(135deg, #0d6b4e 0%, #1a8a6a 50%, #d4a017 100%); border-radius: 16px; padding: 40px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; color: white;">
      <p style="margin: 0; font-size: 14px; letter-spacing: 3px; opacity: 0.8;">{{brand}}</p>
      <h1 style="margin: 15px 0 10px; font-size: 48px; font-weight: 900; line-height: 1;">{{headline}}</h1>
      <p style="margin: 0; font-size: 20px; font-weight: 300;">{{subheadline}}</p>
      <div style="margin-top: 25px; padding: 15px 25px; background: rgba(255,255,255,0.15); border-radius: 10px; backdrop-filter: blur(4px);">
        <p style="margin: 0; white-space: pre-line; font-size: 13px; line-height: 1.6;">{{offer_details}}</p>
      </div>
      <p style="margin-top: 20px; font-size: 12px; opacity: 0.7;">{{contact}}</p>
    </div>`,
  },
  {
    id: 5,
    title: "Legal Affidavit Format",
    category: "Legal / Official",
    premium: true,
    rating: 4.7,
    downloads: 540,
    color: "from-muted to-primary/5",
    fields: [
      { id: "deponent_name", label: "Deponent Name", value: "Muhammad Ali", type: "text" },
      { id: "father_name", label: "Father's Name", value: "Muhammad Aslam", type: "text" },
      { id: "cnic", label: "CNIC Number", value: "35202-1234567-8", type: "text" },
      { id: "address", label: "Address", value: "House 23, Street 5, Gulberg III, Lahore", type: "text" },
      { id: "statement", label: "Statement / بیان", value: "I, the undersigned, do hereby solemnly affirm and declare that:\n\n1. I am a citizen of Pakistan and resident of the above-mentioned address.\n\n2. The information provided in this affidavit is true and correct to the best of my knowledge and belief.\n\n3. I understand that any false statement may result in legal consequences.", type: "textarea" },
      { id: "date", label: "Date", value: "2024-12-20", type: "date" },
      { id: "place", label: "Place", value: "Lahore", type: "text" },
    ],
    content: `<div style="font-family: 'Times New Roman', serif; max-width: 700px; margin: 0 auto; padding: 50px; border: 2px solid #333;">
      <h1 style="text-align: center; font-size: 24px; text-decoration: underline; margin-bottom: 30px;">AFFIDAVIT</h1>
      <p style="line-height: 1.8; color: #333; text-align: justify;">
        I, <strong>{{deponent_name}}</strong>, Son/Daughter of <strong>{{father_name}}</strong>,
        bearing CNIC No. <strong>{{cnic}}</strong>, resident of <strong>{{address}}</strong>,
        do hereby solemnly affirm and state on oath as follows:
      </p>
      <div style="margin: 25px 0; padding-left: 20px; white-space: pre-line; line-height: 1.8; color: #333; text-align: justify;">{{statement}}</div>
      <div style="margin-top: 40px; display: flex; justify-content: space-between;">
        <div>
          <p style="color: #555;">Date: {{date}}</p>
          <p style="color: #555;">Place: {{place}}</p>
        </div>
        <div style="text-align: center;">
          <div style="border-top: 1px solid #333; width: 200px; margin-top: 50px; padding-top: 5px;">
            <p style="margin: 0; font-size: 13px; color: #555;">Signature of Deponent</p>
          </div>
        </div>
      </div>
      <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #999;">
        <p style="font-size: 13px; color: #666; text-align: center;">
          Verified before me on this date at {{place}}.<br/>
          <em>Oath Commissioner / Notary Public</em>
        </p>
      </div>
    </div>`,
  },
  {
    id: 6,
    title: "Project Report Template",
    category: "Educational",
    premium: false,
    rating: 4.4,
    downloads: 980,
    color: "from-primary/10 to-secondary/15",
    fields: [
      { id: "title", label: "Project Title", value: "Smart Traffic Management System", type: "text" },
      { id: "student_name", label: "Student Name", value: "Fatima Zahra", type: "text" },
      { id: "roll_no", label: "Roll Number", value: "2024-CS-142", type: "text" },
      { id: "department", label: "Department", value: "Computer Science", type: "text" },
      { id: "university", label: "University", value: "FAST-NUCES, Islamabad", type: "text" },
      { id: "supervisor", label: "Supervisor", value: "Dr. Saeed Ahmad", type: "text" },
      { id: "abstract", label: "Abstract", value: "This project proposes a smart traffic management system using IoT sensors and machine learning algorithms to optimize traffic flow in major Pakistani cities. The system aims to reduce congestion by 40% through real-time adaptive signal control.", type: "textarea" },
      { id: "date", label: "Submission Date", value: "2024-12-01", type: "date" },
    ],
    content: `<div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 50px;">
      <div style="text-align: center; padding: 40px 20px; border: 2px solid #0d6b4e; border-radius: 4px; margin-bottom: 30px;">
        <p style="font-size: 14px; color: #666; margin: 0;">{{university}}</p>
        <p style="font-size: 13px; color: #888; margin: 5px 0 20px;">Department of {{department}}</p>
        <h1 style="font-size: 22px; color: #0d6b4e; margin: 0;">{{title}}</h1>
        <div style="margin-top: 30px; font-size: 14px; color: #444; line-height: 2;">
          <p style="margin: 0;"><strong>Submitted by:</strong> {{student_name}} ({{roll_no}})</p>
          <p style="margin: 0;"><strong>Supervisor:</strong> {{supervisor}}</p>
          <p style="margin: 0;"><strong>Date:</strong> {{date}}</p>
        </div>
      </div>
      <div>
        <h2 style="font-size: 18px; color: #0d6b4e; border-bottom: 2px solid #0d6b4e; padding-bottom: 5px;">Abstract</h2>
        <p style="color: #444; line-height: 1.8; text-align: justify;">{{abstract}}</p>
      </div>
      <div style="margin-top: 25px;">
        <h2 style="font-size: 18px; color: #0d6b4e; border-bottom: 2px solid #0d6b4e; padding-bottom: 5px;">Table of Contents</h2>
        <div style="color: #444; line-height: 2.2;">
          <p style="margin: 0;">1. Introduction ........................ 3</p>
          <p style="margin: 0;">2. Literature Review ................... 5</p>
          <p style="margin: 0;">3. Methodology ......................... 8</p>
          <p style="margin: 0;">4. Implementation ...................... 12</p>
          <p style="margin: 0;">5. Results & Discussion ................ 16</p>
          <p style="margin: 0;">6. Conclusion .......................... 20</p>
          <p style="margin: 0;">7. References .......................... 22</p>
        </div>
      </div>
    </div>`,
  },
  {
    id: 7,
    title: "Cover Letter — Elegant",
    category: "Job Applications",
    premium: true,
    rating: 4.8,
    downloads: 1560,
    color: "from-secondary/20 to-primary/10",
    fields: [
      { id: "name", label: "Your Name", value: "Usman Tariq", type: "text" },
      { id: "email", label: "Email", value: "usman.tariq@email.com", type: "text" },
      { id: "phone", label: "Phone", value: "+92 321 9876543", type: "text" },
      { id: "date", label: "Date", value: "2024-12-20", type: "date" },
      { id: "hiring_manager", label: "Hiring Manager Name", value: "Ms. Ayesha Siddiqui", type: "text" },
      { id: "company", label: "Company Name", value: "TechVentures Pakistan", type: "text" },
      { id: "position", label: "Position Applied For", value: "Senior Frontend Developer", type: "text" },
      { id: "body", label: "Letter Body", value: "I am writing to express my strong interest in the Senior Frontend Developer position at TechVentures Pakistan. With over 5 years of experience in building modern web applications using React and TypeScript, I am confident in my ability to contribute effectively to your team.\n\nIn my current role at WebSoft Solutions, I have led the development of enterprise dashboards serving 50,000+ daily users, achieving a 35% improvement in load times through performance optimization.\n\nI am excited about the opportunity to bring my expertise to TechVentures Pakistan and help drive your digital initiatives forward. I look forward to discussing how my background aligns with your team's goals.", type: "textarea" },
    ],
    content: `<div style="font-family: Georgia, serif; max-width: 700px; margin: 0 auto; padding: 50px;">
      <div style="text-align: right; margin-bottom: 30px;">
        <p style="margin: 0; font-weight: bold; color: #333;">{{name}}</p>
        <p style="margin: 3px 0; color: #666; font-size: 14px;">{{email}} | {{phone}}</p>
        <p style="margin: 3px 0; color: #666; font-size: 14px;">{{date}}</p>
      </div>
      <div style="margin-bottom: 25px;">
        <p style="margin: 0; color: #333;">Dear {{hiring_manager}},</p>
        <p style="margin: 3px 0; color: #666; font-size: 14px;">{{company}}</p>
      </div>
      <div style="margin-bottom: 20px;">
        <p style="color: #333; font-style: italic; font-size: 14px;">Re: Application for {{position}}</p>
      </div>
      <div style="white-space: pre-line; color: #333; line-height: 1.8; text-align: justify;">{{body}}</div>
      <div style="margin-top: 35px;">
        <p style="color: #333;">Sincerely,</p>
        <p style="color: #333; font-weight: bold; margin-top: 25px;">{{name}}</p>
      </div>
    </div>`,
  },
  {
    id: 8,
    title: "Social Media Kit",
    category: "Social Media",
    premium: true,
    rating: 4.9,
    downloads: 3200,
    color: "from-accent/25 to-secondary/10",
    fields: [
      { id: "brand", label: "Brand Name", value: "FreshBites PK", type: "text" },
      { id: "tagline", label: "Tagline", value: "Fresh Food, Fast Delivery", type: "text" },
      { id: "promo_title", label: "Promo Title", value: "FREE DELIVERY", type: "text" },
      { id: "promo_desc", label: "Promo Description", value: "Order above Rs. 999 and get free delivery anywhere in Lahore & Islamabad!", type: "textarea" },
      { id: "cta", label: "Call to Action", value: "Order Now on WhatsApp: 0300-1234567", type: "text" },
      { id: "hashtags", label: "Hashtags", value: "#FreshBitesPK #FoodDelivery #LahoreFoodies #IslamabadEats #PakistanFood", type: "textarea" },
    ],
    content: `<div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #d4a017, #e8b830); border-radius: 16px; padding: 35px; text-align: center; color: #333; margin-bottom: 15px;">
        <p style="margin: 0; font-size: 13px; letter-spacing: 2px; opacity: 0.7;">{{brand}}</p>
        <h1 style="margin: 12px 0 8px; font-size: 38px; font-weight: 900;">{{promo_title}}</h1>
        <p style="margin: 0; font-size: 16px;">{{tagline}}</p>
      </div>
      <div style="background: #f8f8f8; border-radius: 12px; padding: 25px; margin-bottom: 15px;">
        <p style="margin: 0; color: #444; line-height: 1.6;">{{promo_desc}}</p>
        <div style="margin-top: 15px; padding: 12px; background: #0d6b4e; border-radius: 8px; text-align: center;">
          <p style="margin: 0; color: white; font-weight: bold; font-size: 14px;">{{cta}}</p>
        </div>
      </div>
      <div style="padding: 10px; text-align: center;">
        <p style="color: #888; font-size: 12px; line-height: 1.6;">{{hashtags}}</p>
      </div>
    </div>`,
  },
];
