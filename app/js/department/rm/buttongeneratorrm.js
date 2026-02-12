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

/**
 * Generates followup action buttons as a DOM element with click listeners attached directly.
 * Returns a DOM element (not a string) so AG Grid preserves event listeners.
 */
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
    return null;
  }

  if (!id) {
    console.warn('Cannot generate action buttons: missing id');
    return null;
  }

  // Store the data in a closure - no global map or string escaping needed
  const buttonData = {
    id: id,
    status: Followup_Status || '',
    companyId: Company_Id || '',
    companyName: Company_Name || '',
    type: Followup_Type || '',
    followup: Followup || '',
    dueDate: Due_date || '',
    comment: Comment || ''
  };

  // Create container as a real DOM element
  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'display: flex; flex-direction: column; margin: 10px 10px 0 10px;';

  const container = document.createElement('div');
  container.className = 'button-container action_btn_container';
  container.style.cssText = 'min-width:fit-content; width:100%;';

  const actions = ['Edit', 'Reschedule'];

  actions.forEach(action => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-primary footer-button';
    btn.type = 'button';
    btn.title = action;
    btn.textContent = action;
    btn.style.cssText = 'text-align:center; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px; min-width:fit-content;';

    // Direct event listener - works reliably with AG Grid
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      handleRmFollowupButtonClick(action, buttonData);
    });

    container.appendChild(btn);
  });

  wrapper.appendChild(container);
  return wrapper;
}

// Helper function to map followup type names to IDs
function mapFollowupTypesToIds(typeString) {
  if (!typeString) return '';

  const ALL_FOLLOWUP_TYPES = [
    {"ID":"4267538000029659135","Name":"Upselling Call"},
    {"ID":"4267538000029659131","Name":"Upselling"},
    {"ID":"4267538000029659127","Name":"TL Call Not Connected"},
    {"ID":"4267538000029659123","Name":"TL Call Connected"},
    {"ID":"4267538000029659119","Name":"Text/whatsapp"},
    {"ID":"4267538000029659115","Name":"Referral Self Connected Call"},
    {"ID":"4267538000029659111","Name":"Referral Manager Connected Call"},
    {"ID":"4267538000029659107","Name":"Referral Joint Call with reporting manager"},
    {"ID":"4267538000029659103","Name":"Referral Joint Call with Director"},
    {"ID":"4267538000029659099","Name":"Referral Follow-up Email/SMS/Whatsapp"},
    {"ID":"4267538000029659095","Name":"Payment Details"},
    {"ID":"4267538000029659091","Name":"Payment Call"},
    {"ID":"4267538000029659087","Name":"New Meeting Attended"},
    {"ID":"4267538000029659083","Name":"Meeting Referral Appointment"},
    {"ID":"4267538000029659079","Name":"Meeting New Business Appointment"},
    {"ID":"4267538000029659075","Name":"Meeting Manager"},
    {"ID":"4267538000029659071","Name":"Meeting General Appointment"},
    {"ID":"4267538000029659067","Name":"Joint Meeting - With Reporting Manager"},
    {"ID":"4267538000029659063","Name":"Joint Meeting - With Management not connected"},
    {"ID":"4267538000029659059","Name":"Joint Meeting - With Management"},
    {"ID":"4267538000029659055","Name":"Joint Meeting - With HOD"},
    {"ID":"4267538000029659051","Name":"Joint Call not connected"},
    {"ID":"4267538000029659047","Name":"Joint Call - With Reporting Manager"},
    {"ID":"4267538000029659043","Name":"Joint Call - With HOD"},
    {"ID":"4267538000029659039","Name":"Followup Meeting Attended"},
    {"ID":"4267538000029659035","Name":"Email"},
    {"ID":"4267538000029659031","Name":"Company Updates"},
    {"ID":"4267538000029659027","Name":"Call Self Not Connected"},
    {"ID":"4267538000029659023","Name":"Call Self"},
    {"ID":"4267538000029659019","Name":"Call Manager Not Connected"},
    {"ID":"4267538000029659015","Name":"Call Manager"},
    {"ID":"4267538000029659011","Name":"Call Director"}
  ];

  try {
    const types = typeString.split(', ');
    const ids = types
      .map(typeName => {
        const found = ALL_FOLLOWUP_TYPES.find(t => t.Name === typeName);
        if (!found) {
          console.warn('Followup type not found:', typeName);
          return null;
        }
        return found.ID;
      })
      .filter(id => id !== null);

    if (ids.length === 0) {
      console.warn('No valid followup type IDs found for:', typeString);
      return '';
    }

    return ids.join(',');
  } catch (error) {
    console.error('Error mapping followup types:', error);
    return '';
  }
}

// Improved handler function with proper error handling
function handleRmFollowupButtonClick(action, data) {
  try {
    console.log('Followup Action:', action, 'Data:', data);

    // Validate required data
    const required = ['id', 'companyId', 'companyName'];
    const missing = required.filter(field => !data[field]);

    if (missing.length > 0) {
      console.error('Missing required fields:', missing);
      alert('Cannot process action: Missing required data');
      return;
    }

    // Map followup types with error handling
    const followupTypeIds = mapFollowupTypesToIds(data.type);
    if (!followupTypeIds && data.type) {
      console.warn('Could not map followup types, proceeding with empty types');
    }

    // Build URL with proper encoding using URLSearchParams
    const params = new URLSearchParams({
      zc_LoadIn: 'dialog',
      zc_Header: 'false',
      For_field: action,
      Followup_Status: data.status || '',
      CRM_Record_ID: data.id,
      Company_Id: data.companyId,
      Company_Name: data.companyName,
      Followup_Type: followupTypeIds,
      Follow_up: data.followup || '',
      Due_Date: data.dueDate || '',
      Comments: data.comment || ''
    });

    const url = `https://creatorapp.zoho.com/flyingcolourbusinesssetups/fc-order-management/#Form:rm_followup?${params.toString()}`;

    console.log('Opening followup form URL:', url);

    // Navigate to the URL
    const link = document.createElement('a');
    link.href = url;
    link.target = '_top';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  } catch (error) {
    console.error('Error handling followup button click:', error);
    alert('Failed to open followup form. Please try again or contact support.');
  }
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
