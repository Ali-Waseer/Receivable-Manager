function generateActionButtonscm({
  inquiryno,
  isitAccepted,
  canShowCallButton,
  stage,
  pageno,
  id,
  cmpname,
  maintab = "MY-COMPANIES",
}) {
  const isitnotConvertedanddecline_con = stage
    .toLowerCase()
    .includes("converted");
  const isitnotConvertedanddecline_dec = stage
    .toLowerCase()
    .includes("decline");
  let isitnotConvertedanddecline = false;
  if (isitnotConvertedanddecline_dec || isitnotConvertedanddecline_con) {
    isitnotConvertedanddecline = true;
  }
  // console.log(id);
  // Predefined icon variables
  const ViewCompanyDetailsIcon = '<i class="fas fa-eye"></i>'; // View Company Details
  const AddCompanyProspectIcon = '<i class="fas fa-user-plus"></i>'; // Add Company Prospect
  const AddQuotationIcon = '<i class="fas fa-file-invoice"></i>'; // Add Quotation
  const AddMyFollowUpIcon = '<i class="fas fa-calendar-check"></i>'; // Add My Follow Up
  const OtherFollowUpIcon = '<i class="fas fa-calendar-day"></i>'; // Other Follow Up
  const AddCompanyHistoryIcon = '<i class="fas fa-history"></i>'; // Add Company History
  const AddCompanyPortfolioIcon = '<i class="fas fa-briefcase"></i>'; // Add Company Portfolio
  const CompanyShareholderListingIcon = '<i class="fas fa-users"></i>'; // Company Shareholder Listing
  const ViewDocumentDetailsIcon = '<i class="fas fa-file-alt"></i>'; // View Document Details
  const RequestDeclineIcon = '<i class="fas fa-times-circle"></i>'; // Request Decline
  const AddNoteIcon_Nof = '<i class="fa fa-file-signature"></i>';

  // Mapping icons to their respective button names
  const icons_map = new Map([
    ["View Company Details", ViewCompanyDetailsIcon],
    ["Add Company Prospect", AddCompanyProspectIcon],
    ["Add Quotation", AddQuotationIcon],
    ["Add My Follow Up", AddMyFollowUpIcon],
    ["Other Follow Up", OtherFollowUpIcon],
    ["Add Company History", AddCompanyHistoryIcon],
    ["Add Company Portfolio", AddCompanyPortfolioIcon],
    ["Company Shareholder Listing", CompanyShareholderListingIcon],

    ["View Document Details", ViewDocumentDetailsIcon],
    ["Request Decline", RequestDeclineIcon],
  ]);

  if (window.maintab == "MY-COMPANIES") {
    const entries = Array.from(icons_map.entries());
    icons_map.clear();

    entries.splice(entries.length - 2, 0, ["Add Order Form", AddNoteIcon_Nof]);
    entries.splice(entries.length - 1, 0, [
      "Add Client Review",
      AddchatIcon_review,
    ]);
    for (const [key, value] of entries) {
      icons_map.set(key, value);
    }
  }
  // Action buttons string
  let action_btn = "";

  let row_limit = 2; // Number of buttons per row
  let counter = 0;
  let total_buttons = icons_map.size;
  let half_index = Math.ceil(total_buttons / 2);

  action_btn +=
    '<div style="display: flex; flex-direction: column; margin: 10px 10px 0 10px;">';

  // First Row
  action_btn += '<div class="button-container action_btn_container">';
  let index = 0;
  const pToptab = new Map([
    ["View Company Details", "ViewCompanyDetails"],
    ["Add Company Prospect", "AddCompanyProspect"],
    ["Add Quotation", "AddQuotation"],
    ["Add My Follow Up", "AddMyFollowUp"],
    ["Other Follow Up", "OtherFollowUp"],
    ["Add Company History", "AddCompanyHistory"],
    ["Add Company Portfolio", "AddCompanyPortfolio"],
    ["Company Shareholder Listing", "CompanyShareholderListing"],
    ["View Document Details", "ViewDocumentDetails"],
    ["Request Decline", "RequestDecline"],
  ]);

  if (window.maintab == "MY-COMPANIES") {
    pToptab.set("Add Order Form", "AddOrderForm");
    pToptab.set("Add Client Review", "Add-Client-Review");
  }

  for (const [key, value] of icons_map.entries()) {
    if (index < half_index) {
      let toptab = pToptab.get(key) || "Followup";
      let active = "footer-button-active";
      // Add onClick event to each button
      action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleCmButtonClick('${toptab}', '${inquiryno}', '${key}', '${id}', '${cmpname}','${maintab}')">${value}</a>`;
    }
    index++;
  }
  action_btn += "</div>"; // Close first row

  // Second Row
  action_btn += '<div class="button-container action_btn_container">';
  index = 0;

  if (isitAccepted) {
    for (const [key, value] of icons_map.entries()) {
      if (index >= half_index) {
        let toptab = pToptab.get(key) || "Followup";
        let active = "footer-button-active";
        if (key === "Convert Lead") {
          if (!isitnotConvertedanddecline) {
            action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleCmButtonClick('${toptab}', '${inquiryno}', '${key}', '${id}', '${cmpname}','${maintab}')">${value}</a>`;
          } else {
            action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; opacity:.7; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="#"  target="_parent" disabled>${value}</a>`;
          }
        } else {
          action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleCmButtonClick('${toptab}', '${inquiryno}', '${key}', '${id}', '${cmpname}','${maintab}')">${value}</a>`;
        }
      }
      index++;
    }
  } else {
    // action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button footer-button-active footerbuttonaccept" title="Accept" href="javascript:void(0);" onClick="handleCmButtonClick('inquiryaccept', '${inquiryno}', 'Accept', '${id}', '${cmpname}','${maintab}')"> Accept </a>`;
  }
  action_btn += "</div>"; // Close second row

  action_btn += "</div>"; // Close main container

  return action_btn;
}

// Example of handleCmButtonClick function
function handleCmButtonClick(tab, inquiryno, action, id, cmpname, maintab) {
  console.log(
    `Button clicked! Tab: ${tab}, Enquiry ID: ${inquiryno}, Action: ${action}`
  );

  const pagename = "Client_Manager_SH";
  // const maintab = maintab;//"MY-COMPANIES";
  const secondnavbar_toptab = "LISTING-DETAILS";
  const subtab = tab;
  const Enquiry_ID = inquiryno;

  cmpname = btoa(cmpname);
  let tabparams = {
    pagename,
    maintab,
    secondnavbar: secondnavbar_toptab,
    subtab,
    Enquiry_ID,
    id,
    cmpname,
  };

  // NavigateMypage({ ...tabparams }); //this not compatible with iframe
  createAndNavigateLinkFromIframecm({ ...tabparams });
}
