const rowData = [];
window.gridApi = null;
// Grid options
const gridOptions = {
  columnDefs: salesaggrid.columnDefs,
  rowData: rowData,
  defaultColDef: {
    headerClass: function (params) {
      // console.log(
      //   params.colDef.field + " = " + columnState[params.colDef.field]
      // );
      return "header_grid";
    },

    sortable: true,
    filter: true,
    resizable: true,
  },

  // Add the onGridReady event handler
  onGridReady: function (params) {
    window.gridApi = params.api;
    // Add search functionality once grid is ready
    const searchInput = document.querySelector("#search");
    // SearchpartnerData(
    //   "A",
    //   window.dom_complianceTypeShareorCorporate.value,
    //   function (updatedRowData) {
    //     const rowdatas = convertPartnerApiToAggridFormat(updatedRowData);
    //     // Update the grid with the new data
    //     params.api.setRowData(rowdatas);
    //   }
    // );
    // searchInput.addEventListener("input", function () {
    //   const searchText = this.value.toLowerCase();
    //   params.api.setQuickFilter(searchText);
    //   SearchpartnerData(
    //     searchText,
    //     window.dom_complianceTypeShareorCorporate.value,
    //     function (updatedRowData) {
    //       const rowdatas = convertPartnerApiToAggridFormat(updatedRowData);
    //       // Update the grid with the new data
    //       params.api.setRowData(rowdatas);
    //     }
    //   );
    // });
  },
};

function showAggrid() {
  const gridDiv = document.querySelector("#myGrid");
  if (!document.querySelector("#myGrid .ag-root-wrapper")) {
    agGrid.createGrid(gridDiv, gridOptions);
  } else {
    window.gridApi?.setRowData([]);
  }
}
showAggrid();
