class ViewDocumentDetails {
  constructor() {
    this.rowdata = [];
    this.CMApi = new CMApi();

    // this.customFilterAggridCount = new customFilterAggridCount();

    this.mcmDao = new mcmDao();
  }
  async intializeAggrid(companyid, crmid, cmpname) {
    this.initializeCompanyTitleclose();
    this.loadcompanyname(cmpname);
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();

    this.initialzeGridtopPagination();
    let params = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
      companyid: crmid,
    };
    let data = await this.CMApi.getCompanyDocuments(params);

    this.rowdata = this.mcmDao.converttoDocumentGriddata(data.data);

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
      actionButtonLeft.innerText = "VIEW DOCUMENT:: COMPANY NAME: " + cmpname;
      // if (this.rowdata.length > 0) {
      //   actionButtonLeft.innerText =
      //     "VIEW DOCUMENT;COMPANY NAME: " +
      //     cmpname +
      //     `\n(${this.rowdata[0].Company_Name})`;
      // }
      actionButtonLeft.style.fontSize = "13px";
    } catch (error) {}
  }

  loadcompanyname(cmpname) {
    try {
      const actionButtonLeft = document.querySelector("#actionButtonLeft");
      actionButtonLeft.innerText = "COMPANY NAME: " + cmpname;
      // if (this.rowdata.length > 0) {
      //   actionButtonLeft.innerText =
      //     "VIEW DOCUMENT;COMPANY NAME: " +
      //     cmpname +
      //     `\n(${this.rowdata[0].Company_Name})`;
      // }
    } catch (error) {}
  }
  initializeCompanyTitleclose() {
    // const urltab = "MY-COMPANIES";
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

  static getdownloadbutton({ Company_ID, url }) {
    const [baseUrl, queryParams] = url.split("href=");
    const regex = /https?:\/\/[^\s]+/;
    const match = url.match(regex);
    const downloadUrl = match;
    return `<a class="btn btn-primary w-50 m-2" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px; min-width:125px !important" target="_blank" title="Download" href="${downloadUrl}">Download</a>`;
  }

  columnDefs = [
    {
      headerName: "S#",
      field: "serialNumber",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 100,
    },
    {
      headerName: "Action",
      field: "action",

      width: 200,
      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.Company_ID = params.data.Company_ID;
        sharedata.url = params.data.url;
        let download = "";
        if (sharedata.url && sharedata.url != "N/A") {
          download = ViewDocumentDetails.getdownloadbutton({
            ...sharedata,
          });
        }
        return `<div>${download}</div>`;
      },
    },
    {
      headerName: "url",
      field: "url",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
      hide: true,
    },
    {
      headerName: "Company id",
      field: "Company_ID",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
      hide: true,
    },
    {
      headerName: "Company Name",
      field: "Company_Name",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
      hide: true,
    },
    {
      headerName: "Doc Type",
      field: "docType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Particular",
      field: "particular",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Expiry Date",
      field: "expiryDate",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Doc Category",
      field: "docCategory",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Uploaded By / Date",
      field: "uploadedByDate",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Updated By / Name",
      field: "updatedByName",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Receipt Amount (AED)",
      field: "receiptAmount",
      sortable: true,
      filter: "agNumberColumnFilter",
    },
  ];
}
