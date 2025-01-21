class ComplianceForm {
  constructor() {
    this.myformvalidation = new FormValidatioin();
    this.form = document.getElementById("complianceForm");
    this.form.addEventListener(
      "submit",
      this.myformvalidation.handleSubmit.bind(this.myformvalidation)
    );
    this._submitListenerAdded = true;
    this.form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("is-invalid", "is-valid");
      });
    });
  }
  _submitListenerAdded = false;
  ShareHolderTypeEm = Object.freeze({
    SHAREHOLDER: "ShareHolder",
    CORPORATE: "Corporate",
  });
  ComplianceTypeEm = Object.freeze({
    EXISTING: "Existing",
    NEW: "New",
  });
  NationalityList = [
    "Sri Lanka",
    "Canadian",
    "Ivoirienne",
    "Moroccan",
    "Egyptian",
    "Syrian",
    "Lebanese",
    "Palestine",
    "Philippine",
    "Chinese",
    "Americans",
    "Bangladeshis",
    "British",
    "Indian",
    "Pakistani",
  ];
  ComplianceStatusList = [
    "Requested",
    "Not Requested",
    "Partial Compliant",
    "Compliant",
    "Rejected",
    "Reported",
    "Need to Discuss",
  ];

  ElementIdsEm = Object.freeze({
    DEAL: "deal",
    UAERESIDENT: "uaeResident",
    NEWEXISTINGTYPE: "type",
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
    PARTNERSPONSOR: "partnerSponsor",
    EMAIL: "email",
    MOBILE: "mobile",
    EXCLUDE: "Exclude",
    DIFC_CLIENT: "difcClient",
    UPLOAD_LICENSE: "uploadLicense",
    REMARKS: "remarks",
  });

  elementIds = [
    "uaeResident",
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
    "partnerSponsor",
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
    "uaeResident",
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
    PARTNERSPONSORDIV: "partnerSponsorDiv",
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
    UAERESIDENTDIV: "uaeResidentDiv",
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
    "partnerSponsorDiv",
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
    "uaeResidentDiv",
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
    "partnerSponsorDiv",
    "uaeResidentDiv",
  ];
  DivIdsEnum = {
    ADDITIONAL_ROLE: "additionalRoleDiv",
    FULL_NAME: "fullNameDiv",
    DOB: "dobDiv",
    EMIRATE_ID: "emirateIdDiv",
    NATIONALITY: "nationalityDiv",
    GENDER: "genderDiv",
    PASSPORT_NO: "passportNoDiv",
    UPLOAD_PASSPORT: "uploadPassportDiv",
    EMAIL: "emailDiv",
    MOBILE: "mobileDiv",
    COMPANY_TYPE: "companyTypeDiv",
    COMPANY_NAME: "companyNameDiv",
    UPLOAD_LICENSE: "uploadLicenseDiv",
    REGISTRATION_NO: "registrationNoDiv",
    DEAL: "dealDiv",
    TYPE: "typeDiv",
    COMPLIANCE_TYPE: "complianceTypeDiv",
    COUNTRY: "countryDiv",
    NUMBER_OF_SHARES: "numberOfSharesDiv",
    REMAINING_SHARES: "remainingSharesDiv",
    ROLE_IN_LICENSE: "roleInLicenseDiv",
    REMARKS: "remarksDiv",
    DIFC_CLIENT: "difcClientDiv",
    PARTNER_SPONSOR: "partnerSponsorDiv",
    UAE_RESIDENT: "uaeResidentDiv",
  };

  RoleInLicensesCopy = Object.freeze({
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
  validatezerohareShareholderrole() {
    let noofshare = window.dom_numberOfShares.value;
    let roleInLicense = window.dom_roleInLicense.value;
    const isZeroshareandShareholder =
      (noofshare == "" || parseInt(noofshare) == 0) &&
      roleInLicense.includes("Share Holder");
    if (isZeroshareandShareholder) {
      return true;
    } else {
      return false;
    }
  }
  validateShareCount() {
    let isEditable = window.IsEditable == "true";
    let noofshare = window.dom_numberOfShares.value;
    let remaining_shares = window.dom_remainingShares.value;
    let sum_editavailableshare =
      (isNaN(parseInt(window.totalshare)) ? 0 : parseInt(window.totalshare)) -
      (isNaN(parseInt(window.edit_noofshare))
        ? 0
        : parseInt(window.edit_noofshare));

    let sum_addavailableshare;
    try {
      sum_addavailableshare =
        (isNaN(parseInt(window.totalshare)) ? 0 : parseInt(window.totalshare)) +
        (isNaN(parseInt(noofshare)) ? 0 : parseInt(noofshare));
    } catch (error) {
      console.error("Error parsing totalshare or noofshare:", error);
      sum_addavailableshare = 0; // Default value or handle error accordingly
    }

    const editshare =
      sum_editavailableshare +
      (isNaN(parseInt(noofshare)) ? 0 : parseInt(noofshare));
    let sum_availableshare =
      100 - (isEditable ? editshare : sum_addavailableshare);
    // event need to remove other wise toast will duplicated
    const inputEvent = new Event("input");
    window.dom_numberOfShares.dispatchEvent(inputEvent);
    window.dom_numberOfShares.removeEventListener("input", inputEvent);

    // event need to remove other wise toast will duplicated
    if (sum_availableshare <= 100 && sum_availableshare >= 0) {
      return false;
    } else {
      return true;
    }
  }
  showDivs(idslist) {
    idslist.forEach((id) => {
      const element = document.getElementById(id);

      this.VisibleAndBlock(element);
    });
  }
  disableFieldandTypeEvent(
    type,
    newexisting,
    excludeSA,
    residing_incorporation
  ) {
    //manage dropdown event here while loading the data

    try {
      window.dom_NewExistingType.value = Array.from(
        window.dom_NewExistingType.options
      ).find(
        (option) =>
          option.value.toLowerCase() ===
          (newexisting || this.ComplianceTypeEm.EXISTING).toLowerCase()
      ).value;
    } catch (error) {
      window.dom_NewExistingType.value = this.ComplianceTypeEm.NEW;
      console.log(error);
    }

    try {
      let country = Array.from(window.dom_country.options).find((option) => {
        // console.log(option.value);
        const residing =
          residing_incorporation.toLowerCase() ||
          "United Arab Emirates".toLowerCase();

        return option.value.toLowerCase() === residing;
      }).value;
      window.dom_country.value = country;
    } catch (error) {
      window.dom_country.value = "";
      console.log(error);
    }
    try {
      window.dom_complianceTypeShareorCorporate.value = Array.from(
        window.dom_complianceTypeShareorCorporate.options
      ).find(
        (option) =>
          option.value.toLowerCase() ===
          (type || this.ShareHolderTypeEm.SHAREHOLDER).toLowerCase()
      ).value;
    } catch (error) {
      window.dom_complianceTypeShareorCorporate.value =
        this.ShareHolderTypeEm.SHAREHOLDER;
      console.log(error);
    }
    try {
      window.dom_ExcludeSA.value = Array.from(
        window.dom_ExcludeSA.options
      ).find(
        (option) =>
          option.value.toLowerCase() === (excludeSA || "No").toLowerCase()
      ).value;
    } catch (error) {
      console.log(error);
      window.dom_ExcludeSA.value = "No";
    }

    // Create and dispatch the change Event
    const event = new Event("change");
    window.dom_NewExistingType.dispatchEvent(event);
    window.dom_complianceTypeShareorCorporate.dispatchEvent(event);
    window.dom_ExcludeSA.dispatchEvent(event);
    window.dom_country.dispatchEvent(event);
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
  loadNationality(list) {
    const countrySelect = document.getElementById("nationality");

    list.forEach((country) => {
      const option = document.createElement("option");
      option.value = country;
      option.text = country;
      countrySelect.appendChild(option);
    });
  }
  loadcomplianceList(list) {
    const complianceStatus = document.getElementById("complianceStatus");

    list.forEach((country) => {
      const option = document.createElement("option");
      option.value = country;
      option.text = country;
      complianceStatus.appendChild(option);
      if (country === "Requested") {
        option.selected = true;
      }
    });
  }
  disableSubmit(isdisabled) {
    document.getElementById("submit").disabled = isdisabled;
  }
  disableDealandRemainigShare(isdisabled) {
    document.getElementById("deal").disabled = isdisabled;
    document.getElementById("remainingShares").disabled = isdisabled;
  }

  initializeShareHolder() {
    if (window.IsEditable != "true") {
      window.dom_numberOfShares.value = "0";
      window.dom_roleInLicense.value = "Share Holder Only";
      window.dom_roleInLicense.disabled = false;
    }
    this.showDivs([this.CommonDivsEm.NUMBER_OF_SHARES_DIV]);
    this.commonhidelogic();
  }
  initializeCorporateShareHolder() {
    window.dom_roleInLicense.value = "Share Holder Only";
    window.dom_roleInLicense.disabled = true;
    this.commonhidelogic();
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
  addREquiredFields(elementIds) {
    elementIds.forEach((id) => {
      const element = document.getElementById(id);
      element.setAttribute("required", "required");
    });
  }

  LoadShareHolderCorporateData(selectedRowData) {
    if (dom_complianceTypeShareorCorporate.value == "Shareholder") {
      //initialize the fields
      initializExistingeShareholder();
      // window.dom_numberOfShares.value = "50";
    } else {
      //initialize the fields
      initialzeExistingCorporate();
    }

    function initialzeExistingCorporate() {
      window.dom_companyName.value =
        selectedRowData.Partner_Name_Corporate_Name;
      window.dom_companyType.value = selectedRowData.Company_Type || "";
      window.dom_country.value = selectedRowData.Country;
      window.dom_registrationNo.value =
        selectedRowData.Registration_License_Number;
      window.dom_remarks.value = selectedRowData.Remarks;

      window.dom_numberOfShares.value = 0;
      window.dom_partnerSponsor.value = selectedRowData.id;
      window.dom_ExcludeSA.value = "";

      window.dom_complianceStatus.value = selectedRowData.complianceStatus;
    }

    function initializExistingeShareholder() {
      window.dom_partnerSponsor.value = selectedRowData.id;
      window.dom_numberOfShares.value = 0;
      window.dom_country.value = selectedRowData.Country || "";
      window.dom_fullName.value =
        selectedRowData.Partner_Name_Corporate_Name || "";
      window.dom_dob.value = selectedRowData.DOB || "";
      window.dom_emirateId.value = selectedRowData.Emirates_Id || "";
      window.dom_nationality.value = selectedRowData.Nationality || "";
      window.dom_gender.value = selectedRowData.Gender || "";
      window.dom_passportNo.value = selectedRowData.Passport_No || "";
      window.dom_uploadPassport.value = ""; // Assuming this is a file input, you may need to handle this differently
      window.dom_email.value = selectedRowData.Email || "";
      window.dom_mobile.value = selectedRowData.Mobile || "";
      window.dom_additionalRole.value = selectedRowData.Additional_Role || "";

      window.dom_ExcludeSA.value = selectedRowData.Exclude_SA || "";
    }

    this.disableSubmit(false);
  }

  initialzeEditCorporate(selectedRowData) {
    window.dom_companyName.value = selectedRowData.companyName;
    window.dom_companyType.value = selectedRowData.companytype;
    window.dom_country.value = selectedRowData.country;
    window.dom_registrationNo.value = selectedRowData.registrationNo;
    window.dom_remarks.value = selectedRowData.remarks;
    window.dom_remainingShares.value = selectedRowData.remaining_shares;
    window.dom_numberOfShares.value = selectedRowData.numberOfShares;
    window.dom_registrationNo.value =
      selectedRowData.registration_license_number;
    window.dom_remarks.value = selectedRowData.remarks;
    window.dom_ExcludeSA.value = selectedRowData.excludesa;
    window.edit_noofshare = selectedRowData.numberOfShares;
    window.dom_complianceStatus.value = selectedRowData.complianceStatus;
    // window.dom_uploadLicense.name = selectedRowData.zfsid;
    // window.uploadedFileid = selectedRowData.zfsid;
  }

  intializeEditingShareholder(selectedRowData) {
    window.dom_remarks.value = selectedRowData.remarks;
    window.edit_noofshare = selectedRowData.numberOfShares;
    window.dom_numberOfShares.value = selectedRowData.numberOfShares;
    window.dom_country.value = selectedRowData.country || "";
    window.dom_fullName.value = selectedRowData.companyName || "";
    window.dom_dob.value = selectedRowData.dob || "";
    window.dom_emirateId.value = selectedRowData.emirateId || "";
    window.dom_nationality.value = selectedRowData.nationality || "";
    window.dom_gender.value = selectedRowData.gender || "";
    window.dom_passportNo.value = selectedRowData.passportNo || "";
    window.dom_uploadPassport.value = ""; // Assuming this is a file input, you may need to handle this differently
    window.dom_email.value = selectedRowData.email || "";
    window.dom_mobile.value = selectedRowData.mobile || "";
    // window.dom_additionalRole.value = selectedRowData.additionalRole || "";
    window.dom_remainingShares.value = selectedRowData.remaining_shares;
    window.dom_uaeResident.value = selectedRowData.uae_resident;
    window.dom_difcClient.value = selectedRowData.difcClient;
    window.dom_complianceStatus.value = selectedRowData.complianceStatus;
    let addrole = (selectedRowData.additionalRole || "").toLowerCase();
    let addroleitem = Array.from(window.dom_additionalRole.options).find(
      (option) => {
        console.log(option.value.toLowerCase());
        return option.value.toLowerCase() === addrole;
      }
    ).value;
    window.dom_additionalRole.value = addroleitem;

    let roleInLicense = (selectedRowData.roleInLicense || "").toLowerCase();

    let roleitem = Array.from(window.dom_roleInLicense.options).find(
      (option) => {
        console.log(option.value.toLowerCase());
        return option.value.toLowerCase() === roleInLicense;
      }
    ).value;
    window.dom_roleInLicense.value = roleitem;
    // this needed other wise valiation issue shows
    // window.dom_uploadPassport.name = selectedRowData.zfsid;
    // window.uploadedFileid = selectedRowData.zfsid;

    if (window.dom_uaeResident.value == "No") {
      this.hideAllDivs([this.DivIdsEnum.EMIRATE_ID]);
    }
  }
  ResetnoofshareotherthanSharholder() {
    // this only call while on submit to clear the share for non shareholder

    let sum_addavailableshare;
    try {
      sum_addavailableshare = isNaN(parseInt(window.totalshare))
        ? 0
        : parseInt(window.totalshare);
    } catch (error) {
      console.error("Error parsing totalshare or noofshare:", error);
      sum_addavailableshare = 0; // Default value or handle error accordingly
    }

    let sum_availableshare = 100 - sum_addavailableshare;

    window.dom_numberOfShares.value = sum_availableshare;
  }
  ValidateFormCorporate() {
    // this.removeREquiredFields([this.ElementIdsEm.REMAINING_SHARES]);

    // this.removeREquiredFields([this.ElementIdsEm.EXCLUDE]);
    // this.removeREquiredFields([this.ElementIdsEm.UAERESIDENT]);
    if (window.hasNewfileuploadedonEdit && window.IsEditable) {
      this.removeREquiredFields([this.ElementIdsEm.UPLOAD_LICENSE]);
    }
    this.removeREquiredFields([...this.shareHolderElements]);

    if (window.dom_NewExistingType.value === "New") {
      this.removeREquiredFields([this.ElementIdsEm.PARTNERSPONSOR]);
    }
  }
  ValidateFormShareholder() {
    this.removeREquiredFields([...this.corporateElements]);

    if (!window.hasNewfileuploadedonEdit && window.IsEditable) {
      //upload mandatory testing only disbled
      this.removeREquiredFields([this.ElementIdsEm.UPLOAD_PASSPORT]);
    }
    this.removeREquiredFields([this.ElementIdsEm.ADDITIONAL_ROLE]);

    if (window.dom_NewExistingType.value === "New") {
      this.removeREquiredFields([this.ElementIdsEm.PARTNERSPONSOR]);
    }

    if (window.dom_uaeResident.value == "No") {
      this.removeREquiredFields([this.ElementIdsEm.EMIRATE_ID]);
    }
  }
  getRemainingShare(id, callback) {
    const totalshare = 100;

    GetActiveInbquiryBasedCompliantlist(
      id,

      (d) => {
        return SumshareRecord(d);
      }
    );

    function SumshareRecord(sharearray) {
      let sum = sharearray.reduce((acc, x) => acc + x.No_of_Share, 0);
      window.dom_remainingShares.value = 100 - sum;
      window.totalshare = sum;
      return sum;
    }
  }

  EditFormDisableField() {
    //disable fields on edit condition
    [
      this.ElementIdsEm.DEAL,
      this.ElementIdsEm.COMPLIANCE_TYPE,
      this.ElementIdsEm.NEWEXISTINGTYPE,
      this.ElementIdsEm.ROLE_IN_LICENSE,
      this.ElementIdsEm.PARTNERSPONSOR,
      this.ElementIdsEm.NATIONALITY,
      this.ElementIdsEm.GENDER,
      this.ElementIdsEm.REMAINING_SHARES,
    ].forEach((field) => (document.getElementById(field).disabled = true));
  }

  ExistingDisableField() {
    [
      this.ElementIdsEm.FULL_NAME,
      this.ElementIdsEm.NATIONALITY,
      this.ElementIdsEm.GENDER,
      this.ElementIdsEm.PASSPORT_NO,
      this.ElementIdsEm.REMAINING_SHARES,
      this.ElementIdsEm.EMAIL,
      this.ElementIdsEm.REMAINING_SHARES,
      this.ElementIdsEm.MOBILE,
      this.ElementIdsEm.PASSPORT_NO,
    ].forEach((field) => (document.getElementById(field).disabled = true));
  }
  showspinner() {
    window.dom_spinnerbox.style.display = "block";
    window.dom_spinnerbox.style.position = "fixed";
    window.dom_spinnerbox.style.top = "50%";
    window.dom_spinnerbox.style.left = "50%";
    window.dom_spinnerbox.style.transform = "translate(-50%, -50%)";
    window.dom_spinnerbox.style.zIndex = "9999";
    window.dom_spinnerbox.classList.remove("spinhidden");
  }
  saveForm() {
    this.showspinner();
    const form = document.getElementById("complianceForm");
    // Enable all disabled fields temporarily
    const disabledFields = form.querySelectorAll(":disabled");
    disabledFields.forEach((field) => (field.disabled = false));

    // Use FormData to retrieve all form parameters
    const formData = new FormData(form);
    disabledFields.forEach((field) => (field.disabled = true));

    // Convert form data to an object
    const formParams = {};
    formData.forEach((value, key) => {
      formParams[key] = value;
    });

    let isEditable = window.IsEditable == "true";
    if (isEditable) {
      let modifieddata = EditComplianceRecordPartial(formParams);
      EditComplianceRecord(modifieddata, (d) => {
        console.log(d);
        alert("Form submitted successfully!");
        RefreshMypageGotoParentCreator();
      });
    } else {
      let modifieddata = createComplianceRecordPartial(formParams);
      SaveComplianceRecord(modifieddata, (d) => {
        alert("Form submitted successfully!");
        RefreshMypageGotoParentCreator();
      });
    }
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
    // window.dom_remainingShares.value = "100";
    window.dom_numberOfShares.value = "1";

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
    window.dom_country.value = "India";

    window.dom_fullName.value = "kljkHasif Test Name";
    window.dom_dob.value = "2021-01-01";
    window.dom_emirateId.value = "123456";
    window.dom_nationality.value = "Pakistani";
    window.dom_gender.value = "Male";
    window.dom_passportNo.value = "A1234567";
    window.dom_uploadPassport.value = ""; // Assuming this is a file input, you may need to handle this differently
    window.dom_email.value = "test@example.com";
    window.dom_mobile.value = "+971521343179";
    window.dom_additionalRole.value = "Director";
    // window.dom_remainingShares.value = "100";
    window.dom_numberOfShares.value = "7";
    window.dom_uaeResident.value = "No";
    window.dom_ExcludeSA.value = "No";

    //create a toast message in div

    showToast(
      "This is a Test from New  shareholder!",
      window.dom_complianceForm
    );
  }
  commonhidelogic() {
    if (window.dom_uaeResident.value == "No") {
      this.hideAllDivs([compliance.DivIdsEnum.EMIRATE_ID]);
    }
  }
  testNewShareHoldernonShareholder() {
    window.dom_NewExistingType.value = "New";

    window.dom_complianceTypeShareorCorporate.value = "Shareholder";

    // Create and dispatch the change Event
    const event = new Event("change");
    window.dom_NewExistingType.dispatchEvent(event);
    window.dom_complianceTypeShareorCorporate.dispatchEvent(event);
    window.dom_roleInLicense.value = "Manager Only";
    //initialize the fields
    window.dom_country.value = "India";

    window.dom_fullName.value = "Hasif Manager only Test Name";
    window.dom_dob.value = "2021-01-01";
    window.dom_emirateId.value = "123456";
    window.dom_nationality.value = "Pakistani";
    window.dom_gender.value = "Male";
    window.dom_passportNo.value = "A1234567";
    window.dom_uploadPassport.value = ""; // Assuming this is a file input, you may need to handle this differently
    window.dom_email.value = "test@example.com";
    window.dom_mobile.value = "+971521343179";
    window.dom_additionalRole.value = "Director";
    // window.dom_remainingShares.value = "100";
    window.dom_numberOfShares.value = "7";
    window.dom_uaeResident.value = "No";
    window.dom_ExcludeSA.value = "No";

    //create a toast message in div

    showToast(
      "This is a Test from New  shareholder!",
      window.dom_complianceForm
    );
  }

  testExistingShareHolder() {
    window.dom_NewExistingType.value = "Existing";

    window.dom_complianceTypeShareorCorporate.value = "Shareholder";
    // Create and dispatch the change Event
    const event = new Event("change");
    window.dom_NewExistingType.dispatchEvent(event);
    window.dom_complianceTypeShareorCorporate.dispatchEvent(event);

    showToast(
      "This is a Test from Existing  shareholder!",
      window.dom_complianceForm
    );
  }
}
