function generateActionButtonsrm({
  inquiryno,
  isitAccepted,
  stage,
  id,
  maintab = "BIZ-SETUP-COMPANIES",
  companyId,
  companyName,
  parentCompany,
}) {
  // Check if the stage includes "converted" or "decline"
  //const isitnotConvertedanddecline = stage.toLowerCase().includes("converted") || stage.toLowerCase().includes("decline");

  // Predefined icon variables
  const ViewPaymentHistoryIcon = '<i class="fas fa-eye"></i>';
  const ReceivableProjectionIcon = '<i class="fas fa-chart-bar"></i>';
  const AddNewProjection = '<i class="fas fa-plus"></i>';

  // Mapping icons to their respective button names
  const icons_map = new Map([
    ["View Payment History", ViewPaymentHistoryIcon],
    ["Receivable Projection", ReceivableProjectionIcon],
    ["Add New Projection", AddNewProjection],
  ]);

  // Initialize action buttons string
  let action_btn = '<div style="display: flex; flex-direction: column; margin: 10px 10px 0 10px;">';

  // Button container
  action_btn += '<div class="button-container action_btn_container">';
  const pToptab = new Map([
    ["View Payment History", "ViewPaymentHistory"],
    ["Receivable Projection", "ReceivableProjection"],
    ["Add New Projection", "AddNewProjection"],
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

// Handle button click events
function handleRmButtonClick(tab, inquiryno, action, id, maintab, companyId, companyName, parentCompany) {
  console.log(`Button clicked! Tab: ${tab}, Enquiry ID: ${inquiryno}, Action: ${action}, Parent Company: ${parentCompany}`);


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
  };
  

  createAndNavigateLinkFromIframerm({ ...tabparams });
}
