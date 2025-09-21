class RMAggrid {
  constructor() {
    this.rowdata = [];
    this.RMApi = new RMApi();

    this.customFilterAggridCount = new customFilterAggridCount();
    this.followupFields= "id,Follow_Up,Owner.first_name,Owner.last_name,Company_Id, Company, Due_Date, Follow_Up_Type,Status,Modified_Time,Owner.profile.name,Owner.email,Comments,Owner,Created_By.first_name,Created_By.last_name,Created_By,Created_Time,Modified_By.first_name,Modified_By.last_name,Modified_By";

    this.mcmDao = new rmDao();
  }
  async intializeAggrid(tabName,TopView,cmpid) {
    console.log(tabName,cmpid);
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();
    this.initialzeGridtopPagination();
    let params = {
      pageno: window.currentpage,
      perpagecount: 200,
      searchText: "",
    };

    if(tabName === "BIZ-SETUP-COMPANIES" && !TopView) {
      params = {
        ...params,
              perpagecount: 2000,

      }
      this.columnDefs = columnDefsForBiZCompanis;
      try {
        let data = await this.RMApi.getBizCompanies(params);
        // Store the server-side count
        window.totalrow = data.count;
        // Convert data to grid data (JSON to Object)
        this.rowdata = this.mcmDao.converttoGrdiData(data.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);
        
        initialzeSystemDefaultGridFilterForBizCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        
        window.gridApi?.hideOverlay();
        el.hide();
        
        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch(error) {
        console.log(error);
      }
    }
    else if(tabName === "TAX-COMPANIES" && !TopView) {
      params = {
        ...params,
              perpagecount: 2000,

      }
      this.columnDefs = columnDefsForTaxCompanies;
      try {
        let data = await this.RMApi.getTaxCompanies(params);
        console.log(data);

        window.totalrow = data.count;
        this.rowdata = this.mcmDao.converttoGrdiData(data.data);

        window.gridApi?.setGridOption("rowData", this.rowdata);
        
        initialzeSystemDefaultGridFilterForTaxCompanis(this.getgridFiltercout.bind(this));
        window.gridApi?.setGridOption("columnDefs", this.columnDefs);
        
        window.gridApi?.hideOverlay();
        el.hide();
        
        this.intializepaginationstatussDetails();
        this.initializesavedFilters();
      }
      catch(error) {
        console.log(error);
      }
    }
  
  else if(tabName == "BIZ-SETUP-EXPIRED-45" && !TopView) {
    params = {
        ...params,
              perpagecount: 2000,

      }
    this.columnDefs = columnDefsForBizExpired45;
    try {
      let data = await this.RMApi.getBizExpired45Companies(params);
      console.log(data);
      window.totalrow = data.count;
      this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      initialzeSystemDefaultGridFilterForBizSetupExpired45(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();


    }
    catch(error) {
      console.log(error);
    }
  }
  else if(tabName == "COMPANY-WITHOUT-EXPIRY" && !TopView) {
    params = {
        ...params,
              perpagecount: 2000,

      }
    this.columnDefs = columnDefsForCompanyWithoutExpiry;
    try {
      let data = await this.RMApi.getCompanyWithoutExpiry(params);
      console.log(data);
      window.totalrow = data.count;
      this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();


    }
    
    catch(error) {
      console.log(error);
    }
  }
  //MISSING-A/R-COMPANIE
    else if(tabName == "MISSING-A/R-COMPANIES" && !TopView) {
    this.columnDefs = columnDefsForCompanyWithoutAR;
    try {
      let data = await this.RMApi.getCompanyWithoutAR({
        ...params,
        perpagecount:2000
      });
      console.log(data);
      window.totalrow = data.count;
      this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      initialzeSystemDefaultGridFilterForCompanyWithoutExpiry(this.getgridFiltercout.bind(this));
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);

      window.gridApi?.hideOverlay();
      el.hide();

      this.intializepaginationstatussDetails();
      this.initializesavedFilters();


    }
    
    catch(error) {
      console.log(error);
    }
  }
    else if (tabName == "Today-Alerts" && !TopView){
       this.columnDefs = columnDefsForFollowups;
    try{
    let data = await this.RMApi.getTodayFollowups({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,
      username:username
    });
       // console.log(data);
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
    window.totalrow = data.count;
      //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
     window.gridApi.setGridOption("groupDisplayType", "multipleColumns");
      

  // autoGroupColumnDef: {
  //   minWidth: 200,
  // },
  // rowGroupPanelShow: "always",
  // groupDefaultExpanded: 1,
  //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
   // window.gridApi?.setGridOption("rowGroupPanelShow","always")
    // window.gridApi?.setGridOption("groupDefaultExpanded",1)
    

    //window.gridApi.hideFilter()
      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }
        else if (tabName == "All-Alerts" && !TopView){
       this.columnDefs = columnDefsForFollowupsGrouped;
    try{
    let data = await this.RMApi.getAllFollowups({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,
      username:username
    });
       // console.log(data);
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
    window.totalrow = data.count;
      //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
     window.gridApi.setGridOption("groupDisplayType", "multipleColumns");
      

  // autoGroupColumnDef: {
  //   minWidth: 200,
  // },
  // rowGroupPanelShow: "always",
  // groupDefaultExpanded: 1,
  //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
   // window.gridApi?.setGridOption("rowGroupPanelShow","always")
    // window.gridApi?.setGridOption("groupDefaultExpanded",1)
    

    //window.gridApi.hideFilter()
      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }
    

  else if (TopView == "Follow-Up"){
    this.columnDefs = columnDefsForFollowups;
    try{
    let data = await this.RMApi.getOtherFollowup({
      ...params,
      companyid:cmpid,
      fields:this.followupFields,

    });
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);
    console.log(this.rowdata)
window.totalrow = data.count;
      //this.rowdata = this.mcmDao.converttoGrdiData(data.data);


      window.gridApi?.setGridOption("rowData", this.rowdata); 
      window.gridApi?.setGridOption("columnDefs", this.columnDefs);
      window.gridApi.setGridOption("rowHeight",60);
      window.gridApi.setGridOption("groupDisplayType", "multipleColumns");
      

  // autoGroupColumnDef: {
  //   minWidth: 200,
  // },
  // rowGroupPanelShow: "always",
  // groupDefaultExpanded: 1,
  //  window.gridApi?.setGridOption("autoGroupColumnDef",{ minWidth: 200,})
   // window.gridApi?.setGridOption("rowGroupPanelShow","always")
    // window.gridApi?.setGridOption("groupDefaultExpanded",1)
    

    //window.gridApi.hideFilter()
      window.gridApi?.hideOverlay();
const filterRow = document.querySelector('#filterrow');
console.log(filterRow)
if (filterRow) {
  filterRow.classList.add('d-none');
}

      filterRow.hide();

      this.intializepaginationstatussDetails();

    }
    catch (e){
        console.log(e)
    }

    }
}

  upatetoppaginationstatussDetails() {
    // Use the server-side count instead of calculating from rowdata
    //  1 to 50 of 44 entries
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
    } to ${Math.min(
      (window.currentpage + 1) * window.perPagecount,
      window.totalrow
    )} of ${window.totalrow} entries`;
  }

  intializepaginationstatussDetails() {
    // Remove redundant totalrow assignment since it's set in intializeAggrid
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
    } to ${Math.min(
      (window.currentpage + 1) * window.perPagecount,
      window.totalrow
    )} of ${window.totalrow} entries`;
  }

  initialzeGridtopPagination() {
    window.paginationPageSizeSelector.forEach((element) => {
      const paginationPageSizeSelector = document.createElement("option");
      paginationPageSizeSelector.value = element;
      paginationPageSizeSelector.innerText = element;

      if (element === window.perPagecount) {
        paginationPageSizeSelector.selected = true;
      }
      window.dom_paginationPageSize.appendChild(paginationPageSizeSelector);
    });
  }
  getgridFiltercout(value) {
    try {
      return this.customFilterAggridCount.getCount(this.rowdata, value);
    } catch (error) {
      return 0;
    }
  }
  initializesavedFilters() {
    this.RMApi.getaggridfilterlist().then((data) => {
      var index = 0;
      data.data.forEach((element) => {
        let value = JSON.parse(element.jsons);
        let key = element.filtername;
        var id = element.mids;
        index++;
        const filterdiv = document.createElement("div");
        filterdiv.classList.add("filterdiv");
        const filterButton = document.createElement("button");
        filterButton.setAttribute("data-filter-id", id);
        filterButton.classList.add(
          "btn",
          "btn-primary",
          "p-2",

          "btn_filter"
        );
        filterButton.innerText = key;

        const badge = document.createElement("span");
        badge.classList.add("badge", "badge-warning");
        badge.innerText = this.getgridFiltercout(value);

        const badge_delete = document.createElement("span");
        badge_delete.classList.add("badge", "btn", "badge-delete");
        badge_delete.innerHTML = '<i class="fas fa-trash"></i>';
        badge_delete.title = "Delete";

        badge_delete.addEventListener("click", async () => {
          if (confirm("Are you sure you want to delete this filter?")) {
            await this.RMApi.deleteaggridfilter(id);
            filterdiv.remove();
          }
        });

        filterButton.id = "filterButtonsaved" + index;
        filterButton.addEventListener("click", () => {
          window.gridApi.setFilterModel(value);
        });
        filterdiv.appendChild(badge);
        filterdiv.appendChild(badge_delete);
        filterdiv.appendChild(filterButton);
        window.dom_btn_filter_group.appendChild(filterdiv);
      });
    });
  }

  
}

