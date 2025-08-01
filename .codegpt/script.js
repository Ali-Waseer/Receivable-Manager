window.dom_NewExistingType = document.getElementById("type");

window.dom_complianceTypeShareorCorporate =
  document.getElementById("complianceType");
//corporate fields
window.dom_numberOfShares = document.getElementById("numberOfShares");
window.dom_roleInLicense = document.getElementById("roleInLicense");
window.dom_additionalRole = document.getElementById("additionalRole");
window.dom_complianceForm = document.getElementById("complianceForm");
window.dom_companyName = document.getElementById("companyName");
window.dom_companyType = document.getElementById("companyType");
window.dom_country = document.getElementById("country");
window.dom_registrationNo = document.getElementById("registrationNo");
window.dom_remainingShares = document.getElementById("remainingShares");
window.dom_remarks = document.getElementById("remarks");
window.dom_uploadLicense = document.getElementById("uploadLicense");

//shareholder fields
window.dom_fullName = document.getElementById("fullName");
window.dom_dob = document.getElementById("dob");
window.dom_emirateId = document.getElementById("emirateId");
window.dom_nationality = document.getElementById("nationality");
window.dom_gender = document.getElementById("gender");
window.dom_passportNo = document.getElementById("passportNo");
window.dom_uploadPassport = document.getElementById("uploadPassport");
window.dom_email = document.getElementById("email");
window.dom_mobile = document.getElementById("mobile");
window.dom_additionalRole = document.getElementById("additionalRole");

// document.addEventListener("DOMContentLoaded", function () {});
document.addEventListener("DOMContentLoaded", function () {});

class ComplianceForm {
  constructor() {
    this.form = document.getElementById("complianceForm");
    this.form.addEventListener("submit", this.handleSubmit.bind(this));
    this.form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("is-invalid", "is-valid");
      });
    });
  }

  ElementIdsEm = Object.freeze({
    DEAL: "deal",
    TYPE: "type",
    COMPLIANCE_TYPE: "complianceType",
    COMPANY_NAME: "companyName",
    COMPANY_TYPE: "companyType",
    FULL_NAME: "fullName",
    DOB: "dob",
    NATIONALITY: "nationality",
    GENDER: "gender",
    COUNTRY: "country",
    REGISTRATION_NO: "registrationNo",
    EMIRATE_ID: "emirateId",
    PASSPORT_NO: "passportNo",
    UPLOAD_PASSPORT: "uploadPassport",
    ROLE_IN_LICENSE: "roleInLicense",
    REMAINING_SHARES: "remainingShares",
    NUMBER_OF_SHARES: "numberOfShares",
    ADDITIONAL_ROLE: "additionalRole",
    EMAIL: "email",
    MOBILE: "mobile",
    EXCLUDE: "Exclude",
    DIFC_CLIENT: "difcClient",
    UPLOAD_LICENSE: "uploadLicense",
    REMARKS: "remarks",
  });

  elementIds = [
    "deal",
    "type",
    "complianceType",
    "companyName",
    "companyType",
    "fullName",
    "dob",
    "nationality",
    "gender",
    "country",
    "registrationNo",
    "emirateId",
    "passportNo",
    "uploadPassport",
    "roleInLicense",
    "remainingShares",
    "numberOfShares",
    "additionalRole",
    "email",
    "mobile",
    "Exclude",
    "difcClient",
    "uploadLicense",
    "remarks",
  ];

  shareHolderElements = [
    "fullName",
    "dob",
    "emirateId",
    "nationality",
    "gender",
    "passportNo",
    "uploadPassport",
    "email",
    "mobile",
    "additionalRole",
  ];
  corporateElements = [
    "companyType",
    "companyName",
    "uploadLicense",
    "registrationNo",
  ];

  CommonDivsEm = Object.freeze({
    DEAL_DIV: "dealDiv",
    TYPE_DIV: "typeDiv",
    COMPLIANCE_TYPE_DIV: "complianceTypeDiv",
    COUNTRY_DIV: "countryDiv",
    NUMBER_OF_SHARES_DIV: "numberOfSharesDiv",
    REMAINING_SHARES_DIV: "remainingSharesDiv",
    ROLE_IN_LICENSE_DIV: "roleInLicenseDiv",
    REMARKS_DIV: "remarksDiv",
    DIFC_CLIENT_DIV: "difcClientDiv",
  });

  ShareHolderDivEm = Object.freeze({
    FULL_NAME_DIV: "fullNameDiv",
    DOB_DIV: "dobDiv",
    EMIRATE_ID_DIV: "emirateIdDiv",
    NATIONALITY_DIV: "nationalityDiv",
    GENDER_DIV: "genderDiv",
    PASSPORT_NO_DIV: "passportNoDiv",
    UPLOAD_PASSPORT_DIV: "uploadPassportDiv",
    EMAIL_DIV: "emailDiv",
    MOBILE_DIV: "mobileDiv",
  });

  CorporateDivsEm = Object.freeze({
    COMPANY_TYPE_DIV: "companyTypeDiv",
    COMPANY_NAME_DIV: "companyNameDiv",
    UPLOAD_LICENSE_DIV: "uploadLicenseDiv",
    REGISTRATION_NO_DIV: "registrationNoDiv",
  });

  commonDivs = [
    "dealDiv",
    "typeDiv",
    "complianceTypeDiv",
    "countryDiv",
    "numberOfSharesDiv",
    "remainingSharesDiv",
    "roleInLicenseDiv",
    "remarksDiv",
    "difcClientDiv",
  ];
  shareHolderDiv = [
    "fullNameDiv",
    "dobDiv",
    "emirateIdDiv",
    "nationalityDiv",
    "genderDiv",
    "passportNoDiv",
    "uploadPassportDiv",
    "emailDiv",
    "mobileDiv",
    "additionalRoleDiv",
  ];

  corporateDivs = [
    "companyTypeDiv",
    "companyNameDiv",
    "uploadLicenseDiv",
    "registrationNoDiv",
  ];

  divIds = [
    "additionalRoleDiv",
    "fullNameDiv",
    "dobDiv",
    "emirateIdDiv",
    "nationalityDiv",
    "genderDiv",
    "passportNoDiv",
    "uploadPassportDiv",
    "emailDiv",
    "mobileDiv",
    "companyTypeDiv",
    "companyNameDiv",
    "uploadLicenseDiv",
    "registrationNoDiv",
    "dealDiv",
    "typeDiv",
    "complianceTypeDiv",
    "countryDiv",
    "numberOfSharesDiv",
    "remainingSharesDiv",
    "roleInLicenseDiv",
    "remarksDiv",
    "difcClientDiv",
  ];
  RoleInLicensesEm = Object.freeze({
    NONE: "-None-",
    SHARE_HOLDER_MANAGER: "Share Holder & Manager",
    SHARE_HOLDER_ONLY: "Share Holder Only",
    MANAGER_ONLY: "Manager Only",
    DIRECTOR: "Director",
    SECRETARY_DIRECTOR: "Secretary Director",
    CORPORATE_BENEFICIARY: "Corporate Beneficiary",
    COMMERCIAL_PARTNER: "Commercial Partner",
    POA_HOLDER: "POA Holder",
  });
  Additional_Role_in_Licenses = ["Director", "Secretary"];
  Role_in_Licenses = [
    "Share Holder & Manager",
    "Share Holder Only",
    "Manager Only",
    "Director",
    "Secretary Director",
    "Corporate Beneficiary",
    "Commercial Partner",
    "POA Holder",
  ];
  hideInitallFields() {
    this.divIds.forEach((id) => {
      const element = document.getElementById(id);
      // document.getElementById("complianceForm").style.display = "none";
      if (id === "dealDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "typeDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "remainingSharesDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "complianceTypeDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "remarksDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "remarksDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "countryDiv") {
        this.VisibleAndBlock(element);
      } else if (id === "difcClientDiv") {
        this.VisibleAndBlock(element);
      } else {
        // console.log("id", id);
        this.CollapseAnddisplayNone(element);
      }
    });
  }
  VisibleAndBlock(element) {
    element.style.visibility = "visible";
    element.style.display = "block";
  }
  CollapseAnddisplayNone(element) {
    element.style.visibility = "collapse";
    element.style.display = "none";
  }
  hideAllDivs(idslist) {
    idslist.forEach((id) => {
      const element = document.getElementById(id);
      this.CollapseAnddisplayNone(element);
    });
  }
  showDivs(idslist) {
    idslist.forEach((id) => {
      const element = document.getElementById(id);

      this.VisibleAndBlock(element);
    });
  }

  loadCountries(list) {
    const countrySelect = document.getElementById("country");

    list.forEach((country) => {
      const option = document.createElement("option");
      option.value = country;
      option.text = country;
      countrySelect.appendChild(option);
    });
  }
  disableSubmit(isdisabled) {
    document.getElementById("submit").disabled = isdisabled;
  }
  disableDealandRemainigShare(isdisabled) {
    document.getElementById("deal").disabled = isdisabled;
    document.getElementById("remainingShares").disabled = isdisabled;
  }
  handleSubmit(event) {
    event.preventDefault();
    let isValid = true;
    this.form.querySelectorAll("[required]").forEach((field) => {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add("is-invalid");
      } else {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
      }
    });

    if (isValid) {
      // alert("Form submitted successfully!");
      // this.form.reset();
    } else {
      alert("Please fill out all required fields.");
    }
  }
  initializeShareHolder() {
    window.dom_roleInLicense.value = "Share Holder Only";
    window.dom_roleInLicense.disabled = false;

    window.dom_numberOfShares.value = "1";
    this.showDivs([this.CommonDivsEm.NUMBER_OF_SHARES_DIV]);
  }
  initializeCorporateShareHolder() {
    window.dom_roleInLicense.value = "Share Holder Only";
    window.dom_roleInLicense.disabled = true;
  }

  initializeRoleLicense() {
    window.Role_in_Licenses.forEach((role) => {
      const option = document.createElement("option");
      option.value = role;
      option.text = role;
      if (
        !Array.from(window.dom_roleInLicense.options).some(
          (opt) => opt.value === role
        )
      ) {
        window.dom_roleInLicense.appendChild(option);
      }
    });
  }
  initializeAdditionalRoleLicense() {
    window.Additional_Role_in_Licenses.forEach((role) => {
      const option = document.createElement("option");
      option.value = role;
      option.text = role;
      if (
        !Array.from(window.dom_additionalRole.options).some(
          (opt) => opt.value === role
        )
      ) {
        window.dom_additionalRole.appendChild(option);
      }
    });
  }
  removeREquiredFields(elementIds) {
    elementIds.forEach((id) => {
      const element = document.getElementById(id);
      element.removeAttribute("required");
    });
  }

  ValidateFormCorporate() {
    this.removeREquiredFields([this.ElementIdsEm.REMAINING_SHARES]);
    this.removeREquiredFields([this.ElementIdsEm.UPLOAD_LICENSE]);
    this.removeREquiredFields([...this.shareHolderElements]);
  }
  ValidateFormShareholder() {
    this.removeREquiredFields([...this.corporateElements]);
    this.removeREquiredFields([this.ElementIdsEm.UPLOAD_PASSPORT]);
  }
  testNewCorporateShareHolder() {
    window.dom_NewExistingType.value = "New";

    window.dom_complianceTypeShareorCorporate.value = "Corporate";

    // Create and dispatch the change Event
    const event = new Event("change");
    window.dom_NewExistingType.dispatchEvent(event);
    window.dom_complianceTypeShareorCorporate.dispatchEvent(event);

    //initialize the fields
    window.dom_companyName.value = "Test Company";
    window.dom_companyType.value = "Local";
    window.dom_country.value = "Albania";
    window.dom_registrationNo.value = "123456";
    window.dom_remarks.value = "Test Remarks";
    window.dom_remainingShares.value = "100";
    window.dom_numberOfShares.value = "50";

    //create a toast message in div

    showToast(
      "This is a Test from Corporate  shareholder!",
      window.dom_complianceForm
    );
  }

  testNewShareHolder() {
    window.dom_NewExistingType.value = "New";

    window.dom_complianceTypeShareorCorporate.value = "Shareholder";

    // Create and dispatch the change Event
    const event = new Event("change");
    window.dom_NewExistingType.dispatchEvent(event);
    window.dom_complianceTypeShareorCorporate.dispatchEvent(event);

    //initialize the fields
    window.dom_country.value = "Albania";
    window.dom_fullName.value = "Test Name";
    window.dom_dob.value = "2021-01-01";
    window.dom_emirateId.value = "123456";
    window.dom_fullName.value = "Test Name";
    window.dom_dob.value = "2021-01-01";
    window.dom_emirateId.value = "123456";
    window.dom_nationality.value = "Test Nationality";
    window.dom_gender.value = "Male";
    window.dom_passportNo.value = "A1234567";
    window.dom_uploadPassport.value = ""; // Assuming this is a file input, you may need to handle this differently
    window.dom_email.value = "test@example.com";
    window.dom_mobile.value = "1234567890";
    window.dom_additionalRole.value = "Director";
    window.dom_remainingShares.value = "100";
    window.dom_numberOfShares.value = "50";

    //create a toast message in div

    showToast(
      "This is a Test from New  shareholder!",
      window.dom_complianceForm
    );
  }
}
//show divs bysed on existing or news share holder

window.dom_NewExistingType.addEventListener("change", function () {
  // Create and dispatch the change event
  const event = new Event("change");
  window.dom_complianceTypeShareorCorporate.dispatchEvent(event);
});

//show divs bysed on existing or news share holder

window.dom_complianceTypeShareorCorporate.addEventListener(
  "change",
  function () {
    let isShareholderOrCorporatewithNewtype =
      (this.value === "Shareholder" || this.value === "Corporate") &&
      window.dom_NewExistingType.value === "New";

    if (isShareholderOrCorporatewithNewtype) {
      if (this.value === "Shareholder") {
        compliance.showDivs([
          ...compliance.commonDivs,
          ...compliance.shareHolderDiv,
        ]);
        compliance.hideAllDivs([...compliance.corporateDivs]);

        compliance.initializeRoleLicense();
        compliance.initializeAdditionalRoleLicense();
        compliance.initializeShareHolder();
      } else if (this.value === "Corporate") {
        compliance.showDivs([
          ...compliance.commonDivs,
          ...compliance.corporateDivs,
        ]);
        compliance.hideAllDivs(...[compliance.shareHolderDiv]);
        compliance.initializeRoleLicense();
        compliance.initializeAdditionalRoleLicense();
        compliance.initializeCorporateShareHolder();
      }

      // debugger;
      compliance.disableSubmit(false);
    } else {
      // debugger;
      compliance.hideInitallFields();
    }
  }
);
//submit form
document
  .getElementById("complianceForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    // Add your form submission logic here
    // alert("Form submitted successfully!");

    // add validation for the form
    if (window.dom_complianceTypeShareorCorporate.value === "Shareholder") {
      compliance.ValidateFormShareholder();
    } else {
      compliance.ValidateFormCorporate();
    }
    // if (isValid) {
    //   alert("Form submitted successfully!");
    //   this.reset();
    // } else {
    //   alert("Please fill out all required fields.");
    // }

    // prevent the form from submitting
    alert("Form submission prevented.");
  });
