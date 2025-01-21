function generateButtonsSa(inquiry) {
  inquiry.crmId = inquiry.enquiryId || "";
  inquiry.enquiryId = inquiry.enquiryId || "";
  let buttonHtml = "";

  // Generate All buttons
  buttonHtml += createButton(
    "View Lead Description",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=ViewLeadDetails&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-1-eye-19"
  );
  buttonHtml += createButton(
    "Pre Qualification Questions",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=pql&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "files-question"
  );
  buttonHtml += createButton(
    "Add Follow-up",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Followup&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-2-window-add",
    !inquiry.hasFollowUp
  );
  buttonHtml += createButton(
    "Add Quotation / Proposal",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Quotation&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "design-todo",
    !inquiry.hasQuotation
  );
  buttonHtml += createButton(
    "Add Upload Proposal",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=uploadProposal&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "files-user"
  );
  buttonHtml += createButton(
    "Add Viewing",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=ShLeadViewing&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "business-calculator"
  );
  buttonHtml += createButton(
    "Add Lead Requirements",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=ShLeadRequirment&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "holidays-message"
  );

  // Compliance Request for New Shareholder - Only visible for 'New' client status
  if (inquiry.clientStatus === "New") {
    buttonHtml += createButton(
      "Compliance Request for New Shareholder",
      "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Compliance-Request&CrmId=" +
        inquiry.crmId +
        "&Enquiry_id=" +
        inquiry.enquiryId,
      "arrows-4-undo-29"
    );
  }

  buttonHtml += createButton(
    "Convert Lead",
    "#Form:ShApprovalDialog?Enquiry_ID=" +
      inquiry.enquiryId +
      "&Form_Name=convertlead&zc_LoadIn=dialog",
    "tech-sync"
  );
  buttonHtml += createButton(
    "Add Order Form",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Add-Order-Form&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "education-notepad"
  );
  buttonHtml += createButton(
    "Add Client Review",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Add-Client-Review&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-3-chat-46"
  );
  buttonHtml += createButton(
    "Inquiry Assign/Reassign Log",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Inquiry-Assign-Reassign-Log&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-1-settings-tool-67"
  );
  buttonHtml += createButton(
    "Add Business Card",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Add-Business-Card&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "shopping-credit-card"
  );
  buttonHtml += createButton(
    "Add Payment Reminder",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Add-Payment-Reminder&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "shopping-receipt"
  );

  // Call Log Button (Disabled if no data available)
  buttonHtml += createButton(
    "Call Log",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Call-Log&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-1-database",
    true
  );

  // Button for "Add All"
  buttonHtml += createButton(
    "Add All",
    "#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Add-All&CrmId=" +
      inquiry.crmId +
      "&Enquiry_id=" +
      inquiry.enquiryId,
    "ui-1-add-circle",
    false
  );
  return buttonHtml;
}

// Helper function to create button HTML
function createButton(title, link, iconClass) {
  return `
      <a target="_self" href="${link}" title="${title}" class="footer-button footer-button-active" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;">
        <i class="${iconClass} zc-li-solid"></i>
      </a>
    `;
}

function generateActionButtons({
  inquiryno,
  isitAccepted,
  canShowCallButton,
  stage,
  pageno,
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

  // Predefined icon variables
  const PencilIcon_Edit = '<i class="fas fa-pencil-alt"></i>';
  const EyeIcon_View = '<i class="fas fa-eye"></i>';
  const QuestionIcon_Preq = '<i class="fas fa-question"></i>';
  const AddIcon_Followup = '<i class="fas fa-plus-square"></i>';
  const AddIcon_Qoutation = '<i class="fas fa-file-alt"></i>';
  const AddUserIcon_Qoutation = '<i class="fas fa-user"></i>';
  const AddUploadIcon_Qoutation = '<i class="fas fa-upload"></i>';
  const AddcalcIcon_Viewing = '<i class="fas fa-calculator"></i>';
  const AddmessageIcon_Requi = '<i class="fas fa-comment-dots"></i>';
  const AddtickIcon_Compliance = '<i class="fas fa-check-circle"></i>';
  const AddsynceIcon_Convert = '<i class="fas fa-sync-alt"></i>';
  const AddNoteIcon_Nof = '<i class="fa-solid fa-note"></i>';
  const AddchatIcon_review = '<i class="fas fa-comment-alt"></i>';
  const AddsettingsIcon_assignlog = '<i class="fas fa-cogs"></i>';
  const AddCardIcon_biscard = '<i class="fas fa-credit-card"></i>';
  const AdddIconb_Payreminder = '<i class="fas fa-receipt"></i>';

  // Mapping icons to their respective button names
  const icons_map = new Map([
    ["View Lead Description", EyeIcon_View],
    ["Pre Qualification Questions", QuestionIcon_Preq],
    ["Add Follow-up", AddIcon_Followup],
    ["Add Quotation / Proposal", AddIcon_Qoutation],
    ["Add Upload Proposal", AddUserIcon_Qoutation],
    ["Add Viewing", AddcalcIcon_Viewing],
    ["Add Lead Requirements", AddmessageIcon_Requi],
    ["Compliance Request for New Shareholder", AddtickIcon_Compliance],
    ["Convert Lead", AddsynceIcon_Convert],
    ["Add Order Form", AddsynceIcon_Convert],
    ["Add Client Review", AddchatIcon_review],
    ["Inquiry Assign/Reassign Log", AddsettingsIcon_assignlog],
    ["Add Business Card", AddCardIcon_biscard],
    ["Add Payment Reminder", AdddIconb_Payreminder],
  ]);

  // Action buttons string
  let action_btn = "";
  const lead_map = new Map([
    ["1", "View Lead Description"],
    ["2", "Pre Qualification Questions"],
    ["3", "Add Follow-up"],
  ]);

  let row_limit = 2; // Number of buttons per row
  let counter = 0;
  let total_buttons = icons_map.size;
  let half_index = Math.ceil(total_buttons / 2);

  action_btn +=
    '<div style="display: flex; flex-direction: column; margin:10px">';

  // First Row
  action_btn += '<div class="button-container action_btn_container">';
  let index = 0;
  const pToptab = new Map([
    ["View Lead Description", "ViewLeadDetails"],
    ["Add Follow-up", "Followup"],
    ["Add Viewing", "ShLeadViewing"],
    ["Add Lead Requirements", "ShLeadRequirment"],
    ["Add Quotation / Proposal", "Quotation"],
    ["Pre Qualification Questions", "pql"],
    ["Add Upload Proposal", "uploadProposal"],
    ["Add Order Form", "Add-Order-Form"],
    ["Add Client Review", "Add-Client-Review"],
    ["Inquiry Assign/Reassign Log", "Inquiry-Assign-Reassign-Log"],
    ["Add Business Card", "Add-Business-Card"],
    ["Add Payment Reminder", "Add-Payment-Reminder"],
    ["Compliance Request for New Shareholder", "Compliance-Request"],
    ["Convert Lead", "Convert-Lead"],
  ]);

  for (const [key, value] of icons_map.entries()) {
    if (index < half_index) {
      let toptab = pToptab.get(key) || "Followup";
      let active = "footer-button-active";
      // Add onClick event to each button
      action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleButtonClick('${toptab}', '${inquiryno}', '${key}')">${value}</a>`;
    }
    index++;
  }
  action_btn += "</div>"; // Close first row

  // Second Row
  action_btn += '<div class="button-container action_btn_container">';
  index = 0;
  let customdebug = inquiryno !== "138";
  if (isitAccepted) {
    for (const [key, value] of icons_map.entries()) {
      if (index >= half_index) {
        let toptab = pToptab.get(key) || "Followup";
        let active = "footer-button-active";
        if (key === "Convert Lead") {
          if (!isitnotConvertedanddecline) {
            action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleButtonClick('${toptab}', '${inquiryno}', '${key}')">${value}</a>`;
          } else {
            action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; opacity:.7; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="#" target="_self" disabled>${value}</a>`;
          }
        } else {
          action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button ${active}" title="${key}" href="javascript:void(0);" onClick="handleButtonClick('${toptab}', '${inquiryno}', '${key}')">${value}</a>`;
        }
      }
      index++;
    }
  } else {
    action_btn += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button footer-button-active footerbuttonaccept" title="Accept" href="javascript:void(0);" onClick="handleButtonClick('inquiryaccept', '${inquiryno}', 'Accept')"> Accept </a>`;
  }
  action_btn += "</div>"; // Close second row

  action_btn += "</div>"; // Close main container

  if (isitAccepted && canShowCallButton) {
    let hasFollowUp = false;
    let Call_Not_Connected_No = 1;
    action_btn += generatecallLogbtn(
      inquiryno,
      stage,
      hasFollowUp,
      Call_Not_Connected_No
    );
  }

  return action_btn;
}

// Example of handleButtonClick function
function handleButtonClick(tab, inquiryno, action) {
  console.log(
    `Button clicked! Tab: ${tab}, Enquiry ID: ${inquiryno}, Action: ${action}`
  );

  const pagename = "Salesperson_SH2";
  const maintab = "MY-INQUIRY";
  const secondnavbar = "LISTING-DETAILS";
  const subtab = tab;
  const Enquiry_ID = inquiryno;
  let tabparams = { pagename, maintab, secondnavbar, subtab, Enquiry_ID };

  NavigateMypage({ ...tabparams });

  // You can add additional logic here to perform actions when the button is clicked
}

function generatecallLogbtn(
  inquiryno,
  stage,
  hasFollowUp = false,
  Call_Not_Connected_No = 0
) {
  try {
    // Initialize the HTML container for the buttons
    let btn_div =
      "<div class='button-container action_btn_container calllog_div'>";
    let btn_list = "";

    const buttons = [1, 2, 3, 4, 5];

    // Loop over the button numbers (1 to 5)
    buttons.forEach((btn) => {
      let active;

      // Set the active class for the button based on the conditions
      if (hasFollowUp === true) {
        active = "btn_disable_calllog";
      } else {
        active = "footer-button-active";
      }

      // If there are no call logs and it's button 1, and the inquiry is not "Converted" or "Decline" stage
      if (
        Call_Not_Connected_No > 0 &&
        hasFollowUp === false &&
        stage !== "Converted" &&
        stage !== "Decline"
      ) {
        btn_list += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button btn_calllog_active footer-button-active" title="${btn}" href="#Form:ShApprovalDialog?Enquiry_ID=${inquiryno}&Form_Name=call_log_add&Call_No=1&zc_LoadIn=dialog" target="_self">${btn}</a>`;
      }
      // Disable the button if conditions are not met
      else {
        btn_list += `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px; pointer-events: none; color: #aaa; background-color: #f0f0f0;" class="footer-button btn_calllog btn_disable_calllog" title="${btn}" href="javascript:void(0);" target="_self">${btn}</a>`;
      }
    });

    // Add a "Call Log" button linking to a call log page
    const calllog_html = `<a class="btn btn-primary" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" class="footer-button footer-button-active" title="Call Log" href="#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Call-Log&CrmId=${inquiryno}" target="_self">
              <i value="ui-1-database" html="ui-1-database" class="ui-1-database zc-li-solid"></i>
          </a>`;

    // Combine all buttons and the call log button into the final HTML container
    btn_div += btn_list + calllog_html + "</div>";

    // Return the generated HTML
    return btn_div;
  } catch (e) {
    // Catch any errors and log them
    console.error(e);
    return "";
  }
}
