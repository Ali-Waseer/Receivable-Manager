class ViewsublleadWithNOf {
  constructor() {
    this.rowdata = [];
    this.CMApi = new CMApi();

    // this.customFilterAggridCount = new customFilterAggridCount();

    this.mcmDao = new mcmDao();
  }
  async intializeAggrid(companyid, crmid, cmpname) {
    this.setAggridHeight("550px");
    this.initializehideFilterdetails();
    // this.initializeCompanyTitleclose();
    // this.loadcompanyname(cmpname);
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
    let data = await this.CMApi.getCompanySublead(params);

    this.rowdata = this.mcmDao.converttosubleadGriddata(data.data);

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

  initializehideFilterdetails() {
    document.getElementById("filterrow").innerHTML = "";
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

  setAggridWidth(size) {
    const eGridDiv = document.querySelector("#myGrid");
    eGridDiv.style.setProperty("width", size);
  }
  setAggridHeight(size) {
    const eGridDiv = document.querySelector("#myGrid");

    eGridDiv.style.setProperty("height", size);
  }

  static Viewnofiframe_nof(
    Company_ID,
    companyIdName,
    subLeadStatus,
    subLeadId,
    index,
    NOF_Status,
    NOF_Id
  ) {
    NOF_Id = "";
    // var modalElement = document.getElementById("nofpreviewModal");
    // // Create a new modal instance
    // window.complianceModal = new bootstrap.Modal(modalElement);

    // // Show the modal
    // complianceModal.show();

    let viewnofdetailsframe_url =
      "http://creatorapp.zohopublic.com/flyingcolourbusinesssetups/fc-order-management/record-summary/View_NOF_On_Order_Page_Report/" +
      NOF_Status +
      "/8znqe6eUOtrb7u7VKryfsF6qdABrvpS9xWREtGBG6PTGj5Hf58gMYJ2NM45FrBXxQhnFmkrtCzMNA8yYK6UbKtR3aSvdnAF33ZUW/";
    let dom_frame_viewnofdetails = document.getElementById(
      "viewnofdetailsframe"
    );

    // dom_frame_viewnofdetails.src = viewnofdetailsframe_url;
    var myModal = new bootstrap.Modal(
      document.getElementById("nofpreviewModal")
    );
    myModal.show();
  }

  async subNofCallback(callback) {
    // let row = window.subgridApi.getDisplayedRowAtIndex(data.index - 1);

    let paramss = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
      companyid: callback.data.Company_ID,
      subleadid: callback.data.subLeadId,
    };
    let subdata = await this.CMApi.getCompanySubleadNof(paramss);
    let subrowdata = this.mcmDao.converttoNofGriddata(subdata.data);

    callback.successCallback(subrowdata);
  }

  async shownofgrid(data) {
    let row = window.subgridApi.getDisplayedRowAtIndex(data.index - 1);

    let params = {
      pageno: 1,
      perpagecount: 200,
      searchText: "",
      companyid: data.Company_ID,
      subleadid: data.subLeadId,
    };
    let subdata = await this.CMApi.getCompanySubleadNof(params);
    let subrowdata = this.mcmDao.converttoNofGriddata(subdata.data);

    row?.setGridOption("rowData", subrowdata);
  }
  static actioneditsublead() {
    console.log("Edit Sublead");
  }

  static actionchildconvert() {
    console.log("Convert");
  }

  static actionorderlist(
    Company_ID,
    companyIdName,
    subLeadStatus,
    subLeadId,
    index,

    NOF_Status,
    NOF_Id
  ) {
    console.log("Order List");
    console.log(index);
    let row = window.subgridApi.getDisplayedRowAtIndex(index - 1);
    if (row.expanded) row.setExpanded(false);
    else row.setExpanded(true);
    const sharedata = {};
    sharedata.Company_ID = Company_ID;
    sharedata.index = index;
    sharedata.companyIdName = companyIdName;
    sharedata.subLeadStatus = subLeadStatus;
    sharedata.NOF_Status = NOF_Status;
    sharedata.NOF_Id = NOF_Id;
    sharedata.subLeadId = subLeadId;

    // viewsublleadwithnof.shownofgrid(sharedata);
  }

  static actioncreatorderform() {
    console.log("Create Order Form");
  }

  static getactionbuttonNof({
    Company_ID,
    companyIdName,
    subLeadStatus,
    index,
    NOF_Id,
    NOF_Status,

    subLeadId,
  }) {
    function getparent(child) {
      let customattribute = 'style="height:45px" class="btn_nof_custom_div"';
      return `<div ${customattribute}>${child}</div>`;
    }
    let disabled = "disabled";
    let childedit = `<button class="btn btn-primary btn_nof m-1" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Edit OrderForm" onClick="ViewsublleadWithNOf.actioneditsublead( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )" href="javascript:void(0);">${PencilIcon_Edit}</button>`;

    let viewnof = `<button class="btn btn-primary btn_nof m-1" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="view OrderForm" onClick="ViewsublleadWithNOf.Viewnofiframe_nof('${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', '${index}','${NOF_Id}', '${NOF_Id}', '${NOF_Id}' )" href="javascript:void(0);">${EyeIcon_View}</button>`;

    let download_nof = `<button class="btn btn-primary m-1 btn_nof_convert" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Download Orderform" onClick="ViewsublleadWithNOf.actionorderlist( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )">${Download_icon} Download</button>`;
    let isnofaddedonsublead = NOF_Status != "N/A" && NOF_Status != "";
    if (!isnofaddedonsublead) disabled = "";

    let Createorder = `<button class="btn btn-primary m-1 btn_nof_convert" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Create Order Form" onClick="ViewsublleadWithNOf.actioncreatorderform( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )" href="javascript:void(0);" ${disabled}>${AddIcon_Followup} Create Order</button>`;

    var parent = childedit + viewnof;
    if (subLeadStatus.toLowerCase() == "Approved".toLowerCase())
      parent = download_nof + viewnof;
    return getparent(parent);
  }

  static getactionbutton({
    Company_ID,
    companyIdName,
    subLeadStatus,
    index,
    NOF_Status,
    NOF_Id,
    subLeadId,
  }) {
    function getparent(child) {
      let customattribute = 'style="height:45px" class="btn_nof_custom_div"';
      return `<div ${customattribute}>${child}</div>`;
    }
    let disabled = "disabled";
    let childedit = `<button class="btn btn-primary btn_nof m-1" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Edit Sublead" onClick="ViewsublleadWithNOf.actioneditsublead( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )" href="javascript:void(0);">${PencilIcon_Edit}</button>`;

    let childconvert = `<button class="btn btn-primary btn_nof m-1" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Convert" onClick="ViewsublleadWithNOf.actionchildconvert('${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )" href="javascript:void(0);">${AddsynceIcon_Convert}</button>`;

    let orderlist = `<button class="btn btn-primary m-1 btn_nof_convert" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Order List" onClick="ViewsublleadWithNOf.actionorderlist( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )">${AddIcon_Followup} Order List</button>`;
    let isnofaddedonsublead =
      NOF_Status != "N/A" && NOF_Status != "" && NOF_Status.length > 0;
    if (!isnofaddedonsublead) disabled = "";

    let Createorder = `<button class="btn btn-primary m-1 btn_nof_convert" style="text-align:center; text-decoration:none; margin: 2px; padding: 5px; border: 1px solid #ccc; border-radius: 5px;" target="_blank" title="Create Order Form" onClick="ViewsublleadWithNOf.actioncreatorderform( '${Company_ID}', '${companyIdName}', '${subLeadStatus}', '${subLeadId}', ${index} )" href="javascript:void(0);" ${disabled}>${AddIcon_Followup} Create Order</button>`;

    var parent = childedit + childconvert;
    if (subLeadStatus.toLowerCase() == "converted".toLowerCase())
      parent = orderlist + Createorder;
    return getparent(parent);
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
      headerName: "NOF_Status",
      field: "NOF_Status",
      hide: true,
    },
    {
      headerName: "Company_ID",
      field: "Company_ID",
      hide: true,
    },
    {
      headerName: "NOF_Id",
      field: "NOF_Id",
      hide: true,
    },
    {
      headerName: "Action",
      field: "action",
      width: 300,
      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.Company_ID = params.data.subLeadId;
        sharedata.index = params.data.serialNumber;
        sharedata.companyIdName = params.data.companyIdName;
        sharedata.subLeadStatus = params.data.subLeadStatus;
        sharedata.NOF_Status = params.data.NOF_Status;
        sharedata.NOF_Id = params.data.NOF_Id;
        sharedata.subLeadId = params.data.subLeadId;
        let download = "";

        download = ViewsublleadWithNOf.getactionbutton({ ...sharedata });

        return `<div>${download}</div>`;
      },
    },
    {
      headerName: "Company Id / Name",
      field: "companyIdName",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Sub Lead Id",
      field: "subLeadId",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
    },
    {
      headerName: "CP#",
      field: "cpNumber",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
    },
    {
      headerName: "Services",
      field: "services",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Service Details",
      field: "serviceDetails",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Last Followup",
      field: "lastFollowup",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 150,
    },
    {
      headerName: "Sub Lead Status",
      field: "subLeadStatus",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Sub Lead Source",
      field: "subLeadSource",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 180,
    },
    {
      headerName: "Created By / Date",
      field: "createdByDate",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "subLeadId",
      field: "subLeadId",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 200,
    },
  ];

  subcoloumndef = [
    {
      headerName: "S#",
      field: "serialNumber",
      sortable: true,
      filter: "agNumberColumnFilter",
      width: 100,
    },
    {
      headerName: "NOF_Id",
      field: "NOF_Id",
      hide: true,
    },
    {
      headerName: "Actions",
      field: "actions",
      width: 250,

      cellRenderer: function (params) {
        const sharedata = {};
        sharedata.Company_ID = params.data.subLeadId;
        sharedata.index = params.data.serialNumber;
        sharedata.companyIdName = params.data.companyIdName;
        sharedata.subLeadStatus = params.data.nofStatus;
        sharedata.NOF_Status = params.data.NOF_Status;
        sharedata.NOF_Id = params.data.NOF_Id;
        sharedata.subLeadId = params.data.subLeadId;
        let download = "";

        download = ViewsublleadWithNOf.getactionbuttonNof({ ...sharedata });

        return `<div>${download}</div>`;
      },
    },
    {
      headerName: "Company ID",
      field: "companyId",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
    },
    {
      headerName: "Client Name",
      field: "clientName",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "NOF Title",
      field: "nofTitle",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 200,
    },
    {
      headerName: "Formation Type",
      field: "formationType",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 150,
    },
    {
      headerName: "NOF Priority",
      field: "nofPriority",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 150,
    },
    {
      headerName: "NOF Status",
      field: "nofStatus",
      sortable: true,
      filter: "agSetColumnFilter",
      width: 150,
    },
    {
      headerName: "NOF Created Date",
      field: "nofCreatedDate",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 180,
    },
    {
      headerName: "NOF Approval Date",
      field: "nofApprovalDate",
      sortable: true,
      filter: "agDateColumnFilter",
      width: 180,
    },
    {
      headerName: "Created By",
      field: "createdBy",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 150,
    },
    {
      headerName: "Document Type",
      field: "documentType",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 180,
    },
    {
      headerName: "View Document",
      field: "viewDocument",
      width: 200,
      cellRenderer: function (params) {
        const url = params.data.documentUrl;
        return url && url !== "N/A"
          ? `<a href="${url}" target="_blank">View Document</a>`
          : "N/A";
      },
    },
    {
      headerName: "Remarks",
      field: "remarks",
      sortable: true,
      filter: "agTextColumnFilter",
      width: 250,
    },
  ];
}
