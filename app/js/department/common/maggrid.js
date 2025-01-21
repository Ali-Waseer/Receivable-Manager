var rowData = [];
window.gridApi = null;

const gridOptions = {
  rowHeight: 150,
  statusBar: {
    statusPanels: [
      { statusPanel: "agTotalAndFilteredRowCountComponent" },
      { statusPanel: "agTotalRowCountComponent" },
      { statusPanel: "agFilteredRowCountComponent" },
      { statusPanel: "agSelectedRowCountComponent" },
      { statusPanel: "agAggregationComponent" },
    ],
  },
  columnDefs: salesaggrid.columnDefs,
  rowData: rowData,
  defaultColDef: {
    headerClass: function (params) {
      return "header_grid";
    },

    sortable: true,
    filter: true,
    resizable: true,
  },

  onGridReady: function (params) {
    window.gridApi = params.api;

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
};

function showAggrid(callback) {
  const gridDiv = document.querySelector("#myGrid");
  if (!document.querySelector("#myGrid .ag-root-wrapper")) {
    agGrid.createGrid(gridDiv, gridOptions);
  } else {
    window.gridApi?.setRowData([]);
  }
  callback(true);
}
