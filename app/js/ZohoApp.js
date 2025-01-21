var compliance = new ComplianceForm();
var viewreport = new ViewReport();

compliance.disableSubmit(true);
compliance.disableDealandRemainigShare(true);
window.dom_compliancedivform.style.display="none";
window.dom_spinnerbox.style.display = "none";

ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  var deal_dom = document.querySelector("#deal");
  deal_dom.disabled = true;
  window.editing_partnerId = queryParams.PartnerId;
  window.viewcompliance = queryParams.Viewcompliance;
  if (window.viewcompliance) {
    viewreport.loadMypage();
    viewreport.hideCompliancedivform();
  } else {
    viewreport.showCompliancedivform();
    document.querySelector("#report-container").style.display = "none";
  }

  window.NationalityList =
    queryParams.NationalityList || compliance.NationalityList;
  window.ComplianceStatusList =
    queryParams.ComplianceStatusList || compliance.ComplianceStatusList;

  window.IsEditable = queryParams.IsEditable;
  deal_dom.value = queryParams.Enquiry_ID;
  window.Enquiry_ID = queryParams.Enquiry_ID;
  window.Additional_Role_in_Licenses =
    JSON.parse(queryParams.Additional_Role_in_License_List) ||
    compliance.Additional_Role_in_Licenses;
  window.Role_in_Licenses =
    JSON.parse(queryParams.Role_in_License_list) || compliance.RoleInLicenses;

  window.Country = queryParams.Country;
  countryCollection = JSON.parse(window.Country);
  nationalitycollection = JSON.parse(window.NationalityList);
  compliancecollection = JSON.parse(window.ComplianceStatusList);
  //remove -None-
  countryCollection.shift();
  //load initial dropdown
  compliance.loadCountries(countryCollection);
  compliance.loadNationality(nationalitycollection);
  compliance.loadcomplianceList(compliancecollection);
  compliance.initializeRoleLicense();
  compliance.initializeAdditionalRoleLicense();

  compliance.hideInitallFields();

  if (window.IsEditable == "true") {
    getEditingShareholderDetail(window.editing_partnerId, function (response) {
      let firstrecord = response[0];
      let modifieddata = jsonToEditableFormFieldRecord(firstrecord);
      if (window.viewcompliance) {
        viewreport.loadMapmyParameter(modifieddata);
        viewreport.hideCompliancedivform();
      }
      console.log(modifieddata);
      //disable fields on edit condition
      compliance.EditFormDisableField();
      if (
        modifieddata.compliancetype.toLowerCase() ==
        compliance.ShareHolderTypeEm.SHAREHOLDER.toLowerCase()
      ) {
        compliance.intializeEditingShareholder(modifieddata);
      } else {
        compliance.initialzeEditCorporate(modifieddata);
      }
      compliance.disableFieldandTypeEvent(
        modifieddata.compliancetype,
        modifieddata.newexisting,
        modifieddata.excludesa,
        modifieddata.residing_incorporation
      );
      function showdocumentFetchbyzfsid() {
        let zfsid = modifieddata.zfsid;
        let file_id = modifieddata.file_id;
        window.edit_oldfileid = file_id;
        if (file_id) {
          downlodFileCrmFormShareholder(
            zfsid,
            window.editing_partnerId,
            file_id,
            function (base64image) {
              if (window.IsEditable == "true") {
                if (
                  window.dom_complianceTypeShareorCorporate.value.toLowerCase() ==
                  compliance.ShareHolderTypeEm.SHAREHOLDER.toLowerCase()
                ) {
                  previewmyFile(
                    compliance.ShareHolderDivEm.UPLOAD_PASSPORT_DIV,
                    base64image
                  );
                } else {
                  previewmyFile(
                    compliance.CorporateDivsEm.UPLOAD_LICENSE_DIV,
                    base64image
                  );
                }
              }
            }
          );
        }
      }
      showdocumentFetchbyzfsid();
    });

    // showToast("This is a Test from Editable Field!", window.dom_complianceForm);
  } else {
  }

  compliance.getRemainingShare(window.Enquiry_ID, (d) => {
    console.log(d);
  });
});

async function initializeTest() {
  await sleep(1000);
  console.log("initializeTest");
  // compliance.testNewCorporateShareHolder();
  // compliance.testExistingShareHolder();
  compliance.testNewShareHoldernonShareholder();
}

// initializeTest();
