
ZOHO.CREATOR.init().then(function (data) {
  console.log(data);
  // {IsEditable: 'false', Enquiry_ID: '146'}
  var queryParams = ZOHO.CREATOR.UTIL.getQueryParams();

  console.log(queryParams);

  // window.editing_partnerId = queryParams.PartnerId;
  // window.viewcompliance = queryParams.Viewcompliance;
});

async function initializeTest() {
  await sleep(1000);
  console.log("initializeTest");
}

// initializeTest();
