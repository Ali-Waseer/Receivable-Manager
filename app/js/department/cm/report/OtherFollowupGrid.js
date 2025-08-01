class OtherFollowupGrid {
  constructor() {
    this.rowdata = [];
    this.CMApi = new CMApi();

    // this.customFilterAggridCount = new customFilterAggridCount();

    this.mcmDao = new mcmDao();
  }
  async intializeAggrid(companyid, cmpname) {
    this.initializeCompanyTitleclose();
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();

    this.initialzeGridtopPagination();
    let params = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
      companyid: companyid,
    };
    let data = await this.CMApi.getOtherFollowup(params);
    this.rowdata = this.mcmDao.converttoFollowupGrdiData(data.data);

    window.gridApi?.setGridOption("rowData", this.rowdata);

    // Hide the loading overlay (when data is loaded)
    window.gridApi?.hideOverlay();

    if (this.rowdata.length == 0) window.gridApi?.showNoRowsOverlay();
    el.hide();
    // for followup no filters
    // this.initialzeSystemDefaultGridFilter();

    // this.initializesavedFilters();
    this.intializepaginationstatussDetails();

    try {
      const actionButtonLeft = document.querySelector("#actionButtonLeft");
      actionButtonLeft.innerText = "Company Name: " + cmpname;
      if (!cmpname && this.rowdata.length > 0) {
        actionButtonLeft.innerText =
          "Company Name: " + `${this.rowdata[0].Company_Name}`;
      }
    } catch (error) {}
  }

  initializeCompanyTitleclose() {
    var urltab = window.maintab ?? "MY-COMPANIES";
    let myCompanyTitle = ` <div style="width: 100%;height:100px;  max-height:700px; overflow: auto;margin:0px" class="container my-5 container_viewcm">
      <button id="actionButtonLeft" class="btn btn-primary  my-3 px-4" style="float:left" >ComapnyName:</button>

  <button id="actionButtonRight" class="btn btn-primary  my-3 px-4" style="float:right" >X</button>
  <script>   </script>
  `;
    document.getElementById("filterrow").innerHTML = myCompanyTitle;

    const actionButtonLeft = document.querySelector("#actionButtonLeft");
    const actionButtonRight = document.querySelector("#actionButtonRight");

    actionButtonRight.addEventListener("click", () => {
      urltab = window.maintab;
      // alert("Action button clicked!");
      createAndNavigateLinkFromIframe({
        pagename: "",
        maintab: "",
        secondnavbar: "",
        subtab: "",
        Enquiry_ID: "",
        url: `${window.mainurl}#Page:Client_Manager_SH?tab=${urltab}`,
      });
    });
  }
  initialzeSystemDefaultGridFilter() {
    let defualtFilter = {
      Default: null,
      SignatureHabitat: {
        groupCompanyName: {
          filter: "Signature Habitat Properties LLC",
          filterType: "text",
          type: "contains",
        },
      },
      BizSetup: {
        groupCompanyName: {
          filter: "Flyingcolour Business Setup Services LLC",
          filterType: "text",
          type: "contains",
        },
      },

      Multifilter: {
        conversationStatus: {
          filterType: "text",
          type: "contains",
          filter: "hot",
        },
        complianceStatus: {
          filterType: "text",
          type: "contains",
          filter: "app",
        },
      },

      setFilter: {
        assignmentWithinOneHour: {
          values: ["Yes"],
          filterType: "set",
        },
      },
      mulitsetFilter: {
        enquiryType: {
          values: ["Normal Enquiry"],
          filterType: "set",
        },
        assignmentWithinOneHour: {
          values: ["Yes"],
          filterType: "set",
        },
      },

      mixedset: {
        conversationStatus: {
          filterType: "text",
          type: "contains",
          filter: "hot",
        },
        enquiryType: {
          values: ["Normal Enquiry"],
          filterType: "set",
        },
      },
    };
    var index = 0;
    for (const [key, value] of Object.entries(defualtFilter)) {
      index++;
      const filterdiv = document.createElement("div");
      filterdiv.classList.add("filterdiv");
      const filterButton = document.createElement("button");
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
      // filterButton.appendChild(badge);
      filterButton.id = "filterButton" + index;
      filterButton.addEventListener("click", () => {
        const model = window.gridApi.getFilterModel();
        console.log(model);
        window.gridApi.setFilterModel(value);
      });

      filterdiv.appendChild(badge);
      filterdiv.appendChild(filterButton);
      window.dom_btn_filter_group.appendChild(filterdiv);
    }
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
  upatetoppaginationstatussDetails() {
    window.totalrow = this.rowdata.length;
    //  1 to 50 of 44 entries
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
    } to ${Math.min(
      (window.currentpage + 1) * window.perPagecount,
      window.totalrow
    )} of ${window.totalrow} entries  `;
  }

  intializepaginationstatussDetails() {
    window.totalrow = this.rowdata.length;
    //  1 to 50 of 44 entries
    window.dom_pagination_status_details.innerText = `Showing ${
      window.currentpage * window.perPagecount || 1
    } to ${Math.min(
      (window.currentpage + 1) * window.perPagecount,
      window.totalrow
    )} of ${window.totalrow} entries  `;
  }

  getgridFiltercout(value) {
    try {
      return this.customFilterAggridCount.getCount(this.rowdata, value);
    } catch (error) {
      return 0;
    }
  }
  initializesavedFilters() {
    this.CMApi.getaggridfilterlist().then((data) => {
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
            await this.CMApi.deleteaggridfilter(id);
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

  columnDefs = [
    {
      headerName: "Sr #",
      field: "serialNumber",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 100,
    },
    {
      headerName: "Company Id",
      field: "Company_ID",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
    },
    {
      headerName: "Followup Date",
      field: "Followup_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Due Date",
      field: "Due_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Followup Type",
      field: "Followup_Type",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Follow up",
      field: "Follow_Up",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Followup Status",
      field: "Followup_Status",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Created By",
      field: "Created_By",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 170,
    },
    {
      headerName: "Created By UserType",
      field: "Created_By_UserType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 200,
    },
    {
      headerName: "Comments",
      field: "Comments",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
    },
  ];
}
