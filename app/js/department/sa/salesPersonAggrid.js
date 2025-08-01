class SalesPersonAggrid {
  constructor() {
    this.rowdata = [];
    this.salesApi = new salesApi();

    this.customFilterAggridCount = new customFilterAggridCount();

    this.saleDao = new msaDao();
  }
  async intializeAggrid(inquirytype) {
    await sleep(1500);
    const el = document.querySelector("loading-spinner");
    el.show();
    this.initialzeGridtopPagination();
    window.gridApi.showLoadingOverlay();
    let data = await this.salesApi.getMyInquiry();
    this.rowdata = this.saleDao.converttoGrdiData(data.data);

    window.gridApi?.setGridOption("rowData", this.rowdata);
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
    this.salesApi.getaggridfilterlist().then((data) => {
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
            await this.salesApi.deleteaggridfilter(id);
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
      filter: true,
      width: 100,
      filter: "agNumberColumnFilter",
    },

    {
      headerName: "Actions",
      field: "actions",

      width: 350,
      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.inquiryno = params.data.enquiryId;
        sharedata.hasFollowup =
          params.data.underFollowup.length > 0 ? true : false;
        sharedata.isitAccepted = true;
        sharedata.isitMarkettinglead =
          params.data.enquirySource == "Marketing" ? true : false;
        sharedata.callNotConnectedStatus = params.data.callNotConnectedStatus;
        sharedata.stage = "UnderProcess Hot";
        sharedata.pageno = 1;
        sharedata.maintab = window.maintab;
        return `<div>${generateActionButtons({ ...sharedata })}</div>`;
      },
    },
    {
      headerName: "ENQ#",
      field: "enquiryId",
      sortable: true,
      filter: true,
      width: 125,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Lead Caption",
      field: "leadCaption",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Conversation Status",
      field: "conversationStatus",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Compliance Status",
      field: "complianceStatus",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Compliance Officer Remarks",
      field: "complianceOfficerRemarks",
      sortable: true,
      filter: true,
      width: 250,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Client Name",
      field: "clientName",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Client Email",
      field: "clientEmail",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Client Mobile No",
      field: "clientMobileNo",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Under Followup",
      field: "underFollowup",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Last Followup",
      field: "lastFollowUp",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Lead Date",
      field: "leadDate",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agdateColumnFilter",
    },
    {
      headerName: "Assigned Date",
      field: "assignedDate",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agdateColumnFilter",
    },
    {
      headerName: "ReAssigned Date",
      field: "reassignedDate",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agdateColumnFilter",
    },
    {
      headerName: "Call Not Connected Status",
      field: "callNotConnectedStatus",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Assignment with in one Hour",
      field: "assignmentWithinOneHour",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agtTextColumnFilter",
    },
    {
      headerName: "Lead Accepted Date",
      field: "leadAcceptedDate",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agdateColumnFilter",
    },
    {
      headerName: "Enquiry Source",
      field: "enquirySource",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Reception Status",
      field: "receptionStatus",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Consultation Name",
      field: "consultationName",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Created By",
      field: "createdBy",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Lead Regeneration Count",
      field: "leadRegenerationCount",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agNumberColumnFilter",
    },
    {
      headerName: "Is Company Created",
      field: "isCompanyCreated",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Group Company Name",
      field: "groupCompanyName",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Referral Type",
      field: "referralType",
      sortable: true,
      filter: true,
      width: 150,
      filter: "agTextColumnFilter",
    },
    {
      headerName: "Enquiry Type",
      field: "enquiryType",
      sortable: true,
      filter: true,
      width: 150,
    },
    {
      headerName: "Call Not Connected Count",
      field: "callNotConnectedCount",
      sortable: true,
      filter: true,
      width: 200,
      filter: "agNumberColumnFilter",
    },
  ];
}
