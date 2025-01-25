ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  let isitsalesorcm = queryParams.usertype;
  if (isitsalesorcm == "cm") {
    console.log("Client Manager (cm)");

    showAggrid((isloaded) => {
      let inquirytype = "MY-INQUIRY";
      cmaggrid.intializeAggrid(inquirytype);
    });
  } else {
    console.log("salesperson (sp)");

    showAggrid((isloaded) => {
      let inquirytype = "MY-INQUIRY";
      cmaggrid.intializeAggrid(inquirytype);
    });
  }

  showAggrid((isloaded) => {
    let inquirytype = "MY-INQUIRY";
    salesaggrid.intializeAggrid(inquirytype);
  });
});

async function initializeTest() {
  await sleep(1000);
  console.log("initializeTest");
}

// initializeTest();
