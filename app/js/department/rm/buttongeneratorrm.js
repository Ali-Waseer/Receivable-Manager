function generateActionButtonsrm({
  inquiryno,
  isitAccepted,
  stage,
  id,
  maintab = "BIZ-SETUP-COMPANIES",
  companyId,
  companyName,
  parentCompany,
  Followup_Status,
  TopView

}) {
  // Check if the stage includes "converted" or "decline"
  //const isitnotConvertedanddecline = stage.toLowerCase().includes("converted") || stage.toLowerCase().includes("decline");
  
  


  // Predefined icon variables
  const ViewPaymentHistoryIcon = '<i class="fas fa-eye"></i>';
  const ReceivableProjectionIcon = '<i class="fas fa-chart-bar"></i>';
  const AddFollowUpIcon = '<i class="fas fa-plus"></i>';

  // Mapping icons to their respective button names
  const icons_map = new Map([
    ["View Payment History", ViewPaymentHistoryIcon],
    ["Receivable Projection", ReceivableProjectionIcon],
    ["Add New Followup", AddFollowUpIcon],
  ]);

  // Initialize action buttons string
  let action_btn = '<div style="display: flex; flex-direction: column; margin: 10px 10px 0 10px;">';

  // Button container
  action_btn += '<div class="button-container action_btn_container">';
  const pToptab = new Map([
    ["View Payment History", "ViewPaymentHistory"],
    ["Receivable Projection", "ReceivableProjection"],
    ["Add New Followup", "Follow-Up"],
  ]);

  // Generate buttons based on icons_map
  for (const [key, value] of icons_map.entries()) {
    let active = "footer-button-active";
        let toptab = pToptab.get(key) || "ViewPaymentHistory";
  
    action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleRmButtonClick('${toptab}', '${inquiryno}', '${key}', '${id}', '${maintab}', '${companyId}', '${companyName}', '${parentCompany}')">${value}</a>`;
  }
  action_btn += "</div>"; // Close button container
  action_btn += "</div>"; // Close main container

  return action_btn;
  
}

function generateActionButtonsFollowUp({
  id,
  Followup_Status,
  Company_Id,
  Company_Name,
  Followup_Type,
  Followup,
  Due_date,
  Comment,
}) {
  if (Followup_Status !== "Created" && !Followup_Status.toLowerCase().includes("from")) {
    return "";
  }

  const EditText = '<span>Edit</span>';
  const RescheduleText = '<span>Reschedule</span>';

  const text_map = new Map([
    ["Edit", EditText],
    ["Reschedule", RescheduleText],
  ]);

  // Helper to safely escape strings for inline JS
  const escapeJS = (str) => {
    if (str === null || str === undefined) return '';
    return str.toString()
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, "\\&quot;")
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  };

  // Escape all parameters
  const escaped = {
    id: escapeJS(id),
    Followup_Status: escapeJS(Followup_Status),
    Company_Id: escapeJS(Company_Id),
    Company_Name: escapeJS(Company_Name),
    Followup_Type: escapeJS(Followup_Type),
    Followup: escapeJS(Followup),
    Due_date: escapeJS(Due_date),
    Comment: escapeJS(Comment),
  };

  let action_btn = '<div style="display: flex; flex-direction: column; margin: 10px 10px 0 10px;">';
  action_btn += '<div class="button-container action_btn_container" style="min-width:fit-content; width:100%;">';

  for (const [key, value] of text_map.entries()) {
    const title = key === "Edit" ? "Edit" : "Reschedule";

    action_btn += `<a class="btn btn-primary footer-button"
      style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px; min-width:fit-content;"
      title="${title}"
      href="javascript:void(0);"
      onclick="handleRmFollowupButtonClick('${key}',
        '${escaped.id}',
        '${escaped.Followup_Status}',
        '${escaped.Company_Id}',
        '${escaped.Company_Name}',
        '${escaped.Followup_Type}',
        '${escaped.Followup}',
        '${escaped.Due_date}',
        '${escaped.Comment}')">${value}</a>`;
  }

  action_btn += "</div></div>";
  return action_btn;
}

  function handleRmFollowupButtonClick(action, id, Followup_Status, Company_Id, Company_Name, Followup_Type, Followup, Due_date, Comment) {
    console.log(action, id, Followup_Status, Company_Id, Company_Name, Followup_Type, Followup, Due_date, Comment)
const All_Followup_Types =[{"ID":"4267538000029659135","Name":"Upselling Call"},{"ID":"4267538000029659131","Name":"Upselling"},{"ID":"4267538000029659127","Name":"TL Call Not Connected"},{"ID":"4267538000029659123","Name":"TL Call Connected"},{"ID":"4267538000029659119","Name":"Text/whatsapp"},{"ID":"4267538000029659115","Name":"Referral Self Connected Call"},{"ID":"4267538000029659111","Name":"Referral Manager Connected Call"},{"ID":"4267538000029659107","Name":"Referral Joint Call with reporting manager"},{"ID":"4267538000029659103","Name":"Referral Joint Call with Director"},{"ID":"4267538000029659099","Name":"Referral Follow-up Email/SMS/Whatsapp"},{"ID":"4267538000029659095","Name":"Payment Details"},{"ID":"4267538000029659091","Name":"Payment Call"},{"ID":"4267538000029659087","Name":"New Meeting Attended"},{"ID":"4267538000029659083","Name":"Meeting Referral Appointment"},{"ID":"4267538000029659079","Name":"Meeting New Business Appointment"},{"ID":"4267538000029659075","Name":"Meeting Manager"},{"ID":"4267538000029659071","Name":"Meeting General Appointment"},{"ID":"4267538000029659067","Name":"Joint Meeting - With Reporting Manager"},{"ID":"4267538000029659063","Name":"Joint Meeting - With Management not connected"},{"ID":"4267538000029659059","Name":"Joint Meeting - With Management"},{"ID":"4267538000029659055","Name":"Joint Meeting - With HOD"},{"ID":"4267538000029659051","Name":"Joint Call not connected"},{"ID":"4267538000029659047","Name":"Joint Call - With Reporting Manager"},{"ID":"4267538000029659043","Name":"Joint Call - With HOD"},{"ID":"4267538000029659039","Name":"Followup Meeting Attended"},{"ID":"4267538000029659035","Name":"Email"},{"ID":"4267538000029659031","Name":"Company Updates"},{"ID":"4267538000029659027","Name":"Call Self Not Connected"},{"ID":"4267538000029659023","Name":"Call Self"},{"ID":"4267538000029659019","Name":"Call Manager Not Connected"},{"ID":"4267538000029659015","Name":"Call Manager"},{"ID":"4267538000029659011","Name":"Call Director"}]
//replace Followup_Type with id: name1, name2 => [id1, id2]
    Followup_Type_IDs =  Followup_Type.split(', ').map((item) => {
      let id = All_Followup_Types.find((i) => i.Name == item).ID;
      return id;
    }).join(',')
    console.log(Followup_Type_IDs)


// construct url 
   custom_url =`https://creatorapp.zoho.com/flyingcolourbusinesssetups/fc-order-management/#Form:rm_followup?zc_LoadIn=dialog&zc_Header=false&For_field=${action}&Followup_Status=${Followup_Status}&CRM_Record_ID=${id}&Company_Id=${Company_Id}&Company_Name=${Company_Name}&Followup_Type=${Followup_Type_IDs}&Follow_up=${Followup}&Due_Date=${Due_date}&Comments=${Comment}`;
   console.log(custom_url)


  //   console.log( id,
  // companyId,
  // companyName,
  // parentCompany,)
  const a = document.createElement("a");
  a.href = custom_url;
  a.target = "_top";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  }

  

// Handle button click events
function handleRmButtonClick(tab, inquiryno, action, id, maintab, companyId, companyName, parentCompany, TopView) {

  console.log(`Button clicked! Tab: ${tab}, ID: ${id}, Action: ${action}, Parent Company: ${parentCompany}`);


  const pagename = "Receivable_Manger_Partial_View";
  const secondnavbar_toptab = "LISTING-DETAILS";
  const subtab = tab;
  const Enquiry_ID = inquiryno;

  let tabparams = {
    pagename,
    maintab,
    secondnavbar: secondnavbar_toptab,
    subtab,
    Enquiry_ID,
    id,
    companyId,
    companyName,
    parentCompany,
    TopView,
    action,

  };

    if(TopView=="Follow-Up"){

    }else {
  createAndNavigateLinkFromIframerm({ ...tabparams });
}
}
