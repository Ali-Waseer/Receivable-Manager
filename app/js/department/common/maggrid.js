var rowData = [];

function initgridoptions() {
  function onFirstDataRendered(params) {
    window.subgridApi = params.api;
    // arbitrarily expand a row for presentational purposes
    // setTimeout(() => {
    //   params.api.getDisplayedRowAtIndex(1).setExpanded(true);
    // }, 0);
  }
  return (gridOptions = {
    rowHeight: window.rowHeight,
    // statusBar: {
    //   statusPanels: [
    //     { statusPanel: "agTotalAndFilteredRowCountComponent" },
    //     { statusPanel: "agTotalRowCountComponent" },
    //     { statusPanel: "agFilteredRowCountComponent" },
    //     { statusPanel: "agSelectedRowCountComponent" },
    //     { statusPanel: "agAggregationComponent" },
    //   ],
    // },
    columnDefs: window.columnDefs,

    rowData: rowData,
    pagination: true,
    paginationPageSize: window.perPagecount,
    paginationPageSizeSelector: window.paginationPageSizeSelector,
    defaultColDef: {
      headerClass: function (params) {
        return "header_grid";
      },
      floatingFilter: true,
      sortable: true,
      filter: true,
      resizable: true,
    },
    onPaginationChanged: function (event) {

      window.currentpage = event.api.paginationGetCurrentPage();
      window.perPagecount = event.api.paginationGetPageSize();
      window.totalrow = event.api.paginationGetRowCount();
      window.dom_paginationPageSize.value = window.perPagecount;
      console.log(window.currentpage,window.perPagecount, window.totalrow)
      rmAggrid.upatetoppaginationstatussDetails();
    },
    onGridReady: function (params) {
      window.gridApi = params.api;
      // params.api.sizeColumnsToFit();
      const searchInput = document.querySelector("#search");

      searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase();
        params.api.setGridOption("quickFilterText", searchText);

        // SearchpartnerData(
        //   searchText,
        //   window.dom_complianceTypeShareorCorporate.value,
        //   function (updatedRowData) {
        //     const rowdatas = convertPartnerApiToAggridFormat(updatedRowData);
        //     // Update the grid with the new data
        //     params.api.setRowData(rowdatas);
        //   }
        // );
      });
    },
    masterDetail: true,
    detailCellRendererParams: {
      detailGridOptions: {
        rowHeight: 65,
        columnDefs: window.subcoloumndef,
        defaultColDef: {
          // flex: 1,
        },
      },
      getDetailRowData: (params) => {
        // params.successCallback(params.data.callRecords);

        if (
          window.formtype.toLowerCase() == FormType.ADDORDERFORM.toLowerCase()
        ) {
          viewsublleadwithnof.subNofCallback(params);
        }
      },
    },
    onFirstDataRendered: onFirstDataRendered,
  });
}

  function showAggrid(callback) {
  let gridOptions = initgridoptions();
  const gridDiv = document.querySelector("#myGrid");
  if (!document.querySelector("#myGrid .ag-root-wrapper")) {
    agGrid.createGrid(gridDiv, gridOptions);
  } else {
    window.gridApi?.setRowData([]);
  }

  callback(true);
}



document.getElementById("go-to-page").addEventListener("input", function () {
  if (!isNaN(this.value) && this.value > 0) {
    let pageno = parseInt(this.value) - 1;
    window.gridApi.paginationGoToPage(pageno);
    console.log("Go to page: ", pageno);
    if (pageno < window.gridApi.paginationGetTotalPages()) {
      window.currentpage = pageno;
      rmAggrid.upatetoppaginationstatussDetails();
    } else {
      document.getElementById("go-to-page").value = "";
    }
  }
});

document
  .getElementById("page-size-top")
  .addEventListener("change", function () {
    if (!isNaN(this.value) && this.value > 0) {
      let pageno = parseInt(this.value) - 1;
      window.gridApi.currentpage = 1;
      window.perPagecount = parseInt(this.value);
      window.gridApi.setGridOption("paginationPageSize", window.perPagecount);
      rmAggrid.upatetoppaginationstatussDetails();
    }
  });

document.getElementById("savefilter").addEventListener("click", function () {
  // Get the modal element
  var modalElement = document.getElementById("complianceModal");
  // Create a new modal instance
  window.complianceModal = new bootstrap.Modal(modalElement);

  // Show the modal
  complianceModal.show();
});
document
  .getElementById("savesearch")
  .addEventListener("click", async function () {
    disablebutton(true);
    // Get the modal element
    var searchname = document.getElementById("searchname");
    let jsons = window.gridApi.getFilterModel();
    if (Object.keys(jsons).length === 0) {
      disablebutton(false);
      alert("Filter model is empty add some filter and try again");

      return;
    }

    if (
      searchname.value == "" ||
      searchname.value == null ||
      searchname.value == undefined ||
      searchname.value.length > 10 ||
      searchname.value.length < 5
    ) {
      disablebutton(false);
      alert("Please enter valid search name character length should be 5-10");

      return;
    }

    await reusablefactory.saveFilter(jsons, searchname.value);
    var modalElement = document.getElementById("complianceModal");

    // Hide the modal if it is already shown
    if (modalElement.classList.contains("show")) {
      window.complianceModal.hide();
    }
    RefreshMypageGotoParent();
    disablebutton(false);
    function disablebutton(disablebutton) {
      document.getElementById("savesearch").style.pointerEvents = disablebutton
        ? "none"
        : "auto";
      document.getElementById("savesearch").disabled = disablebutton;
    }
  });

document
  .getElementById("searchname")
  .addEventListener("input", async function () {
    var dom_length = document.getElementById("dom_length");
    dom_length.value = this.value.length;
  });
