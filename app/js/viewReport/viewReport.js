class ViewReport {
  constructor() {
    // this.loadMypage();
  }

  async loadMypage() {
    // not using this functon to load the dom  becaus i from blocking to manipulate the element on load parameter
    window.dom_compliancereport_container.insertAdjacentHTML(
      "beforeend",
      viewReportHtml()
    );
    // window.location.reload();
  }

  hideCompliancedivform() {
    document.querySelector("#compliancedivform").style.display = "none";
  }

  showCompliancedivform() {
    document.querySelector("#compliancedivform").style.display = "block";
  }

  loadMapmyParameter(data) {
    Company_License_doc = data.uploadLicense;
    Passport_doc = data.uploadPassport;
    var file_Name = null;
    var file_extn = null;
    const download_report_passport = document.getElementById(
      "download_report_passport"
    );
    const download_report_license = document.getElementById(
      "download_report_license"
    );
    var file_id = null;
    if (Company_License_doc) {
      file_Name = Company_License_doc[0]["file_Name"];
      file_extn = Company_License_doc[0]["extn"];

      file_id = Company_License_doc[0]["attachment_Id"];
    } else {
      download_report_license.style.display = "none";
    }
    if (Passport_doc) {
      file_Name = Passport_doc[0]["file_Name"];
      file_extn = Passport_doc[0]["extn"];
      file_id = Passport_doc[0]["attachment_Id"];
    } else {
      download_report_passport.style.display = "none";
    }
    // Deal and Type Info
    const dom_deal = document.getElementById("deal_report");

    download_report_passport.addEventListener("click", () => {
      if (Passport_doc) {
        downlodFileCrmFormShareholder(
          "",
          window.editing_partnerId,
          file_id,
          function (base64image) {
            downloadBase64File(base64image, file_Name);
          }
        );
      }
    });

    download_report_license.addEventListener("click", () => {
      if (Company_License_doc) {
        downlodFileCrmFormShareholder(
          "",
          window.editing_partnerId,
          file_id,
          function (base64image) {
            downloadBase64File(base64image, file_Name);
          }
        );
      }
    });

    const dom_type = document.getElementById("type_report");
    const dom_complianceType = document.getElementById("complianceType_report");
    const dom_partnerSponsor = document.getElementById("partnerSponsor_report");
    const dom_companyName = document.getElementById("companyName_report");
    const dom_companyType = document.getElementById("companyType_report");
    const dom_fullName = document.getElementById("fullName_report");
    const dom_dob = document.getElementById("dob_report");
    const dom_nationality = document.getElementById("nationality_report");
    const dom_gender = document.getElementById("gender_report");
    const dom_country = document.getElementById("country_report");
    const dom_complianceStatus = document.getElementById(
      "complianceStatus_report"
    );
    const dom_registrationNo = document.getElementById("registrationNo_report");
    const dom_uaeResident = document.getElementById("uaeResident_report");
    const dom_emirateId = document.getElementById("emirateId_report");
    const dom_passportNo = document.getElementById("passportNo_report");
    const dom_uploadPassport = document.getElementById("uploadPassport_report");

    // Role and Share Info
    const dom_roleInLicense = document.getElementById("roleInLicense_report");
    const dom_remainingShares = document.getElementById(
      "remainingShares_report"
    );
    const dom_numberOfShares = document.getElementById("numberOfShares_report");
    const dom_additionalRole = document.getElementById("additionalRole_report");
    const dom_email = document.getElementById("email_report");
    const dom_mobile = document.getElementById("mobile_report");
    const dom_exclude = document.getElementById("Exclude_report");
    const dom_difcClient = document.getElementById("difcClient_report");
    const dom_uploadLicense = document.getElementById("uploadLicense_report");
    const dom_remarks = document.getElementById("remarks_report");

    // Now populate the fields
    dom_deal.innerHTML = data.deal;
    dom_type.textContent = data.newexisting;
    dom_complianceType.textContent = data.type;
    dom_partnerSponsor.textContent = data.partnerid;
    dom_companyName.textContent = data.companyName;
    dom_companyType.textContent = data.companytype;
    dom_fullName.textContent = data.fullName;
    dom_dob.textContent = data.dob;
    dom_nationality.textContent = data.nationality;
    dom_gender.textContent = data.gender;
    dom_country.textContent = data.country || data.residing_incorporation;
    dom_complianceStatus.textContent = data.complianceStatus || "Requested";
    dom_registrationNo.textContent = data.registrationNo;
    dom_uaeResident.textContent = data.uaeResident;
    dom_emirateId.textContent = data.emirateId;
    dom_passportNo.textContent = data.passportNo;
    dom_uploadPassport.textContent = data.uploadPassport ? "" : "Not Uploaded";

    dom_roleInLicense.textContent = data.roleInLicense;
    dom_remainingShares.textContent = data.remaining_shares;
    dom_numberOfShares.textContent = data.numberOfShares;
    dom_additionalRole.textContent =
      data.additionalRole || "No Additional Role";
    dom_email.textContent = data.email;
    dom_mobile.textContent = data.mobile;
    dom_exclude.textContent = data.excludesa;
    dom_difcClient.textContent = data.difcClient;
    dom_uploadLicense.textContent = data.uploadLicense ? "" : "Not Uploaded";
    dom_remarks.textContent = data.remarks;

    // Optional: handle file previews (if needed)
    const filePreviewId = file_id ? file_id : "No file to preview";

    // hide coloumn based on compliance type
    if (
      data.type.toLowerCase() ==
      compliance.ShareHolderTypeEm.CORPORATE.toLowerCase()
    ) {
      let hideelements = document.querySelectorAll(".shareholder_view_css");
      hideelements.forEach((x) => {
        x.style.display = "none";
      });
    } else {
      let hideelements = document.querySelectorAll(
        ".corporate_view_report_css"
      );
      hideelements.forEach((x) => {
        x.style.display = "none";
      });
    }
  }
}
