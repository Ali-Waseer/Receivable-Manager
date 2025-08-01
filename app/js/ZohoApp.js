


// Remove all imports since we're using script tags now
window.rmAggrid = rmAggrid;
window.rmDao = rmDao;
window.RMApi = RMApi;

(async function() {
  try {
    var initParams = await ZOHO.CREATOR.UTIL.getInitParams();
    var queryParams = await ZOHO.CREATOR.UTIL.getQueryParams();

    console.log(queryParams);

    let isitsalesorcm = queryParams.usertype ?? "sp";
    let companyid = queryParams.cmpid;
    let crmid = queryParams.CrmId;
    let cmpname = queryParams.cmpname;
    let maintab = queryParams.tab;
    window.maintab = maintab;
    window.usertype = queryParams.usertype;
    window.username = queryParams.username;

    const el = document.querySelector("loading-spinner");
    el.show();

    window.rowHeight = 100;
    window.columnDefs = rmAggrid.columnDefs;
   
    showAggrid((isloaded) => {
      if (isloaded) {
        el.hide();
      }
      console.log("tab:", maintab);
      rmAggrid.intializeAggrid(maintab);
    });
    
  } catch (error) {
    console.error("Application initialization error:", error);
    const errorDiv = document.createElement('div');
    errorDiv.style.color = 'red';
    errorDiv.style.padding = '10px';
    errorDiv.style.margin = '10px';
    errorDiv.style.border = '1px solid red';
    errorDiv.textContent = `Application Error: ${error.message}`;
    document.body.prepend(errorDiv);
  }
})();
