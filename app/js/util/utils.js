//testthe new share holder
// Export all utility functions
 function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function showToast(
  message,
  divContainerwhereshow,
  isDeveloperMode = true,
  canShowbelow = false
) {
  // Create toast message
  const toast = document.createElement("div");
  toast.className = "toasts";
  toast.style.minWidth = "200px";
  toast.style.marginBottom = "10px";
  toast.style.padding = "10px";
  toast.style.backgroundColor = "#333";
  toast.style.color = "#fff";
  toast.style.borderRadius = "5px";
  toast.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.1)";
  toast.textContent = message + (isDeveloperMode ? " Developer Mode" : "");

  // Append toast message to container
  divContainerwhereshow.appendChild(toast);
  // Ensure the toast message is shown at the top of the container
  divContainerwhereshow.insertBefore(toast, divContainerwhereshow.firstChild);
  if (canShowbelow) {
    divContainerwhereshow.insertBefore(
      toast,
      divContainerwhereshow.children[divContainerwhereshow.children.length - 1]
    );
  }

  // Automatically remove toast message after 3 seconds
  setTimeout(() => {
    divContainerwhereshow.removeChild(toast);
  }, 3000);
}
 function RefreshMypageGotoParent() {
  // openUrl("#Script:page.parent.refresh ", "parent window");
  // this only iframe reload or refresh not parent so this not useful
  window.location.reload();
  // window.parent.location.reload();
}
 function RefreshMypageGotoParentCreator() {
  console.log(window.location);

  // action:"close"  for close but not refresh or reload the page
  const custom_url = `#Page:Salesperson_SH2?tab=MY-INQUIRY&SecondNavbar=LISTING-DETAILS&PType=Compliance-Request&CrmId=${window.Enquiry_ID}&Enquiry_id=${window.Enquiry_ID}`;
  var config = {
    action: "open",
    url: custom_url,
    window: "same",
  };
  ZOHO.CREATOR.UTIL.navigateParentURL(config);
}

function NavigateMypage({
  pagename,
  maintab,
  secondnavbar,
  subtab,
  Enquiry_ID,
  url = "",
}) {
  console.log(window.location);

  // action:"close"  for close but not refresh or reload the page
  const custom_url =
    url != null && url != ""
      ? url
      : `https://creatorapp.zoho.com/flyingcolourbusinesssetups/fc-order-management/#Page:${pagename}?tab=${maintab}&SecondNavbar=${secondnavbar}&PType=${subtab}&CrmId=${Enquiry_ID}&Enquiry_id=${Enquiry_ID}`;
  var config = {
    action: "open",
    url: custom_url,
    window: "same",
  };
  ZOHO.CREATOR.UTIL.navigateParentURL(config);
}

function createAndNavigateLinkFromIframe({
  pagename,
  maintab,
  secondnavbar,
  subtab,
  Enquiry_ID,
  url = "",
}) {
  let usertype = window.usertype && `Usertype=${window.usertype}`;
  const custom_url =
    url != null && url != ""
      ? url
      : `${window.mainurl}#Page:${pagename}?tab=${maintab}&SecondNavbar=${secondnavbar}&PType=${subtab}&CrmId=${Enquiry_ID}&Enquiry_id=${Enquiry_ID}&${usertype}`;

  const a = document.createElement("a");
  a.href = custom_url;
  a.target = "_top";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
function createAndNavigateLinkFromIframecm({
  pagename,
  maintab,
  secondnavbar,
  subtab,
  Enquiry_ID,
  url = "",
  id,
  cmpname,
}) {
  const custom_url =
    url != null && url != ""
      ? url
      : `${window.mainurl}#Page:${pagename}?tab=${maintab}&SecondNavbar=${secondnavbar}&PType=${subtab}&CrmId=${id}&cmpid=${Enquiry_ID}&cmpname=${cmpname}`;

  const a = document.createElement("a");
  a.href = custom_url;
  a.target = "_top";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
function createAndNavigateLinkFromIframerm({
  pagename,
  maintab,
  secondnavbar,
  subtab,
  Enquiry_ID,
  url = "",
  id,
  companyId,
  companyName,
  parentCompany,
  TopView,
  key

}) {

  const custom_url =
    url != null && url != ""
      ? url
      : `${window.mainurl}#Page:${pagename}?tab=${maintab}&SecondNavbar=${secondnavbar}&TopView=${subtab}&CrmId=${id}&cmpid=${companyId}&cmpname=${companyName}&parentCompany=${parentCompany}`;

//  custom_url ="https://creatorapp.zoho.com/flyingcolourbusinesssetups/fc-order-management/#Form:rm_followup?zc_LoadIn=dialog";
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


function validFilesizeislessthan5mb(file) {
  if (file && file.size > 5 * 1024 * 1024) {
    // 5MB in bytes
    showToast(
      "File size exceeds 5MB. Please select a smaller file.",
      window.dom_complianceForm,
      false,
      true
    );
    clearFileUploadifError(null);
    return false;
  }

  return true;
}

function clearFileUploadifError(field) {
  if (field) {
    input.value = "";
  } else {
    // Find all file input fields
    const fileInputs = document.querySelectorAll('input[type="file"]');

    fileInputs.forEach((input) => {
      input.value = "";
      console.log("Cleared:", input);
    });
  }
}

async function convertFileToBase64(file) {
  // Return null if no file is provided
  if (!file) {
    return null;
  }

  // Create a promise that resolves with the base64 string
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const base64String = reader.result.split(",")[1];
        resolve(base64String);
      } catch (error) {
        reject(new Error("Failed to extract base64 string: " + error.message));
      }
    };

    reader.onerror = () => {
      reject(new Error("Error reading file"));
    };

    reader.readAsDataURL(file);
  });
}

function formatDateString(dateString) {
  const date = new Date(dateString);
  
  // Array of month names
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  // Get date components
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  
  // Return formatted string
  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
}


function previewmyFile(Elemenetid, base64Image) {
  const img = document.createElement("img");
  img.src = `data:image/png;base64,${base64Image}`;
  img.style.width = "250px";
  img.style.height = "200px";
  const element = document.getElementById(Elemenetid);
  element.appendChild(img);
  element.insertBefore(img, element.children[element.children.length - 1]);
}

function showAsterikrequiredSymbolField(form) {
  const requiredInputs = form.querySelectorAll("input, select, textarea");
  requiredInputs.forEach((input) => {
    const label = input.closest(".row").querySelector("label");
    if (label) {
      label.innerHTML = `<span style="color: red;">*</span> ${label.innerHTML}`;
    }
  });
}

function showvalidationMessage(fieldmessageobject) {
  const requiredInputs = document.querySelectorAll(
    "input[required], select[required], textarea[required]"
  );
  requiredInputs.forEach((input) => {
    const errorDiv = input.closest(".mb-3").querySelector(".error-message");
    // Remove existing error messages
    if (errorDiv) {
      errorDiv.remove();
    }

    if (!input.value.trim()) {
      isValid = false;
      const errorMsg = document.createElement("div");
      errorMsg.className = "error-message";
      errorMsg.style.color = "red";
      errorMsg.style.fontSize = "0.875em";
      errorMsg.textContent = `${input.name} is required.`;
      input.closest(".mb-3").appendChild(errorMsg);
    }
  });
}

function downloadBase64File(base64, filename) {
  const link = document.createElement("a");
  link.href = `data:application/octet-stream;base64,${base64}`;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
function showHiddenreadonlyfield(form) {
  const formData = new FormData();
  // Collect all input elements in the form
  const inputs = form.querySelectorAll("input, select, textarea");

  const originalStates = []; // Store original state (readonly and disabled)

  inputs.forEach((input, index) => {
    // Save original state
    originalStates[index] = {
      readonly: input.readOnly,
      disabled: input.disabled,
    };

    // Temporarily remove readonly and disabled
    input.readOnly = false;
    input.disabled = false;
  });

  // Create FormData after enabling fields
  inputs.forEach((input) => {
    if (input.name == "blacklist") {
      formData.append(input.name, input.checked);
    } else {
      formData.append(input.name, input.value);
    }
  });

  inputs.forEach((input, index) => {
    input.readOnly = originalStates[index].readonly;
    input.disabled = originalStates[index].disabled;
  });

  return formData;
}
