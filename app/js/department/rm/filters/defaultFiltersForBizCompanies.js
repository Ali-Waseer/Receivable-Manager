
function initialzeSystemDefaultGridFilterForBizCompanis(getgridFiltercout) {
    let defualtFilter = {
      Default: null,
      "Missing Projections": {
        Projection_Status: {
            filter: "No",
            filterType: "text",
            type: "contains",
        },
      },
      "Abu+Dubai+Ajman": {
        State_Name: {
          values: ["Abu Dhabi", "Dubai", "Ajman"],
          filterType: "set",
        },
    
      },

      "FC-Cons+Dubai":{
        State_Name: {
          text: "Dubai",        // FIXED: Using 'filter' for text type
          filterType: "text",
          type: "contains",
        },
        Parent_Company: {
          text: "Consulting",   // FIXED: Using 'filter' for text type
          filterType: "text",
          type: "contains",
        },
      },
      "FC-Cons+Tax&GNP":{
        Parent_Company: {
          values: ["FC Consulting","FC Tax"],
          filterType: "set",
        },
        Company_Category: {
          text: "Gold-Normal Paying",
          filterType: "text",
          type: "contains",
        },
      }

      // setFilter: {
      //   assignmentWithinOneHour: {
      //     values: ["Yes"],
      //     filterType: "set",
      //   },
      // },
      // mulitsetFilter: {
      //   enquiryType: {
      //     values: ["Normal Enquiry"],
      //     filterType: "set",
      //   },
      //   assignmentWithinOneHour: {
      //     values: ["Yes"],
      //     filterType: "set",
      //   },
      // },

      // mixedset: {
      //   conversationStatus: {
      //     filterType: "text",
      //     type: "contains",
      //     filter: "hot",
      //   },
      //   enquiryType: {
      //     values: ["Normal Enquiry"],
      //     filterType: "set",
      //   },
      // },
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
      badge.innerText = getgridFiltercout(value);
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
