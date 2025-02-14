ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  let isitsalesorcm = queryParams.usertype ?? "sp";
  let companyid = queryParams.cmpid;
  let crmid = queryParams.CrmId;
  let cmpname = queryParams.cmpname;
  let maintab = queryParams.tab;

  if (cmpname && cmpname != "") cmpname = atob(cmpname);
  let form = queryParams.form || "";
  window.formtype=form;
  decideGridDepartment(isitsalesorcm);
  window.usertype = queryParams.usertype;

  reusablefactory.department = isitsalesorcm;
  const el = document.querySelector("loading-spinner");
  el.show();
  function decideGridDepartment(isitsalesorcm) {
    if (isitsalesorcm == "cm") {
      window.maintab = maintab ?? "MY-COMPANIES";
      switch (form.toLowerCase()) {
        case FormType.COMPANYDETAILS.toLowerCase():
          new ViewCompanyReport(cmaggrid).loadPage(companyid);
          break;
        case FormType.OTHERFOLLOWUP.toLowerCase():
          window.rowHeight = 63;
          console.log("Client Manager (cm)");
          window.columnDefs = otherfollowupgrid.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            otherfollowupgrid.intializeAggrid(companyid, cmpname);
          });
          break;
        case FormType.VIEWDOCUMENTDETAILS.toLowerCase():
          window.rowHeight = 63;
          console.log("Client Manager (cm)");
          window.columnDefs = viewdocumentdetails.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            viewdocumentdetails.intializeAggrid(companyid, crmid, cmpname);
          });
          break;
        case FormType.COMPANYSHAREHOLDERLISTING.toLowerCase():
          window.rowHeight = 63;
          console.log("Client Manager (cm)");
          window.columnDefs = viewshareholderdetails.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            viewshareholderdetails.intializeAggrid(companyid, crmid, cmpname);
          });
          break;
        case FormType.REQUESTDECLINE.toLowerCase():
          window.rowHeight = 63;
          console.log("Client Manager (cm)");
          window.columnDefs = viewdeclinecompanydetails.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            viewdeclinecompanydetails.intializeAggrid(
              companyid,
              crmid,
              cmpname
            );
          });
          break;
        case FormType.ADDORDERFORM.toLowerCase():
          window.rowHeight = 63;
          console.log("Client Manager (cm)");
          window.subcoloumndef = viewsublleadwithnof.subcoloumndef;
          window.columnDefs = viewsublleadwithnof.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            viewsublleadwithnof.intializeAggrid(companyid, crmid, cmpname);
          });
          break;
        default:
          window.rowHeight = 100;
          console.log("Client Manager (cm)");
          window.columnDefs = cmaggrid.columnDefs;
          showAggrid((isloaded) => {
            let inquirytype = "MY-COMPANIES";
            cmaggrid.intializeAggrid();
          });
          break;
      }
    } else if (isitsalesorcm == "sp") {
      window.maintab = maintab ?? "MY-INQUIRY";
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
