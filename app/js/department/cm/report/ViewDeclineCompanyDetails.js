class ViewDeclineCompanyDetails {
  constructor() {
    this.rowdata = [];
    this.CMApi = new CMApi();

    // this.customFilterAggridCount = new customFilterAggridCount();

    this.mcmDao = new mcmDao();

    document
      .getElementById("declineBlacklistForm")
      .addEventListener("submit", this.saveDeclinerequest.bind(this));
    const form = document.getElementById("declineBlacklistForm");
    showAsterikrequiredSymbolField(form);
  }

  async getcrmCompanyDeclineReason() {
    let params = {
      pageno: 1,
      perpagecount: 500,
      searchText: "",
      companyid: "",
    };
    let data = await this.CMApi.GetcrmCompanyDeclineReason(params);

    let dom_declinereason_drop = document.getElementById("reason");
    data?.data?.data?.forEach((reason) => {
      let option = document.createElement("option");
      option.value = reason.id;
      option.text = reason.Name;
      dom_declinereason_drop.appendChild(option);
    });

    var config = {};
    new TomSelect("#reason", config);
  }
  async intializeAggrid(companyid, crmid, cmpname) {
    this.initializeCompanyTitleclose();

    this.loadcompanyname(cmpname);
    this.loadcompanydetailsinmodal(companyid, cmpname, crmid);
    this.getcrmCompanyDeclineReason();
    await sleep(1500);
    const el = document.querySelector("loading-spinner");

    // Show the loading overlay
    window.gridApi.showLoadingOverlay();
    this.autoSizeAll();
    this.initialzeGridtopPagination();
    let params = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
      companyid: crmid,
    };
    let data = await this.CMApi.GetDeclineCompanyLog(params);

    this.rowdata = this.mcmDao.converttocompanyDeclinelistGriddata(data.data);

    window.gridApi?.setGridOption("rowData", this.rowdata);

    // Hide the loading overlay (when data is loaded)
    window.gridApi?.hideOverlay();
    if (this.rowdata.length == 0) window.gridApi?.showNoRowsOverlay();

    el.hide();
    // for followup no filters
    // this.initialzeSystemDefaultGridFilter();

    // this.initializesavedFilters();
    this.intializepaginationstatussDetails();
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

  loadcompanydetailsinmodal(cmpid, cmpname, cid) {
    const companyId = document.querySelector("#companyId");
    const companyName = document.querySelector("#companyName");
    const crmid = document.querySelector("#crmid");
    companyId.value = cmpid;
    companyName.value = cmpname;
    crmid.value = cid;
  }
  async autoSizeAll(skipHeader) {
    // const allColumnIds = [];
    // window.gridApi?.getColumns().forEach((column) => {
    //   allColumnIds.push(column.getId());
    // });
    window.gridApi?.sizeColumnsToFit();
    // window.gridApi?.autoSizeColumns(allColumnIds, skipHeader);
  }
  initializeCompanyTitleclose() {
    var urltab = window.maintab ?? "MY-COMPANIES";
    let myCompanyTitle = ` <div style="width: 100%;height:100px;  max-height:700px; overflow: auto;margin:0px" class="container my-5 container_viewcm">
      <button id="actionButtonLeft" class="btn btn-primary  my-3 px-4" style="float:left" >ComapnyName:</button>
      <button id="actionButtonleftaction" class="btn btn-primary  my-3 mx-2 px-4" style="float:left" >+ REQUEST DECLINE</button>

  <button id="actionButtonRight" class="btn btn-primary  my-3 px-4" style="float:right" >X</button>
  <script>   </script>
  `;
    document.getElementById("filterrow").innerHTML = myCompanyTitle;

    const actionButtonLeft = document.querySelector("#actionButtonLeft");
    const actionButtonRight = document.querySelector("#actionButtonRight");
    const actionButtonleftaction = document.querySelector(
      "#actionButtonleftaction"
    );
    actionButtonleftaction.addEventListener("click", () => {
      $.fn.modal.Constructor.prototype.enforceFocus = function () {};
      var modalElement = document.getElementById("declineBlacklistModal");
      // Create a new modal instance
      window.complianceModal = new bootstrap.Modal(modalElement);

      // Show the modal
      complianceModal.show();
    });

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
  convertformtojson(form) {
    const formdata = showHiddenreadonlyfield(form);
    const json = {};
    formdata.forEach((value, key) => {
      json[key] = value;
    });
    return JSON.stringify(json);
  }

  refreshMyparentpage() {
    const pagename = "Client_Manager_SH";
    const maintab = "MY-COMPANIES";
    const secondnavbar_toptab = "LISTING-DETAILS";

    let url = `${window.mainurl}#Page:${pagename}?tab=${maintab}`;
    let tabparams = {
      url,
    };

    // NavigateMypage({ ...tabparams }); //this not compatible with iframe
    createAndNavigateLinkFromIframecm({ ...tabparams });
  }
  async saveDeclinerequest(e) {
    e.preventDefault();
    const submitButton = e.submitter;
    submitButton.disabled = true;

    try {
      let isvalidform = this.validatemodalform(e);
      if (isvalidform) {
        const json = this.convertformtojson(e.target);
        let data = await this.CMApi.SaveDeclinecompany(json);

        if ((data.data = "success")) {
          submitButton.disabled = false;
          this.refreshMyparentpage();
        }
      }
    } catch (error) {
      submitButton.disabled = false;
    }
  }

  validatemodalform(e) {
    // Validate my form field even if hidden
    const form = e.target;

    const formData = showHiddenreadonlyfield(form);

    let isValid = true;

    for (let [name, value] of formData.entries()) {
      const input = form.querySelector(`[name="${name}"]`);
      if (input) {
        input.readOnly = false; // Make the field editable for validation
        if (input.hasAttribute("required") && value.trim() == "") {
          isValid = false;
          input.classList.add("is-invalid");
        } else {
          input.classList.remove("is-invalid");
        }
        input.readOnly = true; // Revert the field to readonly
      }
    }

    if (!isValid) {
      const submitButton = e.submitter;
      submitButton.disabled = false;
      showToast("Enter valid details", e.target, false, true);
      throw new Error("Form validation failed");
    }

    return isValid;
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
      headerName: "Company Name",
      field: "companyName",
      sortable: true,
      filter: "agSetColumnFilter",

      width: 200,
    },
    {
      headerName: "Decline Request Date",
      field: "declineRequestDate",
      sortable: true,
      filter: "agDateColumnFilter",

      width: 200,
    },
    {
      headerName: "Decline Reason",
      field: "declineReason",
      sortable: true,
      filter: "agTextColumnFilter",

      width: 200,
    },
    {
      headerName: "Decline Status",
      field: "declineStatus",
      sortable: true,
      filter: "agSetColumnFilter",

      width: 400,
    },
    {
      headerName: "Requested By",
      field: "requestedBy",
      sortable: true,
      filter: "agTextColumnFilter",

      width: 500,
    },
  ];
}
