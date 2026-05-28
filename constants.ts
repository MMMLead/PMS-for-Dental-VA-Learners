
import { Module, VerificationStatus, PlanType, RecordType, RecordStatus, ProviderSchedule } from './types';

export const MODULES: Module[] = [
  Module.Dashboard,
  Module.AppointmentBook,
  Module.FamilyFile,
  Module.Ledger,
  Module.OfficeManager,
  Module.Chart,
  Module.TreatmentPlanner,
  Module.DocumentCenter,
  Module.InsuranceVerifications,
  Module.MedicalRecords,
  Module.Portal,
  Module.InsurancePortal
];

export const PROVIDERS = [
  'Dr. Smith',
  'Dr. Jones',
  'Dr. Taylor',
  'Dr. Ortho',
  'Dr. Peters',
  'Dr. Peri',
  'Hygienist A',
  'Hygienist B',
  'Dr. Lee',
  'Dr. Cruz',
  'Dr. Dizon'
];

export const PROVIDER_COLORS: Record<string, string> = {
    'Dr. Smith': 'bg-blue-300',
    'Dr. Jones': 'bg-green-300',
    'Dr. Taylor': 'bg-amber-300',
    'Dr. Ortho': 'bg-purple-300',
    'Dr. Peters': 'bg-pink-300',
    'Dr. Peri': 'bg-teal-300',
    'Hygienist A': 'bg-indigo-300',
    'Hygienist B': 'bg-rose-300',
    'Dr. Lee': 'bg-cyan-300',
    'Dr. Cruz': 'bg-lime-300',
    'Dr. Dizon': 'bg-orange-300',
    'default': 'bg-gray-300'
};

export const APPOINTMENT_TYPES = [
    'General',
    'New Patient',
    'Emergency',
    'Follow-up',
    'Continuing Care',
    'Consultation',
    'Surgery',
    'Orthodontics'
];

export const APPOINTMENT_STATUSES = [
  { code: 'FIRM', label: 'Appointment Confirmed' },
  { code: 'NC', label: 'Not Confirmed' },
  { code: 'FIRM-E', label: 'Appt Confirmed by Email' },
  { code: 'EMER', label: 'Emergency Patient' },
  { code: 'HERE', label: 'Patient has Arrived' },
  { code: 'READY', label: 'Ready for Operatory' },
  { code: 'LMM', label: 'Left Message Machine' },
  { code: 'LMP', label: 'Left Message Person' },
  { code: 'MULTI', label: 'Multi-Appointment' },
  { code: 'NOFLEX', label: 'Not Flexible' }
];

// Provider Schedule Rules
export const PROVIDER_SCHEDULES: Record<string, ProviderSchedule> = {
    'Dr. Smith': {
        workStart: '08:00',
        workEnd: '17:00',
        breaks: [],
        maxAppointmentsPerDay: 12
    },
    'Dr. Jones': {
        workStart: '08:00',
        workEnd: '16:00',
        breaks: [],
        maxAppointmentsPerDay: 10
    },
    'Dr. Taylor': {
        workStart: '07:00',
        workEnd: '15:00',
        breaks: [],
        maxAppointmentsPerDay: 15
    },
    'Hygienist A': {
        workStart: '08:00',
        workEnd: '17:00',
        breaks: [],
        maxAppointmentsPerDay: 8
    },
    'Hygienist B': {
        workStart: '09:00',
        workEnd: '18:00',
        breaks: [],
        maxAppointmentsPerDay: 9
    },
    // Defaults for others
    'default': {
        workStart: '08:00',
        workEnd: '17:00',
        breaks: [],
        maxAppointmentsPerDay: 20
    }
};

export const TREATMENTS: { name: string; code: string; fee: number }[] = [
  { name: 'Prophy & Exam', code: 'D1110', fee: 150 },
  { name: '2 Surf Composite', code: 'D2331', fee: 250 },
  { name: 'Crown Prep', code: 'D2740', fee: 1200 },
  { name: 'RCT', code: 'D3310', fee: 900 },
  { name: 'Extraction', code: 'D7140', fee: 300 },
  { name: 'New Patient Exam', code: 'D0150', fee: 180 },
  { name: 'Follow-up Exam', code: 'D0170', fee: 75 },
  { name: 'Emergency Exam', code: 'D0140', fee: 120 },
  { name: 'Perio Maint.', code: 'D4910', fee: 200 },
  { name: 'Sealant Check', code: 'D1351', fee: 50 },
  { name: 'Invisalign Check', code: 'D8670', fee: 100 },
  { name: 'Bridge Consult', code: 'D9310', fee: 120 },
  { name: 'Child Prophy', code: 'D1120', fee: 95 },
  { name: 'Composite Filling', code: 'D2330', fee: 200 },
  { name: 'Amalgam Filling', code: 'D2140', fee: 150 },
  { name: 'Crown', code: 'D2740', fee: 1200 },
  { name: 'Bridge Abutment', code: 'D6750', fee: 1100 },
  { name: 'Perio Eval', code: 'D0180', fee: 220 },
  { name: 'Nitrous Oxide', code: 'D9230', fee: 50 },
];

export const PROCEDURE_CODES: { category: string; adaCode: string; description: string; fee: number }[] = [
    // Diagnostic
    { category: 'Diagnostic', adaCode: 'CE001', description: 'Exam, Primary', fee: 95 },
    { category: 'Diagnostic', adaCode: 'CE002', description: 'Exam Permanent', fee: 95 },
    { category: 'Diagnostic', adaCode: 'CE003', description: 'Exam, Recall', fee: 75 },
    { category: 'Diagnostic', adaCode: 'CE004', description: 'Exam, Specific', fee: 110 },
    { category: 'Diagnostic', adaCode: 'CE005', description: 'Exam, Emergency', fee: 120 },
    { category: 'Diagnostic', adaCode: 'CX001', description: '1 PA (Periapical)', fee: 40 },
    { category: 'Diagnostic', adaCode: 'CX002', description: '2 PA (Periapical)', fee: 65 },
    { category: 'Diagnostic', adaCode: 'CX003', description: '2 B.W. X-Ray', fee: 55 },
    { category: 'Diagnostic', adaCode: 'CX004', description: '4 B.W. X-Ray', fee: 85 },
    { category: 'Diagnostic', adaCode: 'X1407', description: 'Periodic oral eval', fee: 95 },
    { category: 'Diagnostic', adaCode: 'X1427', description: 'Limited oral eval', fee: 120 },
    { category: 'Diagnostic', adaCode: 'X1437', description: 'Comprehensive oral eval', fee: 180 },
    { category: 'Diagnostic', adaCode: 'X1497', description: 'Intraoral Full Mouth', fee: 150 },
    { category: 'Diagnostic', adaCode: 'X1617', description: 'Panoramic Image', fee: 100 },
    { category: 'Diagnostic', adaCode: 'X1747', description: 'Pulp vitality tests', fee: 45 },
    
    // Preventive
    { category: 'Preventive', adaCode: 'CC001', description: 'Polishing 1U', fee: 45 },
    { category: 'Preventive', adaCode: 'CC002', description: 'Polishing 2U', fee: 75 },
    { category: 'Preventive', adaCode: 'CC004', description: 'Scaling 1U', fee: 65 },
    { category: 'Preventive', adaCode: 'CC005', description: 'Scaling 2U', fee: 110 },
    { category: 'Preventive', adaCode: 'CC008', description: 'Fluoride, Topical', fee: 40 },
    { category: 'Preventive', adaCode: 'CC009', description: 'Sealants-1st tooth', fee: 50 },
    { category: 'Preventive', adaCode: 'X2397', description: 'Prophylaxis-adult', fee: 125 },
    { category: 'Preventive', adaCode: 'X2407', description: 'Prophylaxis-child', fee: 95 },
    { category: 'Preventive', adaCode: 'X2638', description: 'Sealant-per tooth', fee: 45 },
    { category: 'Preventive', adaCode: 'X2797', description: 'Space maint-fixed', fee: 250 },
    
    // Restorative
    { category: 'Restorative', adaCode: 'CR001', description: 'Comp perm mol', fee: 280 },
    { category: 'Restorative', adaCode: 'CR006', description: 'Cr Porc Jacket', fee: 1100 },
    { category: 'Restorative', adaCode: 'CR008', description: 'Cr Full Cast', fee: 1200 },
    { category: 'Restorative', adaCode: 'X3427', description: 'Amalgam-1 surf. p', fee: 150 },
    { category: 'Restorative', adaCode: 'X3617', description: 'Resin-one surface', fee: 200 },
    { category: 'Restorative', adaCode: 'X3678', description: 'Resin composite-3', fee: 350 },
    { category: 'Restorative', adaCode: 'X4037', description: 'Crown-porc/fuse h', fee: 1200 },
    { category: 'Restorative', adaCode: 'X4217', description: 'Prefab stain steel', fee: 300 },
    { category: 'Restorative', adaCode: 'X4237', description: 'Core buildup, incl', fee: 250 },
    
    // Endodontics
    { category: 'Endodontics', adaCode: 'CP001', description: 'One canal Perm/R', fee: 850 },
    { category: 'Endodontics', adaCode: 'CP002', description: '2 Canal Perm/R', fee: 950 },
    { category: 'Endodontics', adaCode: 'CP003', description: '3 Canal Perm/R', fee: 1050 },
    { category: 'Endodontics', adaCode: 'X4397', description: 'Pulp cap-direct, (e', fee: 60 },
    { category: 'Endodontics', adaCode: 'X4597', description: 'Endodontic therapy', fee: 900 },
    { category: 'Endodontics', adaCode: 'X4697', description: 'Apicoectomy/Peri', fee: 550 },
    { category: 'Endodontics', adaCode: 'X4714', description: 'Periradicular surg', fee: 400 },
    
    // Periodontics
    { category: 'Periodontics', adaCode: 'X5497', description: 'Gingivectomy-4+', fee: 600 },
    { category: 'Periodontics', adaCode: 'X5498', description: 'Gingivectomy-1-3', fee: 400 },
    { category: 'Periodontics', adaCode: 'X5527', description: 'Ging flap,root pln', fee: 800 },
    { category: 'Periodontics', adaCode: 'X5628', description: 'Perio scale/root p', fee: 300 },
    { category: 'Periodontics', adaCode: 'X6197', description: 'Periodontal maint', fee: 180 },
    { category: 'Periodontics', adaCode: 'X6208', description: 'Gingival Irrigation', fee: 50 },

    // Others
    { category: 'Oral Surgery', adaCode: 'X7140', description: 'Extraction, erupted tooth', fee: 300 },
    { category: 'Orthodontics', adaCode: 'D8080', description: 'Comp orthodontic treat', fee: 5000 },
    { category: 'Sleep Apnea', adaCode: 'SA001', description: 'Appliance Delivery', fee: 1800 },
];

export const VERIFICATION_STATUSES: VerificationStatus[] = [
  'To Verify', 'In Progress', 'Approved', 'Denied', 'Needs Follow-up', 'Awaiting Docs'
];

export const PLAN_TYPES: PlanType[] = [
  'PPO', 'HMO', 'EPO', 'Indemnity', 'Medicaid', 'Medicare', 'Other'
];

export const ASSIGNED_USERS = ['J. Cruz', 'L. Santos', 'A. Dizon', 'M. Garcia', 'R. Lim', 'Unassigned'];

export const RECORD_TYPES: RecordType[] = [
  'Progress Note', 'Lab Result', 'Imaging Report', 'Referral', 'Discharge Summary', 'Insurance Form', 'Miscellaneous'
];

export const RECORD_STATUSES: RecordStatus[] = [
  'Draft', 'Finalized', 'Signed', 'Archived'
];

export const DEPARTMENTS = ['General Dentistry', 'Pediatrics', 'Orthodontics', 'Endodontics', 'Periodontics', 'Oral Surgery'];

export const SANDBOX_TASKS = [
    {
        title: "1. Appointment Booking & Scheduling",
        steps: [
            "**Search Patient:** Locate an existing patient (e.g., 'Miguel Torres') using the top banner search tool.",
            "**Book Appointment:** Navigate to the Appointment Book and click on an empty time slot to open the booking modal.",
            "**Assign Provider:** Fill out the details including choosing a provider like 'Dr. Smith' and a treatment procedure.",
            "**Confirm Booking:** Save the appointment and verify it appears correctly on the schedule grid."
        ]
    },
    {
        title: "2. Schedule Management & Mobility",
        steps: [
            "**Reschedule:** Click on an existing appointment and use the 'Edit/Reschedule' menu to move it to a different date or time.",
            "**Pinboard:** Move an appointment to the Pinboard (either via action menu or drag-and-drop) to hold it for rescheduling.",
            "**Waitlist:** Add an appointment to the 'Waitlist' to track patients waiting for earlier openings.",
            "**Cancellation:** Use the action menu to 'Cancel Appointment' and observe the confirmation workflow.",
            "**Delete Entry:** Permanently remove an erroneous appointment or a schedule block using the 'Delete' option."
        ]
    },
    {
        title: "3. Patient Records & Family Management",
        steps: [
            "**New Profile:** Navigate to the Family File and use '+ Create New Patient' to establish a new head of household record.",
            "**Add Family Member:** Select a patient and use '+ Add Family Member' to link a dependent (child or spouse) to their account.",
            "**Medical Alerts:** Update a patient's profile by adding specific 'Medical Alerts' (e.g., 'Latex Allergy') in the demographics section.",
            "**Automated Comms:** Go to 'Automated Communications' and manually toggle a reminder to trigger a simulated email notification.",
            "**Modify Relationships:** Change a family member's role using the 'Family Relationship' dropdown menu.",
            "**Status Management:** Locate 'Account Status' and change it to 'Inactive' or 'Archived' to simulate deactivating an account.",
            "**Insurance Control:** Scroll to 'Primary Insurance' and toggle the 'Is Active' status to manage coverage validity."
        ]
    },
    {
        title: "4. Ledger & Financial Management",
        steps: [
            "**Post Payment:** Open a patient's Ledger and use the 'Post Payment' button to record a cash, check, or card transaction.",
            "**New Charge:** Manually enter a 'New Charge' for a procedure (e.g., 'Child Prophy') to update the account balance.",
            "**Adjustment:** Use the 'ADJUSTMENT' button to apply a write-off or correction (e.g., 'Insurance Adjustment').",
            "**Refund:** Process an account 'REFUND' to return a credit balance to the patient's payment method.",
            "**Claim Submission:** Select one or more billable charges in the ledger and click the 'CLAIM' button to generate an EDI claim.",
            "**Pre-Auth:** Initiate a 'Pre-Auth' request for treatment planned items to check insurance coverage before service.",
            "**Ins Payment:** Use the 'Ins Payment' tool to adjudicate an insurance check against an active claim and distribute line items."
        ]
    },
    {
        title: "5. Office Management & Reporting",
        steps: [
            "**Select Report:** Navigate to the Office Manager and select 'Day Sheet' or 'Deposit Slip' from the navigation sidebar.",
            "**Reference Date:** Change the 'Reference Date' input to view historical collections or upcoming schedule metrics.",
            "**Deposit Registry:** Review the 'Deposit Slip' to identify and reconcile check payments from both patients and insurance payers.",
            "**Recall Setup:** Navigate to 'Recall Management' and use '+ New' to define a new clinical recall type with a custom interval.",
            "**End-of-Day:** Execute the 'End-of-Day' sequence to generate a combined production and collection summary for the current session."
        ]
    },
    {
        title: "6. Clinical Charting & Progress Notes",
        steps: [
            "**Search Tooth:** Open the Chart and use the 'TOOTH #' input at the top right to quickly focus on a specific tooth.",
            "**Update Status:** Click a tooth on the Odontogram map and use the sidebar to change its status (e.g., 'Treatment Planned').",
            "**Select Procedure:** Use the 'Categorized Procedure List' in the sidebar to assign a specific ADA code to the selected tooth.",
            "**Clinical Note:** Type a clinical finding in the 'Add New Clinical Entry' box and click 'Save to Chart'.",
            "**Bulk Update:** Hold Ctrl/Cmd and click multiple teeth to open the 'Bulk Clinical Update' sidebar for mass status changes.",
            "**Review History:** Locate a previously documented procedure in the 'Clinical History' table and click it to review original notes."
        ]
    },
    {
        title: "7. Treatment Planning & Estimates",
        steps: [
            "**Select Items:** Open the Treatment Planner and check the box next to one or more 'Planned Procedures'.",
            "**Create Estimate:** Click the 'CREATE ESTIMATE' button to generate a formal cost breakdown for the patient's review.",
            "**Post to Ledger:** Click 'POST TO LEDGER / BILL' to convert the selected items into billable ledger charges.",
            "**Insurance Estimate:** Use 'Enter Estimate' to simulate expected insurance coverage for the proposed plan."
        ]
    },
    {
        title: "8. Digital Records & Document Filing",
        steps: [
            "**Access Inbox:** Navigate to the Document Center and select the 'Office Inbox' view.",
            "**Identify Record:** Click on an incoming file (e.g., 'Panoramic_Xray_New_Patient.png') to view its details.",
            "**Process File:** Click the 'Process File' button to open the assignment workflow.",
            "**Link Patient:** Search for and select the appropriate patient (e.g., 'Miguel Torres').",
            "**Categorize:** Assign a document category (e.g., 'X-Rays') and add a clinical note.",
            "**Finalize Filing:** Click 'Finalize Filing' and verify the document now appears in the 'Patient Files' view."
        ]
    },
    {
        title: "9. Insurance Verification Workflow",
        steps: [
            "**Locate Pending:** Click 'Insurance Verifications' and filter for patients marked 'To Verify' (e.g., 'Mark Taylor').",
            "**External Portal:** Switch to the 'Insurance Portal' module and select the 'Inquiry' tab to run a real-time check.",
            "**Execute Search:** Enter the Patient ID and DOB in the Payer Portal to simulate a clearinghouse eligibility verification.",
            "**Update Status:** Return to the PMS Verification list, open the patient record, and update the status to 'Approved' based on portal results.",
            "**Log Audit:** Add a note regarding the 'INN' status and use 'Save & Close' to finalize the clinical eligibility record."
        ]
    },
    {
        title: "10. Clinical Documentation & AI Referrals",
        steps: [
            "**Access Records**: Open the 'Medical Records' module to view the practice-wide clinical log.",
            "**Filter Log**: Use the 'Filter by' bar to isolate 'Imaging Reports' or records assigned to a specific provider.",
            "**Review Detail**: Locate a record (e.g., 'Patricia Abbott' - Progress Note) and click the arrow icon to open the detail drawer.",
            "**AI Referral**: Create a 'New Record', select 'Referral' as the type, enter a summary, and click '✨ Gen. Referral w/ AI' to simulate clinical assistance.",
            "**Save & Finalize**: Document an internal note and use 'Save Draft' or 'Finalize' to update the record status."
        ]
    },
    {
        title: "11. Patient Portal & Communications",
        steps: [
            "**Review Inbox**: Navigate to the 'Patient Portal' module and review the incoming message list.",
            "**Filter Unread**: Locate an 'Unread' message (e.g., from 'Mark Taylor' regarding 'Pain after SRP').",
            "**Clinical Context**: Click 'View Patient File' to quickly switch to their chart and review recent procedures.",
            "**Draft Reply**: Return to the Portal, select the message, and type a professional response in the reply box.",
            "**Send Response**: Click 'Send Reply' and verify the message status changes to 'Processed' with a timestamp."
        ]
    },
    {
        title: "12. Insurance Portal & EDI Inquiries",
        steps: [
            "**Access Payer Connect**: Navigate to the 'Insurance Portal' to access the simulated X12 EDI gateway.",
            "**Eligibility Inquiry**: Use the 'Inquiry' tab to verify 'Miguel Torres' (Member ID: SUB-98765, DOB: 1991-12-22).",
            "**Review Accumulators**: Verify the remaining annual maximum and deductible status in the real-time response.",
            "**Prior-Auth Status**: Switch to the 'Prior-Auths' tab and review the details of an 'Approved' case (e.g., AUTH-7721).",
            "**Global Sync**: Navigate to 'Settings' and click 'Sync with Payer' to simulate updating practice NPI and Tax ID credentials."
        ]
    }
];
