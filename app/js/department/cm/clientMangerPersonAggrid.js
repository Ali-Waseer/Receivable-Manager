class CMAggrid {
  constructor() {
    this.rowdata = [];
    this.CMApi = new CMApi();

    this.customFilterAggridCount = new customFilterAggridCount();

    this.mcmDao = new mcmDao();
  }
  async intializeAggrid(inquirytype) {
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();

    this.initialzeGridtopPagination();
    let params = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
    };
    let data = await this.CMApi.getMyCompanies(params);
    this.rowdata = this.mcmDao.converttoGrdiData(data.data);

    window.gridApi?.setGridOption("rowData", this.rowdata);

    // Hide the loading overlay (when data is loaded)
    window.gridApi?.hideOverlay();
    el.hide();
    this.initialzeSystemDefaultGridFilter();

    this.intializepaginationstatussDetails();
    this.initializesavedFilters();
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
      headerName: "S #",
      field: "serialNumber",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 100,
    },
    {
      headerName: "Actions",
      field: "actions",

      width: 350,
      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.inquiryno = params.data.Company_ID;
        sharedata.id = params.data.id;
        sharedata.cmpname = params.data.Company_Name;
        sharedata.isitAccepted = true;
        sharedata.canShowCallButton = true;
        sharedata.stage = "UnderProcess Hot";
        sharedata.pageno = 1;
        sharedata.maintab = window.maintab;
        return `<div>${generateActionButtonscm({ ...sharedata })}</div>`;
      },
    },
    {
      headerName: "id",
      field: "id",
      hide: true,
      suppressToolPanel: true,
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
      headerName: "Parent Company",
      field: "Parent_Company",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 170,
    },
    {
      headerName: "Company Name",
      field: "Company_Name",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Company Category",
      field: "Company_Category",
      sortable: true,
      filter: true,
      width: 180,
    },
    {
      headerName: "Company Type/Transaction",
      field: "Company_Type_Transaction",
      sortable: true,
      filter: true,
      width: 250,
    },
    {
      headerName: "Mahmoud",
      field: "OverlapCompany",
      sortable: true,
      filter: true,
      width: 140,
    },
    {
      headerName: "Projection Status",
      field: "Projection_Status",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "State",
      field: "State_Name",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Formation Type",
      field: "Formation_Type",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Inquiry No.",
      field: "Inquiry_No",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Client Manager/Sales Person",
      field: "Client_Manager_Name",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Last Follow Up",
      field: "Last_Followup",
      sortable: true,
      filter: true,
      width: 200,
    },
    {
      headerName: "License Issue/Expiry Date",
      field: "License_Expiry_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 200,
    },
    {
      headerName: "Cmp Status",
      field: "Company_Status",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Contacted By",
      field: "Contacted_By",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Company Age",
      field: "Company_Age",
      sortable: true,
      filter: true,
      width: 180,
    },
    {
      headerName: "Sponsor Name",
      field: "Sponsor_Name",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Created Date",
      field: "Created_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Joined Date",
      field: "Joining_Date",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Last Modified By/Date",
      field: "Last_Modified_Date_By",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Referral Source",
      field: "Referral_Source_Name",
      sortable: true,
      filter: true,
      width: 150,
    },
  ];
}
