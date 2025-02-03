ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  let isitsalesorcm = queryParams.usertype;
  let companyid = queryParams.cmpid;
  let crmid = queryParams.CrmId;
  let form = queryParams.form || "";
  decideGridDepartment(isitsalesorcm);
  window.usertype = isitsalesorcm;
  reusablefactory.department = isitsalesorcm;
  const el = document.querySelector("loading-spinner");
  el.show();
  function decideGridDepartment(isitsalesorcm) {
    if (isitsalesorcm == "cm") {
      if (form.toLowerCase() == FormType.COMPANYDETAILS.toLowerCase()) {
        new ViewCompanyReport(cmaggrid).loadPage(companyid);
      } else if (form.toLowerCase() == FormType.OTHERFOLLOWUP.toLowerCase()) {
        window.rowHeight = 100;
        console.log("Client Manager (cm)");
        window.columnDefs = otherfollowupgrid.columnDefs;
        showAggrid((isloaded) => {
          let inquirytype = "MY-COMPANIES";
          otherfollowupgrid.intializeAggrid(companyid);
        });
      } else if (
        form.toLowerCase() == FormType.VIEWDOCUMENTDETAILS.toLowerCase()
      ) {
        window.rowHeight = 100;
        console.log("Client Manager (cm)");
        window.columnDefs = viewdocumentdetails.columnDefs;
        showAggrid((isloaded) => {
          let inquirytype = "MY-COMPANIES";
          viewdocumentdetails.intializeAggrid(companyid,crmid);
        });
      } else {
        window.rowHeight = 100;
        console.log("Client Manager (cm)");
        window.columnDefs = cmaggrid.columnDefs;
        showAggrid((isloaded) => {
          let inquirytype = "MY-COMPANIES";
          cmaggrid.intializeAggrid();
        });
      }
    } else if (isitsalesorcm == "sp") {
      window.rowHeight = 150;
      console.log("salesperson (sp)");
      window.columnDefs = salesaggrid.columnDefs;
      showAggrid((isloaded) => {
        let inquirytype = "MY-INQUIRY";
        salesaggrid.intializeAggrid(inquirytype);
      });
    }
  }
});

async function initializeTest() {
  await sleep(1000);
  console.log("initializeTest");
}

// initializeTest();
