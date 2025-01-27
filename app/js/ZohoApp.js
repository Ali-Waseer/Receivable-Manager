ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  let isitsalesorcm = queryParams.usertype;
  decideGridDepartment(isitsalesorcm);
  window.usertype = isitsalesorcm;
  reusablefactory.department = isitsalesorcm;
  function decideGridDepartment(isitsalesorcm) {
    if (isitsalesorcm == "cm") {
      window.rowHeight = 100;
      console.log("Client Manager (cm)");
      window.columnDefs = cmaggrid.columnDefs;
      showAggrid((isloaded) => {
        let inquirytype = "MY-INQUIRY";
        cmaggrid.intializeAggrid(inquirytype);
      });
    } else {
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
